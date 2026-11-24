import { useState, useEffect, useRef } from 'react';
import { 
  ShieldAlert, 
  PhoneCall, 
  Wifi, 
  WifiOff, 
  Mic, 
  MicOff, 
  AlertTriangle, 
  User, 
  Code2, 
  Heart, 
  Ambulance, 
  Volume2, 
  CheckCircle2, 
  Lock, 
  Camera, 
  Video, 
  Siren, 
  Clock, 
  Radio, 
  Moon, 
  Sun, 
  Key, 
  ArrowRight, 
  Check, 
  RefreshCw,
  Pill,
  Utensils,
  Plus,
  Send
} from 'lucide-react';
import { 
  analyzeDistressOnDevice, 
  screenScamCallOnDevice, 
  generateParamedicHandoffCloud,
  checkOnDeviceNanoAvailability
} from './services/hybridAI';
import type { 
  SeniorProfile, 
  DistressAnalysisResult, 
  ParamedicDispatchReport, 
  ScamAnalysisResult,
  MobilityAid,
  DevicePlacement,
  ScheduledMedication
} from './types';

// Clinical Default Demo Profile
const INITIAL_PROFILE: SeniorProfile = {
  name: "Margaret Vance",
  age: 78,
  homeAddress: "742 Evergreen Terrace, Apt 4B, Springfield",
  lockboxCode: "#4821",
  installerPersona: "CAREGIVER",
  livingStatus: "Living Alone (Solitary Senior)",
  mobilityAid: "CANE",
  hasFallenPastYear: true,
  isAnticoagulant: true,
  anticoagulantName: "Warfarin (Coumadin) 5mg",
  knownConditions: ["Hypertension", "Osteoporosis (High fracture risk)", "Atrial Fibrillation"],
  currentMedications: ["Warfarin 5mg (Anticoagulant)", "Lisinopril 10mg", "Vitamin D3 2000IU"],
  emergencyContacts: [
    { name: "Sarah Vance (Daughter)", relationship: "Primary Family Caregiver", phone: "+1 (555) 234-5678", hasKey: false },
    { name: "Officer Miller / Dispatch", relationship: "Local Police / 911 Direct", phone: "911 / Direct EMS", hasKey: false }
  ],
  bedtimeStart: "22:00",
  bedtimeEnd: "07:30",
  devicePlacement: "BATHROOM_COUNTER",
  isOnboarded: true
};

// Default Prescribed Medications
const INITIAL_MEDICATIONS: ScheduledMedication[] = [
  {
    id: "med-1",
    name: "Warfarin (Coumadin)",
    dosage: "5mg Tablet",
    category: "Blood Thinner",
    scheduledTime: "08:00 AM",
    mealAssociation: "Breakfast",
    foodInstructions: "Take with food and a full 8oz glass of water. Avoid sudden increases in green leafy vegetables.",
    pillsRemaining: 18,
    pillsTotal: 30,
    refillThreshold: 5,
    status: "PENDING",
    missedAttempts: 0
  },
  {
    id: "med-2",
    name: "Lisinopril",
    dosage: "10mg Tablet",
    category: "Blood Pressure",
    scheduledTime: "08:00 AM",
    mealAssociation: "Breakfast",
    foodInstructions: "Take with breakfast oatmeal or toast. Monitor for dizziness when standing up.",
    pillsRemaining: 4, // Trigger REFILL NEEDED!
    pillsTotal: 30,
    refillThreshold: 5,
    status: "PENDING",
    missedAttempts: 0
  },
  {
    id: "med-3",
    name: "Vitamin D3 & Calcium",
    dosage: "2000 IU / 600mg",
    category: "Bone Health",
    scheduledTime: "01:00 PM",
    mealAssociation: "Lunch",
    foodInstructions: "Take with midday meal for optimal calcium absorption.",
    pillsRemaining: 24,
    pillsTotal: 30,
    refillThreshold: 5,
    status: "PENDING",
    missedAttempts: 0
  }
];

export default function App() {
  // Navigation
  const [activeTab, setActiveTab] = useState<'guardian' | 'checkin' | 'meds' | 'cctv' | 'scam' | 'profile' | 'inspector'>('guardian');

  // Senior Profile & Onboarding State
  const [profile, setProfile] = useState<SeniorProfile>(INITIAL_PROFILE);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [onboardingStep, setOnboardingStep] = useState(1);
  const [tempProfile, setTempProfile] = useState<SeniorProfile>(INITIAL_PROFILE);

  // System & Engine Status
  const [isSimulatedOffline, setIsSimulatedOffline] = useState(false);
  const [nanoProvider, setNanoProvider] = useState<string>('Detecting...');

  // Night Guardian (Sleep Shield) Mode State
  const [isNightMode, setIsNightMode] = useState(false);

  // Emergency Guardian State
  const [isListening, setIsListening] = useState(false);
  const [spokenInput, setSpokenInput] = useState('');
  const [distressResult, setDistressResult] = useState<DistressAnalysisResult | null>(null);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [isEscalated, setIsEscalated] = useState(false);
  const [paramedicReport, setParamedicReport] = useState<ParamedicDispatchReport | null>(null);
  const [isEscalatingCloud, setIsEscalatingCloud] = useState(false);

  // Visual 1-Minute Check-In & Police Chain State
  const [autoCheckEnabled, setAutoCheckEnabled] = useState(true);
  const [checkInTimeRemaining, setCheckInTimeRemaining] = useState(60);
  const [isCheckInModalOpen, setIsCheckInModalOpen] = useState(false);
  const [checkInAttempts, setCheckInAttempts] = useState(1);
  const [checkInSecondsLeft, setCheckInSecondsLeft] = useState(15);
  const [familyCallAttempts, setFamilyCallAttempts] = useState<number | null>(null);
  const [isCallingPolice, setIsCallingPolice] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [cameraActive, setCameraActive] = useState(false);

  // ==========================================
  // MEDICATION & NUTRITION GUARDIAN STATE
  // ==========================================
  const [medications, setMedications] = useState<ScheduledMedication[]>(INITIAL_MEDICATIONS);
  const [isMedAlarmOpen, setIsMedAlarmOpen] = useState(false);
  const [medAlarmStrike, setMedAlarmStrike] = useState(1); // 1, 2, or 3
  const [refillNotice, setRefillNotice] = useState<string | null>(null);
  const [medEscalationSent, setMedEscalationSent] = useState(false);
  const [showAddMedModal, setShowAddMedModal] = useState(false);
  const [newMedName, setNewMedName] = useState('');
  const [newMedDosage, setNewMedDosage] = useState('');
  const [newMedTime, setNewMedTime] = useState('08:00 AM');
  const [newMedPills, setNewMedPills] = useState(30);

  // Caregiver CCTV Portal State
  const [selectedCCTV, setSelectedCCTV] = useState<'device' | 'living' | 'hallway' | 'kitchen'>('device');
  const [cctvIntercomActive, setCctvIntercomActive] = useState(false);

  // Scam Screener State
  const [callerTranscript, setCallerTranscript] = useState('');
  const [scamResult, setScamResult] = useState<ScamAnalysisResult | null>(null);
  const [isAnalyzingScam, setIsAnalyzingScam] = useState(false);

  // Audio Speech Synthesis Helper
  const speakText = (text: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.95;
      utterance.pitch = 1.0;
      window.speechSynthesis.speak(utterance);
    }
  };

  // Check On-Device Availability on Mount
  useEffect(() => {
    checkOnDeviceNanoAvailability().then(res => {
      setNanoProvider(res.provider);
    });
  }, []);

  // 1-Minute Recurring Wellness Ping Timer (PAUSED during Night Guardian Mode!)
  useEffect(() => {
    if (!autoCheckEnabled || isCheckInModalOpen || isNightMode) return;

    const interval = setInterval(() => {
      setCheckInTimeRemaining(prev => {
        if (prev <= 1) {
          triggerWellnessCheckIn();
          return 60;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [autoCheckEnabled, isCheckInModalOpen, isNightMode]);

  // Start Camera Stream
  const startCamera = async () => {
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          setCameraActive(true);
        }
      }
    } catch (err) {
      console.warn("Camera fallback active:", err);
      setCameraActive(false);
    }
  };

  // Stop Camera Stream
  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
  };

  // Trigger Wellness Check-In
  const triggerWellnessCheckIn = () => {
    setIsCheckInModalOpen(true);
    setCheckInAttempts(1);
    setCheckInSecondsLeft(15);
    setFamilyCallAttempts(null);
    setIsCallingPolice(false);
    startCamera();
    speakText(`${profile.name}, check-in time. Are you okay? Please look at the camera and confirm.`);
  };

  // Check-In Countdown & 3-Strike Logic
  useEffect(() => {
    if (!isCheckInModalOpen || familyCallAttempts !== null || isCallingPolice) return;

    const timer = setInterval(() => {
      setCheckInSecondsLeft(prev => {
        if (prev <= 1) {
          if (checkInAttempts < 3) {
            const nextAttempt = checkInAttempts + 1;
            setCheckInAttempts(nextAttempt);
            speakText(`Attempt ${nextAttempt} of 3. ${profile.name}, please press the green button if you are okay.`);
            return 15;
          } else {
            clearInterval(timer);
            startFamilyEscalation();
            return 0;
          }
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isCheckInModalOpen, checkInAttempts, familyCallAttempts, isCallingPolice, profile.name]);

  // Phase A: Call Family Member 3 Times
  const startFamilyEscalation = () => {
    speakText(`No response detected after 3 attempts. Calling primary caregiver ${profile.emergencyContacts[0]?.name || 'family'} now.`);
    setFamilyCallAttempts(1);
  };

  // Simulate Family Call Retries & Police Escalation
  useEffect(() => {
    if (familyCallAttempts === null || isCallingPolice) return;

    const familyTimer = setTimeout(() => {
      if (familyCallAttempts < 3) {
        const nextCall = familyCallAttempts + 1;
        setFamilyCallAttempts(nextCall);
        speakText(`Daughter Sarah did not answer call attempt ${familyCallAttempts}. Retrying call attempt ${nextCall}.`);
      } else {
        setIsCallingPolice(true);
        speakText(`Urgent: Family member unreachable after 3 attempts. Escalating directly to local police and emergency 911 dispatch with Lockbox code ${profile.lockboxCode}!`);
      }
    }, 4000);

    return () => clearTimeout(familyTimer);
  }, [familyCallAttempts, isCallingPolice, profile.lockboxCode]);

  // Handle Senior confirms "I Am Okay"
  const handleConfirmOkay = () => {
    stopCamera();
    setIsCheckInModalOpen(false);
    setCheckInTimeRemaining(60);
    setFamilyCallAttempts(null);
    setIsCallingPolice(false);
    speakText(`Thank you, ${profile.name}. Verified you are safe. Wellness timer reset.`);
  };

  // Handle Senior clicks "I Am NOT Okay / Emergency"
  const handleConfirmNotOkay = () => {
    stopCamera();
    setIsCheckInModalOpen(false);
    startFamilyEscalation();
  };

  // Regular Fall Countdown Timer
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  useEffect(() => {
    if (countdown !== null && countdown > 0) {
      timerRef.current = setTimeout(() => {
        setCountdown(prev => (prev !== null ? prev - 1 : null));
      }, 1000);
    } else if (countdown === 0 && !isEscalated) {
      triggerCloudEscalation();
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [countdown, isEscalated]);

  // Handle Distress Input (On-Device Inference)
  const handleAnalyzeDistress = async (text: string) => {
    if (!text.trim()) return;
    setSpokenInput(text);
    setIsListening(false);

    const result = await analyzeDistressOnDevice(text, profile, isNightMode);
    setDistressResult(result);
    setParamedicReport(null);
    setIsEscalated(false);

    speakText(result.immediateVoiceResponse);

    if (result.requiresEmergencyEscalation) {
      setCountdown(30);
    } else {
      setCountdown(null);
    }
  };

  // Cloud Escalation via Firebase AI Logic
  const triggerCloudEscalation = async () => {
    if (!distressResult) return;
    setCountdown(null);
    setIsEscalated(true);
    setIsEscalatingCloud(true);

    speakText(`Emergency countdown expired. Connecting to Firebase AI Logic to dispatch trauma alerts to Sarah and paramedics with lockbox code ${profile.lockboxCode}.`);

    const report = await generateParamedicHandoffCloud(distressResult, profile);
    setParamedicReport(report);
    setIsEscalatingCloud(false);
  };

  // Cancel Emergency (False Alarm)
  const cancelEmergency = () => {
    setCountdown(null);
    setIsEscalated(false);
    setParamedicReport(null);
    speakText("Emergency alert canceled. You are safe.");
    if (distressResult) {
      setDistressResult({
        ...distressResult,
        severity: 'FALSE_ALARM',
        immediateVoiceResponse: `Emergency canceled. Glad you are safe, ${profile.name}.`
      });
    }
  };

  // Handle Scam Screening (On-Device Inference)
  const handleScreenScam = async (text: string) => {
    if (!text.trim()) return;
    setCallerTranscript(text);
    setIsAnalyzingScam(true);

    const result = await screenScamCallOnDevice(text);
    setScamResult(result);
    setIsAnalyzingScam(false);

    if (result.isScam) {
      speakText("Warning. High risk scam detected. Hang up your phone immediately.");
    }
  };

  // ==========================================
  // MEDICATION ALARM & ADHERENCE LOGIC
  // ==========================================
  const triggerMedicationAlarm = () => {
    setIsMedAlarmOpen(true);
    setMedAlarmStrike(1);
    setMedEscalationSent(false);
    speakText(`${profile.name}, it is 8:00 AM. Time for your morning Warfarin and Lisinopril with breakfast.`);
  };

  const handleConfirmMedTaken = () => {
    // Decrement pill count and mark taken
    const updated = medications.map(med => {
      if (med.scheduledTime === '08:00 AM') {
        return {
          ...med,
          pillsRemaining: Math.max(0, med.pillsRemaining - 1),
          status: 'TAKEN' as const,
          missedAttempts: 0
        };
      }
      return med;
    });
    setMedications(updated);
    setIsMedAlarmOpen(false);
    speakText(`Thank you, ${profile.name}. Morning medication logged as taken. Pill inventory updated.`);
  };

  const handleMissedMedStrike = () => {
    if (medAlarmStrike < 3) {
      const next = medAlarmStrike + 1;
      setMedAlarmStrike(next);
      speakText(`Reminder ${next} of 3. ${profile.name}, please take your morning blood pressure medication with food.`);
    } else {
      // Strike 3 missed -> Escalate to Family Member!
      setMedEscalationSent(true);
      speakText(`Critical Alert: 3 missed medication alarms. Dispatched urgent SMS alert to Sarah Vance.`);
    }
  };

  const handleOrderRefill = (medName: string) => {
    setRefillNotice(`Refill request for ${medName} sent to Springfield Community Pharmacy and Sarah Vance.`);
    speakText(`Refill order sent to pharmacy for ${medName}.`);
    setTimeout(() => setRefillNotice(null), 5000);
  };

  const handleAddMedication = () => {
    if (!newMedName) return;
    const newMed: ScheduledMedication = {
      id: `med-${Date.now()}`,
      name: newMedName,
      dosage: newMedDosage || 'Standard Dose',
      category: 'General',
      scheduledTime: newMedTime,
      mealAssociation: 'Breakfast',
      foodInstructions: 'Take as directed by physician.',
      pillsRemaining: newMedPills,
      pillsTotal: newMedPills,
      refillThreshold: 5,
      status: 'PENDING',
      missedAttempts: 0
    };
    setMedications([...medications, newMed]);
    setShowAddMedModal(false);
    setNewMedName('');
    setNewMedDosage('');
    speakText(`Added ${newMed.name} to the daily schedule.`);
  };

  // Speech Recognition Setup (Web Speech API)
  const toggleListening = () => {
    if (isListening) {
      setIsListening(false);
      return;
    }

    // @ts-expect-error - Webkit Speech Recognition
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Speech recognition is supported in Chrome. You can also use the preset simulation buttons below!");
      return;
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const recognition = new SpeechRecognition() as any;
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => setIsListening(true);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      handleAnalyzeDistress(transcript);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);

    recognition.start();
  };

  // Save Onboarding Profile
  const handleSaveOnboarding = () => {
    setProfile(tempProfile);
    setShowOnboarding(false);
    setOnboardingStep(1);
    speakText(`Setup complete. SilverGuard is now armed and protecting ${tempProfile.name}.`);
  };

  return (
    <div className={`min-h-screen text-slate-100 flex flex-col transition-colors duration-500 ${
      isNightMode ? 'bg-black text-slate-200' : 'bg-slate-950 text-slate-100'
    }`}>
      {/* Top System Status Bar */}
      <header className={`border-b sticky top-0 z-40 backdrop-blur transition-colors ${
        isNightMode ? 'bg-black/90 border-slate-900' : 'bg-slate-900/90 border-slate-800'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className={`p-2.5 rounded-2xl flex items-center justify-center transition-all ${
              isNightMode ? 'bg-blue-500/10 border border-blue-500/30' : 'bg-rose-500/10 border border-rose-500/30'
            }`}>
              {isNightMode ? (
                <Moon className="w-7 h-7 text-blue-400 animate-pulse" />
              ) : (
                <ShieldAlert className="w-7 h-7 text-rose-500 animate-pulse" />
              )}
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-xl font-bold tracking-tight text-white">SilverGuard</h1>
                <span className={`px-2 py-0.5 text-xs font-semibold rounded-full border ${
                  isNightMode 
                    ? 'bg-blue-500/20 text-blue-300 border-blue-500/40' 
                    : 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                }`}>
                  {isNightMode ? '🌙 Night Guardian' : '☀️ Day Guardian'}
                </span>
              </div>
              <p className="text-xs text-slate-400">
                {profile.name} • Lockbox: <strong className="text-emerald-400 font-mono">{profile.lockboxCode}</strong> • Meds: {medications.length} Prescribed
              </p>
            </div>
          </div>

          {/* Engine Badges & Controls */}
          <div className="flex items-center flex-wrap gap-2 text-xs">
            {/* Quick Medication Test Alarm Button */}
            <button
              onClick={triggerMedicationAlarm}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-indigo-950/80 hover:bg-indigo-900 border border-indigo-500/50 text-indigo-200 font-bold"
            >
              <Pill className="w-3.5 h-3.5 text-indigo-400" />
              <span>Test 8 AM Med Alarm</span>
            </button>

            {/* Night Guardian Sleep Mode Toggle */}
            <button
              onClick={() => {
                const next = !isNightMode;
                setIsNightMode(next);
                speakText(next 
                  ? "Night Guardian activated. Visual popups paused. Audio crash listener is 100% armed." 
                  : "Good morning! Day mode resumed. Visual check-ins active."
                );
              }}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-full border transition-all ${
                isNightMode
                  ? 'bg-blue-900/60 border-blue-400 text-blue-200 shadow-lg shadow-blue-950'
                  : 'bg-slate-800 border-slate-700 text-slate-300 hover:border-slate-500'
              }`}
            >
              {isNightMode ? <Moon className="w-3.5 h-3.5 text-blue-400" /> : <Sun className="w-3.5 h-3.5 text-amber-400" />}
              <span className="font-bold">{isNightMode ? 'Sleep Shield Armed' : 'Sleep Mode'}</span>
            </button>

            {/* Auto-Check Timer Pill */}
            {!isNightMode && (
              <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-slate-800 border border-slate-700 text-slate-300">
                <Clock className="w-3.5 h-3.5 text-rose-400" />
                <span>Next Check: <strong className="text-white">{checkInTimeRemaining}s</strong></span>
                <button 
                  onClick={triggerWellnessCheckIn}
                  className="ml-1 text-rose-400 hover:text-rose-200 underline font-bold"
                >
                  (Test)
                </button>
              </div>
            )}

            {/* On-Device Badge */}
            <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-emerald-950/70 border border-emerald-500/40 text-emerald-300 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <Lock className="w-3.5 h-3.5 text-emerald-400" />
              <span>Nano: {nanoProvider}</span>
            </div>

            {/* Setup Wizard */}
            <button
              onClick={() => {
                setTempProfile(profile);
                setShowOnboarding(true);
                setOnboardingStep(1);
              }}
              className="flex items-center space-x-1 px-3 py-1.5 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-semibold"
            >
              <RefreshCw className="w-3 h-3 text-rose-400" />
              <span>Setup Wizard</span>
            </button>

            {/* Offline Simulator Switch */}
            <button
              onClick={() => setIsSimulatedOffline(!isSimulatedOffline)}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-full border transition-all ${
                isSimulatedOffline 
                  ? 'bg-amber-950/90 border-amber-500/70 text-amber-200' 
                  : 'bg-slate-800/80 border-slate-700 text-slate-300'
              }`}
            >
              {isSimulatedOffline ? <WifiOff className="w-3.5 h-3.5 text-amber-400" /> : <Wifi className="w-3.5 h-3.5 text-slate-400" />}
              <span>{isSimulatedOffline ? 'Dead Zone' : 'Online'}</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t flex space-x-6 overflow-x-auto text-sm font-medium ${
          isNightMode ? 'border-slate-900' : 'border-slate-800/70'
        }`}>
          <button
            onClick={() => setActiveTab('guardian')}
            className={`py-3 border-b-2 flex items-center space-x-2 whitespace-nowrap transition-colors ${
              activeTab === 'guardian' ? 'border-rose-500 text-rose-400' : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <ShieldAlert className="w-4 h-4" />
            <span>Emergency Fall Guardian</span>
          </button>

          <button
            onClick={() => setActiveTab('meds')}
            className={`py-3 border-b-2 flex items-center space-x-2 whitespace-nowrap transition-colors ${
              activeTab === 'meds' ? 'border-rose-500 text-rose-400' : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Pill className="w-4 h-4 text-indigo-400" />
            <span>Medications & Meals</span>
          </button>

          <button
            onClick={() => setActiveTab('checkin')}
            className={`py-3 border-b-2 flex items-center space-x-2 whitespace-nowrap transition-colors ${
              activeTab === 'checkin' ? 'border-rose-500 text-rose-400' : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Camera className="w-4 h-4 text-emerald-400" />
            <span>Visual Check-In & Police</span>
          </button>

          <button
            onClick={() => setActiveTab('cctv')}
            className={`py-3 border-b-2 flex items-center space-x-2 whitespace-nowrap transition-colors ${
              activeTab === 'cctv' ? 'border-rose-500 text-rose-400' : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Video className="w-4 h-4 text-blue-400" />
            <span>CCTV & Family Portal</span>
          </button>

          <button
            onClick={() => setActiveTab('scam')}
            className={`py-3 border-b-2 flex items-center space-x-2 whitespace-nowrap transition-colors ${
              activeTab === 'scam' ? 'border-rose-500 text-rose-400' : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <PhoneCall className="w-4 h-4" />
            <span>Scam Defense</span>
          </button>

          <button
            onClick={() => setActiveTab('profile')}
            className={`py-3 border-b-2 flex items-center space-x-2 whitespace-nowrap transition-colors ${
              activeTab === 'profile' ? 'border-rose-500 text-rose-400' : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Medical Vault & Lockbox</span>
          </button>

          <button
            onClick={() => setActiveTab('inspector')}
            className={`py-3 border-b-2 flex items-center space-x-2 whitespace-nowrap transition-colors ${
              activeTab === 'inspector' ? 'border-rose-500 text-rose-400' : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Code2 className="w-4 h-4" />
            <span>Architecture Inspector</span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {/* REFILL TOAST NOTICE */}
        {refillNotice && (
          <div className="mb-6 p-4 rounded-2xl bg-emerald-950 border border-emerald-500 text-emerald-200 text-sm font-bold flex items-center space-x-2 animate-in fade-in duration-300">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span>{refillNotice}</span>
          </div>
        )}

        {/* NIGHT GUARDIAN ACTIVE BANNER */}
        {isNightMode && (
          <div className="mb-6 p-4 rounded-2xl bg-blue-950/40 border border-blue-500/40 flex items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <Moon className="w-6 h-6 text-blue-400 animate-pulse" />
              <div>
                <h4 className="text-sm font-bold text-blue-200">
                  Night Guardian (Sleep Shield) Armed • Bedroom Standby Active
                </h4>
                <p className="text-xs text-slate-400">
                  Visual camera popups are muted for restful sleep. On-device microphone is listening 24/7 for 3:00 AM bathroom falls, groans, or cries for help.
                </p>
              </div>
            </div>
            <button
              onClick={() => handleAnalyzeDistress("I got up to use the bathroom in the dark, slipped on the rug, and my hip is broken!")}
              className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-bold whitespace-nowrap shadow-lg flex items-center space-x-1"
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Simulate 3 AM Night Fall</span>
            </button>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 1: EMERGENCY FALL GUARDIAN                             */}
        {/* ========================================================= */}
        {activeTab === 'guardian' && (
          <div className="space-y-8">
            <div className={`border rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden transition-colors ${
              isNightMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-900 border-slate-800'
            }`}>
              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-800">
                <div>
                  <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold mb-3">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>{profile.devicePlacement.replace('_', ' ')} Standby Active</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                    Senior Safety Monitor: {profile.name} (Age {profile.age})
                  </h2>
                  <p className="text-slate-400 text-sm mt-1 max-w-2xl">
                    100% on-device acoustic crash and distress analysis via Gemini Nano.
                    {profile.isAnticoagulant && (
                      <span className="text-rose-400 font-semibold block mt-1">
                        ⚠️ Critical Alert: Active on Blood Thinners ({profile.anticoagulantName}) • Intracranial trauma fast-track protocol armed.
                      </span>
                    )}
                  </p>
                </div>

                <div className="flex flex-col items-center">
                  <button
                    onClick={toggleListening}
                    className={`w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300 shadow-xl ${
                      isListening 
                        ? 'bg-rose-600 text-white animate-bounce ring-4 ring-rose-400/50' 
                        : 'bg-slate-800 hover:bg-slate-700 text-rose-400 border-2 border-rose-500/40 hover:scale-105'
                    }`}
                  >
                    {isListening ? <Mic className="w-9 h-9" /> : <MicOff className="w-9 h-9" />}
                  </button>
                  <span className="text-xs font-medium text-slate-400 mt-2">
                    {isListening ? 'Listening locally...' : 'Tap to Test Voice'}
                  </span>
                </div>
              </div>

              {/* Quick Simulation Triggers */}
              <div className="mt-6 pt-2">
                <span className="text-xs uppercase tracking-wider text-slate-400 font-bold mb-3 block">
                  One-Click Simulation Scenarios:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <button
                    onClick={() => handleAnalyzeDistress("I slipped on the wet bathroom tiles and my right hip hurts so bad, I can't get up!")}
                    className="p-3.5 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 hover:border-rose-500/50 text-left transition-all"
                  >
                    <div className="flex items-center space-x-2 text-rose-400 font-semibold text-xs mb-1">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      <span>Severe Bathroom Fall</span>
                    </div>
                    <p className="text-xs text-slate-300 line-clamp-2">
                      "I slipped on the wet bathroom tiles and my right hip hurts so bad, I can't get up!"
                    </p>
                  </button>

                  <button
                    onClick={() => handleAnalyzeDistress("My chest feels so tight and heavy, and I'm very dizzy.")}
                    className="p-3.5 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 hover:border-amber-500/50 text-left transition-all"
                  >
                    <div className="flex items-center space-x-2 text-amber-400 font-semibold text-xs mb-1">
                      <Heart className="w-3.5 h-3.5" />
                      <span>Cardiac / Chest Distress</span>
                    </div>
                    <p className="text-xs text-slate-300 line-clamp-2">
                      "My chest feels so tight and heavy, and I'm very dizzy."
                    </p>
                  </button>

                  <button
                    onClick={() => handleAnalyzeDistress("Sorry, I just dropped my shampoo bottle, I am completely fine.")}
                    className="p-3.5 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 hover:border-emerald-500/50 text-left transition-all"
                  >
                    <div className="flex items-center space-x-2 text-emerald-400 font-semibold text-xs mb-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>False Alarm (Dropped Item)</span>
                    </div>
                    <p className="text-xs text-slate-300 line-clamp-2">
                      "Sorry, I just dropped my shampoo bottle, I am completely fine."
                    </p>
                  </button>
                </div>
              </div>
            </div>

            {/* Distress Result Card */}
            {distressResult && (
              <div className={`rounded-3xl border p-6 sm:p-8 transition-all ${
                distressResult.severity === 'CRITICAL' 
                  ? 'bg-rose-950/40 border-rose-500/60 shadow-2xl shadow-rose-950/50' 
                  : distressResult.severity === 'FALSE_ALARM'
                    ? 'bg-emerald-950/30 border-emerald-500/40'
                    : 'bg-slate-900 border-slate-800'
              }`}>
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
                  <div className="flex items-center space-x-3">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-extrabold ${
                      distressResult.severity === 'CRITICAL'
                        ? 'bg-rose-600 text-white animate-pulse'
                        : distressResult.severity === 'FALSE_ALARM'
                          ? 'bg-emerald-600 text-white'
                          : 'bg-amber-600 text-white'
                    }`}>
                      {distressResult.severity}
                    </span>
                    <h3 className="text-xl font-bold text-white">
                      {distressResult.incidentType.replace('_', ' ')}
                    </h3>
                  </div>
                  <span className="text-xs font-mono text-emerald-400">
                    ⚡ {distressResult.latencyMs}ms on-device
                  </span>
                </div>

                <div className="mt-4 p-4 rounded-2xl bg-rose-950/20 border border-rose-500/30">
                  {spokenInput && (
                    <p className="text-xs text-slate-300 italic mb-2">Detected speech: "{spokenInput}"</p>
                  )}
                  <span className="text-xs font-bold text-rose-300 block mb-1">Spoken Voice Response:</span>
                  <p className="text-white font-semibold">"{distressResult.immediateVoiceResponse}"</p>
                </div>

                {countdown !== null && countdown > 0 && (
                  <div className="mt-6 p-6 rounded-2xl bg-rose-900/40 border border-rose-500/60 flex items-center justify-between gap-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 rounded-full border-4 border-rose-500 flex items-center justify-center font-black text-2xl text-white bg-rose-950 animate-pulse">
                        {countdown}s
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-white">Emergency Dispatch Countdown</h4>
                        <p className="text-xs text-slate-300">
                          Transmitting Lockbox Code [{profile.lockboxCode}] and Warfarin alert to paramedics upon expiration.
                        </p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={cancelEmergency}
                        className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs"
                      >
                        I AM OKAY
                      </button>
                      <button
                        onClick={triggerCloudEscalation}
                        className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs"
                      >
                        ESCALATE NOW
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Paramedic Cloud Report */}
            {isEscalatingCloud && (
              <div className="p-6 rounded-3xl bg-blue-950/40 border border-blue-500/50 text-center text-sm text-blue-300 animate-pulse">
                Escalating to Firebase AI Logic (Gemini 2.5 Flash Cloud)...
              </div>
            )}

            {paramedicReport && (
              <div className="rounded-3xl bg-blue-950/20 border-2 border-blue-500/60 p-6 sm:p-8 space-y-4">
                <div className="flex items-center space-x-3 pb-3 border-b border-blue-500/30">
                  <Ambulance className="w-7 h-7 text-blue-400" />
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      Paramedic Dossier Dispatched ({paramedicReport.generatedBy})
                    </h3>
                    <p className="text-xs text-slate-400">Incident ID: {paramedicReport.incidentId} • {paramedicReport.timestamp}</p>
                  </div>
                </div>

                <div className="p-3 bg-rose-950/40 border border-rose-500/40 rounded-xl text-xs text-rose-300 font-bold flex items-center space-x-2">
                  <Key className="w-4 h-4 text-amber-400" />
                  <span>{paramedicReport.lockboxAccessInstructions}</span>
                </div>

                <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 text-xs text-slate-200 font-mono">
                  {paramedicReport.caregiverAlertMessage}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 2: MEDICATIONS & NUTRITION GUARDIAN (NEW FEATURE)     */}
        {/* ========================================================= */}
        {activeTab === 'meds' && (
          <div className="space-y-8">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-800">
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-indigo-500/10 border border-indigo-500/30 rounded-2xl text-indigo-400">
                    <Pill className="w-7 h-7" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">
                      Medication & Nutrition Adherence Guardian
                    </h2>
                    <p className="text-xs text-slate-400">
                      Timed voice alarms, food pairings, automated pill inventory decrementing, and 3-strike missed dose escalation to Sarah Vance.
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => setShowAddMedModal(true)}
                    className="px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white rounded-xl text-xs font-bold flex items-center space-x-1.5"
                  >
                    <Plus className="w-4 h-4 text-indigo-400" />
                    <span>Add Prescription</span>
                  </button>

                  <button
                    onClick={triggerMedicationAlarm}
                    className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold shadow-lg flex items-center space-x-1.5"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>Test 8:00 AM Pill Alarm</span>
                  </button>
                </div>
              </div>

              {/* Medication Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                {medications.map(med => {
                  const isLowStock = med.pillsRemaining <= med.refillThreshold;
                  return (
                    <div 
                      key={med.id}
                      className={`p-5 rounded-2xl border transition-all ${
                        isLowStock 
                          ? 'bg-rose-950/30 border-rose-500/60' 
                          : 'bg-slate-950 border-slate-800'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <div>
                          <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">
                            {med.scheduledTime} • {med.mealAssociation}
                          </span>
                          <h4 className="text-lg font-bold text-white mt-1">{med.name}</h4>
                          <span className="text-xs text-slate-400">{med.dosage} ({med.category})</span>
                        </div>
                        {isLowStock ? (
                          <span className="px-2 py-1 bg-rose-600 text-white text-xs font-bold rounded-lg animate-pulse">
                            LOW STOCK
                          </span>
                        ) : (
                          <span className="px-2 py-1 bg-emerald-950 text-emerald-300 border border-emerald-500/40 text-xs font-bold rounded-lg">
                            STOCKED
                          </span>
                        )}
                      </div>

                      <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-xs text-slate-300 space-y-1 mb-4">
                        <div className="flex items-center space-x-1.5 text-amber-300 font-semibold">
                          <Utensils className="w-3.5 h-3.5" />
                          <span>Food Pairing Instructions:</span>
                        </div>
                        <p>{med.foodInstructions}</p>
                      </div>

                      {/* Pill Inventory Counter */}
                      <div className="space-y-2 pt-2 border-t border-slate-800/80">
                        <div className="flex justify-between text-xs">
                          <span className="text-slate-400">Pill Supply Remaining:</span>
                          <span className={`font-mono font-bold ${isLowStock ? 'text-rose-400' : 'text-emerald-400'}`}>
                            {med.pillsRemaining} of {med.pillsTotal} pills
                          </span>
                        </div>
                        <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                          <div 
                            className={`h-full transition-all ${isLowStock ? 'bg-rose-500' : 'bg-emerald-500'}`}
                            style={{ width: `${(med.pillsRemaining / med.pillsTotal) * 100}%` }}
                          />
                        </div>

                        {/* Refill Button if Low */}
                        {isLowStock && (
                          <button
                            onClick={() => handleOrderRefill(med.name)}
                            className="w-full mt-3 py-2 px-3 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 shadow"
                          >
                            <Send className="w-3.5 h-3.5" />
                            <span>Request Refill ({med.pillsRemaining} Days Left)</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 3: VISUAL CHECK-IN & POLICE CHAIN (SUGGESTION 1)       */}
        {/* ========================================================= */}
        {activeTab === 'checkin' && (
          <div className="space-y-8">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-800">
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl text-emerald-400">
                    <Camera className="w-7 h-7" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">
                      Automated 1-Minute Visual Check-In & Police Chain
                    </h2>
                    <p className="text-xs text-slate-400">
                      Visual camera check with 3-strike escalation. Calls family 3 times, then transmits direct 911 dispatch.
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => setAutoCheckEnabled(!autoCheckEnabled)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                      autoCheckEnabled 
                        ? 'bg-emerald-600 text-white border-emerald-500' 
                        : 'bg-slate-800 text-slate-400 border-slate-700'
                    }`}
                  >
                    Auto-Check: {autoCheckEnabled ? 'ENABLED (Every 60s)' : 'PAUSED'}
                  </button>

                  <button
                    onClick={triggerWellnessCheckIn}
                    className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold shadow-lg flex items-center space-x-1.5"
                  >
                    <Siren className="w-3.5 h-3.5" />
                    <span>Trigger Check-In Now</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                  <div className="text-xs font-bold text-emerald-400 mb-1">STAGE 1: Camera Visual Check</div>
                  <p className="text-xs text-slate-300">
                    Front camera activates with spoken prompt. Senior has <strong>3 attempts (15s each)</strong> to confirm safety.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                  <div className="text-xs font-bold text-amber-400 mb-1">STAGE 2: Family Escalation</div>
                  <p className="text-xs text-slate-300">
                    Auto-dials primary caregiver ({profile.emergencyContacts[0]?.name || 'Sarah Vance'}) <strong>3 consecutive times</strong>.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                  <div className="text-xs font-bold text-rose-400 mb-1">STAGE 3: Police & 911 Dispatch</div>
                  <p className="text-xs text-slate-300">
                    Transmits emergency dispatch to <strong>Local Police (911)</strong> with Lockbox Code [{profile.lockboxCode}].
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 4: CCTV & CAREGIVER LIVE PORTAL (SUGGESTION 2)          */}
        {/* ========================================================= */}
        {activeTab === 'cctv' && (
          <div className="space-y-8">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-800">
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-blue-500/10 border border-blue-500/30 rounded-2xl text-blue-400">
                    <Video className="w-7 h-7" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">
                      Caregiver Remote CCTV & Camera Portal
                    </h2>
                    <p className="text-xs text-slate-400">
                      Authorized family members can monitor common home areas and speak through the two-way intercom.
                    </p>
                  </div>
                </div>
                <span className="text-xs font-mono text-emerald-400 font-semibold bg-emerald-950 px-3 py-1 rounded-full border border-emerald-500/40">
                  4 CAMERAS ONLINE
                </span>
              </div>

              <div className="flex space-x-3 mt-6 border-b border-slate-800 pb-4 overflow-x-auto">
                <button
                  onClick={() => setSelectedCCTV('device')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    selectedCCTV === 'device' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  Tablet Front Camera ({profile.devicePlacement})
                </button>
                <button
                  onClick={() => setSelectedCCTV('living')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    selectedCCTV === 'living' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  CCTV: Living Room
                </button>
                <button
                  onClick={() => setSelectedCCTV('hallway')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    selectedCCTV === 'hallway' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  CCTV: Entrance & Hallway
                </button>
                <button
                  onClick={() => setSelectedCCTV('kitchen')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    selectedCCTV === 'kitchen' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  CCTV: Kitchen
                </button>
              </div>

              <div className="mt-6 relative rounded-2xl overflow-hidden bg-black aspect-video max-h-[500px] flex items-center justify-center border border-slate-800 shadow-2xl">
                {selectedCCTV === 'device' ? (
                  <div className="w-full h-full relative flex items-center justify-center bg-slate-950">
                    <video 
                      ref={videoRef} 
                      autoPlay 
                      playsInline 
                      muted 
                      className={`w-full h-full object-cover ${cameraActive ? 'block' : 'hidden'}`}
                    />
                    {!cameraActive && (
                      <div className="text-center space-y-3 p-6">
                        <Camera className="w-16 h-16 text-slate-600 mx-auto" />
                        <p className="text-slate-400 text-sm">Tablet Camera in Standby</p>
                        <button
                          onClick={startCamera}
                          className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl"
                        >
                          Enable Live Camera Feed
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="w-full h-full relative flex items-center justify-center bg-slate-950">
                    <div className="text-center space-y-2 z-10">
                      <Radio className="w-12 h-12 text-emerald-400 mx-auto animate-pulse" />
                      <h4 className="text-lg font-bold text-white capitalize">{selectedCCTV} Camera Stream</h4>
                      <p className="text-xs text-slate-400 font-mono">Secure RTSP Feed: 1080p @ 30fps</p>
                    </div>
                  </div>
                )}

                <div className="absolute bottom-4 right-4 flex space-x-2">
                  <button
                    onClick={() => {
                      setCctvIntercomActive(!cctvIntercomActive);
                      speakText(cctvIntercomActive ? "Intercom disconnected." : "Caregiver intercom connected. Mom, can you hear me?");
                    }}
                    className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 shadow-lg ${
                      cctvIntercomActive ? 'bg-rose-600 text-white animate-pulse' : 'bg-slate-800/90 text-white'
                    }`}
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>{cctvIntercomActive ? 'Intercom Speaking...' : 'Two-Way Intercom'}</span>
                  </button>
                  <button
                    onClick={triggerWellnessCheckIn}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold"
                  >
                    Request Visual Check
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 5: SCAM DEFENSE                                       */}
        {/* ========================================================= */}
        {activeTab === 'scam' && (
          <div className="space-y-8">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl">
              <div className="flex items-center space-x-3 mb-4">
                <PhoneCall className="w-7 h-7 text-amber-400" />
                <h2 className="text-2xl font-bold text-white">Predatory Phone Scam Defense</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
                <button
                  onClick={() => handleScreenScam("Grandma, this is your grandson Tyler. I'm in jail in Mexico. Please don't tell mom! Buy $2,500 in Apple gift cards for bail.")}
                  className="p-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-left text-xs"
                >
                  <strong className="text-amber-400 block mb-1">🚨 Grandparent Bail Scam</strong>
                  "Grandma, I'm in jail in Mexico... buy $2,500 in Apple gift cards..."
                </button>
                <button
                  onClick={() => handleScreenScam("This is Officer Miller from the IRS. Your Social Security number is suspended. Wire transfer money immediately.")}
                  className="p-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-left text-xs"
                >
                  <strong className="text-rose-400 block mb-1">🚨 IRS Arrest Scam</strong>
                  "This is Officer Miller from the IRS. Your Social Security number is suspended..."
                </button>
                <button
                  onClick={() => handleScreenScam("Hi Mom, Sarah here! Just checking in to see if you need groceries on Sunday.")}
                  className="p-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-left text-xs"
                >
                  <strong className="text-emerald-400 block mb-1">✅ Family Call</strong>
                  "Hi Mom, Sarah here! Just checking in to see if you need groceries..."
                </button>
              </div>
            </div>

            {isAnalyzingScam && (
              <div className="p-4 rounded-xl bg-amber-950/30 text-amber-300 text-xs animate-pulse">
                Analyzing caller audio with On-Device Gemini Nano...
              </div>
            )}

            {scamResult && !isAnalyzingScam && (
              <div className={`p-6 rounded-3xl border ${scamResult.isScam ? 'bg-rose-950/40 border-rose-500' : 'bg-emerald-950/30 border-emerald-500'}`}>
                {callerTranscript && (
                  <p className="text-xs text-slate-400 mb-2 italic">"{callerTranscript}"</p>
                )}
                <h3 className="text-lg font-bold text-white mb-2">{scamResult.scamCategory}</h3>
                <p className="text-sm font-bold text-rose-300">"{scamResult.immediateAdvice}"</p>
              </div>
            )}
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 6: PROFILE & MEDICAL VAULT                            */}
        {/* ========================================================= */}
        {activeTab === 'profile' && (
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-800">
              <div>
                <h2 className="text-2xl font-bold text-white">{profile.name} (Age {profile.age})</h2>
                <p className="text-xs text-slate-400">{profile.livingStatus} • Address: {profile.homeAddress}</p>
              </div>
              <button
                onClick={() => {
                  setTempProfile(profile);
                  setShowOnboarding(true);
                  setOnboardingStep(1);
                }}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-bold flex items-center space-x-1.5"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Edit Profile / Re-Run Setup Wizard</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block mb-2">
                  Emergency Ingress Access:
                </span>
                <p className="text-sm font-bold text-white">Front Door Lockbox: <span className="font-mono text-emerald-400">{profile.lockboxCode}</span></p>
                <p className="text-xs text-slate-400 mt-1">Provided to 911 dispatch to avoid forced door breach.</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                <span className="text-xs font-bold text-rose-400 uppercase tracking-wider block mb-2">
                  Mobility & Anticoagulant Risk:
                </span>
                <p className="text-xs text-slate-200"><strong>Mobility:</strong> {profile.mobilityAid}</p>
                <p className="text-xs text-slate-200"><strong>Fallen Past Year:</strong> {profile.hasFallenPastYear ? 'YES' : 'NO'}</p>
                <p className="text-xs text-rose-300 font-bold mt-1">
                  Blood Thinners: {profile.isAnticoagulant ? profile.anticoagulantName : 'None'}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                <span className="text-xs font-bold text-blue-400 uppercase tracking-wider block mb-2">
                  Night Guardian Bedtime Hours:
                </span>
                <p className="text-xs text-slate-200">Sleep: <strong>{profile.bedtimeStart}</strong> to <strong>{profile.bedtimeEnd}</strong></p>
                <p className="text-xs text-slate-400 mt-1">Visual checks pause automatically during these hours.</p>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 7: ARCHITECTURE INSPECTOR                             */}
        {/* ========================================================= */}
        {activeTab === 'inspector' && (
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
            <h2 className="text-2xl font-bold text-white">Hybrid Architecture Inspector</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/30 text-xs space-y-2">
                <strong className="text-emerald-400 block text-sm">🟢 Layer 1: On-Device (Gemini Nano)</strong>
                <p>• Runs locally in memory with 0 bytes sent over network (Bathroom safe).</p>
                <p>• Passive acoustic crash & fall analysis with ~140ms latency.</p>
                <p>• Medication schedule & adherence tracking with offline audio alarms.</p>
              </div>
              <div className="p-4 rounded-xl bg-blue-950/20 border border-blue-500/30 text-xs space-y-2">
                <strong className="text-blue-400 block text-sm">🔵 Layer 2: Cloud Escalation (Firebase AI Logic)</strong>
                <p>• Uses official <code>firebase/ai</code> SDK with Gemini 2.5 Flash.</p>
                <p>• Generates clinical paramedic dispatch dossiers with Lockbox Code [{profile.lockboxCode}].</p>
                <p>• Coordinates family SMS alerts, missed dose notifications, and 911 police dispatch packets.</p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ========================================================= */}
      {/* MODAL: 8:00 AM MEDICATION & MEAL ALARM (NEW FEATURE)      */}
      {/* ========================================================= */}
      {isMedAlarmOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border-2 border-indigo-500/80 rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative text-center">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
              <div className="flex items-center space-x-2 text-indigo-400 font-bold text-xs">
                <Pill className="w-4 h-4 animate-bounce" />
                <span>SCHEDULED MEDICATION & BREAKFAST ALARM</span>
              </div>
              <span className={`text-xs px-2.5 py-0.5 rounded-full font-bold ${
                medAlarmStrike === 1 ? 'bg-amber-500/20 text-amber-300' : 'bg-rose-500/20 text-rose-300 animate-pulse'
              }`}>
                Reminder Attempt {medAlarmStrike} of 3
              </span>
            </div>

            <div className="p-3 bg-indigo-950/40 rounded-2xl border border-indigo-500/40 mb-6 flex items-center space-x-3 text-left">
              <Utensils className="w-8 h-8 text-amber-400 flex-shrink-0" />
              <div>
                <strong className="text-white text-sm block">Breakfast & Morning Hydration:</strong>
                <span className="text-xs text-slate-300">
                  Please drink a full glass of water and take with breakfast oatmeal to prevent stomach distress.
                </span>
              </div>
            </div>

            <h3 className="text-2xl font-black text-white mb-4">
              {profile.name}, time for morning medicine:
            </h3>

            {/* Pills to take */}
            <div className="space-y-3 mb-6 text-left">
              <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 flex items-center justify-between">
                <div>
                  <strong className="text-white block text-sm">Warfarin (Coumadin) 5mg</strong>
                  <span className="text-xs text-slate-400">Blood Thinner • Prevents strokes & clots</span>
                </div>
                <span className="px-3 py-1 bg-indigo-600 text-white rounded-lg text-xs font-bold font-mono">1 Tablet</span>
              </div>

              <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 flex items-center justify-between">
                <div>
                  <strong className="text-white block text-sm">Lisinopril 10mg</strong>
                  <span className="text-xs text-slate-400">Blood Pressure • Take with food</span>
                </div>
                <span className="px-3 py-1 bg-indigo-600 text-white rounded-lg text-xs font-bold font-mono">1 Tablet</span>
              </div>
            </div>

            {/* Missed dose escalation message if strike 3 */}
            {medEscalationSent && (
              <div className="mb-6 p-4 rounded-xl bg-rose-950 border border-rose-500 text-rose-200 text-xs font-bold text-left animate-pulse">
                🚨 MISSED DOSE ALERT: 3 reminders passed unacknowledged. Urgent alert SMS dispatched to daughter Sarah Vance (+1 555-234-5678).
              </div>
            )}

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                onClick={handleConfirmMedTaken}
                className="col-span-2 py-4 px-6 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm rounded-2xl shadow-lg transition-transform hover:scale-105 flex items-center justify-center space-x-2"
              >
                <CheckCircle2 className="w-5 h-5" />
                <span>I HAVE TAKEN MY MEDICINES</span>
              </button>

              <button
                onClick={handleMissedMedStrike}
                className="py-4 px-3 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs rounded-2xl border border-slate-700"
              >
                Missed Dose ({medAlarmStrike}/3)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL: ADD PRESCRIPTION                                   */}
      {/* ========================================================= */}
      {showAddMedModal && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border-2 border-indigo-500/80 rounded-3xl max-w-md w-full p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-white mb-4">Add Prescribed Medication</h3>
            <div className="space-y-3 text-xs">
              <div>
                <label className="text-slate-400 block mb-1">Medication Name:</label>
                <input
                  type="text"
                  placeholder="e.g. Metformin"
                  value={newMedName}
                  onChange={e => setNewMedName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                />
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Dosage:</label>
                <input
                  type="text"
                  placeholder="e.g. 500mg Tablet"
                  value={newMedDosage}
                  onChange={e => setNewMedDosage(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 block mb-1">Timing:</label>
                  <input
                    type="text"
                    value={newMedTime}
                    onChange={e => setNewMedTime(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">Initial Pill Count:</label>
                  <input
                    type="number"
                    value={newMedPills}
                    onChange={e => setNewMedPills(parseInt(e.target.value) || 30)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-4">
                <button
                  onClick={() => setShowAddMedModal(false)}
                  className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl font-bold"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddMedication}
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold"
                >
                  Save Medication
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ONBOARDING WIZARD MODAL */}
      {showOnboarding && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-lg flex items-center justify-center p-4">
          <div className="bg-slate-900 border-2 border-rose-500/80 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
              <div className="flex items-center space-x-2">
                <ShieldAlert className="w-5 h-5 text-rose-500" />
                <h3 className="text-lg font-bold text-white">SilverGuard Setup & Safety Assessment</h3>
              </div>
              <span className="text-xs font-mono text-slate-400">Step {onboardingStep} of 4</span>
            </div>

            {/* STEP 1: INSTALLER PERSONA & SENIOR IDENTITY */}
            {onboardingStep === 1 && (
              <div className="space-y-4">
                <h4 className="text-xl font-bold text-white">Who is setting up this guardian device?</h4>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setTempProfile({ ...tempProfile, installerPersona: 'CAREGIVER' })}
                    className={`p-4 rounded-2xl border text-left transition-all ${
                      tempProfile.installerPersona === 'CAREGIVER'
                        ? 'bg-rose-950/60 border-rose-500 text-white'
                        : 'bg-slate-800 border-slate-700 text-slate-300'
                    }`}
                  >
                    <User className="w-6 h-6 text-rose-400 mb-1" />
                    <strong className="block text-sm">Family Caregiver</strong>
                    <span className="text-xs text-slate-400">Setting up for my parent</span>
                  </button>

                  <button
                    onClick={() => setTempProfile({ ...tempProfile, installerPersona: 'SENIOR_SELF' })}
                    className={`p-4 rounded-2xl border text-left transition-all ${
                      tempProfile.installerPersona === 'SENIOR_SELF'
                        ? 'bg-rose-950/60 border-rose-500 text-white'
                        : 'bg-slate-800 border-slate-700 text-slate-300'
                    }`}
                  >
                    <Heart className="w-6 h-6 text-emerald-400 mb-1" />
                    <strong className="block text-sm">Senior (Self-Setup)</strong>
                    <span className="text-xs text-slate-400">Setting up for myself</span>
                  </button>
                </div>

                <div className="space-y-3 pt-2">
                  <div>
                    <label className="text-xs text-slate-400 font-semibold block mb-1">Senior's Full Name:</label>
                    <input
                      type="text"
                      value={tempProfile.name}
                      onChange={e => setTempProfile({ ...tempProfile, name: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs text-slate-400 font-semibold block mb-1">Age:</label>
                      <input
                        type="number"
                        value={tempProfile.age}
                        onChange={e => setTempProfile({ ...tempProfile, age: parseInt(e.target.value) || 75 })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-slate-400 font-semibold block mb-1">Key Lockbox Code (For EMS):</label>
                      <input
                        type="text"
                        value={tempProfile.lockboxCode}
                        placeholder="#4821"
                        onChange={e => setTempProfile({ ...tempProfile, lockboxCode: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm font-mono text-emerald-400 font-bold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-slate-400 font-semibold block mb-1">Home Address (Required for Police/911):</label>
                    <input
                      type="text"
                      value={tempProfile.homeAddress}
                      onChange={e => setTempProfile({ ...tempProfile, homeAddress: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2: MOBILITY & FALL HISTORY */}
            {onboardingStep === 2 && (
              <div className="space-y-4">
                <h4 className="text-xl font-bold text-white">Mobility & CDC Fall Assessment</h4>
                <div>
                  <label className="text-xs text-slate-400 font-semibold block mb-2">Does the senior use a walking aid?</label>
                  <div className="grid grid-cols-4 gap-2">
                    {(['NONE', 'CANE', 'WALKER', 'WHEELCHAIR'] as MobilityAid[]).map(aid => (
                      <button
                        key={aid}
                        onClick={() => setTempProfile({ ...tempProfile, mobilityAid: aid })}
                        className={`p-3 rounded-xl border text-center text-xs font-bold transition-all ${
                          tempProfile.mobilityAid === aid
                            ? 'bg-rose-600 text-white border-rose-500'
                            : 'bg-slate-800 text-slate-300 border-slate-700'
                        }`}
                      >
                        {aid}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <label className="text-xs text-slate-400 font-semibold block mb-2">Has the senior fallen in the past 12 months?</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setTempProfile({ ...tempProfile, hasFallenPastYear: true })}
                      className={`p-3 rounded-xl border text-center text-xs font-bold transition-all ${
                        tempProfile.hasFallenPastYear
                          ? 'bg-rose-950 border-rose-500 text-rose-300'
                          : 'bg-slate-800 border-slate-700 text-slate-300'
                      }`}
                    >
                      ⚠️ YES (High Fall Risk)
                    </button>
                    <button
                      onClick={() => setTempProfile({ ...tempProfile, hasFallenPastYear: false })}
                      className={`p-3 rounded-xl border text-center text-xs font-bold transition-all ${
                        !tempProfile.hasFallenPastYear
                          ? 'bg-emerald-950 border-emerald-500 text-emerald-300'
                          : 'bg-slate-800 border-slate-700 text-slate-300'
                      }`}
                    >
                      NO PRIOR FALLS
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: BLOOD THINNERS & HIGH-RISK MEDS */}
            {onboardingStep === 3 && (
              <div className="space-y-4">
                <h4 className="text-xl font-bold text-white">Critical Medication Protocol</h4>
                <div className="p-4 rounded-2xl bg-rose-950/40 border border-rose-500/60 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <strong className="text-sm text-white block">Active on Blood Thinners / Anticoagulants?</strong>
                      <span className="text-xs text-slate-300">Warfarin, Eliquis, Plavix, Xarelto, or daily Aspirin</span>
                    </div>
                    <button
                      onClick={() => setTempProfile({ ...tempProfile, isAnticoagulant: !tempProfile.isAnticoagulant })}
                      className={`w-12 h-6 rounded-full transition-colors relative ${
                        tempProfile.isAnticoagulant ? 'bg-rose-600' : 'bg-slate-700'
                      }`}
                    >
                      <span className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-transform ${
                        tempProfile.isAnticoagulant ? 'right-1' : 'left-1'
                      }`} />
                    </button>
                  </div>

                  {tempProfile.isAnticoagulant && (
                    <input
                      type="text"
                      placeholder="Medication name (e.g. Warfarin 5mg daily)"
                      value={tempProfile.anticoagulantName}
                      onChange={e => setTempProfile({ ...tempProfile, anticoagulantName: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                    />
                  )}
                </div>
              </div>
            )}

            {/* STEP 4: CONTACTS, SLEEP SCHEDULE & PLACEMENT */}
            {onboardingStep === 4 && (
              <div className="space-y-4">
                <h4 className="text-xl font-bold text-white">Escalation & Night Guardian Schedule</h4>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-slate-400 font-semibold block mb-1">Caregiver Name & Phone:</label>
                    <input
                      type="text"
                      value={tempProfile.emergencyContacts[0]?.phone || ''}
                      placeholder="+1 (555) 234-5678"
                      onChange={e => {
                        const updated = [...tempProfile.emergencyContacts];
                        updated[0] = { ...updated[0], phone: e.target.value };
                        setTempProfile({ ...tempProfile, emergencyContacts: updated });
                      }}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-slate-400 font-semibold block mb-1">Device Placement:</label>
                    <select
                      value={tempProfile.devicePlacement}
                      onChange={e => setTempProfile({ ...tempProfile, devicePlacement: e.target.value as DevicePlacement })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                    >
                      <option value="BATHROOM_COUNTER">Bathroom Counter (Vanity)</option>
                      <option value="BEDSIDE_NIGHTSTAND">Bedside Nightstand</option>
                      <option value="LIVING_ROOM">Living Room Counter</option>
                    </select>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-blue-950/30 border border-blue-500/40">
                  <label className="text-xs font-bold text-blue-300 block mb-2">
                    🌙 Night Guardian (Sleep Shield) Scheduled Hours:
                  </label>
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <span className="text-slate-400 block mb-1">Bedtime (Popups Pause):</span>
                      <input
                        type="time"
                        value={tempProfile.bedtimeStart}
                        onChange={e => setTempProfile({ ...tempProfile, bedtimeStart: e.target.value })}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1.5 text-white"
                      />
                    </div>
                    <div>
                      <span className="text-slate-400 block mb-1">Wake Time (Morning Check):</span>
                      <input
                        type="time"
                        value={tempProfile.bedtimeEnd}
                        onChange={e => setTempProfile({ ...tempProfile, bedtimeEnd: e.target.value })}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1.5 text-white"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Modal Controls */}
            <div className="flex justify-between items-center pt-6 border-t border-slate-800 mt-6">
              {onboardingStep > 1 ? (
                <button
                  onClick={() => setOnboardingStep(onboardingStep - 1)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-xs font-bold text-slate-300"
                >
                  Back
                </button>
              ) : (
                <button
                  onClick={() => setShowOnboarding(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-xs font-bold text-slate-400"
                >
                  Cancel
                </button>
              )}

              {onboardingStep < 4 ? (
                <button
                  onClick={() => setOnboardingStep(onboardingStep + 1)}
                  className="px-6 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold flex items-center space-x-1"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleSaveOnboarding}
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center space-x-1 shadow-lg"
                >
                  <Check className="w-4 h-4" />
                  <span>Save & Arm Guardian</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* FULL-SCREEN MODAL: 1-MINUTE CAMERA WELLNESS CHECK-IN */}
      {isCheckInModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border-2 border-rose-500/80 rounded-3xl max-w-xl w-full p-6 sm:p-8 text-center shadow-2xl relative overflow-hidden">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center space-x-2">
                <span className="w-3 h-3 rounded-full bg-rose-500 animate-ping" />
                <span className="text-xs font-bold text-rose-400 uppercase tracking-wider">
                  Automated Wellness Check-In
                </span>
              </div>
              <span className="text-xs font-mono text-slate-400">
                Attempt {checkInAttempts} of 3
              </span>
            </div>

            <div className="my-6 relative rounded-2xl overflow-hidden bg-black aspect-video flex items-center justify-center border-2 border-rose-500/50 shadow-inner">
              <video 
                ref={videoRef} 
                autoPlay 
                playsInline 
                muted 
                className={`w-full h-full object-cover ${cameraActive ? 'block' : 'hidden'}`}
              />
              {!cameraActive && (
                <div className="p-6 text-center space-y-2">
                  <Camera className="w-12 h-12 text-rose-400 mx-auto animate-bounce" />
                  <p className="text-white text-sm font-bold">Front Camera Mirror Active</p>
                  <p className="text-xs text-slate-400">Please look at the screen</p>
                </div>
              )}
              <div className="absolute top-3 right-3 w-10 h-10 rounded-full bg-rose-600 text-white font-black text-sm flex items-center justify-center shadow-lg">
                {checkInSecondsLeft}s
              </div>
            </div>

            {familyCallAttempts === null && !isCallingPolice && (
              <div className="space-y-4">
                <h3 className="text-2xl font-black text-white">
                  {profile.name}, are you doing okay?
                </h3>
                <p className="text-xs text-slate-300">
                  Please tap the green button to confirm you are safe. If unacknowledged, calls family 3 times, then alerts police with Lockbox Code [{profile.lockboxCode}].
                </p>

                <div className="grid grid-cols-2 gap-4 pt-2">
                  <button
                    onClick={handleConfirmOkay}
                    className="py-4 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-base shadow-lg transition-transform hover:scale-105 flex items-center justify-center space-x-2"
                  >
                    <CheckCircle2 className="w-5 h-5" />
                    <span>YES, I AM OKAY</span>
                  </button>

                  <button
                    onClick={handleConfirmNotOkay}
                    className="py-4 px-6 rounded-2xl bg-rose-700 hover:bg-rose-600 text-white font-extrabold text-base shadow-lg transition-transform hover:scale-105 flex items-center justify-center space-x-2"
                  >
                    <AlertTriangle className="w-5 h-5" />
                    <span>NO, I NEED HELP</span>
                  </button>
                </div>
              </div>
            )}

            {familyCallAttempts !== null && !isCallingPolice && (
              <div className="p-6 rounded-2xl bg-amber-950/50 border border-amber-500/60 space-y-3 animate-pulse">
                <PhoneCall className="w-10 h-10 text-amber-400 mx-auto animate-bounce" />
                <h4 className="text-lg font-black text-amber-300">
                  Calling Family Member ({profile.emergencyContacts[0]?.name || 'Sarah Vance'})...
                </h4>
                <p className="text-xs text-slate-200">
                  Call Attempt <strong>{familyCallAttempts} of 3</strong> in progress...
                </p>
                <div className="flex justify-center space-x-2 pt-2">
                  <span className={`w-3 h-3 rounded-full ${familyCallAttempts >= 1 ? 'bg-amber-400 animate-ping' : 'bg-slate-700'}`} />
                  <span className={`w-3 h-3 rounded-full ${familyCallAttempts >= 2 ? 'bg-amber-400 animate-ping' : 'bg-slate-700'}`} />
                  <span className={`w-3 h-3 rounded-full ${familyCallAttempts >= 3 ? 'bg-amber-400 animate-ping' : 'bg-slate-700'}`} />
                </div>
                <button
                  onClick={handleConfirmOkay}
                  className="mt-4 text-xs text-amber-400 underline"
                >
                  I am okay (Cancel Call)
                </button>
              </div>
            )}

            {isCallingPolice && (
              <div className="p-6 rounded-2xl bg-rose-950/80 border-2 border-rose-500 space-y-4 animate-bounce">
                <Siren className="w-12 h-12 text-rose-500 mx-auto" />
                <h4 className="text-xl font-black text-white">
                  🚨 POLICE & 911 DISPATCH CONTACTED!
                </h4>
                <p className="text-xs text-rose-200">
                  Family member unreachable after 3 attempts. Emergency dispatch packet sent to <strong>Metro Police Department</strong> with address: <strong>{profile.homeAddress}</strong> and Front Door Lockbox Code <strong>[{profile.lockboxCode}]</strong>!
                </p>
                <button
                  onClick={handleConfirmOkay}
                  className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-lg"
                >
                  Confirm False Alarm & Abort Dispatch
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className={`border-t py-6 text-center text-xs transition-colors ${
        isNightMode ? 'bg-black border-slate-900 text-slate-400' : 'bg-slate-950/90 border-slate-900 text-slate-400'
      }`}>
        <p>SilverGuard • Built for the #BuildHybridAI 2026 Hackathon • Google Firebase & Gemini</p>
      </footer>
    </div>
  );
}
