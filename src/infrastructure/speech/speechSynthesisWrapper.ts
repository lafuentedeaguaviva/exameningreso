/**
 * Wrapper agnóstico para síntesis de voz en español boliviano / latinoamericano.
 * Aísla la API nativa del navegador (window.speechSynthesis), limpia expresiones LaTeX
 * para lectura hablada natural y fragmenta textos largos para evitar el corte de 15s en Chromium.
 */

export type SpeechStateListener = (activeUtteranceKey: string | null) => void;

const PREFERRED_SPANISH_LOCALES: ReadonlyArray<string> = [
  'es-BO',
  'es-419',
  'es-PE',
  'es-AR',
  'es-CO',
  'es-MX',
  'es-CL',
  'es-ES'
];

const MAX_CHUNK_LENGTH = 200;

class SpeechSynthesisWrapper {
  private activeKey: string | null = null;
  private isCancelled = false;
  private readonly listeners = new Set<SpeechStateListener>();

  public isSupported(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  }

  public getActiveKey(): string | null {
    return this.activeKey;
  }

  public subscribe(listener: SpeechStateListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notifyListeners(): void {
    this.listeners.forEach(listener => listener(this.activeKey));
  }

  public sanitizeLatexForSpeech(rawText: string): string {
    return rawText
      .replace(/\\ce\{([^}]+)\}/g, (_, chem: string) =>
        chem
          .replace(/<=>/g, ' en equilibrio con ')
          .replace(/->/g, ' produce ')
          .replace(/\^\{([^}]+)\}/g, ' con carga $1 ')
          .replace(/([A-Za-z])(\d+)/g, '$1 $2')
      )
      .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '$1 sobre $2')
      .replace(/\\sqrt\{([^}]+)\}/g, 'raíz cuadrada de $1')
      .replace(/\^2\b/g, ' al cuadrado')
      .replace(/\^3\b/g, ' al cubo')
      .replace(/\\cdot|\\times/g, ' por ')
      .replace(/\\leq/g, ' menor o igual que ')
      .replace(/\\geq/g, ' mayor o igual que ')
      .replace(/\\neq/g, ' diferente de ')
      .replace(/\\Delta/g, ' delta ')
      .replace(/\\pi/g, ' pi ')
      .replace(/\\theta/g, ' tita ')
      .replace(/[$\\{}]/g, ' ')
      .replace(/[*_#`~>]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  private splitIntoSpeakableChunks(cleanText: string): ReadonlyArray<string> {
    if (cleanText.length <= MAX_CHUNK_LENGTH) return [cleanText];

    const sentences = cleanText.split(/(?<=[.!?;:])\s+/);
    const chunks: string[] = [];
    let current = '';

    for (const sentence of sentences) {
      if ((current + ' ' + sentence).trim().length <= MAX_CHUNK_LENGTH) {
        current = (current + ' ' + sentence).trim();
      } else {
        if (current) chunks.push(current);
        if (sentence.length <= MAX_CHUNK_LENGTH) {
          current = sentence;
        } else {
          // Si una oración individual supera el límite, cortar por palabras
          const words = sentence.split(' ');
          let sub = '';
          for (const w of words) {
            if ((sub + ' ' + w).trim().length <= MAX_CHUNK_LENGTH) {
              sub = (sub + ' ' + w).trim();
            } else {
              if (sub) chunks.push(sub);
              sub = w;
            }
          }
          current = sub;
        }
      }
    }

    if (current) chunks.push(current);
    return chunks;
  }

  private selectBestSpanishVoice(): SpeechSynthesisVoice | undefined {
    if (!this.isSupported()) return undefined;
    const voices = window.speechSynthesis.getVoices();
    if (voices.length === 0) return undefined;

    for (const locale of PREFERRED_SPANISH_LOCALES) {
      const exact = voices.find(v => v.lang.toLowerCase() === locale.toLowerCase());
      if (exact) return exact;
    }

    return voices.find(v => v.lang.toLowerCase().startsWith('es'));
  }

  public stop(): void {
    if (!this.isSupported()) return;
    this.isCancelled = true;
    window.speechSynthesis.cancel();
    if (this.activeKey !== null) {
      this.activeKey = null;
      this.notifyListeners();
    }
  }

  public toggleSpeak(key: string, textToRead: string): void {
    if (!this.isSupported()) return;

    if (this.activeKey === key) {
      this.stop();
      return;
    }

    this.stop();
    const clean = this.sanitizeLatexForSpeech(textToRead);
    if (!clean) return;

    const chunks = this.splitIntoSpeakableChunks(clean);
    const voice = this.selectBestSpanishVoice();

    this.isCancelled = false;
    this.activeKey = key;
    this.notifyListeners();

    const speakChunkAt = (index: number) => {
      if (this.isCancelled || index >= chunks.length) {
        if (this.activeKey === key) {
          this.activeKey = null;
          this.notifyListeners();
        }
        return;
      }

      const utterance = new SpeechSynthesisUtterance(chunks[index]);
      utterance.lang = voice?.lang || 'es-BO';
      if (voice) utterance.voice = voice;
      utterance.rate = 1.02;
      utterance.pitch = 1.0;

      utterance.onend = () => {
        if (!this.isCancelled && this.activeKey === key) {
          speakChunkAt(index + 1);
        }
      };

      utterance.onerror = () => {
        if (this.activeKey === key) {
          this.activeKey = null;
          this.notifyListeners();
        }
      };

      window.speechSynthesis.speak(utterance);
    };

    speakChunkAt(0);
  }
}

export const speechSynthesisWrapper = new SpeechSynthesisWrapper();
