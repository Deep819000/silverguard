import { 
  ShieldAlert, 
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
  ChevronRight,
  Play
} from 'lucide-react';

interface WelcomePageProps {
  onGetStarted: () => void;
  onLogin: () => void;
  onQuickDemo: () => void;
}

export function WelcomePage({ onGetStarted, onLogin, onQuickDemo }: WelcomePageProps) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-rose-500 selection:text-white">
      {/* Navigation Header */}
      <header className="border-b border-slate-800/80 bg-slate-900/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-rose-500/10 border border-rose-500/30 rounded-xl">
              <ShieldAlert className="w-6 h-6 text-rose-500 animate-pulse" />
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-xl font-bold tracking-tight text-white">SilverGuard</span>
              <span className="hidden sm:inline-block px-2 py-0.5 text-xs font-semibold bg-rose-500/20 text-rose-300 border border-rose-500/40 rounded-full">
                Hybrid AI
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-3 text-sm font-medium">
            <button
              onClick={onQuickDemo}
              className="hidden sm:flex items-center space-x-1 px-3.5 py-1.5 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 border border-transparent hover:border-slate-700 transition-all text-xs"
            >
              <Play className="w-3.5 h-3.5 text-emerald-400" />
              <span>Instant Live Demo</span>
            </button>
            <button
              onClick={onLogin}
              className="px-4 py-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 transition-colors text-xs font-semibold"
            >
              Caregiver Sign In
            </button>
            <button
              onClick={onGetStarted}
              className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-lg shadow-rose-950/50 flex items-center space-x-1.5 transition-all"
            >
              <span>Get Started</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-16 pb-20 overflow-hidden">
        {/* Glow Background Gradients */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300 text-xs font-medium mb-6 shadow-inner">
            <Sparkles className="w-3.5 h-3.5 text-rose-400" />
            <span>Built for the Google Firebase #BuildHybridAI Hackathon</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white max-w-4xl mx-auto leading-tight sm:leading-none">
            Protecting Aging Parents in Private Rooms,{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-rose-500 to-amber-400">
              Without Compromising Dignity.
            </span>
          </h1>

          <p className="mt-6 text-base sm:text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
            Over 80% of fatal senior falls happen in bathrooms and bedrooms where people refuse to place cloud cameras or smart speakers. 
            <strong className="text-white"> SilverGuard</strong> brings on-device AI protection into private spaces: zero audio or video ever leaves the room.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={onGetStarted}
              className="px-8 py-4 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-extrabold text-sm sm:text-base shadow-xl shadow-rose-950 transition-all hover:scale-105 flex items-center space-x-2"
            >
              <span>Setup Protection for Parent</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <button
              onClick={onQuickDemo}
              className="px-8 py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-200 font-extrabold text-sm sm:text-base transition-all flex items-center space-x-2 shadow-lg"
            >
              <Play className="w-5 h-5 text-emerald-400" />
              <span>Launch Live Guardian App</span>
            </button>
          </div>

          {/* Quick Metrics Bar */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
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
              <div className="text-xs text-slate-400 mt-1">Direct Police & 911 Chain</div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur">
              <div className="text-2xl font-black text-blue-400 font-mono">#4821</div>
              <div className="text-xs text-slate-400 mt-1">EMS Lockbox Ingress</div>
            </div>
          </div>
        </div>
      </section>

      {/* The Core Architecture: On-Device vs Cloud Section */}
      <section className="py-16 bg-slate-900/40 border-y border-slate-800/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-rose-400">
              Why Hybrid AI Matters
            </span>
            <h2 className="text-3xl font-extrabold text-white mt-2">
              The Two-Tier Architecture Built for Survival
            </h2>
            <p className="text-slate-400 text-sm mt-2">
              Combining private local execution with cloud clinical intelligence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* On-Device Card */}
            <div className="p-8 rounded-3xl bg-emerald-950/20 border-2 border-emerald-500/40 relative overflow-hidden space-y-4">
              <div className="p-3 w-fit rounded-2xl bg-emerald-500/20 text-emerald-400">
                <Lock className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-white">Tier 1: On-Device (Gemini Nano)</h3>
              <p className="text-xs font-mono text-emerald-300">
                Chrome Built-in Prompt API • Zero Network Activity
              </p>
              <ul className="space-y-3 text-sm text-slate-300 pt-2">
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
            <div className="p-8 rounded-3xl bg-blue-950/20 border-2 border-blue-500/40 relative overflow-hidden space-y-4">
              <div className="p-3 w-fit rounded-2xl bg-blue-500/20 text-blue-400">
                <Sparkles className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-white">Tier 2: Cloud Escalation (Firebase AI Logic)</h3>
              <p className="text-xs font-mono text-blue-300">
                Gemini 2.5 Flash • Firebase App Check Protected
              </p>
              <ul className="space-y-3 text-sm text-slate-300 pt-2">
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                  <span><strong>Clinical Paramedic Dossier:</strong> Generates multi-agency EMS dispatch reports with Glasgow Coma Scale indicators upon countdown expiration.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                  <span><strong>Key Lockbox Ingress Code:</strong> Automatically transmits the front door lockbox code (`#4821`) so first responders enter without kicking down doors.</span>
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
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-rose-400">
              Complete Protection Ecosystem
            </span>
            <h2 className="text-3xl font-extrabold text-white mt-2">
              Everything Needed for Solitary Senior Independence
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-3">
              <div className="p-3 w-fit rounded-2xl bg-rose-500/10 text-rose-400">
                <Ambulance className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-white">3-Strike Police Escalation</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Automated daytime visual check-ins with 3-strike escalation: camera check, 3 family auto-dials, then direct 911 police dispatch.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-3">
              <div className="p-3 w-fit rounded-2xl bg-indigo-500/10 text-indigo-400">
                <Pill className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-white">Medication & Refill Guardian</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Timed voice alarms with breakfast/meal instructions. Automatically tracks pill inventory and dispatches pharmacy refills when low.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-3">
              <div className="p-3 w-fit rounded-2xl bg-blue-500/10 text-blue-400">
                <Video className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-white">Caregiver CCTV & Two-Way Voice</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Family members can monitor common area cameras and speak directly into the room using the high-clarity tablet intercom.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-3">
              <div className="p-3 w-fit rounded-2xl bg-blue-500/10 text-blue-400">
                <Moon className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-white">Night Guardian (Sleep Shield)</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Mutes bright visual popups during bedtime hours while keeping on-device acoustic crash listening active 24/7.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-3">
              <div className="p-3 w-fit rounded-2xl bg-amber-500/10 text-amber-400">
                <Key className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-white">Key Lockbox Ingress Protocol</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Stores physical door key lockbox codes (#4821) in local vault, transmitting only to first responders during verified trauma.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-3">
              <div className="p-3 w-fit rounded-2xl bg-emerald-500/10 text-emerald-400">
                <Users className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-white">4-Step Clinical Setup Wizard</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Configured in 2 minutes by family caregivers with CDC STEADI fall history and Warfarin blood thinner protocol.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Footer Banner */}
      <section className="py-16 bg-gradient-to-b from-slate-900 to-black border-t border-slate-800 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <div className="p-3 w-fit mx-auto rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-500 mb-4">
            <Heart className="w-8 h-8" />
          </div>
          <h3 className="text-3xl font-extrabold text-white">Ready to protect your loved one?</h3>
          <p className="text-slate-400 text-sm mt-2 max-w-xl mx-auto">
            Experience the complete application right in your browser. No app store installation required.
          </p>
          <div className="mt-8 flex justify-center space-x-4">
            <button
              onClick={onGetStarted}
              className="px-8 py-3.5 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-extrabold text-sm shadow-xl shadow-rose-950 flex items-center space-x-2"
            >
              <span>Setup Wizard</span>
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={onQuickDemo}
              className="px-8 py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-extrabold text-sm border border-slate-700"
            >
              Launch Live Guardian App
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-black py-8 text-center text-xs text-slate-400">
        <p>SilverGuard • Built for the Google Firebase #BuildHybridAI 2026 Hackathon</p>
      </footer>
    </div>
  );
}
