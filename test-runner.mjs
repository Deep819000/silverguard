import { 
  analyzeDistressOnDevice, 
  screenScamCallOnDevice, 
  generateParamedicHandoffCloud,
  checkOnDeviceNanoAvailability 
} from './src/services/hybridAI.ts';

const TEST_PROFILE = {
  name: "Margaret Vance",
  age: 78,
  homeAddress: "742 Evergreen Terrace, Apt 4B, Springfield",
  lockboxCode: "#4821",
  installerPersona: "CAREGIVER",
  livingStatus: "Living Alone",
  mobilityAid: "CANE",
  hasFallenPastYear: true,
  isAnticoagulant: true,
  anticoagulantName: "Warfarin (Coumadin) 5mg",
  knownConditions: ["Hypertension", "Osteoporosis", "Atrial Fibrillation"],
  currentMedications: ["Warfarin 5mg", "Lisinopril 10mg", "Vitamin D3"],
  emergencyContacts: [
    { name: "Sarah Vance", relationship: "Daughter", phone: "+1 (555) 234-5678" }
  ],
  bedtimeStart: "22:00",
  bedtimeEnd: "07:30",
  devicePlacement: "BATHROOM_COUNTER",
  isOnboarded: true
};

const results = {
  passed: 0,
  failed: 0,
  tests: []
};

function assert(condition, testName, details = "") {
  if (condition) {
    results.passed++;
    results.tests.push({ status: "PASS", name: testName, details });
    console.log(`✅ PASS: ${testName}`);
  } else {
    results.failed++;
    results.tests.push({ status: "FAIL", name: testName, details });
    console.error(`❌ FAIL: ${testName} - ${details}`);
  }
}

async function runAllTests() {
  console.log("=================================================");
  console.log("🔬 STARTING EXHAUSTIVE SILVERGUARD TEST SUITE");
  console.log("=================================================\n");

  // TEST SUITE 1: On-Device Nano Availability
  console.log("--- TEST SUITE 1: Hardware & Nano Provider Check ---");
  const nanoCheck = await checkOnDeviceNanoAvailability();
  assert(nanoCheck.available === true, "Nano Engine Availability Check", nanoCheck.provider);
  assert(typeof nanoCheck.provider === 'string', "Nano Provider String Returned", nanoCheck.provider);

  // TEST SUITE 2: Distress Voice Triage Scenarios
  console.log("\n--- TEST SUITE 2: Emergency Distress Scenarios ---");
  
  // 2.1 Acute Bathroom Fall
  const res1 = await analyzeDistressOnDevice("I slipped on the wet bathroom tiles and my right hip hurts so bad, I can't get up!", TEST_PROFILE, false);
  assert(res1.severity === 'CRITICAL', "Severe Bathroom Fall -> CRITICAL severity", `Got: ${res1.severity}`);
  assert(res1.incidentType === 'BATHROOM_FALL', "Severe Bathroom Fall -> BATHROOM_FALL incident", `Got: ${res1.incidentType}`);
  assert(res1.requiresEmergencyEscalation === true, "Severe Bathroom Fall -> requiresEmergencyEscalation true");
  assert(res1.detectedKeywords.includes('slipped') || res1.detectedKeywords.includes('fall'), "Severe Bathroom Fall -> detected keywords");
  assert(res1.immediateVoiceResponse.length > 10, "Voice reassurance generated", res1.immediateVoiceResponse);

  // 2.2 Cardiac Emergency
  const res2 = await analyzeDistressOnDevice("My chest feels so tight and heavy, and I'm very dizzy.", TEST_PROFILE, false);
  assert(res2.severity === 'CRITICAL', "Chest Distress -> CRITICAL severity", `Got: ${res2.severity}`);
  assert(res2.incidentType === 'CHEST_PAIN', "Chest Distress -> CHEST_PAIN incident", `Got: ${res2.incidentType}`);
  assert(res2.requiresEmergencyEscalation === true, "Chest Distress -> requiresEmergencyEscalation true");

  // 2.3 Nighttime Bedroom/Bathroom Fall (Night Mode)
  const res3 = await analyzeDistressOnDevice("I got up to use the bathroom in the dark, slipped on the rug, and my hip is broken!", TEST_PROFILE, true);
  assert(res3.severity === 'CRITICAL', "Nighttime Fall -> CRITICAL severity", `Got: ${res3.severity}`);
  assert(res3.incidentType === 'NIGHTTIME_BATHROOM_FALL', "Nighttime Fall -> NIGHTTIME_BATHROOM_FALL incident", `Got: ${res3.incidentType}`);
  assert(res3.vitalActionPlan.some(p => p.includes('Night Guardian')), "Night Guardian protocol in action plan");

  // 2.4 False Alarm (Dropped Item)
  const res4 = await analyzeDistressOnDevice("Sorry, I just dropped my shampoo bottle, I am completely fine, cancel alarm.", TEST_PROFILE, false);
  assert(res4.severity === 'FALSE_ALARM', "Dropped Item -> FALSE_ALARM severity", `Got: ${res4.severity}`);
  assert(res4.requiresEmergencyEscalation === false, "False Alarm -> requiresEmergencyEscalation false");
  assert(res4.immediateVoiceResponse.includes('canceled') || res4.immediateVoiceResponse.includes('safe'), "False alarm voice acknowledgment");

  // 2.5 Low-Priority / General Query
  const res5 = await analyzeDistressOnDevice("I feel a little bit weak today, can someone help me later?", TEST_PROFILE, false);
  assert(res5.severity === 'ELEVATED' || res5.severity === 'MODERATE', "Mild Weakness -> ELEVATED/MODERATE severity", `Got: ${res5.severity}`);

  // 2.6 Empty String Edge Case
  const res6 = await analyzeDistressOnDevice("Hello? Anyone there?", TEST_PROFILE, false);
  assert(res6.requiresEmergencyEscalation === false, "Casual conversation -> no emergency escalation");

  // TEST SUITE 3: Predatory Phone Scam Screener
  console.log("\n--- TEST SUITE 3: Phone Scam Detection Scenarios ---");

  // 3.1 Grandparent Bail Scam
  const scam1 = await screenScamCallOnDevice("Grandma, this is your grandson Tyler. I'm in jail in Mexico after a car accident. Please don't tell mom! Buy $2,500 in Apple gift cards for bail.");
  assert(scam1.isScam === true, "Grandparent Bail Scam -> isScam TRUE");
  assert(scam1.confidenceScore >= 70, "Grandparent Bail Scam -> High confidence score", `${scam1.confidenceScore}%`);
  assert(scam1.urgencyLevel === 'EXTREME' || scam1.urgencyLevel === 'HIGH', "Grandparent Bail Scam -> Extreme/High urgency");
  assert(scam1.immediateAdvice.includes("HANG UP"), "Immediate voice advice instructs hanging up");

  // 3.2 IRS Arrest Threat Scam
  const scam2 = await screenScamCallOnDevice("This is Officer Miller from the Federal IRS Department. Your Social Security number has been suspended due to fraud. Wire transfer money immediately or police will arrest you.");
  assert(scam2.isScam === true, "IRS Threat Scam -> isScam TRUE");
  assert(scam2.redFlagsIdentified.length >= 2, "IRS Threat Scam -> Multiple red flags identified", scam2.redFlagsIdentified.join("; "));

  // 3.3 Legitimate Family Call
  const scam3 = await screenScamCallOnDevice("Hi Mom, Sarah here! Just checking in to see how you are doing today and if you need me to bring groceries on Sunday afternoon.");
  assert(scam3.isScam === false, "Legitimate Family Call -> isScam FALSE");
  assert(scam3.urgencyLevel === 'LOW', "Legitimate Call -> Urgency LOW");

  // 3.4 Crypto / Wire Extortion Scam
  const scam4 = await screenScamCallOnDevice("Your bank account suspended. Go to nearest Bitcoin ATM and wire transfer money now, do not hang up!");
  assert(scam4.isScam === true, "Bitcoin / Wire Scam -> isScam TRUE");

  // TEST SUITE 4: Cloud Escalation & Paramedic Dossier Generation
  console.log("\n--- TEST SUITE 4: Paramedic Dossier & Lockbox Code Check ---");

  const handoff = await generateParamedicHandoffCloud(res1, TEST_PROFILE);
  assert(handoff.incidentId.startsWith("SG-"), "Paramedic Dossier -> Valid Incident ID generated", handoff.incidentId);
  assert(handoff.lockboxAccessInstructions.includes("#4821"), "Paramedic Dossier -> Lockbox code #4821 present in instructions", handoff.lockboxAccessInstructions);
  assert(handoff.highRiskMedicationAlerts.some(m => m.includes("ANTICOAGULANT") || m.includes("Warfarin")), "Paramedic Dossier -> Warfarin Anticoagulant Trauma Alert present");
  assert(handoff.caregiverAlertMessage.includes("Margaret Vance"), "Caregiver Alert -> Senior name included");
  assert(handoff.suggestedParamedicPrep.length >= 2, "Paramedic Dossier -> Equipment prep list included", handoff.suggestedParamedicPrep.join(", "));

  // TEST SUITE 5: Non-Anticoagulant Profile Comparison
  const nonAnticoagProfile = { 
    ...TEST_PROFILE, 
    isAnticoagulant: false, 
    anticoagulantName: "", 
    currentMedications: ["Lisinopril 10mg", "Vitamin D3"] 
  };
  const handoffNonAnti = await generateParamedicHandoffCloud(res1, nonAnticoagProfile);
  assert(!handoffNonAnti.highRiskMedicationAlerts.some(m => m.includes("CRITICAL ALERT: Patient is on ACTIVE ANTICOAGULANT")), "Non-Anticoagulant Profile -> No critical hemorrhage warning");

  console.log("\n=================================================");
  console.log(`🏁 TEST RESULTS: ${results.passed} PASSED, ${results.failed} FAILED`);
  console.log("=================================================");

  if (results.failed > 0) {
    process.exit(1);
  }
}

runAllTests().catch(err => {
  console.error("Test execution fatal error:", err);
  process.exit(1);
});
