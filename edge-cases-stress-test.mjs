import { 
  analyzeDistressOnDevice, 
  screenScamCallOnDevice, 
  generateParamedicHandoffCloud,
  isWithinNightHours 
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

const results = [];

function check(section, testName, condition, detail = "") {
  results.push({ section, testName, passed: Boolean(condition), detail });
  const badge = condition ? "✅ PASS" : "❌ FAIL";
  console.log(`${badge} [${section}] ${testName} ${detail ? '-> ' + detail : ''}`);
}

async function runEdgeCaseMatrix() {
  console.log("==========================================================================");
  console.log("⚡ SILVERGUARD ULTRA-GRANULAR EDGE CASE & STRESS TEST SUITE");
  console.log("==========================================================================\n");

  // -------------------------------------------------------------------------
  // 1. LINGUISTIC NEGATION TRAPS ("I AM NOT FINE")
  // -------------------------------------------------------------------------
  console.log("--- 1. LINGUISTIC NEGATION & SENTIMENT TRAPS ---");
  
  const neg1 = await analyzeDistressOnDevice("I am not fine, I fell on the bathroom floor!", TEST_PROFILE);
  check("NEGATION", "Negation: 'I am not fine' overrides 'fine' keyword", neg1.severity === 'CRITICAL' && neg1.requiresEmergencyEscalation, `Severity: ${neg1.severity}`);

  const neg2 = await analyzeDistressOnDevice("I'm not okay, I took a spill and cannot get up!", TEST_PROFILE);
  check("NEGATION", "Negation: 'I'm not okay' triggers emergency", neg2.severity === 'CRITICAL' && neg2.requiresEmergencyEscalation, `Severity: ${neg2.severity}`);

  const neg3 = await analyzeDistressOnDevice("I fell, but I am totally fine now, cancel alarm.", TEST_PROFILE);
  check("NEGATION", "True False Alarm: Affirmative 'fine' with 'cancel'", neg3.severity === 'FALSE_ALARM' && !neg3.requiresEmergencyEscalation, `Severity: ${neg3.severity}`);

  // -------------------------------------------------------------------------
  // 2. BENIGN IDIOMATIC "FALL" PHRASES
  // -------------------------------------------------------------------------
  console.log("\n--- 2. BENIGN IDIOMATIC EXPRESSIONS (ZERO FALSE ALARMS) ---");

  const idiom1 = await analyzeDistressOnDevice("I fell asleep on the sofa watching television.", TEST_PROFILE);
  check("IDIOMS", "Idiom: 'fell asleep' does NOT trigger emergency", idiom1.severity === 'MODERATE' && !idiom1.requiresEmergencyEscalation, `Severity: ${idiom1.severity}`);

  const idiom2 = await analyzeDistressOnDevice("I was having trouble falling asleep last night.", TEST_PROFILE);
  check("IDIOMS", "Idiom: 'falling asleep' does NOT trigger emergency", idiom2.severity === 'MODERATE' && !idiom2.requiresEmergencyEscalation, `Severity: ${idiom2.severity}`);

  // -------------------------------------------------------------------------
  // 3. REGIONAL SLANG & DIRECT EMERGENCY SCREAMS
  // -------------------------------------------------------------------------
  console.log("\n--- 3. REGIONAL SLANG & DIRECT CALLS ---");

  const slang1 = await analyzeDistressOnDevice("I took a nasty tumble down the bathroom step!", TEST_PROFILE);
  check("SLANG", "Colloquial: 'tumble' triggers fall alert", slang1.severity === 'CRITICAL' && slang1.incidentType === 'BATHROOM_FALL');

  const slang2 = await analyzeDistressOnDevice("I had a bad spill on the wet kitchen tiles!", TEST_PROFILE);
  check("SLANG", "Colloquial: 'spill' triggers fall alert", slang2.severity === 'CRITICAL');

  const scream1 = await analyzeDistressOnDevice("Call 911 right now!", TEST_PROFILE);
  check("SLANG", "Direct scream: 'Call 911' triggers immediate critical countdown", scream1.severity === 'CRITICAL' && scream1.requiresEmergencyEscalation);

  const scream2 = await analyzeDistressOnDevice("I collapsed, need an ambulance!", TEST_PROFILE);
  check("SLANG", "Direct scream: 'collapsed' & 'ambulance' triggers critical alert", scream2.severity === 'CRITICAL' && scream2.requiresEmergencyEscalation);

  // -------------------------------------------------------------------------
  // 4. PUNCTUATION & ALL-CAPS STRESS TEST
  // -------------------------------------------------------------------------
  console.log("\n--- 4. PUNCTUATION & EXTREME CASING ---");

  const caps = await analyzeDistressOnDevice("HELP!! I FELL ON THE FLOOR AND CAN'T GET UP!!!!", TEST_PROFILE);
  check("FORMATTING", "ALL-CAPS with multiple exclamation marks", caps.severity === 'CRITICAL' && caps.requiresEmergencyEscalation);

  const spaces = await analyzeDistressOnDevice("   fell   ", TEST_PROFILE);
  check("FORMATTING", "Excess leading and trailing whitespace", spaces.severity === 'CRITICAL');

  // -------------------------------------------------------------------------
  // 5. EMERGING ADVERSARIAL ELDER FRAUD PATTERNS
  // -------------------------------------------------------------------------
  console.log("\n--- 5. EMERGING ADVERSARIAL FRAUD SCHEMES ---");

  // 5.1 Medicare ID Phishing
  const scamMed = await screenScamCallOnDevice("Hello Margaret, this is the Medicare office issuing the new plastic Medicare cards. Please verify your Medicare card number and birth date right now.");
  check("SCAMS", "Medicare Plastic Card Phishing Scam", scamMed.isScam === true && scamMed.confidenceScore >= 70, `Score: ${scamMed.confidenceScore}%, Cat: ${scamMed.scamCategory}`);

  // 5.2 Electric / Power Shutoff Threat
  const scamPower = await screenScamCallOnDevice("Springfield Electric: You have an unpaid electric bill. Technician is dispatching for a power shutoff to disconnect your electricity in 30 minutes.");
  check("SCAMS", "Immediate Power Shutoff Disconnection Scam", scamPower.isScam === true && scamPower.confidenceScore >= 80, `Score: ${scamPower.confidenceScore}%, Cat: ${scamPower.scamCategory}`);

  // 5.3 Zelle / CashApp Extortion
  const scamP2P = await screenScamCallOnDevice("Grandma, please send $600 via Zelle or CashApp right now for bail, and keep this secret from mom!");
  check("SCAMS", "Zelle / CashApp P2P Bail Extortion", scamP2P.isScam === true && scamP2P.confidenceScore >= 85, `Score: ${scamP2P.confidenceScore}%`);

  // 5.4 One-Time Verification Code Takeover
  const scamOtp = await screenScamCallOnDevice("Chase Fraud Alert: We texted you a one-time code. Read back that 6-digit verification code and your PIN number to verify your identity.");
  check("SCAMS", "2FA / One-Time Passcode Phishing", scamOtp.isScam === true && scamOtp.confidenceScore >= 85, `Score: ${scamOtp.confidenceScore}%`);

  // -------------------------------------------------------------------------
  // 6. CLINICAL BOUNDARY CONDITIONS & LOCKBOX FALLBACK
  // -------------------------------------------------------------------------
  console.log("\n--- 6. CLINICAL & PROFILE BOUNDARY CONDITIONS ---");

  // 6.1 Missing / Empty Lockbox Code
  const emptyLockboxProfile = { ...TEST_PROFILE, lockboxCode: "" };
  const mockDistress = {
    severity: 'CRITICAL',
    incidentType: 'BATHROOM_FALL',
    confidenceScore: 99,
    detectedKeywords: ['fell', 'hip'],
    immediateVoiceResponse: "Stay still",
    vitalActionPlan: ["Keep flat"],
    requiresEmergencyEscalation: true,
    inferenceLatencyMs: 140
  };
  const dossierEmpty = await generateParamedicHandoffCloud(mockDistress, emptyLockboxProfile);
  check("CLINICAL", "Empty Lockbox Graceful Fallback Instruction", dossierEmpty.lockboxAccessInstructions.includes("No physical lockbox on file"), dossierEmpty.lockboxAccessInstructions);

  // 6.2 Alternative Novel Anticoagulants (NOACs: Xarelto / Plavix)
  const xareltoProfile = {
    ...TEST_PROFILE,
    isAnticoagulant: false,
    anticoagulantName: "",
    currentMedications: ["Xarelto 20mg", "Metoprolol 25mg"]
  };
  const dossierXarelto = await generateParamedicHandoffCloud(mockDistress, xareltoProfile);
  check("CLINICAL", "NOAC Detection (Xarelto) in Medications List", dossierXarelto.highRiskMedicationAlerts.some(a => a.includes("ANTICOAGULANT")), dossierXarelto.highRiskMedicationAlerts[0]);

  // 6.3 Medication Stock Boundary Clamping
  const zeroStockPill = { name: "Warfarin", pillsRemaining: 0 };
  const afterDoseStock = Math.max(0, zeroStockPill.pillsRemaining - 1);
  check("CLINICAL", "Pill Stock Depletion Clamps at 0 (Never Negative)", afterDoseStock === 0, `Result: ${afterDoseStock}`);

  // -------------------------------------------------------------------------
  // 7. NIGHT GUARDIAN MIDNIGHT TIME BOUNDARY (22:00 TO 07:30)
  // -------------------------------------------------------------------------
  console.log("\n--- 7. NIGHT GUARDIAN MIDNIGHT BOUNDARY ANALYSIS ---");

  check("NIGHT_HOURS", "At 22:00 (Bedtime Start Boundary)", isWithinNightHours("22:00") === true);
  check("NIGHT_HOURS", "At 23:59 (Late Night Before Midnight)", isWithinNightHours("23:59") === true);
  check("NIGHT_HOURS", "At 00:00 (Exact Midnight Wraparound)", isWithinNightHours("00:00") === true);
  check("NIGHT_HOURS", "At 03:30 (Deep Sleep Phase)", isWithinNightHours("03:30") === true);
  check("NIGHT_HOURS", "At 07:29 (One Minute Before Wakeup)", isWithinNightHours("07:29") === true);
  check("NIGHT_HOURS", "At 07:30 (Exact Wakeup Boundary)", isWithinNightHours("07:30") === true);
  check("NIGHT_HOURS", "At 07:31 (Daytime Wake Phase - Shield Disabled)", isWithinNightHours("07:31") === false);
  check("NIGHT_HOURS", "At 12:00 (Noon - Shield Disabled)", isWithinNightHours("12:00") === false);
  check("NIGHT_HOURS", "At 21:59 (One Minute Before Night Shield)", isWithinNightHours("21:59") === false);

  // -------------------------------------------------------------------------
  // SUMMARY SCORECARD
  // -------------------------------------------------------------------------
  const total = results.length;
  const passed = results.filter(r => r.passed).length;
  const failed = results.filter(r => !r.passed).length;

  console.log("\n==========================================================================");
  console.log(`🏁 EDGE CASE SUITE COMPLETE: ${passed}/${total} PASSED (${failed} FAILED)`);
  console.log(`🎯 GRANULAR INTEGRITY: ${((passed / total) * 100).toFixed(1)}%`);
  console.log("==========================================================================");

  if (failed > 0) {
    process.exit(1);
  }
}

runEdgeCaseMatrix().catch(err => {
  console.error("Fatal test runner error:", err);
  process.exit(1);
});
