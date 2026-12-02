export interface PackageFileEntry {
  readonly name: string;
  readonly content: string;
}

export interface FolderExportResult {
  readonly mode: 'DIRECTORY' | 'ZIP' | 'CANCELLED';
  readonly message: string;
}

// Tabla CRC32 precalculada para empaquetado ZIP estándar sin librerías externas
const CRC32_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let j = 0; j < 8; j++) {
      c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function computeCrc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    crc = CRC32_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

/**
 * Construye un archivo .zip válido (método STORE) que contiene una carpeta real `<folderName>/`
 * con todos los archivos adentro, sin dependencias externas.
 */
function buildZipBlobWithFolder(folderName: string, files: ReadonlyArray<PackageFileEntry>): Blob {
  const encoder = new TextEncoder();
  const safeFolder = folderName.replace(/[\\/:*?"<>|]+/g, '_');

  const localParts: Uint8Array[] = [];
  const centralParts: Uint8Array[] = [];
  let offset = 0;

  const now = new Date();
  const dosTime =
    ((now.getHours() & 0x1f) << 11) |
    ((now.getMinutes() & 0x3f) << 5) |
    ((now.getSeconds() >> 1) & 0x1f);
  const dosDate =
    (((Math.max(1980, now.getFullYear()) - 1980) & 0x7f) << 9) |
    (((now.getMonth() + 1) & 0x0f) << 5) |
    (now.getDate() & 0x1f);

  files.forEach(file => {
    const entryPath = `${safeFolder}/${file.name}`;
    const nameBytes = encoder.encode(entryPath);
    const dataBytes = encoder.encode(file.content);
    const crc = computeCrc32(dataBytes);
    const size = dataBytes.length;

    // Local File Header (30 bytes + name)
    const localHeader = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(localHeader.buffer);
    lv.setUint32(0, 0x04034b50, true); // signature
    lv.setUint16(4, 20, true);         // version needed
    lv.setUint16(6, 0x0800, true);     // UTF-8 flag
    lv.setUint16(8, 0, true);          // compression: STORE
    lv.setUint16(10, dosTime, true);
    lv.setUint16(12, dosDate, true);
    lv.setUint32(14, crc, true);
    lv.setUint32(18, size, true);
    lv.setUint32(22, size, true);
    lv.setUint16(26, nameBytes.length, true);
    lv.setUint16(28, 0, true);
    localHeader.set(nameBytes, 30);

    localParts.push(localHeader, dataBytes);

    // Central Directory Header (46 bytes + name)
    const centralHeader = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(centralHeader.buffer);
    cv.setUint32(0, 0x02014b50, true); // signature
    cv.setUint16(4, 20, true);         // version made by
    cv.setUint16(6, 20, true);         // version needed
    cv.setUint16(8, 0x0800, true);     // UTF-8 flag
    cv.setUint16(10, 0, true);         // STORE
    cv.setUint16(12, dosTime, true);
    cv.setUint16(14, dosDate, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, size, true);
    cv.setUint32(24, size, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint16(30, 0, true);
    cv.setUint16(32, 0, true);
    cv.setUint16(34, 0, true);
    cv.setUint16(36, 0, true);
    cv.setUint32(38, 0, true);
    cv.setUint32(42, offset, true);
    centralHeader.set(nameBytes, 46);

    centralParts.push(centralHeader);
    offset += localHeader.length + dataBytes.length;
  });

  const centralSize = centralParts.reduce((acc, part) => acc + part.length, 0);
  const endRecord = new Uint8Array(22);
  const ev = new DataView(endRecord.buffer);
  ev.setUint32(0, 0x06054b50, true); // EOCD signature
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, files.length, true);
  ev.setUint16(10, files.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);
  ev.setUint16(20, 0, true);

  return new Blob([...localParts, ...centralParts, endRecord] as BlobPart[], {
    type: 'application/zip'
  });
}

export class FolderPackageExporter {
  /**
   * Guarda los archivos dentro de una CARPETA FÍSICA REAL en disco usando
   * File System Access API (Chrome/Edge). Si el navegador no lo soporta,
   * descarga un paquete .zip con la carpeta estructurada adentro.
   */
  public static async exportToRealFolderOrZip(params: {
    folderName: string;
    files: ReadonlyArray<PackageFileEntry>;
    preferZipOnly?: boolean;
  }): Promise<FolderExportResult> {
    const safeFolder = params.folderName.replace(/[\\/:*?"<>|]+/g, '_');

    // 1. Intentar crear la carpeta física real con File System Access API (Chrome / Edge)
    const win = typeof window !== 'undefined' ? (window as any) : null;
    if (!params.preferZipOnly && win && typeof win.showDirectoryPicker === 'function') {
      try {
        const parentDirHandle = await win.showDirectoryPicker({
          mode: 'readwrite'
        });
        const subDirHandle = await parentDirHandle.getDirectoryHandle(safeFolder, {
          create: true
        });

        for (const file of params.files) {
          const fileHandle = await subDirHandle.getFileHandle(file.name, { create: true });
          const writable = await fileHandle.createWritable();
          await writable.write(file.content);
          await writable.close();
        }

        return {
          mode: 'DIRECTORY',
          message: `✓ Carpeta real "${safeFolder}/" creada con ${params.files.length} archivos dentro de "${parentDirHandle.name}".`
        };
      } catch (err: any) {
        if (err?.name === 'AbortError') {
          return {
            mode: 'CANCELLED',
            message: 'Selección de carpeta cancelada.'
          };
        }
        // Si falló por permisos o contexto, caer elegantemente a ZIP con carpeta real
      }
    }

    // 2. Fallback universal: descargar un .ZIP real conteniendo la carpeta `<safeFolder>/`
    const zipBlob = buildZipBlobWithFolder(safeFolder, params.files);
    const url = URL.createObjectURL(zipBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${safeFolder}.zip`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    return {
      mode: 'ZIP',
      message: `✓ Paquete ZIP descargado: "${safeFolder}.zip" (contiene la carpeta "${safeFolder}/" con los ${params.files.length} archivos).`
    };
  }
}
