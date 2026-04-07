export interface ClassificationResult {
  label: string;
  confidence: number;
  details?: string;
}

export interface ApiResponse {
  prediction: string;
  confidence: number;
  [key: string]: any;
}
