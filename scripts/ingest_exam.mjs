/**
 * Script de Ingestión y Normalización de Exámenes para Selah
 * Transforma exámenes en texto plano/markdown con LaTeX a reactivos canónicos
 * e interactúa con Supabase o genera lotes para el banco semilla.
 * 
 * Uso:
 *   node scripts/ingest_exam.mjs <archivo_examen.json>
 */

import fs from 'fs';
import path from 'path';

export function validateCanonicalQuestion(raw) {
  const errors = [];

  if (!raw.id || typeof raw.id !== 'string') errors.push('Campo "id" requerido (string).');
  if (!raw.institutionId) errors.push('Campo "institutionId" requerido.');
  if (!raw.subjectCode) errors.push('Campo "subjectCode" requerido.');
  if (!raw.topic) errors.push('Campo "topic" requerido.');
  if (!raw.questionLatex) errors.push('Campo "questionLatex" requerido.');
  if (!Array.isArray(raw.options) || raw.options.length < 2) {
    errors.push('Debe contener al menos 2 opciones en "options".');
  } else {
    const hasCorrect = raw.options.some(opt => opt.isCorrect === true);
    if (!hasCorrect) {
      errors.push('Al menos una opción debe tener "isCorrect: true".');
    }
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}

// Ejemplo de parser de texto para exámenes de admisión bolivianos
export function parseRawExamTextToQuestions(rawText, metadata) {
  // Patrón estándar en exámenes bolivianos:
  // "1. Enunciado..." seguido de "A) ... B) ... C) ... D) ..."
  const questionBlocks = rawText.split(/(?=\n\d+[\.\)]\s+)/g);
  const parsed = [];

  for (const block of questionBlocks) {
    const trimmed = block.trim();
    if (!trimmed) continue;

    const matchNumber = trimmed.match(/^(\d+)[\.\)]\s+([\s\S]+)/);
    if (!matchNumber) continue;

    const qNumber = matchNumber[1];
    const rest = matchNumber[2];

    // Extraer opciones A, B, C, D
    const optionsParts = rest.split(/(?=\n[A-Ea-e][\.\)]\s+)/g);
    const questionStatement = optionsParts[0].trim();
    const rawOptions = optionsParts.slice(1);

    const options = rawOptions.map(optStr => {
      const optMatch = optStr.trim().match(/^([A-Ea-e])[\.\)]\s+([\s\S]+)/);
      if (!optMatch) return null;
      return {
        id: `opt-${qNumber}-${optMatch[1].toLowerCase()}`,
        label: optMatch[1].toUpperCase(),
        textLatex: optMatch[2].trim(),
        isCorrect: false // Se calibra con la clave de respuestas
      };
    }).filter(Boolean);

    parsed.push({
      id: `${metadata.institutionId}-${metadata.subjectCode}-${String(qNumber).padStart(3, '0')}`,
      institutionId: metadata.institutionId,
      careerId: metadata.careerId,
      subjectCode: metadata.subjectCode,
      subjectName: metadata.subjectName || metadata.subjectCode,
      topic: metadata.topic || 'General',
      difficultyLevel: metadata.difficultyLevel || 3,
      estimatedSeconds: metadata.estimatedSeconds || 90,
      questionLatex: questionStatement,
      options,
      socraticScaffold: []
    });
  }

  return parsed;
}

console.log('✅ Validador y Parser de Exámenes para Selah listo.');
