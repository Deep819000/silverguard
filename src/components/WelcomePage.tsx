import { 
  ArrowRight, 
  CheckCircle2, 
  Lock, 
  Sparkles, 
  Heart, 
  Ambulance, 
  Pill, 
  Video, 
  Moon, 
  Key, 
  Users, 
  Mic,
  Activity,
  ChevronRight
} from 'lucide-react';

interface WelcomePageProps {
  onGetStarted: () => void;
  onLogin: () => void;
  onQuickDemo: () => void;
}

export function WelcomePage({ onGetStarted, onLogin, onQuickDemo }: WelcomePageProps) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-rose-500 selection:text-white">
      {/* Sleek Minimal Header */}
      <header className="border-b border-slate-800/80 bg-slate-950/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img 
              src="/app-icon.jpg" 
              alt="SilverGuard App Icon" 
              className="w-9 h-9 rounded-xl shadow-md border border-slate-700/60 object-cover" 
            />
            <div className="flex items-center space-x-2">
              <span className="text-lg font-bold tracking-tight text-white">SilverGuard</span>
              <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-semibold bg-rose-500/20 text-rose-300 border border-rose-500/40 rounded-full tracking-wide uppercase">
                Hybrid AI
              </span>
            </div>
          </div>

          {/* Clean Navigation: Just 1 link + 1 clear action */}
          <div className="flex items-center space-x-4">
            <button
              onClick={onLogin}
              className="text-xs font-medium text-slate-400 hover:text-white transition-colors"
            >
              Caregiver Sign In
            </button>
            <button
              onClick={onQuickDemo}
              className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-md shadow-rose-950/60 flex items-center space-x-1.5 transition-all hover:scale-105"
            >
              <span>Launch Demo</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-12 pb-16 overflow-hidden">
        {/* Subtle Ambient Background Gradients */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 right-10 w-[350px] h-[350px] bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-900/90 border border-slate-800 text-slate-300 text-xs font-medium mb-6">
            <Sparkles className="w-3.5 h-3.5 text-rose-400" />
            <span>Google Firebase #BuildHybridAI 2026 Hackathon</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white max-w-4xl mx-auto leading-tight sm:leading-none">
            Protecting Aging Parents in Private Rooms,{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-rose-500 to-amber-300">
              Without Compromising Dignity.
            </span>
          </h1>

          <p className="mt-5 text-base sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Over 80% of fatal falls happen in bathrooms and bedrooms where seniors reject cloud cameras. 
            <strong className="text-slate-200"> SilverGuard</strong> performs acoustic fall triage locally on-device via <strong className="text-white">Gemini Nano</strong> — 100% private with 0 bytes sent to the cloud.
          </p>

          {/* Unified Primary Hero Call-to-Action (Single Prominent Button) */}
          <div className="mt-8 flex flex-col items-center justify-center space-y-3">
            <button
              onClick={onQuickDemo}
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-rose-600 via-rose-500 to-rose-600 hover:from-rose-500 hover:to-rose-500 text-white font-extrabold text-base shadow-xl shadow-rose-950/70 transition-all hover:scale-105 flex items-center space-x-2.5 group"
            >
              <span>Explore Live Application</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={onGetStarted}
              className="text-xs text-slate-400 hover:text-slate-200 transition-colors flex items-center space-x-1 py-1"
            >
              <span>First time? Configure a parent via the 4-step Setup Wizard</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            </button>
          </div>

          {/* Realistic Interactive Tablet Device Mockup */}
          <div className="mt-12 max-w-3xl mx-auto rounded-3xl bg-slate-900/90 border border-slate-800 p-3 sm:p-5 shadow-2xl shadow-black relative overflow-hidden backdrop-blur-xl">
            {/* Device Header */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-800/80 text-xs">
              <div className="flex items-center space-x-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-slate-300 font-mono text-[11px]">Bathroom Countertop Unit • Armed</span>
              </div>
              <div className="flex items-center space-x-3 text-[11px] text-slate-400 font-mono">
                <span className="flex items-center space-x-1">
                  <Lock className="w-3 h-3 text-emerald-400" />
                  <span className="text-emerald-400 font-semibold">0 Cloud Bytes</span>
                </span>
                <span>Gemini Nano On-Device</span>
              </div>
            </div>

            {/* Device Body Preview */}
            <div className="pt-4 pb-2 px-2 sm:px-4 text-left">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2 p-4 rounded-2xl bg-slate-950/80 border border-slate-800/80">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-300 flex items-center space-x-1.5">
                      <Mic className="w-3.5 h-3.5 text-rose-400 animate-pulse" />
                      <span>Live Acoustic Guardian</span>
                    </span>
                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                      140ms Latency
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Listening for tile slip impacts, groans, and distress keywords locally without cloud audio recording.
                  </p>
                  {/* Visualizer Waveform Mock */}
                  <div className="mt-3 flex items-center space-x-1 h-6">
                    <div className="w-1 bg-rose-500/60 rounded-full h-3 animate-pulse" />
                    <div className="w-1 bg-rose-500/80 rounded-full h-5 animate-pulse delay-75" />
                    <div className="w-1 bg-rose-500 rounded-full h-4 animate-pulse delay-150" />
                    <div className="w-1 bg-rose-500/70 rounded-full h-6 animate-pulse delay-100" />
                    <div className="w-1 bg-rose-500/40 rounded-full h-2 animate-pulse" />
                    <div className="w-1 bg-rose-500/80 rounded-full h-5 animate-pulse delay-200" />
                    <div className="w-1 bg-rose-500/60 rounded-full h-3 animate-pulse" />
                    <div className="w-1 bg-slate-700 rounded-full h-2" />
                    <div className="w-1 bg-slate-700 rounded-full h-2" />
                    <div className="w-1 bg-slate-700 rounded-full h-2" />
                    <span className="text-[10px] text-slate-400 font-mono ml-2">Acoustic Guard Active</span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800/80 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Lockbox Ingress</span>
                    <div className="text-xl font-black text-blue-400 font-mono mt-1">#4821</div>
                    <div className="text-[10px] text-slate-400 mt-1">First responders enter without door breach</div>
                  </div>
                  <div className="pt-2 border-t border-slate-800/80">
                    <span className="text-[10px] text-amber-400 font-semibold flex items-center space-x-1">
                      <Activity className="w-3 h-3 text-amber-400" />
                      <span>Warfarin Blood Thinner Protocol</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur">
              <div className="text-2xl font-black text-rose-400 font-mono">140ms</div>
              <div className="text-xs text-slate-400 mt-1">On-Device Triage Speed</div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur">
              <div className="text-2xl font-black text-emerald-400 font-mono">0 Bytes</div>
              <div className="text-xs text-slate-400 mt-1">Cloud Audio Leaks</div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur">
              <div className="text-2xl font-black text-amber-400 font-mono">3-Strike</div>
              <div className="text-xs text-slate-400 mt-1">Police & Family Welfare Chain</div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur">
              <div className="text-2xl font-black text-blue-400 font-mono">#4821</div>
              <div className="text-xs text-slate-400 mt-1">Lockbox Ingress Code</div>
            </div>
          </div>
        </div>
      </section>

      {/* The Core Architecture: On-Device vs Cloud Section */}
      <section className="py-16 bg-slate-900/40 border-y border-slate-800/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-rose-400">
              Why Hybrid AI Matters
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
              Two-Tier Architecture Built for Survival
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm mt-1">
              Combining private local execution with cloud clinical intelligence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* On-Device Card */}
            <div className="p-7 rounded-3xl bg-emerald-950/20 border-2 border-emerald-500/40 relative overflow-hidden space-y-3">
              <div className="p-2.5 w-fit rounded-2xl bg-emerald-500/20 text-emerald-400">
                <Lock className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Tier 1: On-Device (Gemini Nano)</h3>
              <p className="text-xs font-mono text-emerald-300">
                Chrome Built-in Prompt API • Zero Network Activity
              </p>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300 pt-1">
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span><strong>100% Bathroom Dignity:</strong> Acoustic crash detection processes locally on countertop tablets without sending audio to cloud servers.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span><strong>Night Guardian Sleep Shield:</strong> Passive 3:00 AM slip detection while muting visual popups so seniors sleep peacefully.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span><strong>Predatory Phone Scam Screener:</strong> Evaluates live telephone audio locally for Grandparent bail fraud and IRS extortion.</span>
                </li>
              </ul>
            </div>

            {/* Cloud Escalation Card */}
            <div className="p-7 rounded-3xl bg-blue-950/20 border-2 border-blue-500/40 relative overflow-hidden space-y-3">
              <div className="p-2.5 w-fit rounded-2xl bg-blue-500/20 text-blue-400">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Tier 2: Cloud Escalation (Firebase AI Logic)</h3>
              <p className="text-xs font-mono text-blue-300">
                Gemini 2.5 Flash • Firebase App Check Protected
              </p>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300 pt-1">
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                  <span><strong>Clinical Paramedic Dossier:</strong> Generates multi-agency EMS dispatch reports with Glasgow Coma Scale indicators upon countdown expiration.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                  <span><strong>Key Lockbox Ingress Code:</strong> Transmits front door lockbox code (`#4821`) so first responders enter without kicking down doors.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                  <span><strong>Anticoagulant (Warfarin) Fast-Track:</strong> Alerts receiving trauma surgical bays to prepare reversal agents for intracranial internal bleeds.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Showcase Grid */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-rose-400">
              Complete Protection Ecosystem
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
              Everything Needed for Solitary Senior Safety
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2.5">
              <div className="p-2.5 w-fit rounded-xl bg-rose-500/10 text-rose-400">
                <Ambulance className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-white">3-Strike Police Escalation</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Automated visual check-ins with 3-strike escalation: camera check, 3 family auto-dials, then direct 911 police dispatch.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2.5">
              <div className="p-2.5 w-fit rounded-xl bg-indigo-500/10 text-indigo-400">
                <Pill className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-white">Medication & Refill Guardian</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Timed voice alarms with meal instructions. Tracks pill inventory and dispatches pharmacy refills when low.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2.5">
              <div className="p-2.5 w-fit rounded-xl bg-blue-500/10 text-blue-400">
                <Video className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-white">Caregiver CCTV & Two-Way Voice</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Family members can monitor common area cameras and speak directly into the room using the tablet intercom.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2.5">
              <div className="p-2.5 w-fit rounded-xl bg-blue-500/10 text-blue-400">
                <Moon className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-white">Night Guardian (Sleep Shield)</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Mutes bright visual popups during bedtime hours while keeping on-device acoustic crash listening active 24/7.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2.5">
              <div className="p-2.5 w-fit rounded-xl bg-amber-500/10 text-amber-400">
                <Key className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-white">Key Lockbox Ingress Protocol</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Stores physical door key lockbox codes (#4821) in local vault, transmitting only to first responders during verified trauma.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2.5">
              <div className="p-2.5 w-fit rounded-xl bg-emerald-500/10 text-emerald-400">
                <Users className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-white">4-Step Clinical Setup Wizard</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Configured in 2 minutes by family caregivers with CDC STEADI fall history and Warfarin blood thinner protocol.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Footer Banner (Single Clean Action) */}
      <section className="py-14 bg-gradient-to-b from-slate-900 to-black border-t border-slate-800 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <div className="p-2.5 w-fit mx-auto rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-500 mb-3">
            <Heart className="w-6 h-6" />
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white">Experience SilverGuard in Action</h3>
          <p className="text-slate-400 text-xs sm:text-sm mt-2 max-w-md mx-auto">
            Test the live on-device emergency triage, predatory phone scam screener, and paramedic dossier generation.
          </p>
          <div className="mt-6 flex justify-center">
            <button
              onClick={onQuickDemo}
              className="px-8 py-3.5 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-extrabold text-sm shadow-xl shadow-rose-950 flex items-center space-x-2 transition-all hover:scale-105"
            >
              <span>Launch Live Guardian App</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-black py-6 text-center text-xs text-slate-400">
        <p>SilverGuard • Built for the Google Firebase #BuildHybridAI 2026 Hackathon</p>
      </footer>
    </div>
  );
}
