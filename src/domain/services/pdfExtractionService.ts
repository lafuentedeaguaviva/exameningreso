import * as pdfjsLib from 'pdfjs-dist';

// Configurar el worker de PDF.js usando CDN o URL de fallback segura para navegadores
if (typeof window !== 'undefined') {
  try {
    const workerVersion = pdfjsLib.version || '4.0.379';
    pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${workerVersion}/build/pdf.worker.min.mjs`;
  } catch (err) {
    console.warn('No se pudo configurar GlobalWorkerOptions.workerSrc:', err);
  }
}

export interface ExtractedPageItem {
  readonly pageNumber: number;
  readonly text: string;
}

export interface PdfExtractionResult {
  readonly fileName: string;
  readonly numPages: number;
  readonly pages: ReadonlyArray<ExtractedPageItem>;
  readonly fullText: string;
  readonly previewSnippet: string;
  readonly wordCount: number;
}

export class PdfExtractionService {
  /**
   * Extrae el texto de un archivo PDF subido por el usuario en el navegador.
   * Soporta extracción parcial (rango de páginas) para PDFs extensos.
   */
  public static async extractTextFromPdf(
    file: File,
    options?: {
      readonly startPage?: number;
      readonly maxPages?: number;
      readonly onProgress?: (current: number, total: number) => void;
    }
  ): Promise<PdfExtractionResult> {
    const arrayBuffer = await file.arrayBuffer();
    const loadingTask = pdfjsLib.getDocument({
      data: new Uint8Array(arrayBuffer),
      useWorkerFetch: false,
      useSystemFonts: true
    });

    const pdfDocument = await loadingTask.promise;
    const totalPages = pdfDocument.numPages;

    const start = Math.max(1, options?.startPage || 1);
    const max = options?.maxPages ? Math.min(totalPages, start + options.maxPages - 1) : totalPages;

    const pagesResult: ExtractedPageItem[] = [];
    let combinedText = '';

    for (let pageNum = start; pageNum <= max; pageNum++) {
      try {
        const page = await pdfDocument.getPage(pageNum);
        const textContent = await page.getTextContent();
        const pageStrings = textContent.items
          .map((item: any) => (typeof item?.str === 'string' ? item.str : ''))
          .filter(Boolean);

        const pageText = pageStrings.join(' ').replace(/\s+/g, ' ').trim();
        pagesResult.push({
          pageNumber: pageNum,
          text: pageText
        });
        combinedText += `\n--- [PÁGINA ${pageNum}] ---\n${pageText}\n`;

        if (options?.onProgress) {
          options.onProgress(pageNum - start + 1, max - start + 1);
        }
      } catch (pageErr) {
        console.warn(`Error al extraer la página ${pageNum}:`, pageErr);
      }
    }

    const cleanCombined = combinedText.trim();
    const words = cleanCombined ? cleanCombined.split(/\s+/).length : 0;
    const preview = cleanCombined.slice(0, 800);

    return {
      fileName: file.name,
      numPages: totalPages,
      pages: pagesResult,
      fullText: cleanCombined,
      previewSnippet: preview,
      wordCount: words
    };
  }
}
