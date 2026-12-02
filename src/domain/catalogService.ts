import { BolivianInstitution, BolivianDepartment, InstitutionCategory } from '../types/admissions';
import { BOLIVIAN_INSTITUTIONS_CATALOG } from '../data/catalog';

export interface CatalogFilterCriteria {
  readonly department?: BolivianDepartment;
  readonly category?: InstitutionCategory;
  readonly searchKeyword?: string;
}

export class CatalogService {
  private readonly institutions: ReadonlyArray<BolivianInstitution>;

  constructor(institutions: ReadonlyArray<BolivianInstitution> = BOLIVIAN_INSTITUTIONS_CATALOG) {
    this.institutions = institutions;
  }

  public getAll(): ReadonlyArray<BolivianInstitution> {
    return this.institutions;
  }

  public getById(id: string): BolivianInstitution | undefined {
    return this.institutions.find(item => item.id === id);
  }

  public filter(criteria: CatalogFilterCriteria): ReadonlyArray<BolivianInstitution> {
    return this.institutions.filter(inst => {
      if (criteria.department && criteria.department !== 'NACIONAL') {
        if (inst.department !== criteria.department && inst.department !== 'NACIONAL') {
          return false;
        }
      }

      if (criteria.category && inst.category !== criteria.category) {
        return false;
      }

      if (criteria.searchKeyword && criteria.searchKeyword.trim() !== '') {
        const query = criteria.searchKeyword.toLowerCase().trim();
        const matchesAcronym = inst.acronym.toLowerCase().includes(query);
        const matchesName = inst.fullName.toLowerCase().includes(query);
        const matchesCity = inst.headquartersCity.toLowerCase().includes(query);
        const matchesCareers = inst.careers.some(c => 
          c.careerName.toLowerCase().includes(query) || c.facultyName.toLowerCase().includes(query)
        );

        if (!matchesAcronym && !matchesName && !matchesCity && !matchesCareers) {
          return false;
        }
      }

      return true;
    });
  }

  public getStatsSummary() {
    const totalInstitutions = this.institutions.length;
    const totalCareersMapped = this.institutions.reduce((acc, curr) => acc + curr.careers.length, 0);
    const extremeCareers = this.institutions.flatMap(i => i.careers).filter(c => c.admissionDifficulty === 'EXTREMA').length;

    return {
      totalInstitutions,
      totalCareersMapped,
      extremeCareers,
      departmentsCovered: 9
    };
  }
}

export const defaultCatalogService = new CatalogService();
