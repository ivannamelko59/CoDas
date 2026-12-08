export interface Project {
  titleUk: string;
  titleEn: string;
  grantNumber: string;
  funder: string;
  program: string;
  startDate: string;
  endDate: string;
  abstractUk: string;
  abstractEn: string;
}

export interface Publication {
  title: string;
  authors: string[];
  venue: string;
  year: number;
  doi: string;
  type: string;
  indexing: string;
  fileUrl?: string;
}

export interface WorkPackage {
  code: string;
  title: string;
  leadId: string;
  startMonth: number;
  endMonth: number;
}

export interface Profile {
  userId: string;
  email: string;
  role: 'admin' | 'lead' | 'executor';
}
