
export enum GradingMode {
  CAMERA = 'CAMERA',
  PASTE = 'PASTE'
}

export interface RubricCategory {
  title: string;
  description: string;
  levels: {
    [key: number]: string;
  };
}

export interface GradingResult {
  overallScore: number;
  overallLabel: string;
  wordChoice: {
    score: 1 | 2 | 3 | 4;
    analysis: string;
  };
  creativeExpression: {
    score: 1 | 2 | 3 | 4;
    analysis: string;
  };
  summary: string;
  reportCardSnippet: string;
}

export interface GradingResponse {
  result: GradingResult;
}
