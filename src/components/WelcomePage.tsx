import { 
  ArrowRight, 
  CheckCircle2, 
  Lock, 
  Sparkles, 
  Ambulance, 
  Pill, 
  Video, 
  Moon, 
  Key, 
  Users, 
  Mic, 
  Activity, 
  ChevronRight,
  ShieldCheck
} from 'lucide-react';

interface WelcomePageProps {
  onGetStarted: () => void;
  onLogin: () => void;
  onQuickDemo: () => void;
}

export function WelcomePage({ onGetStarted, onLogin, onQuickDemo }: WelcomePageProps) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col selection:bg-teal-500 selection:text-white">
      {/* Calm & Reassuring Header */}
      <header className="border-b border-slate-200/90 bg-white/90 backdrop-blur sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img 
              src="/app-icon.jpg" 
              alt="SilverGuard App Icon" 
              className="w-9 h-9 rounded-xl shadow-sm border border-slate-200 object-cover" 
            />
            <div className="flex items-center space-x-2">
              <span className="text-xl font-bold tracking-tight text-slate-900">SilverGuard</span>
              <span className="hidden sm:inline-block px-2.5 py-0.5 text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full tracking-wide uppercase">
                Hybrid AI • 100% Private
              </span>
            </div>
          </div>

          {/* Clean Navigation */}
          <div className="flex items-center space-x-4">
            <button
              onClick={onLogin}
              className="text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
            >
              Caregiver Sign In
            </button>
            <button
              onClick={onQuickDemo}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-500 hover:to-blue-500 text-white font-bold text-xs shadow-md shadow-blue-500/20 flex items-center space-x-1.5 transition-all hover:scale-105"
            >
              <span>Launch Demo</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-14 pb-20 overflow-hidden bg-gradient-to-b from-white via-slate-50/60 to-slate-100/80">
        {/* Soft, Soothing Ambient Gradients */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-400/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold mb-6 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            <span>Google Firebase #BuildHybridAI 2026 Hackathon</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-slate-900 max-w-4xl mx-auto leading-tight sm:leading-none">
            Protecting Aging Parents in Private Rooms,{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-blue-600 to-indigo-600">
              Without Compromising Dignity.
            </span>
          </h1>

          <p className="mt-5 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Over 80% of severe falls happen in bathrooms and bedrooms where seniors refuse cloud cameras. 
            <strong className="text-slate-800"> SilverGuard</strong> brings ambient acoustic care into private spaces powered by <strong className="text-teal-700">Gemini Nano</strong> — 100% private with 0 bytes of audio ever leaving the room.
          </p>

          {/* Unified Primary Action Button (Calming Gradient, Zero Threat Red) */}
          <div className="mt-8 flex flex-col items-center justify-center space-y-3">
            <button
              onClick={onQuickDemo}
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-teal-600 via-blue-600 to-indigo-600 hover:from-teal-500 hover:to-indigo-500 text-white font-extrabold text-base shadow-xl shadow-blue-500/20 transition-all hover:scale-105 flex items-center space-x-2.5 group"
            >
              <span>Explore Live Application</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={onGetStarted}
              className="text-xs font-medium text-slate-500 hover:text-slate-800 transition-colors flex items-center space-x-1 py-1"
            >
              <span>First time? Configure a parent via the 4-step Setup Wizard</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            </button>
          </div>

          {/* Clean Modern Healthcare Device Preview (Pearl / Slate Aesthetic) */}
          <div className="mt-12 max-w-3xl mx-auto rounded-3xl bg-white border border-slate-200/90 p-3 sm:p-5 shadow-2xl shadow-slate-300/40 relative overflow-hidden">
            {/* Device Header */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 text-xs">
              <div className="flex items-center space-x-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
                <span className="text-slate-700 font-semibold text-[11px]">Bathroom Countertop Unit • Armed & Guarding</span>
              </div>
              <div className="flex items-center space-x-3 text-[11px] text-slate-500 font-mono">
                <span className="flex items-center space-x-1 text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 font-semibold">
                  <Lock className="w-3 h-3 text-emerald-600" />
                  <span>0 Cloud Audio Bytes</span>
                </span>
                <span className="text-slate-600 font-medium">Gemini Nano Local</span>
              </div>
            </div>

            {/* Device Body Preview */}
            <div className="pt-4 pb-2 px-2 sm:px-4 text-left">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2 p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-800 flex items-center space-x-1.5">
                      <Mic className="w-3.5 h-3.5 text-teal-600 animate-pulse" />
                      <span>Live Acoustic Guardian</span>
                    </span>
                    <span className="text-[10px] font-mono text-teal-700 bg-teal-50 px-2 py-0.5 rounded-full border border-teal-200 font-semibold">
                      140ms Latency
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Listening gently for slip impacts, groans, and distress keywords locally without cloud audio recording.
                  </p>
                  {/* Calming Waveform Visualizer (Teal / Blue Waves) */}
                  <div className="mt-3 flex items-center space-x-1.5 h-6">
                    <div className="w-1 bg-teal-500/60 rounded-full h-3 animate-pulse" />
                    <div className="w-1 bg-teal-600 rounded-full h-5 animate-pulse delay-75" />
                    <div className="w-1 bg-blue-500 rounded-full h-4 animate-pulse delay-150" />
                    <div className="w-1 bg-blue-600 rounded-full h-6 animate-pulse delay-100" />
                    <div className="w-1 bg-teal-500/50 rounded-full h-2 animate-pulse" />
                    <div className="w-1 bg-teal-600 rounded-full h-5 animate-pulse delay-200" />
                    <div className="w-1 bg-blue-500 rounded-full h-3 animate-pulse" />
                    <div className="w-1 bg-slate-300 rounded-full h-2" />
                    <div className="w-1 bg-slate-300 rounded-full h-2" />
                    <div className="w-1 bg-slate-300 rounded-full h-2" />
                    <span className="text-[11px] text-teal-700 font-semibold font-mono ml-2">Acoustic Shield Safe</span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-200/80 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-blue-700 uppercase tracking-wider">Lockbox Ingress</span>
                    <div className="text-xl font-black text-blue-800 font-mono mt-1">#4821</div>
                    <div className="text-[10px] text-blue-600 mt-1">First responders enter safely without door breach</div>
                  </div>
                  <div className="pt-2 border-t border-blue-200/80">
                    <span className="text-[10px] text-indigo-700 font-semibold flex items-center space-x-1">
                      <Activity className="w-3 h-3 text-indigo-600" />
                      <span>Warfarin Protocol Active</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Metrics Bar (Clean White Cards) */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
              <div className="text-2xl font-black text-teal-600 font-mono">140ms</div>
              <div className="text-xs text-slate-500 mt-1 font-medium">On-Device Triage Speed</div>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
              <div className="text-2xl font-black text-emerald-600 font-mono">0 Bytes</div>
              <div className="text-xs text-slate-500 mt-1 font-medium">Cloud Audio Leaks</div>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
              <div className="text-2xl font-black text-blue-600 font-mono">3-Strike</div>
              <div className="text-xs text-slate-500 mt-1 font-medium">Police & Family Welfare</div>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
              <div className="text-2xl font-black text-indigo-600 font-mono">#4821</div>
              <div className="text-xs text-slate-500 mt-1 font-medium">Lockbox Ingress Code</div>
            </div>
          </div>
        </div>
      </section>

      {/* The Core Architecture: On-Device vs Cloud Section */}
      <section className="py-16 bg-white border-y border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
              Why Hybrid AI Matters
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-3">
              Two-Tier Architecture Built for Survival
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm mt-1">
              Combining private local execution with cloud clinical intelligence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* On-Device Card */}
            <div className="p-7 rounded-3xl bg-teal-50/50 border-2 border-teal-200 relative overflow-hidden space-y-3">
              <div className="p-2.5 w-fit rounded-2xl bg-teal-600 text-white shadow-sm">
                <Lock className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Tier 1: On-Device (Gemini Nano)</h3>
              <p className="text-xs font-mono text-teal-700 font-semibold">
                Chrome Built-in Prompt API • Zero Network Activity
              </p>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600 pt-1">
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span><strong>100% Bathroom Dignity:</strong> Acoustic crash detection processes locally on countertop tablets without sending audio to cloud servers.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span><strong>Night Guardian Sleep Shield:</strong> Passive 3:00 AM slip detection while muting visual popups so seniors sleep peacefully.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span><strong>Predatory Phone Scam Screener:</strong> Evaluates live telephone audio locally for Grandparent bail fraud and IRS extortion.</span>
                </li>
              </ul>
            </div>

            {/* Cloud Escalation Card */}
            <div className="p-7 rounded-3xl bg-blue-50/50 border-2 border-blue-200 relative overflow-hidden space-y-3">
              <div className="p-2.5 w-fit rounded-2xl bg-blue-600 text-white shadow-sm">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Tier 2: Cloud Escalation (Firebase AI Logic)</h3>
              <p className="text-xs font-mono text-blue-700 font-semibold">
                Gemini 2.5 Flash • Firebase App Check Protected
              </p>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600 pt-1">
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span><strong>Clinical Paramedic Dossier:</strong> Generates multi-agency EMS dispatch reports with Glasgow Coma Scale indicators upon countdown expiration.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span><strong>Key Lockbox Ingress Code:</strong> Transmits front door lockbox code (`#4821`) so first responders enter without kicking down doors.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span><strong>Anticoagulant (Warfarin) Fast-Track:</strong> Alerts receiving trauma surgical bays to prepare reversal agents for intracranial internal bleeds.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Showcase Grid */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
              Complete Protection Ecosystem
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-3">
              Everything Needed for Solitary Senior Safety
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2.5">
              <div className="p-2.5 w-fit rounded-xl bg-blue-50 text-blue-600">
                <Ambulance className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-slate-900">3-Strike Police Escalation</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Automated visual check-ins with 3-strike escalation: camera check, 3 family auto-dials, then direct 911 police dispatch.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2.5">
              <div className="p-2.5 w-fit rounded-xl bg-teal-50 text-teal-600">
                <Pill className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-slate-900">Medication & Refill Guardian</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Timed voice alarms with meal instructions. Tracks pill inventory and dispatches pharmacy refills when low.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2.5">
              <div className="p-2.5 w-fit rounded-xl bg-indigo-50 text-indigo-600">
                <Video className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-slate-900">Caregiver CCTV & Two-Way Voice</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Family members can monitor common area cameras and speak directly into the room using the tablet intercom.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2.5">
              <div className="p-2.5 w-fit rounded-xl bg-slate-100 text-slate-700">
                <Moon className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-slate-900">Night Guardian (Sleep Shield)</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Mutes bright visual popups during bedtime hours while keeping on-device acoustic crash listening active 24/7.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2.5">
              <div className="p-2.5 w-fit rounded-xl bg-amber-50 text-amber-600">
                <Key className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-slate-900">Key Lockbox Ingress Protocol</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Stores physical door key lockbox codes (#4821) in local vault, transmitting only to first responders during verified trauma.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2.5">
              <div className="p-2.5 w-fit rounded-xl bg-emerald-50 text-emerald-600">
                <Users className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-slate-900">4-Step Clinical Setup Wizard</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Configured in 2 minutes by family caregivers with CDC STEADI fall history and Warfarin blood thinner protocol.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Footer Banner (Friendly & Reassuring) */}
      <section className="py-14 bg-white border-t border-slate-200 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <div className="p-2.5 w-fit mx-auto rounded-2xl bg-teal-50 border border-teal-200 text-teal-600 mb-3 shadow-sm">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Experience SilverGuard in Action</h3>
          <p className="text-slate-500 text-xs sm:text-sm mt-2 max-w-md mx-auto">
            Test the live on-device emergency triage, predatory phone scam screener, and paramedic dossier generation.
          </p>
          <div className="mt-6 flex justify-center">
            <button
              onClick={onQuickDemo}
              className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-500 hover:to-blue-500 text-white font-extrabold text-sm shadow-lg shadow-blue-500/20 flex items-center space-x-2 transition-all hover:scale-105"
            >
              <span>Launch Live Guardian App</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-slate-900 py-6 text-center text-xs text-slate-400">
        <p>SilverGuard • Built for the Google Firebase #BuildHybridAI 2026 Hackathon</p>
      </footer>
    </div>
  );
}
