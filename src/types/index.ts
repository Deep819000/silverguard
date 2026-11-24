export type IncidentType = 
  | 'BATHROOM_FALL'
  | 'BEDROOM_FALL'
  | 'CHEST_PAIN'
  | 'STROKE_SYMPTOMS'
  | 'SCAM_CALL_DETECTED'
  | 'NIGHTTIME_BATHROOM_FALL'
  | 'GENERAL_DISTRESS';

export type DistressSeverity = 'CRITICAL' | 'ELEVATED' | 'MODERATE' | 'FALSE_ALARM';

export type ExecutionEngine = 'ON_DEVICE_NANO' | 'CLOUD_GEMINI_FLASH';

export type InstallerPersona = 'CAREGIVER' | 'SENIOR_SELF';

export type MobilityAid = 'NONE' | 'CANE' | 'WALKER' | 'WHEELCHAIR';

export type DevicePlacement = 'BATHROOM_COUNTER' | 'BEDSIDE_NIGHTSTAND' | 'LIVING_ROOM';

export interface EmergencyContact {
  name: string;
  relationship: string;
  phone: string;
  hasKey?: boolean;
}

export interface ScheduledMedication {
  id: string;
  name: string;
  dosage: string;
  category: 'Blood Thinner' | 'Blood Pressure' | 'Bone Health' | 'General';
  scheduledTime: string; // e.g. "08:00 AM"
  mealAssociation: 'Breakfast' | 'Lunch' | 'Dinner' | 'Bedtime' | 'None';
  foodInstructions: string;
  pillsRemaining: number;
  pillsTotal: number;
  refillThreshold: number; // e.g. 5
  status: 'PENDING' | 'TAKEN' | 'MISSED';
  missedAttempts: number;
}

export interface SeniorProfile {
  name: string;
  age: number;
  homeAddress: string;
  lockboxCode: string;
  installerPersona: InstallerPersona;
  livingStatus: string;
  mobilityAid: MobilityAid;
  hasFallenPastYear: boolean;
  isAnticoagulant: boolean;
  anticoagulantName: string;
  knownConditions: string[];
  currentMedications: string[];
  emergencyContacts: EmergencyContact[];
  bedtimeStart: string; // e.g. "22:00"
  bedtimeEnd: string;   // e.g. "07:30"
  devicePlacement: DevicePlacement;
  isOnboarded: boolean;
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
  lockboxAccessInstructions: string;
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
