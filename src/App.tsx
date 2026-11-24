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
  Sparkles,
  Lock,
  Camera,
  Video,
  Siren,
  Clock,
  Radio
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
  ScamAnalysisResult 
} from './types';

// Default Demo Senior Profile
const DEFAULT_PROFILE: SeniorProfile = {
  name: "Margaret Vance",
  age: 78,
  livingStatus: "Living Alone (Solitary Senior)",
  knownConditions: ["Hypertension", "Osteoporosis (High fracture risk)", "Atrial Fibrillation"],
  currentMedications: ["Warfarin (Active Anticoagulant/Blood Thinner)", "Lisinopril 10mg", "Vitamin D3"],
  emergencyContacts: [
    { name: "Sarah Vance (Daughter)", relationship: "Primary Family Caregiver", phone: "+1 (555) 234-5678" },
    { name: "Metro Police & Dispatch", relationship: "Local Police / 911 Direct", phone: "911 / EMS Dispatch" }
  ]
};

export default function App() {
  // Navigation
  const [activeTab, setActiveTab] = useState<'guardian' | 'checkin' | 'cctv' | 'scam' | 'profile' | 'inspector'>('guardian');
  
  // Profile
  const [profile] = useState<SeniorProfile>(DEFAULT_PROFILE);

  // Network Simulation (Airplane Mode / Bathroom Dead Zone toggle for judges)
  const [isSimulatedOffline, setIsSimulatedOffline] = useState(false);
  const [nanoProvider, setNanoProvider] = useState<string>('Detecting...');

  // Emergency Guardian State
  const [isListening, setIsListening] = useState(false);
  const [spokenInput, setSpokenInput] = useState('');
  const [distressResult, setDistressResult] = useState<DistressAnalysisResult | null>(null);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [isEscalated, setIsEscalated] = useState(false);
  const [paramedicReport, setParamedicReport] = useState<ParamedicDispatchReport | null>(null);
  const [isEscalatingCloud, setIsEscalatingCloud] = useState(false);

  // ==========================================
  // SUGGESTION 1: ACTIVE 1-MINUTE CAMERA CHECK-IN & 3-STRIKE POLICE ESCALATION
  // ==========================================
  const [autoCheckEnabled, setAutoCheckEnabled] = useState(true);
  const [checkInTimeRemaining, setCheckInTimeRemaining] = useState(60); // 1-minute timer
  const [isCheckInModalOpen, setIsCheckInModalOpen] = useState(false);
  const [checkInAttempts, setCheckInAttempts] = useState(1); // 1, 2, or 3
  const [checkInSecondsLeft, setCheckInSecondsLeft] = useState(15);
  const [familyCallAttempts, setFamilyCallAttempts] = useState<number | null>(null); // 1, 2, 3
  const [isCallingPolice, setIsCallingPolice] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [cameraActive, setCameraActive] = useState(false);

  // ==========================================
  // SUGGESTION 2: CAREGIVER PORTAL & CCTV STATE
  // ==========================================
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
      utterance.rate = 0.95; // Calm, steady pace for seniors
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

  // 1-Minute Recurring Wellness Ping Timer
  useEffect(() => {
    if (!autoCheckEnabled || isCheckInModalOpen) return;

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
  }, [autoCheckEnabled, isCheckInModalOpen]);

  // Start Camera Stream for Check-In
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
      console.warn("Camera access fallback mode:", err);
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
    speakText(`Margaret, check-in time. Are you okay? Please look at the camera and confirm.`);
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
            speakText(`Attempt ${nextAttempt} of 3. Margaret, please press the green button if you are okay.`);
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
  }, [isCheckInModalOpen, checkInAttempts, familyCallAttempts, isCallingPolice]);

  // Phase A: Call Family Member 3 Times
  const startFamilyEscalation = () => {
    speakText("No response detected after 3 attempts. Calling primary caregiver Sarah Vance now.");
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
        speakText("Urgent: Family member unreachable after 3 attempts. Escalating directly to local police and emergency 911 dispatch!");
      }
    }, 4000);

    return () => clearTimeout(familyTimer);
  }, [familyCallAttempts, isCallingPolice]);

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

    const result = await analyzeDistressOnDevice(text, profile);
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

    speakText("Emergency countdown expired. Connecting to Firebase AI Logic to dispatch trauma alerts to Sarah and paramedics.");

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

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Top System Status Bar */}
      <header className="border-b border-slate-800 bg-slate-900/90 backdrop-blur sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-rose-500/10 border border-rose-500/30 rounded-2xl flex items-center justify-center">
              <ShieldAlert className="w-7 h-7 text-rose-500 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-xl font-bold tracking-tight text-white">SilverGuard</h1>
                <span className="px-2 py-0.5 text-xs font-semibold bg-rose-500/20 text-rose-300 border border-rose-500/40 rounded-full">
                  Hybrid AI Guardian
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Senior Fall, Active Camera Wellness & Police Dispatch System
              </p>
            </div>
          </div>

          {/* Engine Badges & Controls */}
          <div className="flex items-center flex-wrap gap-2 text-xs">
            {/* Auto-Check Timer Pill */}
            <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-slate-800 border border-slate-700 text-slate-300">
              <Clock className="w-3.5 h-3.5 text-rose-400" />
              <span>Next Visual Check: <strong className="text-white">{checkInTimeRemaining}s</strong></span>
              <button 
                onClick={triggerWellnessCheckIn}
                className="ml-1 text-rose-400 hover:text-rose-200 underline font-bold"
              >
                (Test Now)
              </button>
            </div>

            {/* On-Device Badge */}
            <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-emerald-950/70 border border-emerald-500/40 text-emerald-300 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <Lock className="w-3.5 h-3.5 text-emerald-400" />
              <span>Nano: {nanoProvider}</span>
            </div>

            {/* Cloud Engine Badge */}
            <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-blue-950/70 border border-blue-500/40 text-blue-300 font-medium">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              <span>Cloud: Firebase AI Logic</span>
            </div>

            {/* Offline Simulator Switch */}
            <button
              onClick={() => setIsSimulatedOffline(!isSimulatedOffline)}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-full border transition-all ${
                isSimulatedOffline 
                  ? 'bg-amber-950/90 border-amber-500/70 text-amber-200' 
                  : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:border-slate-500'
              }`}
            >
              {isSimulatedOffline ? <WifiOff className="w-3.5 h-3.5 text-amber-400" /> : <Wifi className="w-3.5 h-3.5 text-slate-400" />}
              <span>{isSimulatedOffline ? 'Dead Zone (Offline)' : 'Online'}</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-800/70 flex space-x-6 overflow-x-auto text-sm font-medium">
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
            onClick={() => setActiveTab('checkin')}
            className={`py-3 border-b-2 flex items-center space-x-2 whitespace-nowrap transition-colors ${
              activeTab === 'checkin' ? 'border-rose-500 text-rose-400' : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Camera className="w-4 h-4 text-emerald-400" />
            <span>Visual Check-In & Police Chain</span>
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
            <span>Medical Profile</span>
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
        {/* ========================================================= */}
        {/* TAB 1: EMERGENCY FALL GUARDIAN                             */}
        {/* ========================================================= */}
        {activeTab === 'guardian' && (
          <div className="space-y-8">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-800">
                <div>
                  <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold mb-3">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Bathroom Standby Monitoring Active</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                    Senior Safety Monitor: {profile.name} (Age {profile.age})
                  </h2>
                  <p className="text-slate-400 text-sm mt-1 max-w-2xl">
                    Passive bathroom audio monitoring with on-device Gemini Nano, backed by automatic 1-minute visual check-ins and multi-tier family-to-police escalation.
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

              {/* Quick Preset Buttons */}
              <div className="mt-6 pt-2">
                <span className="text-xs uppercase tracking-wider text-slate-400 font-bold mb-3 block">
                  Quick Simulation Triggers:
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
                        <p className="text-xs text-slate-300">Escalating to Firebase AI Logic cloud upon expiration.</p>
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
                  <h3 className="text-xl font-bold text-white">
                    Paramedic Dossier Dispatched ({paramedicReport.generatedBy})
                  </h3>
                </div>
                <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 text-xs text-slate-200 font-mono">
                  {paramedicReport.caregiverAlertMessage}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 2: VISUAL CHECK-IN & 3-STRIKE POLICE CHAIN (SUGGESTION 1) */}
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
                      Every minute, the camera opens to check on the senior. If no response after 3 attempts, calls family 3 times, then automatically calls the police.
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

              {/* Protocol Flow Explainer */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                  <div className="text-xs font-bold text-emerald-400 mb-1">STAGE 1: Camera Visual Check</div>
                  <p className="text-xs text-slate-300">
                    Pops up camera feed with prompt *"Margaret, are you okay?"*. Senior gets <strong>3 attempts (15s each)</strong> to press "Yes".
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                  <div className="text-xs font-bold text-amber-400 mb-1">STAGE 2: Family Escalation</div>
                  <p className="text-xs text-slate-300">
                    If no response after 3 attempts, auto-dials daughter Sarah Vance <strong>3 consecutive times</strong> with automated speech alert.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                  <div className="text-xs font-bold text-rose-400 mb-1">STAGE 3: Police & 911 Dispatch</div>
                  <p className="text-xs text-slate-300">
                    If family does not answer after 3 attempts, SilverGuard directly transmits emergency dispatch to <strong>Local Police (911)</strong>.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 3: CCTV & CAREGIVER LIVE PORTAL (SUGGESTION 2)          */}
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
                      Authorized family members (Sarah Vance) can monitor connected home cameras and speak through the two-way speaker.
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                  <span className="text-xs font-mono text-emerald-400 font-semibold">4 CAMERAS ONLINE</span>
                </div>
              </div>

              {/* Camera Selector Tabs */}
              <div className="flex space-x-3 mt-6 border-b border-slate-800 pb-4 overflow-x-auto">
                <button
                  onClick={() => setSelectedCCTV('device')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    selectedCCTV === 'device' 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  Tablet Front Camera (Bathroom/Bedside)
                </button>

                <button
                  onClick={() => setSelectedCCTV('living')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    selectedCCTV === 'living' 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  CCTV: Living Room
                </button>

                <button
                  onClick={() => setSelectedCCTV('hallway')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    selectedCCTV === 'hallway' 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  CCTV: Hallway & Entrance
                </button>

                <button
                  onClick={() => setSelectedCCTV('kitchen')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    selectedCCTV === 'kitchen' 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  CCTV: Kitchen & Pantry
                </button>
              </div>

              {/* Live Video Monitor Display */}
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
                        <p className="text-slate-400 text-sm">
                          Senior Tablet Standby Camera
                        </p>
                        <button
                          onClick={startCamera}
                          className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl"
                        >
                          Turn On Live Tablet Feed
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="w-full h-full relative flex items-center justify-center bg-slate-950">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40 pointer-events-none" />
                    <div className="text-center space-y-2 z-10">
                      <Radio className="w-12 h-12 text-emerald-400 mx-auto animate-pulse" />
                      <h4 className="text-lg font-bold text-white capitalize">{selectedCCTV} Camera Stream</h4>
                      <p className="text-xs text-slate-400 font-mono">
                        RTSP Secure Feed: 1080p @ 30fps • Motion: CLEAR
                      </p>
                    </div>
                  </div>
                )}

                {/* Stream Overlay HUD */}
                <div className="absolute top-4 left-4 flex items-center space-x-2 text-xs font-mono bg-black/60 backdrop-blur px-3 py-1.5 rounded-lg border border-slate-700">
                  <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                  <span className="text-white font-bold">REC • LIVE STREAM</span>
                  <span className="text-slate-400">| {profile.name} Residence</span>
                </div>

                <div className="absolute bottom-4 right-4 flex space-x-2">
                  <button
                    onClick={() => {
                      setCctvIntercomActive(!cctvIntercomActive);
                      speakText(cctvIntercomActive ? "Intercom disconnected." : "Caregiver intercom connected. Mom, can you hear me?");
                    }}
                    className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 shadow-lg transition-all ${
                      cctvIntercomActive 
                        ? 'bg-rose-600 text-white animate-pulse' 
                        : 'bg-slate-800/90 hover:bg-slate-700 text-white'
                    }`}
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>{cctvIntercomActive ? 'Intercom Active (Speaking)' : 'Speak Through Speaker'}</span>
                  </button>

                  <button
                    onClick={triggerWellnessCheckIn}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold flex items-center space-x-1.5 shadow-lg"
                  >
                    <Siren className="w-4 h-4" />
                    <span>Request Visual Check</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 4: SCAM DEFENSE                                       */}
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
        {/* TAB 5: PROFILE & TAB 6: INSPECTOR                         */}
        {/* ========================================================= */}
        {activeTab === 'profile' && (
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-white mb-4">{profile.name} (Age {profile.age})</h2>
            <p className="text-xs text-slate-400">{profile.livingStatus}</p>
            <div className="mt-4 text-xs space-y-2">
              <p><strong>Conditions:</strong> {profile.knownConditions.join(', ')}</p>
              <p><strong>Medications:</strong> {profile.currentMedications.join(', ')}</p>
            </div>
          </div>
        )}

        {activeTab === 'inspector' && (
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4">
            <h2 className="text-2xl font-bold text-white">Hybrid Architecture Inspector</h2>
            <p className="text-xs text-slate-400">
              Verified Firebase AI Logic (<code>firebase/ai</code>) + Gemini Nano on-device Prompt API.
            </p>
          </div>
        )}
      </main>

      {/* ========================================================= */}
      {/* FULL-SCREEN MODAL: 1-MINUTE CAMERA WELLNESS CHECK-IN      */}
      {/* (SUGGESTION 1: 3-STRIKE ATTEMPTS -> FAMILY -> POLICE)     */}
      {/* ========================================================= */}
      {isCheckInModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border-2 border-rose-500/80 rounded-3xl max-w-xl w-full p-6 sm:p-8 text-center shadow-2xl relative overflow-hidden animate-in fade-in zoom-in duration-200">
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
                  Please tap the green button to confirm you are safe. If no response after Attempt 3, family and police will be alerted.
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
                  Calling Family Member (Sarah Vance)...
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
                  Family member unreachable after 3 attempts. Emergency dispatch packet sent to <strong>Metro Police Department</strong> with home address and medical telemetry!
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
      <footer className="border-t border-slate-900 bg-slate-950/90 py-6 text-center text-xs text-slate-400">
        <p>SilverGuard • Built for the #BuildHybridAI 2026 Hackathon • Google Firebase & Gemini</p>
      </footer>
    </div>
  );
}
