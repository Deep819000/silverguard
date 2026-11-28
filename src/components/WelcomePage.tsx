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
  ShieldCheck,
  Smartphone,
  LogIn
} from 'lucide-react';

interface WelcomePageProps {
  onGetStarted: () => void;
  onLogin: () => void;
  onQuickDemo: () => void;
}

export function WelcomePage({ onGetStarted, onLogin, onQuickDemo }: WelcomePageProps) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col selection:bg-teal-500 selection:text-white">
      {/* Top Navigation */}
      <header className="border-b border-slate-200/90 bg-white/95 backdrop-blur sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img
              src="/app-icon.jpg"
              alt="SilverGuard App Icon"
              className="w-9 h-9 rounded-xl shadow-sm border border-slate-200 object-cover"
            />
            <div className="flex items-center space-x-2">
              <span className="text-xl font-black tracking-tight text-slate-900">SilverGuard</span>
              <span className="hidden sm:inline-block px-2.5 py-0.5 text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full tracking-wide uppercase">
                Hybrid AI • 100% Private
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-2 sm:space-x-3">
            <button
              onClick={onLogin}
              className="px-3 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors flex items-center space-x-1.5"
            >
              <LogIn className="w-3.5 h-3.5 text-slate-500" />
              <span>Sign In</span>
            </button>
            <button
              onClick={onQuickDemo}
              className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-sm flex items-center space-x-1.5 transition-all"
              title="Skip onboarding and open pre-configured demo for judges"
            >
              <span>Judge Quick Demo</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section (2-Column App-First Layout) */}
      <section className="relative pt-10 pb-16 sm:pt-14 sm:pb-20 overflow-hidden bg-gradient-to-b from-white via-slate-50/70 to-slate-100">
        <div className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-teal-400/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
          {/* Left Column: Value Prop & Distinct CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold mb-5 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              <span>Google Firebase #BuildHybridAI 2026</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 leading-tight">
              Protecting Aging Parents in Private Rooms,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-blue-600 to-indigo-600">
                Without Compromising Dignity.
              </span>
            </h1>

            <p className="mt-4 text-sm sm:text-base text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              80% of severe senior falls happen in bathrooms and bedrooms where cameras are unwelcome.
              <strong className="text-slate-900"> SilverGuard</strong> screens acoustic falls locally on-device with <strong className="text-teal-700">Gemini Nano</strong> (0 bytes uploaded) and escalates clinical paramedic dossiers via <strong className="text-blue-700">Firebase AI Logic</strong>.
            </p>

            {/* Distinct, Purposeful CTAs */}
            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
              <button
                onClick={onGetStarted}
                className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-gradient-to-r from-teal-600 via-blue-600 to-indigo-600 hover:from-teal-500 hover:to-indigo-500 text-white font-extrabold text-sm shadow-xl shadow-blue-500/20 transition-all hover:scale-[1.02] flex items-center justify-center space-x-2"
              >
                <span>Set Up Protection (New User)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={onLogin}
                className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 font-bold text-sm shadow-sm transition-all flex items-center justify-center space-x-2"
              >
                <span>Caregiver / Senior Sign In</span>
              </button>
            </div>

            <p className="mt-3 text-xs text-slate-500">
              New user? Start the <strong>5-Step Clinical Setup Wizard</strong> • Evaluating for the hackathon? Use{' '}
              <button onClick={onQuickDemo} className="text-teal-700 font-bold hover:underline">
                Judge Quick Demo
              </button>
              .
            </p>

            {/* Quick Metrics Row */}
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 rounded-2xl bg-white border border-slate-200 shadow-sm text-center">
                <div className="text-lg font-black text-teal-600 font-mono">140ms</div>
                <div className="text-[11px] text-slate-500 font-medium">On-Device Triage</div>
              </div>
              <div className="p-3 rounded-2xl bg-white border border-slate-200 shadow-sm text-center">
                <div className="text-lg font-black text-emerald-600 font-mono">0 Bytes</div>
                <div className="text-[11px] text-slate-500 font-medium">Cloud Audio Leaks</div>
              </div>
              <div className="p-3 rounded-2xl bg-white border border-slate-200 shadow-sm text-center">
                <div className="text-lg font-black text-blue-600 font-mono">3-Strike</div>
                <div className="text-[11px] text-slate-500 font-medium">Welfare Escalation</div>
              </div>
              <div className="p-3 rounded-2xl bg-white border border-slate-200 shadow-sm text-center">
                <div className="text-lg font-black text-indigo-600 font-mono">#4821</div>
                <div className="text-[11px] text-slate-500 font-medium">EMS Lockbox Code</div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Mobile App Preview Shell */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-[340px] rounded-[2.5rem] bg-slate-900 p-3 shadow-2xl border-4 border-slate-800">
              <div className="rounded-[2rem] bg-slate-50 overflow-hidden border border-slate-200">
                {/* Phone Status Bar */}
                <div className="bg-slate-900 text-white px-5 py-2.5 flex items-center justify-between text-[11px] font-semibold">
                  <span className="flex items-center space-x-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>SilverGuard App</span>
                  </span>
                  <span className="font-mono text-teal-300">0B Cloud Leak</span>
                </div>

                {/* App Screen Content */}
                <div className="p-4 space-y-3 text-left">
                  <div className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-bold text-slate-900 flex items-center space-x-1.5">
                        <Mic className="w-3.5 h-3.5 text-teal-600 animate-pulse" />
                        <span>Bathroom Acoustic Shield</span>
                      </span>
                      <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 font-bold">
                        ARMED
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500">
                      Gemini Nano screens falls & groans locally in 140ms.
                    </p>
                    <div className="mt-2.5 flex items-center space-x-1 h-4">
                      <div className="w-1 bg-teal-500 rounded-full h-2 animate-pulse" />
                      <div className="w-1 bg-teal-600 rounded-full h-4 animate-pulse" />
                      <div className="w-1 bg-blue-500 rounded-full h-3 animate-pulse" />
                      <div className="w-1 bg-blue-600 rounded-full h-4 animate-pulse" />
                      <div className="w-1 bg-teal-500 rounded-full h-2 animate-pulse" />
                      <span className="text-[10px] font-mono text-teal-700 font-semibold ml-2">Local Audio Only</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="p-3 rounded-2xl bg-blue-50 border border-blue-200">
                      <span className="text-[10px] font-bold text-blue-700 uppercase">EMS Lockbox</span>
                      <div className="text-lg font-black text-blue-900 font-mono">#4821</div>
                      <span className="text-[10px] text-blue-600">No door breach</span>
                    </div>
                    <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200">
                      <span className="text-[10px] font-bold text-rose-700 uppercase">Trauma Alert</span>
                      <div className="text-xs font-black text-rose-900 mt-1 flex items-center space-x-1">
                        <Activity className="w-3.5 h-3.5 text-rose-600" />
                        <span>Warfarin 5mg</span>
                      </div>
                      <span className="text-[10px] text-rose-600">Pre-alert armed</span>
                    </div>
                  </div>

                  <button
                    onClick={onGetStarted}
                    className="w-full py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold shadow-sm flex items-center justify-center space-x-1.5 transition-colors"
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                    <span>Configure Your Parent’s Device</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works in 3 Steps */}
      <section className="py-12 bg-white border-y border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">How SilverGuard Works in 3 Steps</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="w-8 h-8 rounded-xl bg-teal-600 text-white font-black text-sm flex items-center justify-center">1</div>
              <h3 className="font-bold text-slate-900">5-Step Clinical Onboarding</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Enter parent’s mobility status, blood thinners (Warfarin/Eliquis), and front-porch lockbox code in under 2 minutes.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="w-8 h-8 rounded-xl bg-blue-600 text-white font-black text-sm flex items-center justify-center">2</div>
              <h3 className="font-bold text-slate-900">On-Device Gemini Nano Guard</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Countertop device screens falls and phone scams locally in ~140ms with zero audio ever leaving the room.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white font-black text-sm flex items-center justify-center">3</div>
              <h3 className="font-bold text-slate-900">Firebase AI Logic Escalation</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                If a 30s countdown expires, Gemini 2.5 Flash generates a clinical EMS dossier with lockbox access & trauma alerts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Two-Tier Architecture Section */}
      <section className="py-14 bg-slate-50 border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
              Why Hybrid AI Matters
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-3">
              Two-Tier Architecture Built for Survival
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-3xl bg-white border-2 border-teal-200 space-y-3 shadow-sm">
              <div className="p-2.5 w-fit rounded-2xl bg-teal-600 text-white">
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Tier 1: On-Device (Gemini Nano)</h3>
              <p className="text-xs font-mono text-teal-700 font-semibold">
                InferenceMode.ONLY_ON_DEVICE • Zero Network Activity
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span><strong>Bathroom Dignity:</strong> Acoustic fall detection runs locally with 0 bytes uploaded.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span><strong>Scam Defense:</strong> Screens caller transcripts locally for IRS/bail extortion.</span>
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-3xl bg-white border-2 border-blue-200 space-y-3 shadow-sm">
              <div className="p-2.5 w-fit rounded-2xl bg-blue-600 text-white">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Tier 2: Cloud Escalation (Firebase AI Logic)</h3>
              <p className="text-xs font-mono text-blue-700 font-semibold">
                InferenceMode.PREFER_ON_DEVICE → Gemini 2.5 Flash
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span><strong>Paramedic Dossier:</strong> Structured EMS handoff with lockbox code & Warfarin alerts.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span><strong>Offline Dead-Zone Safe:</strong> Queues local dossier automatically when connectivity drops.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Showcase Grid */}
      <section className="py-14 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Complete Senior Safety App Ecosystem
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <Ambulance className="w-5 h-5 text-blue-600" />
              <h4 className="text-base font-bold text-slate-900">3-Strike Police Escalation</h4>
              <p className="text-xs text-slate-600">Camera check → 3 family auto-dials → 911 police dispatch.</p>
            </div>
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <Pill className="w-5 h-5 text-teal-600" />
              <h4 className="text-base font-bold text-slate-900">Medication & Refill Guardian</h4>
              <p className="text-xs text-slate-600">Voice alarms, meal pairings, and low-stock pharmacy refills.</p>
            </div>
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <Video className="w-5 h-5 text-indigo-600" />
              <h4 className="text-base font-bold text-slate-900">Privacy-Cleared CCTV Portal</h4>
              <p className="text-xs text-slate-600">Common-area NVR streams with Privacy Shield in private rooms.</p>
            </div>
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <Moon className="w-5 h-5 text-slate-700" />
              <h4 className="text-base font-bold text-slate-900">Night Guardian (Sleep Shield)</h4>
              <p className="text-xs text-slate-600">Mutes visual popups at night while keeping acoustic guard armed.</p>
            </div>
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <Key className="w-5 h-5 text-amber-600" />
              <h4 className="text-base font-bold text-slate-900">Key Lockbox Protocol</h4>
              <p className="text-xs text-slate-600">Transmits #4821 only to responders during verified emergencies.</p>
            </div>
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <Users className="w-5 h-5 text-emerald-600" />
              <h4 className="text-base font-bold text-slate-900">5-Step Clinical Setup Wizard</h4>
              <p className="text-xs text-slate-600">Guided onboarding for caregivers or self-setup seniors.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-slate-900 py-8 text-center text-xs text-slate-400 space-y-2">
        <div className="flex items-center justify-center space-x-2 text-white font-bold">
          <ShieldCheck className="w-4 h-4 text-teal-400" />
          <span>SilverGuard • Built for Google Firebase #BuildHybridAI 2026</span>
        </div>
        <div className="flex items-center justify-center space-x-4">
          <a href="https://github.com/Deep819000/silverguard" target="_blank" rel="noreferrer" className="text-teal-400 hover:underline">
            GitHub (MIT License)
          </a>
          <span>•</span>
          <a href="https://firebasehybridaihackathon.devpost.com" target="_blank" rel="noreferrer" className="text-blue-400 hover:underline">
            Devpost Hackathon
          </a>
        </div>
      </footer>
    </div>
  );
}
