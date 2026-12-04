/**
 * Dataset inmutable de elementos químicos clave para exámenes de ingreso en Bolivia
 * (UMSA, UMSS, UAGRM, UTO, USFX, ESFM, ANAPOL, COLMIL).
 * Incluye masa atómica redondeada estándar de examen (g/mol), valencias comunes y capas de Bohr.
 */

export type ElementCategory =
  | 'NO_METAL'
  | 'GAS_NOBLE'
  | 'METAL_ALCALINO'
  | 'METAL_ALCALINOTERREO'
  | 'METALOIDE'
  | 'HALOGENO'
  | 'METAL_TRANSICION'
  | 'OTRO_METAL';

export interface ChemicalElementData {
  readonly atomicNumber: number;
  readonly symbol: string;
  readonly name: string;
  readonly examAtomicMass: number;
  readonly category: ElementCategory;
  readonly valences: string;
  readonly shells: ReadonlyArray<number>;
  readonly electronConfig: string;
  readonly group: number;
  readonly period: number;
}

export const PERIODIC_ELEMENTS_EXAM: ReadonlyArray<ChemicalElementData> = [
  { atomicNumber: 1, symbol: 'H', name: 'Hidrógeno', examAtomicMass: 1, category: 'NO_METAL', valences: '+1, -1', shells: [1], electronConfig: '1s^1', group: 1, period: 1 },
  { atomicNumber: 2, symbol: 'He', name: 'Helio', examAtomicMass: 4, category: 'GAS_NOBLE', valences: '0', shells: [2], electronConfig: '1s^2', group: 18, period: 1 },
  { atomicNumber: 3, symbol: 'Li', name: 'Litio', examAtomicMass: 7, category: 'METAL_ALCALINO', valences: '+1', shells: [2, 1], electronConfig: '1s^2 2s^1', group: 1, period: 2 },
  { atomicNumber: 4, symbol: 'Be', name: 'Berilio', examAtomicMass: 9, category: 'METAL_ALCALINOTERREO', valences: '+2', shells: [2, 2], electronConfig: '1s^2 2s^2', group: 2, period: 2 },
  { atomicNumber: 5, symbol: 'B', name: 'Boro', examAtomicMass: 11, category: 'METALOIDE', valences: '+3', shells: [2, 3], electronConfig: '1s^2 2s^2 2p^1', group: 13, period: 2 },
  { atomicNumber: 6, symbol: 'C', name: 'Carbono', examAtomicMass: 12, category: 'NO_METAL', valences: '+2, +4, -4', shells: [2, 4], electronConfig: '1s^2 2s^2 2p^2', group: 14, period: 2 },
  { atomicNumber: 7, symbol: 'N', name: 'Nitrógeno', examAtomicMass: 14, category: 'NO_METAL', valences: '-3, +3, +5', shells: [2, 5], electronConfig: '1s^2 2s^2 2p^3', group: 15, period: 2 },
  { atomicNumber: 8, symbol: 'O', name: 'Oxígeno', examAtomicMass: 16, category: 'NO_METAL', valences: '-2', shells: [2, 6], electronConfig: '1s^2 2s^2 2p^4', group: 16, period: 2 },
  { atomicNumber: 9, symbol: 'F', name: 'Flúor', examAtomicMass: 19, category: 'HALOGENO', valences: '-1', shells: [2, 7], electronConfig: '1s^2 2s^2 2p^5', group: 17, period: 2 },
  { atomicNumber: 10, symbol: 'Ne', name: 'Neón', examAtomicMass: 20, category: 'GAS_NOBLE', valences: '0', shells: [2, 8], electronConfig: '1s^2 2s^2 2p^6', group: 18, period: 2 },
  { atomicNumber: 11, symbol: 'Na', name: 'Sodio', examAtomicMass: 23, category: 'METAL_ALCALINO', valences: '+1', shells: [2, 8, 1], electronConfig: '[Ne] 3s^1', group: 1, period: 3 },
  { atomicNumber: 12, symbol: 'Mg', name: 'Magnesio', examAtomicMass: 24, category: 'METAL_ALCALINOTERREO', valences: '+2', shells: [2, 8, 2], electronConfig: '[Ne] 3s^2', group: 2, period: 3 },
  { atomicNumber: 13, symbol: 'Al', name: 'Aluminio', examAtomicMass: 27, category: 'OTRO_METAL', valences: '+3', shells: [2, 8, 3], electronConfig: '[Ne] 3s^2 3p^1', group: 13, period: 3 },
  { atomicNumber: 14, symbol: 'Si', name: 'Silicio', examAtomicMass: 28, category: 'METALOIDE', valences: '+4, -4', shells: [2, 8, 4], electronConfig: '[Ne] 3s^2 3p^2', group: 14, period: 3 },
  { atomicNumber: 15, symbol: 'P', name: 'Fósforo', examAtomicMass: 31, category: 'NO_METAL', valences: '-3, +3, +5', shells: [2, 8, 5], electronConfig: '[Ne] 3s^2 3p^3', group: 15, period: 3 },
  { atomicNumber: 16, symbol: 'S', name: 'Azufre', examAtomicMass: 32, category: 'NO_METAL', valences: '-2, +4, +6', shells: [2, 8, 6], electronConfig: '[Ne] 3s^2 3p^4', group: 16, period: 3 },
  { atomicNumber: 17, symbol: 'Cl', name: 'Cloro', examAtomicMass: 35.5, category: 'HALOGENO', valences: '-1, +1, +3, +5, +7', shells: [2, 8, 7], electronConfig: '[Ne] 3s^2 3p^5', group: 17, period: 3 },
  { atomicNumber: 18, symbol: 'Ar', name: 'Argón', examAtomicMass: 40, category: 'GAS_NOBLE', valences: '0', shells: [2, 8, 8], electronConfig: '[Ne] 3s^2 3p^6', group: 18, period: 3 },
  { atomicNumber: 19, symbol: 'K', name: 'Potasio', examAtomicMass: 39, category: 'METAL_ALCALINO', valences: '+1', shells: [2, 8, 8, 1], electronConfig: '[Ar] 4s^1', group: 1, period: 4 },
  { atomicNumber: 20, symbol: 'Ca', name: 'Calcio', examAtomicMass: 40, category: 'METAL_ALCALINOTERREO', valences: '+2', shells: [2, 8, 8, 2], electronConfig: '[Ar] 4s^2', group: 2, period: 4 },
  { atomicNumber: 24, symbol: 'Cr', name: 'Cromo', examAtomicMass: 52, category: 'METAL_TRANSICION', valences: '+2, +3, +6', shells: [2, 8, 13, 1], electronConfig: '[Ar] 3d^5 4s^1', group: 6, period: 4 },
  { atomicNumber: 25, symbol: 'Mn', name: 'Manganeso', examAtomicMass: 55, category: 'METAL_TRANSICION', valences: '+2, +3, +4, +6, +7', shells: [2, 8, 13, 2], electronConfig: '[Ar] 3d^5 4s^2', group: 7, period: 4 },
  { atomicNumber: 26, symbol: 'Fe', name: 'Hierro', examAtomicMass: 56, category: 'METAL_TRANSICION', valences: '+2, +3', shells: [2, 8, 14, 2], electronConfig: '[Ar] 3d^6 4s^2', group: 8, period: 4 },
  { atomicNumber: 29, symbol: 'Cu', name: 'Cobre', examAtomicMass: 63.5, category: 'METAL_TRANSICION', valences: '+1, +2', shells: [2, 8, 18, 1], electronConfig: '[Ar] 3d^{10} 4s^1', group: 11, period: 4 },
  { atomicNumber: 30, symbol: 'Zn', name: 'Zinc', examAtomicMass: 65, category: 'METAL_TRANSICION', valences: '+2', shells: [2, 8, 18, 2], electronConfig: '[Ar] 3d^{10} 4s^2', group: 12, period: 4 },
  { atomicNumber: 35, symbol: 'Br', name: 'Bromo', examAtomicMass: 80, category: 'HALOGENO', valences: '-1, +1, +3, +5, +7', shells: [2, 8, 18, 7], electronConfig: '[Ar] 3d^{10} 4s^2 4p^5', group: 17, period: 4 },
  { atomicNumber: 47, symbol: 'Ag', name: 'Plata', examAtomicMass: 108, category: 'METAL_TRANSICION', valences: '+1', shells: [2, 8, 18, 18, 1], electronConfig: '[Kr] 4d^{10} 5s^1', group: 11, period: 5 },
  { atomicNumber: 53, symbol: 'I', name: 'Yodo', examAtomicMass: 127, category: 'HALOGENO', valences: '-1, +1, +3, +5, +7', shells: [2, 8, 18, 18, 7], electronConfig: '[Kr] 4d^{10} 5s^2 5p^5', group: 17, period: 5 },
  { atomicNumber: 56, symbol: 'Ba', name: 'Bario', examAtomicMass: 137, category: 'METAL_ALCALINOTERREO', valences: '+2', shells: [2, 8, 18, 18, 8, 2], electronConfig: '[Xe] 6s^2', group: 2, period: 6 },
  { atomicNumber: 79, symbol: 'Au', name: 'Oro', examAtomicMass: 197, category: 'METAL_TRANSICION', valences: '+1, +3', shells: [2, 8, 18, 32, 18, 1], electronConfig: '[Xe] 4f^{14} 5d^{10} 6s^1', group: 11, period: 6 },
  { atomicNumber: 80, symbol: 'Hg', name: 'Mercurio', examAtomicMass: 201, category: 'METAL_TRANSICION', valences: '+1, +2', shells: [2, 8, 18, 32, 18, 2], electronConfig: '[Xe] 4f^{14} 5d^{10} 6s^2', group: 12, period: 6 },
  { atomicNumber: 82, symbol: 'Pb', name: 'Plomo', examAtomicMass: 207, category: 'OTRO_METAL', valences: '+2, +4', shells: [2, 8, 18, 32, 18, 4], electronConfig: '[Xe] 4f^{14} 5d^{10} 6s^2 6p^2', group: 14, period: 6 }
];

const ELEMENTS_BY_SYMBOL = new Map<string, ChemicalElementData>(
  PERIODIC_ELEMENTS_EXAM.map(el => [el.symbol, el])
);

export function getElementBySymbol(symbol: string): ChemicalElementData | undefined {
  return ELEMENTS_BY_SYMBOL.get(symbol);
}
