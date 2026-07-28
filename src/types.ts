export type CellType = 'hewan' | 'tumbuhan';

export type SolutionType = 'hipotonik' | 'isotonik' | 'hipertonik';

export interface ExperimentRecord {
  id: string;
  timestamp: string;
  cellType: CellType;
  concentration: number; // in %
  soluteType: string;
  temperature: number; // in °C
  solutionState: SolutionType;
  cellStatusName: string;
  volumePercent: number;
  observationNote: string;
}

export interface StudentInfo {
  fullName: string;
  studentClass: string;
  absentNumber: string;
  schoolName: string;
  date: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface OrganelleInfo {
  id: string;
  name: string;
  function: string;
  presentInAnimal: boolean;
  presentInPlant: boolean;
  color: string;
  icon: string;
  description: string;
}
