export type IncidentType = 
  | 'BATHROOM_FALL'
  | 'BEDROOM_FALL'
  | 'CHEST_PAIN'
  | 'STROKE_SYMPTOMS'
  | 'SCAM_CALL_DETECTED'
  | 'GENERAL_DISTRESS';

export type DistressSeverity = 'CRITICAL' | 'ELEVATED' | 'MODERATE' | 'FALSE_ALARM';

export type ExecutionEngine = 'ON_DEVICE_NANO' | 'CLOUD_GEMINI_FLASH';

export interface SeniorProfile {
  name: string;
  age: number;
  livingStatus: string;
  knownConditions: string[];
  currentMedications: string[];
  emergencyContacts: {
    name: string;
    relationship: string;
    phone: string;
  }[];
}

export interface DistressAnalysisResult {
  severity: DistressSeverity;
  incidentType: IncidentType;
  detectedKeywords: string[];
  immediateVoiceResponse: string;
  vitalActionPlan: string[];
  requiresEmergencyEscalation: boolean;
  engineUsed: ExecutionEngine;
  latencyMs: number;
  privacyStatus: string;
}

export interface ParamedicDispatchReport {
  incidentId: string;
  timestamp: string;
  severity: DistressSeverity;
  patientSummary: string;
  triageDetails: string;
  suspectedInjuries: string[];
  highRiskMedicationAlerts: string[];
  suggestedParamedicPrep: string[];
  caregiverAlertMessage: string;
  generatedBy: string;
}

export interface ScamAnalysisResult {
  isScam: boolean;
  confidenceScore: number;
  scamCategory: string;
  urgencyLevel: 'EXTREME' | 'HIGH' | 'LOW';
  immediateAdvice: string;
  redFlagsIdentified: string[];
  safeNextSteps: string[];
  engineUsed: ExecutionEngine;
  latencyMs: number;
}
