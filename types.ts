export type UserRole = 'Administrador' | 'Auditor' | 'Contador';

export interface User {
  username: string;
  role: UserRole;
}

export interface DataRow {
  [key: string]: any;
}

export interface AnalysisResult {
  processedData: DataRow[];
  metrics: {
    total: number;
    anomalies: number;
    percentage: number;
  };
  contamination: number;
  selectedColumns: string[];
  timestamp: string;
}

export type Page = 'Inicio' | 'Cargar archivo' | 'Análisis' | 'Dashboard' | 'Reportes' | 'Administración';
