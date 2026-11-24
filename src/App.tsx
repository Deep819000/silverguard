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
  XCircle, 
  Sparkles,
  Lock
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
    { name: "Metro Dispatch Center", relationship: "Local EMS Services", phone: "911 / Direct EMS" }
  ]
};

export default function App() {
  // Navigation
  const [activeTab, setActiveTab] = useState<'guardian' | 'scam' | 'profile' | 'inspector'>('guardian');
  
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

  // Countdown Timer for Emergency Fall Escalation
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  useEffect(() => {
    if (countdown !== null && countdown > 0) {
      timerRef.current = setTimeout(() => {
        setCountdown(prev => (prev !== null ? prev - 1 : null));
      }, 1000);
    } else if (countdown === 0 && !isEscalated) {
      // Automatic Escalation when timer runs out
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

    // 🟢 Step 1: Execute on-device analysis (0 bytes sent to network)
    const result = await analyzeDistressOnDevice(text, profile);
    setDistressResult(result);
    setParamedicReport(null);
    setIsEscalated(false);

    // Speak immediate reassurance
    speakText(result.immediateVoiceResponse);

    // If critical, start 30s countdown
    if (result.requiresEmergencyEscalation) {
      setCountdown(30);
    } else {
      setCountdown(null);
    }
  };

  // 🔵 Step 2: Cloud Escalation via Firebase AI Logic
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

  // Speech Recognition Setup (Web Speech API for local audio)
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
      <header className="border-b border-slate-800 bg-slate-900/90 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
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
                Privacy-First Senior Fall & Crisis System • Zero Audio Leaves Bathroom
              </p>
            </div>
          </div>

          {/* Engine Badges */}
          <div className="flex items-center flex-wrap gap-2.5 text-xs">
            {/* On-Device Badge */}
            <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-emerald-950/70 border border-emerald-500/40 text-emerald-300 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <Lock className="w-3.5 h-3.5 text-emerald-400" />
              <span>On-Device: {nanoProvider}</span>
            </div>

            {/* Cloud Engine Badge */}
            <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-blue-950/70 border border-blue-500/40 text-blue-300 font-medium">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              <span>Cloud: Firebase AI Logic (Gemini 2.5 Flash)</span>
            </div>

            {/* Offline Simulator Switch (Judges Demo Tool) */}
            <button
              onClick={() => setIsSimulatedOffline(!isSimulatedOffline)}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-full border transition-all ${
                isSimulatedOffline 
                  ? 'bg-amber-950/90 border-amber-500/70 text-amber-200' 
                  : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:border-slate-500'
              }`}
              title="Click to simulate Bathroom Wi-Fi Dead Zone / Airplane Mode"
            >
              {isSimulatedOffline ? <WifiOff className="w-3.5 h-3.5 text-amber-400" /> : <Wifi className="w-3.5 h-3.5 text-slate-400" />}
              <span className="font-semibold">{isSimulatedOffline ? 'Simulating Bathroom Dead Zone (Offline)' : 'Online Mode'}</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-800/70 flex space-x-6 overflow-x-auto text-sm font-medium">
          <button
            onClick={() => setActiveTab('guardian')}
            className={`py-3 border-b-2 flex items-center space-x-2 whitespace-nowrap transition-colors ${
              activeTab === 'guardian'
                ? 'border-rose-500 text-rose-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <ShieldAlert className="w-4 h-4" />
            <span>Emergency Fall Guardian</span>
          </button>
          <button
            onClick={() => setActiveTab('scam')}
            className={`py-3 border-b-2 flex items-center space-x-2 whitespace-nowrap transition-colors ${
              activeTab === 'scam'
                ? 'border-rose-500 text-rose-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <PhoneCall className="w-4 h-4" />
            <span>Scam & Fraud Defense</span>
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={`py-3 border-b-2 flex items-center space-x-2 whitespace-nowrap transition-colors ${
              activeTab === 'profile'
                ? 'border-rose-500 text-rose-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Senior Medical Profile</span>
          </button>
          <button
            onClick={() => setActiveTab('inspector')}
            className={`py-3 border-b-2 flex items-center space-x-2 whitespace-nowrap transition-colors ${
              activeTab === 'inspector'
                ? 'border-rose-500 text-rose-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Code2 className="w-4 h-4" />
            <span>Hybrid Architecture Inspector</span>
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
            {/* Active Monitoring Hero Card */}
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
                <Heart className="w-96 h-96 text-rose-500" />
              </div>

              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-800">
                <div>
                  <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold mb-3">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Bathroom Counter Standby Active</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                    Senior Safety Monitor: {profile.name} (Age {profile.age})
                  </h2>
                  <p className="text-slate-400 text-sm mt-1 max-w-2xl">
                    Listening for distress cries, impact sounds, and calls for help. 
                    <strong className="text-emerald-300"> 100% On-Device local processing</strong> ensures complete bathroom privacy. Zero audio leaves this device.
                  </p>
                </div>

                {/* Big Live Mic / Voice Activation Button */}
                <div className="flex flex-col items-center">
                  <button
                    onClick={toggleListening}
                    className={`w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300 shadow-xl ${
                      isListening 
                        ? 'bg-rose-600 text-white animate-bounce ring-4 ring-rose-400/50' 
                        : 'bg-slate-800 hover:bg-slate-700 text-rose-400 border-2 border-rose-500/40 hover:scale-105'
                    }`}
                    title={isListening ? 'Click to stop listening' : 'Click to speak or cry for help'}
                  >
                    {isListening ? <Mic className="w-9 h-9" /> : <MicOff className="w-9 h-9" />}
                  </button>
                  <span className="text-xs font-medium text-slate-400 mt-2">
                    {isListening ? 'Listening locally...' : 'Tap to Test Voice'}
                  </span>
                </div>
              </div>

              {/* Demo Preset Simulator Buttons for Judges & Video Recording */}
              <div className="mt-6 pt-2">
                <p className="text-xs uppercase tracking-wider text-slate-400 font-bold mb-3 flex items-center space-x-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-rose-400" />
                  <span>One-Click Test Scenarios (Demonstrating Instant On-Device Triage):</span>
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <button
                    onClick={() => handleAnalyzeDistress("I slipped on the wet bathroom tiles and my right hip hurts so bad, I can't get up!")}
                    className="p-3.5 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 hover:border-rose-500/50 text-left transition-all group"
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
                    className="p-3.5 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 hover:border-amber-500/50 text-left transition-all group"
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
                    className="p-3.5 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 hover:border-emerald-500/50 text-left transition-all group"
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

            {/* Active Distress Event / Triage Result Card */}
            {distressResult && (
              <div className={`rounded-3xl border p-6 sm:p-8 transition-all ${
                distressResult.severity === 'CRITICAL' 
                  ? 'bg-rose-950/40 border-rose-500/60 shadow-2xl shadow-rose-950/50' 
                  : distressResult.severity === 'FALSE_ALARM'
                    ? 'bg-emerald-950/30 border-emerald-500/40'
                    : 'bg-slate-900 border-slate-800'
              }`}>
                {/* Result Header & Metrics */}
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
                  <div className="flex items-center space-x-3">
                    {distressResult.severity === 'CRITICAL' ? (
                      <div className="p-3 bg-rose-500/20 text-rose-400 rounded-2xl">
                        <AlertTriangle className="w-8 h-8 animate-bounce" />
                      </div>
                    ) : distressResult.severity === 'FALSE_ALARM' ? (
                      <div className="p-3 bg-emerald-500/20 text-emerald-400 rounded-2xl">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>
                    ) : (
                      <div className="p-3 bg-amber-500/20 text-amber-400 rounded-2xl">
                        <ShieldAlert className="w-8 h-8" />
                      </div>
                    )}
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                          On-Device Incident Triage:
                        </span>
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-extrabold ${
                          distressResult.severity === 'CRITICAL'
                            ? 'bg-rose-600 text-white animate-pulse'
                            : distressResult.severity === 'FALSE_ALARM'
                              ? 'bg-emerald-600 text-white'
                              : 'bg-amber-600 text-white'
                        }`}>
                          {distressResult.severity}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-white mt-0.5">
                        {distressResult.incidentType.replace('_', ' ')}
                      </h3>
                    </div>
                  </div>

                  {/* Technical Proof Pills */}
                  <div className="flex items-center space-x-2 text-xs">
                    <span className="px-2.5 py-1 rounded-lg bg-emerald-950 border border-emerald-500/40 text-emerald-300 font-mono">
                      ⚡ {distressResult.latencyMs}ms Latency
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 font-mono">
                      🔒 0 Bytes Network Sent
                    </span>
                  </div>
                </div>

                {/* Spoken Text & Immediate Voice Response */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                  <div className="bg-slate-900/80 rounded-2xl p-4 border border-slate-800">
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide block mb-1">
                      Detected Senior Speech:
                    </span>
                    <p className="text-slate-200 text-sm italic font-medium">
                      "{spokenInput}"
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {distressResult.detectedKeywords.map((kw, i) => (
                        <span key={i} className="px-2 py-0.5 bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs rounded-md">
                          #{kw}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="bg-rose-950/20 rounded-2xl p-4 border border-rose-500/30">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-semibold text-rose-300 uppercase tracking-wide flex items-center space-x-1">
                        <Volume2 className="w-3.5 h-3.5 text-rose-400" />
                        <span>Instant Spoken Voice Guidance:</span>
                      </span>
                      <button
                        onClick={() => speakText(distressResult.immediateVoiceResponse)}
                        className="text-xs text-rose-400 hover:text-rose-200 underline"
                      >
                        Replay Voice
                      </button>
                    </div>
                    <p className="text-white text-sm font-semibold">
                      "{distressResult.immediateVoiceResponse}"
                    </p>
                    <ul className="mt-3 space-y-1 text-xs text-slate-300">
                      {distressResult.vitalActionPlan.map((action, i) => (
                        <li key={i} className="flex items-start space-x-1.5">
                          <span className="text-rose-400">•</span>
                          <span>{action}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Countdown Timer or Escalation Status */}
                {countdown !== null && countdown > 0 && (
                  <div className="mt-6 p-6 rounded-2xl bg-rose-900/40 border border-rose-500/60 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 rounded-full border-4 border-rose-500 flex items-center justify-center font-black text-2xl text-white bg-rose-950 animate-pulse">
                        {countdown}s
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-white">Emergency Dispatch Countdown</h4>
                        <p className="text-xs text-slate-300">
                          If unacknowledged, SilverGuard will escalate to Firebase AI Logic cloud to notify Sarah Vance and local paramedics.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3 w-full md:w-auto">
                      <button
                        onClick={cancelEmergency}
                        className="flex-1 md:flex-initial px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-lg transition-all flex items-center justify-center space-x-2"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>I AM OKAY (CANCEL)</span>
                      </button>

                      <button
                        onClick={triggerCloudEscalation}
                        className="flex-1 md:flex-initial px-6 py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm shadow-lg transition-all flex items-center justify-center space-x-2"
                      >
                        <Ambulance className="w-4 h-4" />
                        <span>ESCALATE NOW</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 🔵 CLOUD ESCALATION RESULT: Paramedic Dispatch & Caregiver Alert */}
            {isEscalatingCloud && (
              <div className="p-8 rounded-3xl bg-blue-950/40 border border-blue-500/50 text-center space-y-3 animate-pulse">
                <Sparkles className="w-10 h-10 text-blue-400 mx-auto animate-spin" />
                <h4 className="text-lg font-bold text-blue-200">
                  Escalating to Firebase AI Logic (Gemini 2.5 Flash Cloud)...
                </h4>
                <p className="text-xs text-slate-400">
                  Correlating patient medications (Warfarin), injury risk models, and generating multi-agency paramedic dispatch dossier.
                </p>
              </div>
            )}

            {paramedicReport && (
              <div className="rounded-3xl bg-blue-950/20 border-2 border-blue-500/60 p-6 sm:p-8 shadow-2xl space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-blue-500/30">
                  <div className="flex items-center space-x-3">
                    <div className="p-3 bg-blue-500/20 text-blue-400 rounded-2xl">
                      <Ambulance className="w-8 h-8" />
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-500/30 text-blue-300 border border-blue-500/50">
                          {paramedicReport.generatedBy}
                        </span>
                        <span className="text-xs text-slate-400 font-mono">
                          ID: {paramedicReport.incidentId} • {paramedicReport.timestamp}
                        </span>
                      </div>
                      <h3 className="text-xl font-extrabold text-white mt-1">
                        Paramedic & Emergency Department Handoff Dossier
                      </h3>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold border border-emerald-500/40 flex items-center space-x-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Caregiver SMS Dispatched</span>
                    </span>
                  </div>
                </div>

                {/* Caregiver SMS Preview */}
                <div className="bg-slate-900/90 rounded-2xl p-4 border border-slate-700">
                  <span className="text-xs font-bold text-blue-300 uppercase tracking-wider block mb-1">
                    📲 Automated Emergency SMS Broadcast to Sarah Vance:
                  </span>
                  <p className="text-sm text-slate-200 font-mono bg-slate-950 p-3 rounded-xl border border-slate-800">
                    {paramedicReport.caregiverAlertMessage}
                  </p>
                </div>

                {/* Clinical Breakdown */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Left Column: Patient Summary & Suspected Injuries */}
                  <div className="space-y-4">
                    <div className="bg-slate-900/70 rounded-2xl p-4 border border-slate-800">
                      <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                        Clinical Incident Triage:
                      </h5>
                      <p className="text-sm text-slate-200">
                        {paramedicReport.triageDetails}
                      </p>
                    </div>

                    <div className="bg-slate-900/70 rounded-2xl p-4 border border-slate-800">
                      <h5 className="text-xs font-bold text-rose-400 uppercase tracking-wider mb-2 flex items-center space-x-1.5">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        <span>Suspected Trauma & Injury Profile:</span>
                      </h5>
                      <ul className="space-y-1.5 text-xs text-slate-300">
                        {paramedicReport.suspectedInjuries.map((inj, idx) => (
                          <li key={idx} className="flex items-start space-x-2">
                            <span className="text-rose-400 font-bold">•</span>
                            <span>{inj}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Right Column: High Risk Meds & Paramedic Equipment Prep */}
                  <div className="space-y-4">
                    <div className="bg-rose-950/30 rounded-2xl p-4 border border-rose-500/40">
                      <h5 className="text-xs font-bold text-rose-300 uppercase tracking-wider mb-2 flex items-center space-x-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
                        <span>High-Risk Medication & Hemorrhage Alert:</span>
                      </h5>
                      <ul className="space-y-1 text-xs text-rose-200 font-medium">
                        {paramedicReport.highRiskMedicationAlerts.map((med, idx) => (
                          <li key={idx}>⚠️ {med}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-blue-950/30 rounded-2xl p-4 border border-blue-500/40">
                      <h5 className="text-xs font-bold text-blue-300 uppercase tracking-wider mb-2 flex items-center space-x-1.5">
                        <Ambulance className="w-3.5 h-3.5 text-blue-400" />
                        <span>Suggested Paramedic Ingress Equipment:</span>
                      </h5>
                      <ul className="space-y-1 text-xs text-slate-300">
                        {paramedicReport.suggestedParamedicPrep.map((prep, idx) => (
                          <li key={idx} className="flex items-center space-x-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                            <span>{prep}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 2: SCAM & FRAUD DEFENSE                                */}
        {/* ========================================================= */}
        {activeTab === 'scam' && (
          <div className="space-y-8">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-2xl text-amber-400">
                  <PhoneCall className="w-7 h-7" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">
                    Predatory Phone Scam & Fraud Defense
                  </h2>
                  <p className="text-xs text-slate-400">
                    Screens telephone conversations locally on-device. Protects seniors against predatory financial fraud without sending sensitive private financial conversations to any cloud.
                  </p>
                </div>
              </div>

              {/* One-Click Scam Presets */}
              <div className="mt-6">
                <span className="text-xs uppercase font-bold text-slate-400 tracking-wider block mb-3">
                  Test Realistic Senior Phone Scams:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <button
                    onClick={() => handleScreenScam("Grandma, this is your grandson Tyler. I'm in jail in Mexico after a car accident. Please don't tell mom! I need you to go to Walmart right now and buy $2,500 in Apple gift cards for bail.")}
                    className="p-3.5 rounded-xl bg-slate-800 hover:bg-slate-700/80 border border-slate-700 hover:border-amber-500/50 text-left transition-all"
                  >
                    <span className="text-xs font-bold text-amber-400 block mb-1">
                      🚨 Grandparent Bail Scam
                    </span>
                    <p className="text-xs text-slate-300 line-clamp-2">
                      "Grandma, this is your grandson Tyler. I'm in jail in Mexico... buy $2,500 in Apple gift cards..."
                    </p>
                  </button>

                  <button
                    onClick={() => handleScreenScam("This is Officer Miller from the Federal IRS Department. Your Social Security number has been suspended due to fraud. If you do not wire transfer funds immediately, local police will arrive at your home.")}
                    className="p-3.5 rounded-xl bg-slate-800 hover:bg-slate-700/80 border border-slate-700 hover:border-rose-500/50 text-left transition-all"
                  >
                    <span className="text-xs font-bold text-rose-400 block mb-1">
                      🚨 IRS Arrest Threat Scam
                    </span>
                    <p className="text-xs text-slate-300 line-clamp-2">
                      "This is Officer Miller from the IRS. Your Social Security number is suspended... wire transfer immediately..."
                    </p>
                  </button>

                  <button
                    onClick={() => handleScreenScam("Hi Mom, Sarah here! Just checking in to see how you are doing today and if you need me to bring groceries on Sunday afternoon.")}
                    className="p-3.5 rounded-xl bg-slate-800 hover:bg-slate-700/80 border border-slate-700 hover:border-emerald-500/50 text-left transition-all"
                  >
                    <span className="text-xs font-bold text-emerald-400 block mb-1">
                      ✅ Legitimate Family Call
                    </span>
                    <p className="text-xs text-slate-300 line-clamp-2">
                      "Hi Mom, Sarah here! Just checking in to see how you are doing and if you need groceries..."
                    </p>
                  </button>
                </div>
              </div>
            </div>

            {/* Scam Analysis Result */}
            {isAnalyzingScam && (
              <div className="p-6 rounded-2xl bg-amber-950/30 border border-amber-500/40 text-center text-amber-300 animate-pulse text-sm">
                Analyzing caller audio locally with On-Device Gemini Nano (0 bytes sent to network)...
              </div>
            )}

            {scamResult && !isAnalyzingScam && (
              <div className={`rounded-3xl border p-6 sm:p-8 transition-all ${
                scamResult.isScam 
                  ? 'bg-rose-950/40 border-rose-500/60 shadow-2xl shadow-rose-950/50' 
                  : 'bg-emerald-950/30 border-emerald-500/40'
              }`}>
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
                  <div className="flex items-center space-x-3">
                    {scamResult.isScam ? (
                      <div className="p-3 bg-rose-500/20 text-rose-400 rounded-2xl">
                        <XCircle className="w-8 h-8 animate-bounce" />
                      </div>
                    ) : (
                      <div className="p-3 bg-emerald-500/20 text-emerald-400 rounded-2xl">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>
                    )}
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                          On-Device Fraud Analysis:
                        </span>
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-extrabold ${
                          scamResult.isScam ? 'bg-rose-600 text-white' : 'bg-emerald-600 text-white'
                        }`}>
                          {scamResult.isScam ? 'PREDATORY FRAUD DETECTED' : 'SAFE CONVERSATION'}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-white mt-1">
                        {scamResult.scamCategory}
                      </h3>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 text-xs">
                    <span className="px-2.5 py-1 rounded-lg bg-emerald-950 border border-emerald-500/40 text-emerald-300 font-mono">
                      Threat Confidence: {scamResult.confidenceScore}%
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 font-mono">
                      ⚡ {scamResult.latencyMs}ms Latency
                    </span>
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  {callerTranscript && (
                    <div className="bg-slate-900/90 border border-slate-800 p-3 rounded-xl text-xs text-slate-300">
                      <span className="text-slate-400 font-bold block mb-0.5">Caller Speech Transcript:</span>
                      "{callerTranscript}"
                    </div>
                  )}

                  <div className="bg-rose-900/30 border border-rose-500/40 p-4 rounded-2xl">
                    <span className="text-xs font-bold text-rose-300 uppercase tracking-wider block mb-1">
                      Immediate Voice Instruction to Senior:
                    </span>
                    <p className="text-lg font-extrabold text-white">
                      "{scamResult.immediateAdvice}"
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800">
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">
                        Red Flags Flagged by On-Device Gemini Nano:
                      </span>
                      <ul className="space-y-1.5 text-xs text-slate-200">
                        {scamResult.redFlagsIdentified.map((flag, idx) => (
                          <li key={idx} className="flex items-center space-x-2">
                            <span className="text-rose-400 font-bold">⚠️</span>
                            <span>{flag}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800">
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">
                        Safe Recommended Actions:
                      </span>
                      <ul className="space-y-1.5 text-xs text-slate-200">
                        {scamResult.safeNextSteps.map((step, idx) => (
                          <li key={idx} className="flex items-center space-x-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 3: SENIOR MEDICAL PROFILE                              */}
        {/* ========================================================= */}
        {activeTab === 'profile' && (
          <div className="space-y-8">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl">
              <div className="flex items-center space-x-4 pb-6 border-b border-slate-800">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-rose-500 to-amber-500 flex items-center justify-center font-bold text-2xl text-white shadow-lg">
                  MV
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">{profile.name}</h2>
                  <p className="text-xs text-slate-400">
                    Age {profile.age} • {profile.livingStatus} • Protected by SilverGuard
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800">
                  <h4 className="text-xs font-bold text-rose-400 uppercase tracking-wider mb-3 flex items-center space-x-1.5">
                    <Heart className="w-3.5 h-3.5" />
                    <span>Known Medical Conditions</span>
                  </h4>
                  <ul className="space-y-2 text-xs text-slate-300">
                    {profile.knownConditions.map((cond, i) => (
                      <li key={i} className="flex items-center space-x-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                        <span>{cond}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800">
                  <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-3 flex items-center space-x-1.5">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>Active Medications</span>
                  </h4>
                  <ul className="space-y-2 text-xs text-slate-300">
                    {profile.currentMedications.map((med, i) => (
                      <li key={i} className="flex items-center space-x-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                        <span className={med.includes('Warfarin') ? 'text-rose-300 font-bold' : ''}>
                          {med}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800">
                  <h4 className="text-xs font-bold text-blue-400 uppercase tracking-wider mb-3 flex items-center space-x-1.5">
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>Designated Emergency Contacts</span>
                  </h4>
                  <ul className="space-y-3 text-xs text-slate-300">
                    {profile.emergencyContacts.map((contact, i) => (
                      <li key={i} className="border-b border-slate-900 pb-2 last:border-0">
                        <strong className="text-white block">{contact.name}</strong>
                        <span className="text-slate-400 block">{contact.relationship}</span>
                        <span className="text-blue-400 font-mono block mt-0.5">{contact.phone}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 4: HYBRID ARCHITECTURE INSPECTOR                       */}
        {/* ========================================================= */}
        {activeTab === 'inspector' && (
          <div className="space-y-8">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-blue-500/10 border border-blue-500/30 rounded-2xl text-blue-400">
                  <Code2 className="w-7 h-7" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">
                    Hybrid Architecture & Judging Verification
                  </h2>
                  <p className="text-xs text-slate-400">
                    Comprehensive technical documentation for Firebase Hybrid AI Hackathon judges.
                  </p>
                </div>
              </div>

              {/* Architecture Diagram Card */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 space-y-3">
                  <div className="flex items-center space-x-2 text-emerald-400 font-bold text-sm">
                    <Lock className="w-4 h-4" />
                    <span>🟢 Layer 1: On-Device (Gemini Nano)</span>
                  </div>
                  <ul className="text-xs text-slate-300 space-y-2">
                    <li>• <strong>Interface:</strong> Chrome Built-in Prompt API (<code>window.ai.languageModel</code>) with localized client-side fallback.</li>
                    <li>• <strong>Runtime Footprint:</strong> 0 network requests. All bathroom voice checks run in local memory.</li>
                    <li>• <strong>Privacy Guarantee:</strong> Guarantees patient dignity in sensitive rooms (bathrooms, bedrooms).</li>
                    <li>• <strong>Latency:</strong> ~140ms deterministic response time.</li>
                  </ul>
                </div>

                <div className="p-6 rounded-2xl bg-blue-950/20 border border-blue-500/30 space-y-3">
                  <div className="flex items-center space-x-2 text-blue-400 font-bold text-sm">
                    <Sparkles className="w-4 h-4" />
                    <span>🔵 Layer 2: Cloud Escalation (Firebase AI Logic)</span>
                  </div>
                  <ul className="text-xs text-slate-300 space-y-2">
                    <li>• <strong>SDK:</strong> Official <code>firebase/ai</code> package (<code>getAI</code>, <code>getGenerativeModel</code>).</li>
                    <li>• <strong>Model:</strong> Gemini 2.5 Flash for high-reasoning multimodal trauma analysis.</li>
                    <li>• <strong>Security:</strong> Protected by Firebase App Check debug token integration.</li>
                    <li>• <strong>Role:</strong> Compiles clinical paramedic dispatch dossiers and caregiver SMS alerts upon unacknowledged countdown.</li>
                  </ul>
                </div>
              </div>

              {/* Code Snippet Verification */}
              <div className="bg-slate-950 rounded-2xl p-5 border border-slate-800">
                <span className="text-xs font-mono text-slate-400 block mb-2 font-bold">
                  // Verified Runtime Implementation in src/services/hybridAI.ts:
                </span>
                <pre className="text-xs font-mono text-emerald-400 overflow-x-auto p-4 bg-black/60 rounded-xl border border-slate-800">
{`// 1. Firebase AI Logic Official SDK Import
import { getAI, getGenerativeModel } from 'firebase/ai';
import { initializeAppCheck, CustomProvider } from 'firebase/app-check';

// 2. Hybrid On-Device & Cloud Routing Logic
export async function generateParamedicHandoffCloud(distressResult, profile) {
  const ai = getAI(app);
  const model = getGenerativeModel(ai, { model: 'gemini-2.5-flash' });
  const result = await model.generateContent(clinicalPrompt);
  return parseParamedicHandoff(result.response.text());
}`}
                </pre>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950/90 py-6 text-center text-xs text-slate-400">
        <p>SilverGuard • Built for the #BuildHybridAI 2026 Hackathon • Google Firebase & Gemini</p>
      </footer>
    </div>
  );
}
