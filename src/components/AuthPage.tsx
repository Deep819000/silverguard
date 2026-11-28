import { useState } from 'react';
import { 
  ArrowLeft, 
  User, 
  Sparkles, 
  CheckCircle2, 
  Heart,
  ArrowRight,
  Volume2
} from 'lucide-react';

interface AuthPageProps {
  onBack: () => void;
  onLoginSuccess: (userRole: 'CAREGIVER' | 'SENIOR', isQuickDemo?: boolean) => void;
  onStartOnboarding: () => void;
}

export function AuthPage({ onBack, onLoginSuccess, onStartOnboarding }: AuthPageProps) {
  const [authRole, setAuthRole] = useState<'CAREGIVER' | 'SENIOR'>('CAREGIVER');
  const [email, setEmail] = useState('sarah.vance@example.com');
  const [password, setPassword] = useState('••••••••••••');
  const [seniorPin, setSeniorPin] = useState('4821');

  const speak = (text: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.rate = 0.95;
      window.speechSynthesis.speak(u);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLoginSuccess(authRole, false);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col justify-center items-center p-4 relative selection:bg-teal-500 selection:text-white">
      {/* Soft Ambient Background Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-teal-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />

      {/* Back Button */}
      <button
        onClick={onBack}
        className="absolute top-6 left-6 flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-600 hover:text-slate-900 shadow-sm hover:border-slate-300 transition-all"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Home</span>
      </button>

      <div className="max-w-md w-full relative z-10">
        {/* Header Icon */}
        <div className="text-center mb-6">
          <img 
            src="/app-icon.jpg" 
            alt="SilverGuard Logo" 
            className="w-16 h-16 rounded-2xl mx-auto shadow-md border border-slate-200 object-cover mb-3" 
          />
          <h2 className="text-3xl font-black text-slate-900">Sign In to SilverGuard</h2>
          <p className="text-xs text-slate-500 mt-1">
            Caregiver Remote Monitoring & Senior Ambient Care System
          </p>
          <div className="mt-2">
            <button
              onClick={() => speak("Sign in to SilverGuard. Hackathon judges can use the 1-click quick access button to log in instantly.")}
              className="inline-flex items-center space-x-1 text-[11px] text-teal-700 hover:underline"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>Listen to page guidance</span>
            </button>
          </div>
        </div>

        {/* Auth Card */}
        <div className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-8 shadow-xl shadow-slate-200/50 space-y-6">
          {/* Persona Switcher Tabs */}
          <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-100 rounded-2xl border border-slate-200">
            <button
              onClick={() => setAuthRole('CAREGIVER')}
              className={`py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-1.5 ${
                authRole === 'CAREGIVER' 
                  ? 'bg-white text-slate-900 shadow-sm border border-slate-200' 
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <User className="w-3.5 h-3.5 text-blue-600" />
              <span>Family Caregiver</span>
            </button>

            <button
              onClick={() => setAuthRole('SENIOR')}
              className={`py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-1.5 ${
                authRole === 'SENIOR' 
                  ? 'bg-white text-slate-900 shadow-sm border border-slate-200' 
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <Heart className="w-3.5 h-3.5 text-teal-600" />
              <span>Senior Access</span>
            </button>
          </div>

          {/* Quick Demo Login Preset for Judges */}
          <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200 text-left space-y-2">
            <div className="flex items-center space-x-1.5 text-blue-800 font-bold text-xs">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              <span>Hackathon Judge 1-Click Access:</span>
            </div>
            <p className="text-xs text-slate-600">
              Skip credential entry and jump straight into the full guardian application.
            </p>
            {authRole === 'CAREGIVER' ? (
              <button
                onClick={() => onLoginSuccess('CAREGIVER', true)}
                className="w-full py-2.5 px-3 bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-500 hover:to-blue-500 text-white font-extrabold text-xs rounded-xl shadow-md flex items-center justify-center space-x-1.5 transition-all"
              >
                <span>Instant Login as Sarah Vance (Caregiver)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                onClick={() => onLoginSuccess('SENIOR', true)}
                className="w-full py-2.5 px-3 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white font-extrabold text-xs rounded-xl shadow-md flex items-center justify-center space-x-1.5 transition-all"
              >
                <span>Instant Login as Margaret Vance (PIN 4821)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="relative flex py-1 items-center">
            <div className="flex-grow border-t border-slate-200"></div>
            <span className="flex-shrink mx-4 text-xs uppercase tracking-wider text-slate-400 font-semibold">Or Sign In Manually</span>
            <div className="flex-grow border-t border-slate-200"></div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {authRole === 'CAREGIVER' ? (
              <>
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-xs text-slate-700 font-semibold">
                      Caregiver Email (Firebase Auth):
                    </label>
                    <button
                      type="button"
                      onClick={() => setEmail('sarah.vance@example.com')}
                      className="text-[10px] text-teal-700 hover:underline"
                    >
                      Autofill Sample
                    </button>
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="sarah.vance@example.com"
                  />
                </div>

                <div>
                  <label className="text-xs text-slate-700 font-semibold block mb-1">
                    Password:
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="••••••••••••"
                  />
                </div>
              </>
            ) : (
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-xs text-slate-700 font-semibold">
                    Senior Quick Key PIN (Lockbox Code):
                  </label>
                  <button
                    type="button"
                    onClick={() => setSeniorPin('4821')}
                    className="text-[10px] text-teal-700 hover:underline"
                  >
                    Use Sample 4821
                  </button>
                </div>
                <input
                  type="text"
                  value={seniorPin}
                  onChange={e => setSeniorPin(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-center font-mono text-lg font-bold text-teal-700 tracking-widest focus:bg-white focus:outline-none focus:border-teal-500 transition-colors"
                  placeholder="4821"
                />
                <span className="text-xs text-slate-500 block mt-1 text-center">
                  Matching the physical lockbox on Margaret's front porch
                </span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center space-x-1.5"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Continue to Guardian Console</span>
            </button>
          </form>

          {/* New Setup Link */}
          <div className="pt-2 text-center text-xs text-slate-500 border-t border-slate-100">
            <span>Setting up a new device for a parent? </span>
            <button
              onClick={onStartOnboarding}
              className="text-teal-700 font-bold hover:underline"
            >
              Run Setup Wizard
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
