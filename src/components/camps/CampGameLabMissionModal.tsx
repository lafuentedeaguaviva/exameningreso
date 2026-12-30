import React, { useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Award,
  CheckCircle2,
  Flame,
  Gamepad2,
  Sparkles,
  X,
  XCircle
} from 'lucide-react';
import {
  CampsCurriculumService,
  ResolvedCampTopicNode
} from '../../domain/services/campsCurriculumService';
import { StudyToolId } from '../../domain/services/studyToolsRegistryService';
import { InlineVerticalMathExercise, InlineVerticalOp } from './InlineVerticalMathExercise';
import { JoyfulBiblicalBlessingCard } from './JoyfulBiblicalBlessingCard';

interface CampGameLabMissionModalProps {
  readonly topic: ResolvedCampTopicNode | null;
  readonly onOpenStudyTool?: (toolId: StudyToolId) => void;
  readonly onClose: () => void;
  readonly onCompleted: () => void;
}

interface QuickChallenge {
  readonly prompt: string;
  readonly visualHint?: string;
  readonly options: ReadonlyArray<string>;
  readonly answer: string;
}

const SPRINT_BANKS: Record<string, ReadonlyArray<QuickChallenge>> = {
  FRACTIONS: [
    { prompt: '¿Cuánto es 1/4 + 1/6 usando MCM(4,6) = 12?', visualHint: '3/12 + 2/12', options: ['5/12', '2/10', '1/5', '7/12'], answer: '5/12' },
    { prompt: 'Convierte 7/4 a número mixto:', visualHint: '7 ÷ 4', options: ['1 3/4', '1 1/4', '2 1/4', '3 1/4'], answer: '1 3/4' },
    { prompt: 'Calcula 3/4 de Bs. 80:', visualHint: '(80 ÷ 4) × 3', options: ['Bs. 60', 'Bs. 20', 'Bs. 40', 'Bs. 50'], answer: 'Bs. 60' },
    { prompt: 'Divide: (2/5) ÷ (1/3)', visualHint: 'Voltea la segunda', options: ['6/5', '2/15', '3/5', '5/6'], answer: '6/5' }
  ],
  PERCENTAGES: [
    { prompt: 'Una polera cuesta Bs. 100 con 20% de descuento. ¿Cuánto pagas?', options: ['Bs. 80', 'Bs. 20', 'Bs. 90', 'Bs. 75'], answer: 'Bs. 80' },
    { prompt: '¿Cuánto es el 50% de 64?', options: ['32', '16', '34', '28'], answer: '32' },
    { prompt: '¿Cuánto es el 10% de 250?', options: ['25', '2.5', '50', '10'], answer: '25' },
    { prompt: '¿Cuánto es el 25% de 80?', options: ['20', '25', '15', '40'], answer: '20' },
    { prompt: 'Si suben 10% a Bs. 50, ¿cuánto cuesta ahora?', options: ['Bs. 55', 'Bs. 60', 'Bs. 51', 'Bs. 45'], answer: 'Bs. 55' }
  ],
  RULE_OF_THREE: [
    { prompt: 'Si 3 cuadernos cuestan Bs. 18, ¿cuánto cuestan 5 cuadernos?', options: ['Bs. 30', 'Bs. 24', 'Bs. 36', 'Bs. 25'], answer: 'Bs. 30' },
    { prompt: '2 obreros pintan una pared en 6 horas. ¿Cuánto tardan 4 obreros?', options: ['3 horas', '12 horas', '4 horas', '2 horas'], answer: '3 horas' },
    { prompt: 'Un bus recorre 120 km en 2 horas. ¿Cuántos km recorre en 5 horas?', options: ['300 km', '240 km', '360 km', '250 km'], answer: '300 km' },
    { prompt: 'Si 4 lápices valen Bs. 12, ¿cuánto valen 7 lápices?', options: ['Bs. 21', 'Bs. 24', 'Bs. 18', 'Bs. 28'], answer: 'Bs. 21' }
  ],
  INTEGERS: [
    { prompt: 'Calcula: (−7) + (+12)', options: ['+5', '−5', '+19', '−19'], answer: '+5' },
    { prompt: 'Calcula: (−4) × (−6)', options: ['+24', '−24', '−10', '+10'], answer: '+24' },
    { prompt: 'Calcula: (−3)²', options: ['+9', '−9', '+6', '−6'], answer: '+9' },
    { prompt: 'Calcula: (−15) ÷ (+3)', options: ['−5', '+5', '−12', '+12'], answer: '−5' }
  ],
  ALGEBRA_BASICA: [
    { prompt: 'Reduce términos semejantes: (5x + 3y) + (2x − y)', options: ['7x + 2y', '9xy', '7x + 4y', '3x + 2y'], answer: '7x + 2y' },
    { prompt: 'Calcula P(2) para P(x) = 3x² + 5', visualHint: 'Primero eleva 2² = 4', options: ['17', '41', '11', '23'], answer: '17' },
    { prompt: 'Aplica leyes de exponentes: x³ · x⁴', visualHint: 'Misma base → suma exponentes', options: ['x⁷', 'x¹²', '2x⁷', 'x¹'], answer: 'x⁷' },
    { prompt: 'Multiplica los monomios: (3x²)(4x³)', options: ['12x⁵', '7x⁵', '12x⁶', '7x⁶'], answer: '12x⁵' }
  ],
  ALGEBRA: [
    { prompt: 'Factoriza diferencia de cuadrados: x² − 9', options: ['(x−3)(x+3)', '(x−9)(x+1)', '(x−3)²', '(x+3)²'], answer: '(x−3)(x+3)' },
    { prompt: 'Desarrolla: (x + 2)²', options: ['x² + 4x + 4', 'x² + 4', 'x² + 2x + 4', 'x² + 4x + 2'], answer: 'x² + 4x + 4' },
    { prompt: 'Factor común de: 6x + 9', options: ['3(2x + 3)', '6(x + 3)', '3(2x + 9)', '9(x + 1)'], answer: '3(2x + 3)' },
    { prompt: 'Factoriza: x² − 16', options: ['(x−4)(x+4)', '(x−8)(x+2)', '(x−4)²', '(x+4)²'], answer: '(x−4)(x+4)' }
  ],
  STATISTICS: [
    { prompt: '¿Cuál es el promedio (media) de 6, 8 y 10?', options: ['8', '7', '9', '12'], answer: '8' },
    { prompt: '¿Cuál es la moda de: 4, 7, 7, 9, 2?', options: ['7', '4', '9', '6'], answer: '7' },
    { prompt: 'Al lanzar un dado normal, ¿probabilidad de sacar un número par?', options: ['3/6 (50%)', '1/6', '2/6', '4/6'], answer: '3/6 (50%)' },
    { prompt: '¿Cuál es la mediana de: 3, 5, 11?', options: ['5', '3', '11', '6'], answer: '5' }
  ],
  TRIG_2: [
    { prompt: 'Si sen(θ) = 3/5 (ángulo agudo), ¿cuánto vale cos(θ)?', visualHint: 'sen²θ + cos²θ = 1', options: ['4/5', '2/5', '3/4', '5/4'], answer: '4/5' },
    { prompt: 'Por Ley de Senos: a = 8, A = 30° y B = 90°. ¿Cuánto vale b?', visualHint: 'a/sen(A) = b/sen(B)', options: ['16', '8', '4', '24'], answer: '16' },
    { prompt: 'Ley de Cosenos con a = 6, b = 8 y C = 90°. ¿Cuánto mide c?', visualHint: 'c² = a² + b² − 2ab·cos(C)', options: ['10', '14', '100', '12'], answer: '10' },
    { prompt: 'A 15 m de un edificio ves su cima con ángulo de 45°. ¿Cuánto mide su altura?', visualHint: 'h = d · tan(45°)', options: ['15 m', '30 m', '7.5 m', '20 m'], answer: '15 m' }
  ],
  FUNCTIONS: [
    { prompt: 'En y = 3x + 2, ¿cuánto vale y cuando x = 4?', options: ['14', '12', '9', '10'], answer: '14' },
    { prompt: 'En y = 5x − 1, ¿cuál es la pendiente (m)?', options: ['5', '−1', '4', '1'], answer: '5' },
    { prompt: '¿Cuánto vale log₂(8)?', options: ['3', '4', '2', '8'], answer: '3' },
    { prompt: '¿Cuánto vale log₁₀(100)?', options: ['2', '10', '1', '100'], answer: '2' }
  ],
  FINANCE: [
    { prompt: 'Ahorras Bs. 15 cada semana. ¿Cuánto juntas en 6 semanas?', options: ['Bs. 90', 'Bs. 75', 'Bs. 60', 'Bs. 105'], answer: 'Bs. 90' },
    { prompt: 'Oferta A: 2 jugos por Bs. 10. Oferta B: 3 jugos por Bs. 12. ¿Cuál sale más barato por unidad?', options: ['Oferta B (Bs. 4 c/u)', 'Oferta A (Bs. 5 c/u)', 'Valen igual', 'Faltan datos'], answer: 'Oferta B (Bs. 4 c/u)' },
    { prompt: 'Tienes Bs. 50 y gastas Bs. 18 en cuadernos. ¿Cuánto te queda?', options: ['Bs. 32', 'Bs. 28', 'Bs. 38', 'Bs. 22'], answer: 'Bs. 32' },
    { prompt: 'Interés simple: 10% anual sobre Bs. 200 en 1 año genera:', options: ['Bs. 20', 'Bs. 10', 'Bs. 200', 'Bs. 40'], answer: 'Bs. 20' }
  ],
  FIS_MAGNITUDES: [
    { prompt: 'Dos fuerzas opuestas de 15 N (derecha) y 6 N (izquierda) dan resultante:', options: ['9 N', '21 N', '90 N', '6 N'], answer: '9 N' },
    { prompt: 'Dos fuerzas perpendiculares de 3 N y 4 N tienen resultante:', visualHint: 'R = √(3² + 4²)', options: ['5 N', '7 N', '12 N', '1 N'], answer: '5 N' },
    { prompt: 'Fuerza F = 20 N a 60° con la horizontal. ¿Cuánto vale Fx (cos 60° = 0.5)?', visualHint: 'Fx = F · cos(θ)', options: ['10 N', '20 N', '40 N', '5 N'], answer: '10 N' },
    { prompt: '¿Cuál de estas magnitudes es VECTORIAL?', options: ['Fuerza (N)', 'Masa (kg)', 'Temperatura (°C)', 'Tiempo (s)'], answer: 'Fuerza (N)' }
  ],
  FIS_CINEMATICA: [
    { prompt: 'Caminas 50 m al este y regresas 20 m al oeste. ¿Cuál es tu desplazamiento neto?', options: ['30 m', '70 m', '50 m', '0 m'], answer: '30 m' },
    { prompt: 'Convierte 72 km/h a m/s:', visualHint: 'Divide entre 3.6', options: ['20 m/s', '36 m/s', '10 m/s', '259 m/s'], answer: '20 m/s' },
    { prompt: 'En caída libre (g = 10 m/s²), tras 3 s la altura caída es:', visualHint: 'h = ½ g t²', options: ['45 m', '30 m', '90 m', '15 m'], answer: '45 m' },
    { prompt: 'Tiro vertical con v₀ = 30 m/s (g = 10): ¿cuánto tarda en llegar a la cima?', visualHint: 'ts = v₀ / g', options: ['3 s', '6 s', '30 s', '45 s'], answer: '3 s' }
  ],
  FIS_DINAMICA: [
    { prompt: 'Caja de 5 kg (N = 50 N) con rozamiento μ = 0.3. ¿Cuánto vale fr?', visualHint: 'fr = μ · N', options: ['15 N', '1.5 N', '50 N', '30 N'], answer: '15 N' },
    { prompt: 'Fuerza neta de 24 N sobre 4 kg produce aceleración:', visualHint: 'a = F / m', options: ['6 m/s²', '96 m/s²', '20 m/s²', '4 m/s²'], answer: '6 m/s²' },
    { prompt: 'Un motor hace 120 J de trabajo en 4 s. ¿Cuál es su potencia?', visualHint: 'P = W / t', options: ['30 W', '480 W', '124 W', '60 W'], answer: '30 W' },
    { prompt: 'Cae sin fricción desde h = 20 m (g = 10). ¿Con qué rapidez llega abajo?', visualHint: 'v = √(2gh)', options: ['20 m/s', '400 m/s', '10 m/s', '40 m/s'], answer: '20 m/s' }
  ],
  FIS_FLUIDOS_TERMO: [
    { prompt: 'Bloque de 20 g y volumen 4 cm³. ¿Cuál es su densidad?', visualHint: 'ρ = m / V', options: ['5 g/cm³', '80 g/cm³', '16 g/cm³', '0.2 g/cm³'], answer: '5 g/cm³' },
    { prompt: 'Presión en agua (ρ = 1000, g = 10) a 4 m de profundidad:', visualHint: 'P = ρ · g · h', options: ['40 kPa', '4 kPa', '400 kPa', '10 kPa'], answer: '40 kPa' },
    { prompt: 'Convierte 27 °C a escala Kelvin:', visualHint: 'K = °C + 273', options: ['300 K', '246 K', '273 K', '327 K'], answer: '300 K' },
    { prompt: 'Calorías para calentar 100 g de agua (c = 1) en ΔT = 20 °C:', visualHint: 'Q = m · c · ΔT', options: ['2000 cal', '120 cal', '500 cal', '200 cal'], answer: '2000 cal' }
  ],
  FIS_FLUIDOS_ELEC: [
    { prompt: 'Dos cargas se atraen con 20 N. Si duplicas la distancia (2r), la nueva fuerza es:', visualHint: 'F ∝ 1 / r²', options: ['5 N', '10 N', '40 N', '80 N'], answer: '5 N' },
    { prompt: 'Con voltaje V = 12 V y resistencia R = 4 Ω, la corriente es:', visualHint: 'I = V / R', options: ['3 A', '48 A', '8 A', '16 A'], answer: '3 A' },
    { prompt: 'Dos resistencias de 6 Ω y 3 Ω en PARALELO dan Req:', visualHint: '(R₁·R₂)/(R₁+R₂)', options: ['2 Ω', '9 Ω', '18 Ω', '4.5 Ω'], answer: '2 Ω' },
    { prompt: 'Un foco de 220 V y 2 A consume una potencia eléctrica de:', visualHint: 'P = V · I', options: ['440 W', '110 W', '222 W', '880 W'], answer: '440 W' }
  ],
  QUI_ATOMO: [
    { prompt: 'El paso directo de sólido a gas (como el hielo seco) se llama:', options: ['Sublimación', 'Condensación', 'Fusión', 'Solidificación'], answer: 'Sublimación' },
    { prompt: 'Si un átomo tiene Z = 11 y A = 23, ¿cuántos neutrones tiene?', visualHint: 'N = A − Z', options: ['12', '11', '34', '23'], answer: '12' },
    { prompt: 'El enlace entre un Metal (Na) y un No Metal (Cl) en NaCl es:', options: ['Enlace Iónico', 'Enlace Covalente', 'Enlace Metálico', 'Nuclear'], answer: 'Enlace Iónico' },
    { prompt: 'Un átomo neutro que PIERDE electrones se convierte en:', options: ['Catión (+)', 'Anión (−)', 'Neutrón', 'Isótopo'], answer: 'Catión (+)' }
  ],
  QUI_INORGANICA: [
    { prompt: 'En H₂SO₄ (H = +1, O = −2), ¿cuál es el estado de oxidación del Azufre (S)?', options: ['+6', '+4', '+2', '−2'], answer: '+6' },
    { prompt: 'El compuesto NaOH (grupo OH⁻) pertenece a la familia de:', options: ['Hidróxidos', 'Óxidos ácidos', 'Sales neutras', 'Alcanos'], answer: 'Hidróxidos' },
    { prompt: 'Al balancear __H₂ + O₂ → 2H₂O, el coeficiente faltante es:', options: ['2', '1', '3', '4'], answer: '2' },
    { prompt: 'La reacción CaCO₃ → CaO + CO₂ (1 reactivo → 2 productos) es:', options: ['Descomposición', 'Síntesis', 'Neutralización', 'Combustión'], answer: 'Descomposición' }
  ],
  QUI_ESTEQUIOMETRIA: [
    { prompt: 'Masa molar del agua H₂O (H = 1, O = 16):', options: ['18 g/mol', '17 g/mol', '34 g/mol', '16 g/mol'], answer: '18 g/mol' },
    { prompt: '¿Cuántos moles hay en 36 g de H₂O (M = 18 g/mol)?', visualHint: 'n = m / M', options: ['2 mol', '0.5 mol', '18 mol', '54 mol'], answer: '2 mol' },
    { prompt: 'En 2H₂ + O₂ → 2H₂O, con 3 mol de O₂ se producen cuántos mol de H₂O:', options: ['6 mol', '3 mol', '1.5 mol', '4 mol'], answer: '6 mol' },
    { prompt: 'Molaridad de 2 mol disueltos en 0.5 L de solución:', visualHint: 'M = n / V(L)', options: ['4 M', '1 M', '2.5 M', '0.25 M'], answer: '4 M' }
  ],
  QUI_GASES_PH: [
    { prompt: 'Ley de Boyle (T constante): si la presión se duplica, el volumen:', visualHint: 'P₁V₁ = P₂V₂', options: ['Se reduce a la mitad', 'Se duplica', 'Queda igual', 'Se cuadruplica'], answer: 'Se reduce a la mitad' },
    { prompt: 'Si una solución tiene pH = 3, ¿cuánto vale su pOH?', visualHint: 'pH + pOH = 14', options: ['11', '3', '7', '17'], answer: '11' },
    { prompt: 'Al reaccionar Ácido + Base (HCl + NaOH) se obtiene siempre:', options: ['Sal + Agua', 'CO₂ + Agua', 'Solo gas H₂', 'Un óxido'], answer: 'Sal + Agua' },
    { prompt: 'En la ecuación de gases ideales PV = nRT, T siempre va en:', options: ['Kelvin (K)', 'Celsius (°C)', 'Fahrenheit (°F)', 'Atmósferas'], answer: 'Kelvin (K)' }
  ],
  QUI_ORGANICA_PH: [
    { prompt: '¿Cuántos enlaces covalentes forma siempre el átomo de Carbono?', options: ['4 enlaces', '2 enlaces', '6 enlaces', '1 enlace'], answer: '4 enlaces' },
    { prompt: 'Fórmula del alcano Propano (3 carbonos):', visualHint: 'Cn H(2n+2)', options: ['C₃H₈', 'C₃H₆', 'C₃H₄', 'C₄H₁₀'], answer: 'C₃H₈' },
    { prompt: '¿Qué grupo funcional identifica a los ALCOHOLES (etanol)?', options: ['−OH (Hidroxilo)', '−COOH (Carboxilo)', '−NH₂ (Amino)', 'Triple enlace'], answer: '−OH (Hidroxilo)' },
    { prompt: '¿Qué biomolécula está formada por cadenas de aminoácidos?', options: ['Proteínas', 'Carbohidratos', 'Lípidos', 'Sales minerales'], answer: 'Proteínas' }
  ],
  BIO_ECOLOGIA: [
    { prompt: 'Orden creciente correcto de organización biológica:', options: ['Célula → Tejido → Órgano → Sistema', 'Tejido → Célula → Órgano', 'Órgano → Tejido → Célula', 'Sistema → Órgano → Célula'], answer: 'Célula → Tejido → Órgano → Sistema' },
    { prompt: 'En una cadena trófica, las plantas son:', options: ['Productores (autótrofos)', 'Descomponedores', 'Consumidores secundarios', 'Carnívoros'], answer: 'Productores (autótrofos)' },
    { prompt: '¿A qué reino pertenecen los hongos (levaduras, champiñones)?', options: ['Reino Fungi', 'Reino Plantae', 'Reino Monera', 'Reino Animalia'], answer: 'Reino Fungi' },
    { prompt: 'Un conjunto de individuos de la MISMA especie en un lugar forma una:', options: ['Población', 'Comunidad', 'Biosfera', 'Especie abiótica'], answer: 'Población' }
  ],
  BIO_CELULAR: [
    { prompt: '¿Qué diferencia a una célula EUCARIOTA de una PROCARIOTA?', options: ['Tiene núcleo definido por membrana', 'No tiene ADN', 'Solo existe en bacterias', 'No tiene ribosomas'], answer: 'Tiene núcleo definido por membrana' },
    { prompt: '¿Qué organelo celular produce la mayor parte del ATP (energía)?', options: ['Mitocondria', 'Ribosoma', 'Vacuola', 'Lisosoma'], answer: 'Mitocondria' },
    { prompt: '¿Qué organelo fabrica proteínas a partir del ARN?', options: ['Ribosoma', 'Cloroplasto', 'Mitocondria', 'Membrana'], answer: 'Ribosoma' },
    { prompt: 'La Meiosis produce como resultado final:', options: ['4 gametos haploides (n)', '2 células idénticas (2n)', '1 célula diploide', '4 células diploides'], answer: '4 gametos haploides (n)' }
  ],
  BIO_GENETICA: [
    { prompt: 'Una célula somática humana (2n) y un gameto (n) tienen respectivamente:', options: ['46 y 23 cromosomas', '23 y 46 cromosomas', '46 y 46 cromosomas', '92 y 46 cromosomas'], answer: '46 y 23 cromosomas' },
    { prompt: 'En un cruce Aa × Aa, ¿qué porcentaje es homocigoto recesivo (aa)?', options: ['25%', '50%', '75%', '0%'], answer: '25%' },
    { prompt: 'Al transcribir ADN a ARN, la base Adenina (A) se empareja con:', visualHint: 'En ARN no hay Timina', options: ['Uracilo (U)', 'Timina (T)', 'Citosina (C)', 'Guanina (G)'], answer: 'Uracilo (U)' },
    { prompt: '¿Qué grupo sanguíneo es ejemplo clásico de codominancia?', options: ['Grupo AB', 'Grupo O', 'Solo Rh−', 'Ninguno'], answer: 'Grupo AB' }
  ],
  BIO_ANATOMIA: [
    { prompt: '¿Cuál es el hueso más largo del cuerpo humano?', options: ['Fémur', 'Húmero', 'Esternón', 'Radio'], answer: 'Fémur' },
    { prompt: '¿Dónde ocurre el intercambio gaseoso (O₂ / CO₂) en los pulmones?', options: ['Alvéolos', 'Tráquea', 'Esófago', 'Arterias'], answer: 'Alvéolos' },
    { prompt: '¿Cuál es la unidad funcional filtradora del riñón?', options: ['Nefrona', 'Neurona', 'Alvéolo', 'Ventrículo'], answer: 'Nefrona' },
    { prompt: '¿Qué hormona produce el páncreas para bajar la glucosa en sangre?', options: ['Insulina', 'Hemoglobina', 'Adrenalina', 'Melatonina'], answer: 'Insulina' }
  ],
  LENG_ORTOGRAFIA: [
    { prompt: '¿Cuál palabra está escrita correctamente?', options: ['examen', 'exámen', 'jovenes', 'arbol'], answer: 'examen' },
    { prompt: 'Completa: "_____ en la mesa _____ dos libros."', options: ['Ahí / hay', 'Hay / ahí', 'Ay / hay', 'Ahí / ay'], answer: 'Ahí / hay' },
    { prompt: 'Completa: "_____ cuaderno es azul, pero _____ no viniste."', options: ['Tu / tú', 'Tú / tu', 'Tu / tu', 'Tú / tú'], answer: 'Tu / tú' },
    { prompt: '¿Cuál palabra está bien escrita con C/S?', options: ['decisión', 'desición', 'decición', 'desisión'], answer: 'decisión' }
  ],
  LENG_CONECTORES: [
    { prompt: 'Conector de contraste: "Era difícil; _____, lo logró."', options: ['sin embargo', 'por lo tanto', 'debido a que', 'asimismo'], answer: 'sin embargo' },
    { prompt: 'MÉDICO es a HOSPITAL como DOCENTE es a:', options: ['ESCUELA', 'PIZARRA', 'ALUMNO', 'LIBRO'], answer: 'ESCUELA' },
    { prompt: 'Sinónimo preciso de EFÍMERO:', options: ['Pasajero', 'Eterno', 'Constante', 'Gigantesco'], answer: 'Pasajero' },
    { prompt: 'Conector de consecuencia: "Practicó a diario; _____, aprobó."', options: ['en consecuencia', 'no obstante', 'aunque', 'puesto que'], answer: 'en consecuencia' }
  ],
  ENG_A1: [
    { prompt: 'Complete: "I _____ 15 years old."', options: ['am', 'have', 'is', 'are'], answer: 'am' },
    { prompt: 'Complete: "She _____ math every day."', options: ['studies', 'study', 'studys', 'studying'], answer: 'studies' },
    { prompt: 'Complete: "_____ your brother like soccer?"', options: ['Does', 'Do', 'Is', 'Are'], answer: 'Does' },
    { prompt: 'What does "LIBRARY" mean in Spanish?', options: ['Biblioteca', 'Librería', 'Cuaderno', 'Laboratorio'], answer: 'Biblioteca' }
  ],
  ENG_A2: [
    { prompt: 'Past Simple: "Yesterday, we _____ to the park."', options: ['went', 'goed', 'go', 'gone'], answer: 'went' },
    { prompt: 'Negative Past: "She didn\'t _____ the answer."', options: ['know', 'knew', 'knows', 'known'], answer: 'know' },
    { prompt: 'Preposition: "The exam starts _____ 8:00 AM."', options: ['at', 'on', 'in', 'to'], answer: 'at' },
    { prompt: 'Preposition: "We have class _____ Monday."', options: ['on', 'in', 'at', 'the'], answer: 'on' }
  ],
  ENG_B1: [
    { prompt: 'Advice: "You look tired. You _____ sleep more."', options: ['should', 'should to', 'must to', 'cans'], answer: 'should' },
    { prompt: 'Prohibition: "You _____ use your phone in the exam."', options: ["mustn't", "don't must", 'no must', 'must not to'], answer: "mustn't" },
    { prompt: 'False friend: "Actually" means:', options: ['En realidad', 'Actualmente', 'Activamente', 'Accidentalmente'], answer: 'En realidad' },
    { prompt: 'False friend: "Bookstore" means:', options: ['Librería (tienda)', 'Biblioteca', 'Farmacia', 'Oficina'], answer: 'Librería (tienda)' }
  ],
  HEB_ALEFBET: [
    { prompt: '¿Qué sonido tiene la letra שׁ (con punto a la derecha)?', options: ['Shin ("Sh")', 'Sin ("S")', 'Mem ("M")', 'Lamed ("L")'], answer: 'Shin ("Sh")' },
    { prompt: '¿Cuál es la forma Sofit (final) de Mem (מ) en שָׁלוֹם?', options: ['ם (cuadrada)', 'ס (redonda)', 'ן (larga)', 'ך (Kaf)'], answer: 'ם (cuadrada)' },
    { prompt: '¿Cómo se distingue ה (He) de ח (Jet)?', options: ['ה está abierta arriba a la izquierda', 'ח está abierta arriba', 'ה tiene pie abajo', 'Son idénticas'], answer: 'ה está abierta arriba a la izquierda' },
    { prompt: '¿Cuál es la letra más alta del Alef-Bet?', options: ['ל (Lamed = L)', 'י (Yod = Y)', 'א (Alef)', 'ת (Tav)'], answer: 'ל (Lamed = L)' }
  ],
  HEB_NIQQUD: [
    { prompt: '¿Qué sonido producen Kamatz (אָ) y Pataj (אַ) debajo?', options: ['Sonido "A"', 'Sonido "E"', 'Sonido "I"', 'Sonido "O"'], answer: 'Sonido "A"' },
    { prompt: '¿Cómo suena בּ (con Dagesh adentro) vs ב (sin punto)?', options: ['בּ = B fuerte / ב = V suave', 'בּ = V / ב = B', 'Indica vocal O', 'No cambia'], answer: 'בּ = B fuerte / ב = V suave' },
    { prompt: '¿Qué significa la palabra שָׁלוֹם (Shalom)?', options: ['Paz / Hola / Adiós', 'Verdad', 'Agua', 'Luz'], answer: 'Paz / Hola / Adiós' },
    { prompt: '¿Qué significa אֱמֶת (Emet)?', options: ['Verdad', 'Pausa', 'Fuego', 'Mañana'], answer: 'Verdad' }
  ],
  HEB_VOCAB: [
    { prompt: '¿Qué significa בֹּקֶר טוֹב (Boker Tov)?', options: ['Buenos días', 'Buenas noches', 'Muchas gracias', 'Hasta pronto'], answer: 'Buenos días' },
    { prompt: '¿Qué prefijo significa "el / la" (ej. הַסֵּפֶר)?', options: ['הַ־ (Ha-)', 'וְ־ (Ve-)', 'בְּ־ (Be-)', 'לְ־ (Le-)'], answer: 'הַ־ (Ha-)' },
    { prompt: '¿Qué significa el prefijo בְּ־ en בְּבַיִת (be-bayit)?', options: ['En una casa', 'Y una casa', 'Para una casa', 'Desde una casa'], answer: 'En una casa' },
    { prompt: '¿Cómo se dice "Muchas gracias" en Hebreo Moderno?', options: ['תּוֹדָה רַבָּה (Todá Rabá)', 'בְּבַקָּשָׁה (Bevakashá)', 'סְלִיחָה (Slijá)', 'לַיְלָה טוֹב (Laila Tov)'], answer: 'תּוֹדָה רַבָּה (Todá Rabá)' }
  ],
  PARASHA_TORA: [
    { prompt: '¿Qué significa el grito de ánimo hebreo ¡Jazak Ve’ematz!?', options: ['¡Esfuérzate y sé valiente!', 'Buenas noches', 'Hasta mañana', 'Muchas gracias'], answer: '¡Esfuérzate y sé valiente!' },
    { prompt: '¿Cuántas Aliyot (lecturas diarias) tiene cada Parashá semanal?', options: ['7 Aliyot', '3 Aliyot', '12 Aliyot', '5 Aliyot'], answer: '7 Aliyot' },
    { prompt: '¿Qué es la Haftará que acompaña cada Parashá?', options: ['Una lectura de los Profetas', 'Un diccionario de hebreo', 'Un canto moderno', 'Un mapa antiguo'], answer: 'Una lectura de los Profetas' },
    { prompt: '¿A quién apunta la Escritura entera (Torá, Profetas y Brit Hadashá)?', options: ['A Yeshúa HaMashíaj', 'Solo a reyes antiguos', 'Solo a la geografía', 'A nada especial'], answer: 'A Yeshúa HaMashíaj' }
  ]
};

const METRIC_CHALLENGES: ReadonlyArray<QuickChallenge> = [
  { prompt: 'Convierte 3 km a metros (bajas 3 escalones × 1000)', visualHint: 'km → hm → dam → m', options: ['3000 m', '300 m', '30 m', '0.003 m'], answer: '3000 m' },
  { prompt: 'Convierte 250 cm a metros (subes 2 escalones ÷ 100)', visualHint: 'm ← dm ← cm', options: ['2.5 m', '25 m', '0.25 m', '2500 m'], answer: '2.5 m' },
  { prompt: 'Convierte 4.5 kg a gramos (bajas 3 escalones × 1000)', visualHint: 'kg → hg → dag → g', options: ['4500 g', '450 g', '45 g', '0.45 g'], answer: '4500 g' },
  { prompt: 'Convierte 1200 mL a litros (subes 3 escalones ÷ 1000)', visualHint: 'L ← dL ← cL ← mL', options: ['1.2 L', '12 L', '0.12 L', '120 L'], answer: '1.2 L' }
];

const BALANCE_CHALLENGES: ReadonlyArray<{
  readonly eq: string;
  readonly leftPan: string;
  readonly rightPan: string;
  readonly options: ReadonlyArray<string>;
  readonly answer: string;
}> = [
  { eq: 'x + 5 = 12', leftPan: 'x + 5', rightPan: '12', options: ['x = 7', 'x = 17', 'x = 6', 'x = 5'], answer: 'x = 7' },
  { eq: '2x = 14', leftPan: '2x', rightPan: '14', options: ['x = 7', 'x = 12', 'x = 28', 'x = 6'], answer: 'x = 7' },
  { eq: '3x + 1 = 10', leftPan: '3x + 1', rightPan: '10', options: ['x = 3', 'x = 4', 'x = 9', 'x = 2'], answer: 'x = 3' },
  { eq: '2x − 4 = 8', leftPan: '2x − 4', rightPan: '8', options: ['x = 6', 'x = 2', 'x = 4', 'x = 12'], answer: 'x = 6' }
];

const GEOM_CHALLENGES: ReadonlyArray<QuickChallenge> = [
  { prompt: 'Área de un rectángulo de base 8 cm y altura 5 cm', visualHint: 'A = b × h', options: ['40 cm²', '26 cm²', '13 cm²', '20 cm²'], answer: '40 cm²' },
  { prompt: 'Área de un triángulo de base 10 cm y altura 6 cm', visualHint: 'A = (b × h) / 2', options: ['30 cm²', '60 cm²', '16 cm²', '20 cm²'], answer: '30 cm²' },
  { prompt: 'Triángulo rectángulo con catetos 3 cm y 4 cm: ¿cuánto mide la hipotenusa?', visualHint: 'a² + b² = c²', options: ['5 cm', '7 cm', '25 cm', '6 cm'], answer: '5 cm' },
  { prompt: 'Dos ángulos suplementarios sobre una recta: si uno mide 125°, ¿cuánto mide el otro?', visualHint: 'α + β = 180°', options: ['55°', '65°', '35°', '90°'], answer: '55°' }
];

const GEOM_3D_CHALLENGES: ReadonlyArray<QuickChallenge> = [
  { prompt: 'Volumen de un cubo de arista 3 cm', visualHint: 'V = a³', options: ['27 cm³', '9 cm³', '18 cm³', '54 cm³'], answer: '27 cm³' },
  { prompt: 'Volumen de un cilindro con radio r = 3 cm y altura h = 5 cm', visualHint: 'V = π r² h', options: ['45π cm³', '15π cm³', '30π cm³', '90π cm³'], answer: '45π cm³' },
  { prompt: 'Volumen de un cono con r = 3 cm y altura h = 4 cm', visualHint: 'V = (1/3) π r² h', options: ['12π cm³', '36π cm³', '24π cm³', '18π cm³'], answer: '12π cm³' },
  { prompt: 'Volumen de una esfera de radio r = 3 cm', visualHint: 'V = (4/3) π r³', options: ['36π cm³', '27π cm³', '18π cm³', '12π cm³'], answer: '36π cm³' }
];

const TRIG_TARGETS = [
  { prompt: 'Toca el ángulo θ donde sen(θ) = 1/2', targetDeg: 30, hint: 'sen(30°) = 0.5' },
  { prompt: 'Toca el ángulo θ donde tan(θ) = 1', targetDeg: 45, hint: 'sen(45°) = cos(45°)' },
  { prompt: 'Toca el ángulo θ donde sen(θ) = 1', targetDeg: 90, hint: 'Punto más alto del círculo' },
  { prompt: 'Toca el ángulo θ donde cos(θ) = 1/2', targetDeg: 60, hint: 'cos(60°) = 0.5' }
] as const;

const FRACTION_TARGETS = [
  { num: 3, den: 5, label: '3/5' },
  { num: 3, den: 4, label: '3/4' },
  { num: 5, den: 8, label: '5/8' },
  { num: 2, den: 6, label: '2/6' }
] as const;

const DECIMAL_TARGETS = [
  { tenths: 3, label: '0.3 (3 décimos)' },
  { tenths: 7, label: '0.7 (7 décimos)' },
  { tenths: 5, label: '0.5 (mitad)' },
  { tenths: 8, label: '0.8 (8 décimos)' }
] as const;

export const CampGameLabMissionModal: React.FC<CampGameLabMissionModalProps> = ({
  topic,
  onOpenStudyTool,
  onClose,
  onCompleted
}) => {
  const [wins, setWins] = useState<number>(0);
  const [roundIdx, setRoundIdx] = useState<number>(0);
  const [feedback, setFeedback] = useState<'IDLE' | 'OK' | 'WRONG'>('IDLE');
  const [isFinished, setIsFinished] = useState<boolean>(false);
  const [paintedCount, setPaintedCount] = useState<number>(0);
  const [selectedAngle, setSelectedAngle] = useState<number>(0);

  const config = topic?.gameLabConfig;
  const targetWins = config?.targetWins ?? 3;

  const sprintItems = useMemo(() => {
    const key = config?.sprintTheme || 'PERCENTAGES';
    return SPRINT_BANKS[key] || SPRINT_BANKS.PERCENTAGES;
  }, [config?.sprintTheme]);

  if (!topic || !config) return null;

  const advanceAfterHit = async (isCorrect: boolean) => {
    if (isCorrect) {
      const nextWins = wins + 1;
      setWins(nextWins);
      setFeedback('OK');
      if (nextWins >= targetWins) {
        await CampsCurriculumService.recordTopicAttempt(topic.id, 100, {
          isSufficiencyBypass: false,
          unlockThresholdPct: 70
        });
        setTimeout(() => {
          setIsFinished(true);
          onCompleted();
        }, 450);
        return;
      }
      setTimeout(() => {
        setRoundIdx(prev => prev + 1);
        setPaintedCount(0);
        setFeedback('IDLE');
      }, 550);
    } else {
      setFeedback('WRONG');
      setTimeout(() => setFeedback('IDLE'), 700);
    }
  };

  const isVerticalEngine =
    config.engine === 'VERTICAL_SUM' ||
    config.engine === 'VERTICAL_SUB' ||
    config.engine === 'VERTICAL_ADD_SUB' ||
    config.engine === 'VERTICAL_MUL' ||
    config.engine === 'VERTICAL_DIV';

  const verticalOp: InlineVerticalOp =
    config.engine === 'VERTICAL_SUM'
      ? 'SUM'
      : config.engine === 'VERTICAL_SUB'
        ? 'SUB'
        : config.engine === 'VERTICAL_ADD_SUB'
          ? roundIdx % 2 === 0
            ? 'SUM'
            : 'SUB'
          : config.engine === 'VERTICAL_MUL'
            ? 'MUL'
            : 'DIV';

  const renderQuickChallengeBody = (item: QuickChallenge) => (
    <div className="space-y-3">
      <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border-2 border-indigo-200/70 dark:border-indigo-800/60 text-center space-y-1">
        {item.visualHint && (
          <span className="inline-block px-2.5 py-0.5 rounded-full bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 text-[11px] font-black font-mono">
            {item.visualHint}
          </span>
        )}
        <p className="text-sm sm:text-base font-black text-slate-900 dark:text-white leading-snug">
          {item.prompt}
        </p>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {item.options.map(opt => (
          <button
            key={opt}
            type="button"
            disabled={feedback !== 'IDLE'}
            onClick={() => advanceAfterHit(opt === item.answer)}
            className="min-h-[46px] px-3 py-2.5 rounded-xl border-2 border-slate-200 dark:border-slate-800 hover:border-indigo-500 bg-white dark:bg-slate-950 text-xs sm:text-sm font-black text-slate-900 dark:text-white active:scale-[0.98] transition-all"
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );

  const modalContent = (
    <div
      className="fixed inset-0 z-[115] bg-slate-950/85 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fadeIn"
      onClick={onClose}
    >
      <div
        onClick={e => e.stopPropagation()}
        className="w-full sm:max-w-xl max-h-[96vh] flex flex-col bg-white dark:bg-slate-900 rounded-t-3xl sm:rounded-3xl border border-indigo-300/40 dark:border-indigo-800 shadow-2xl overflow-hidden"
      >
        {/* Header gamificado morado/índigo */}
        <div className="px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-indigo-500/15 via-violet-500/10 to-amber-500/10 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-indigo-500 text-white flex items-center justify-center shrink-0 shadow-sm">
              <Gamepad2 className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-black uppercase tracking-wider text-indigo-700 dark:text-indigo-300 block">
                🎮 Paso {topic.order} • Laboratorio Gamificado
              </span>
              <h2 className="text-sm sm:text-base font-black text-slate-900 dark:text-white truncate">
                {topic.title}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 flex items-center justify-center shrink-0"
            aria-label="Cerrar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Barra de meta en vivo */}
        {!isFinished && (
          <div className="px-4 py-2 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 space-y-1.5 shrink-0">
            <div className="flex items-center justify-between text-xs font-black">
              <span className="text-slate-600 dark:text-slate-300 truncate pr-2">
                {config.emoji} {config.goalPrompt}
              </span>
              <span className="text-indigo-600 dark:text-indigo-400 shrink-0 inline-flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-amber-500" />
                {wins} / {targetWins}
              </span>
            </div>
            {config.observableCriteria && (
              <p className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                🎯 {config.observableCriteria}
              </p>
            )}
            <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-indigo-500 via-violet-500 to-emerald-400 transition-all duration-300"
                style={{ width: `${Math.round((wins / targetWins) * 100)}%` }}
              />
            </div>
          </div>
        )}

        {/* Cuerpo interactivo 1-pantalla */}
        <div className="flex-1 overflow-y-auto p-3.5 sm:p-4 space-y-3">
          {isFinished ? (
            <div className="py-4 text-center space-y-4">
              <div className="w-16 h-16 mx-auto rounded-3xl bg-gradient-to-tr from-indigo-500 to-emerald-400 text-white flex items-center justify-center shadow-lg">
                <Award className="w-9 h-9" />
              </div>
              <div className="space-y-1">
                <div className="text-3xl tracking-widest">⭐⭐⭐</div>
                <h3 className="text-xl font-black text-slate-900 dark:text-white">
                  ¡Laboratorio Dominado! (+100 XP)
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  Completaste los {targetWins} retos interactivos y desbloqueaste el siguiente paso de tu campamento.
                </p>
              </div>
              <JoyfulBiblicalBlessingCard seedKey={topic.id} />
              {onOpenStudyTool && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenStudyTool(config.toolId);
                  }}
                  className="w-full py-2.5 px-4 rounded-xl bg-indigo-500/15 border border-indigo-400/50 text-indigo-700 dark:text-indigo-300 text-xs font-black inline-flex items-center justify-center gap-1.5"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Seguir jugando en el Simulador Completo</span>
                </button>
              )}
            </div>
          ) : (
            <>
              {/* 1. Cuaderno Vertical */}
              {isVerticalEngine && (
                <InlineVerticalMathExercise
                  key={`${topic.id}-${roundIdx}`}
                  op={verticalOp}
                  levelIndex={roundIdx + 1}
                  seedNonce={roundIdx}
                  onResolved={ok => advanceAfterHit(ok)}
                />
              )}

              {/* 2. Pintador de Fracciones */}
              {config.engine === 'FRACTION_PAINTER' && (() => {
                const target = FRACTION_TARGETS[roundIdx % FRACTION_TARGETS.length];
                return (
                  <div className="space-y-3.5 text-center">
                    <div className="p-3 rounded-2xl bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-300/60 dark:border-indigo-800">
                      <span className="text-[10px] font-black uppercase text-indigo-600 dark:text-indigo-300 block">
                        Toca las casillas para pintar la fracción
                      </span>
                      <p className="text-2xl font-black text-slate-900 dark:text-white">
                        Pinta <span className="text-emerald-600 dark:text-emerald-400">{target.label}</span>
                      </p>
                    </div>
                    <div className="flex gap-1.5 justify-center">
                      {Array.from({ length: target.den }).map((_, i) => {
                        const isPainted = i < paintedCount;
                        return (
                          <button
                            key={i}
                            type="button"
                            onClick={() => setPaintedCount(isPainted ? i : i + 1)}
                            className={`flex-1 h-16 rounded-xl border-2 font-black text-sm transition-all ${
                              isPainted
                                ? 'bg-emerald-500 border-emerald-600 text-slate-950 shadow-sm'
                                : 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-500'
                            }`}
                          >
                            1/{target.den}
                          </button>
                        );
                      })}
                    </div>
                    <p className="text-xs font-black text-slate-600 dark:text-slate-300">
                      Pintado: <span className="text-emerald-600 dark:text-emerald-400">{paintedCount}/{target.den}</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => advanceAfterHit(paintedCount === target.num)}
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-black text-sm"
                    >
                      Comprobar Fracción
                    </button>
                  </div>
                );
              })()}

              {/* 3. Pintador de Decimales (barra de 10 décimos) */}
              {config.engine === 'DECIMAL_PAINTER' && (() => {
                const target = DECIMAL_TARGETS[roundIdx % DECIMAL_TARGETS.length];
                return (
                  <div className="space-y-3.5 text-center">
                    <div className="p-3 rounded-2xl bg-sky-50 dark:bg-sky-950/30 border border-sky-300/60 dark:border-sky-800">
                      <span className="text-[10px] font-black uppercase text-sky-600 dark:text-sky-300 block">
                        Toca las columnas (cada una vale 0.1)
                      </span>
                      <p className="text-xl font-black text-slate-900 dark:text-white">
                        Pinta <span className="text-sky-600 dark:text-sky-400">{target.label}</span>
                      </p>
                    </div>
                    <div className="grid grid-cols-10 gap-1">
                      {Array.from({ length: 10 }).map((_, i) => {
                        const isPainted = i < paintedCount;
                        return (
                          <button
                            key={i}
                            type="button"
                            onClick={() => setPaintedCount(isPainted ? i : i + 1)}
                            className={`h-16 rounded-lg border-2 transition-all ${
                              isPainted
                                ? 'bg-sky-500 border-sky-600 shadow-sm'
                                : 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700'
                            }`}
                            aria-label={`Décimo ${i + 1}`}
                          />
                        );
                      })}
                    </div>
                    <p className="text-xs font-black text-slate-600 dark:text-slate-300">
                      Pintado: <span className="text-sky-600 dark:text-sky-400">0.{paintedCount} ({paintedCount * 10}%)</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => advanceAfterHit(paintedCount === target.tenths)}
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-sky-500 to-emerald-400 text-slate-950 font-black text-sm"
                    >
                      Comprobar Decimal
                    </button>
                  </div>
                );
              })()}

              {/* 4. Escalera Métrica */}
              {config.engine === 'METRIC_STAIRS' &&
                renderQuickChallengeBody(METRIC_CHALLENGES[roundIdx % METRIC_CHALLENGES.length])}

              {/* 5. Balanza de Ecuaciones */}
              {config.engine === 'EQUATION_BALANCE' && (() => {
                const item = BALANCE_CHALLENGES[roundIdx % BALANCE_CHALLENGES.length];
                return (
                  <div className="space-y-3">
                    <div className="p-3.5 rounded-2xl bg-amber-50/70 dark:bg-amber-950/25 border-2 border-amber-400/50 text-center space-y-2">
                      <span className="text-[10px] font-black uppercase text-amber-700 dark:text-amber-300 block">
                        ⚖️ Equilibra ambos platillos y despeja x
                      </span>
                      <div className="flex items-center justify-center gap-3">
                        <div className="px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border-2 border-amber-400 font-mono text-lg font-black text-slate-900 dark:text-white">
                          {item.leftPan}
                        </div>
                        <span className="text-xl font-black text-amber-600">=</span>
                        <div className="px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border-2 border-emerald-400 font-mono text-lg font-black text-slate-900 dark:text-white">
                          {item.rightPan}
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {item.options.map(opt => (
                        <button
                          key={opt}
                          type="button"
                          disabled={feedback !== 'IDLE'}
                          onClick={() => advanceAfterHit(opt === item.answer)}
                          className="min-h-[46px] py-2.5 rounded-xl border-2 border-slate-200 dark:border-slate-800 hover:border-amber-500 bg-white dark:bg-slate-950 font-mono text-sm font-black text-slate-900 dark:text-white"
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })()}

              {/* 6. Geometría Visual 2D y 3D */}
              {config.engine === 'GEOMETRY_LAB' &&
                renderQuickChallengeBody(GEOM_CHALLENGES[roundIdx % GEOM_CHALLENGES.length])}
              {config.engine === 'GEOMETRY_3D_LAB' &&
                renderQuickChallengeBody(GEOM_3D_CHALLENGES[roundIdx % GEOM_3D_CHALLENGES.length])}

              {/* 7. Círculo Trigonométrico */}
              {config.engine === 'TRIG_CIRCLE' && (() => {
                const item = TRIG_TARGETS[roundIdx % TRIG_TARGETS.length];
                const rad = (selectedAngle * Math.PI) / 180;
                const px = 110 + 70 * Math.cos(rad);
                const py = 90 - 70 * Math.sin(rad);
                return (
                  <div className="space-y-3 text-center">
                    <div className="p-2.5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-300/60 dark:border-indigo-800">
                      <p className="text-sm font-black text-slate-900 dark:text-white">{item.prompt}</p>
                      <span className="text-[11px] font-bold text-indigo-600 dark:text-indigo-300">
                        Pista: {item.hint}
                      </span>
                    </div>
                    <svg viewBox="0 0 220 180" className="w-44 h-36 mx-auto">
                      <line x1="20" y1="90" x2="200" y2="90" stroke="#94a3b8" strokeWidth="1" />
                      <line x1="110" y1="10" x2="110" y2="170" stroke="#94a3b8" strokeWidth="1" />
                      <circle cx="110" cy="90" r="70" fill="none" stroke="#6366f1" strokeWidth="2" />
                      <line x1="110" y1="90" x2={px} y2={py} stroke="#f59e0b" strokeWidth="3" />
                      <line x1={px} y1="90" x2={px} y2={py} stroke="#10b981" strokeWidth="3.5" />
                      <circle cx={px} cy={py} r="5.5" fill="#f59e0b" />
                    </svg>
                    <div className="grid grid-cols-5 gap-1.5">
                      {[0, 30, 45, 60, 90].map(deg => (
                        <button
                          key={deg}
                          type="button"
                          onClick={() => setSelectedAngle(deg)}
                          className={`py-2 rounded-xl text-xs font-black border-2 ${
                            selectedAngle === deg
                              ? 'bg-indigo-500 text-white border-indigo-500'
                              : 'bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800'
                          }`}
                        >
                          {deg}°
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => advanceAfterHit(selectedAngle === item.targetDeg)}
                      className="w-full py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-emerald-400 text-white font-black text-sm"
                    >
                      Confirmar {selectedAngle}°
                    </button>
                  </div>
                );
              })()}

              {/* 8. Reto Relámpago Temático */}
              {config.engine === 'BLITZ_SPRINT' &&
                renderQuickChallengeBody(sprintItems[roundIdx % sprintItems.length])}

              {/* Feedback instantáneo */}
              {feedback !== 'IDLE' && (
                <div
                  className={`p-2.5 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 animate-fadeIn ${
                    feedback === 'OK'
                      ? 'bg-emerald-500/20 text-emerald-800 dark:text-emerald-200'
                      : 'bg-rose-500/20 text-rose-800 dark:text-rose-200'
                  }`}
                >
                  {feedback === 'OK' ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>¡Exacto! Siguiente reto...</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4" />
                      <span>¡Casi! Intenta otra vez</span>
                    </>
                  )}
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer */}
        <div className="p-2.5 sm:p-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 shrink-0">
          {isFinished ? (
            <button
              type="button"
              onClick={onClose}
              className="w-full py-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-black text-sm"
            >
              Continuar Mi Camino Secuencial →
            </button>
          ) : (
            onOpenStudyTool && (
              <button
                type="button"
                onClick={() => onOpenStudyTool(config.toolId)}
                className="w-full py-2 rounded-xl text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                Abrir simulador libre completo →
              </button>
            )
          )}
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};
