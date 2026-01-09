/**
 * AI Recommendation Enum
 * Defines the possible recommendations from AI validation
 */
export enum AIRecommendation {
  APPROVE = 'APPROVE',
  REJECT = 'REJECT',
  REQUIRES_HUMAN_REVIEW = 'REQUIRES_HUMAN_REVIEW'
}

/**
 * AI Validation Result Interface
 * Response from the AI document validation endpoint
 */
export interface AIValidationResult {
  recommendation: AIRecommendation;
  reasoning: string;
  confidenceScore: number; // 0.0 to 1.0
  isSuspicious: boolean;
  extractedText: string;
}
