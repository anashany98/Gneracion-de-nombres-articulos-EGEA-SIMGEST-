export interface SkuItem {
  code: string;
  description: string;
  family: string;
}

export interface GenerationState {
  isLoading: boolean;
  error: string | null;
  items: SkuItem[];
  rawCsv: string;
}

export enum FamilyCode {
  CNSM = "CNSM",
  HRRJ = "HRRJ",
  RIBA = "RIBA",
  MADR = "MADR",
  HERR = "HERR",
  ESBT = "ESBT",
  FUND = "FUND",
  CDRT = "CDRT",
  SOMB = "SOMB",
  LNCR = "LNCR",
  CORT = "CORT",
  ESTR = "ESTR",
  MNTL = "MNTL",
  MO = "MO"
}