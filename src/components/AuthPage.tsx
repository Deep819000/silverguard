import { useState } from 'react';
import { 
  ShieldAlert, 
  ArrowLeft, 
  User, 
  Sparkles, 
  CheckCircle2, 
  Heart,
  ArrowRight
} from 'lucide-react';

interface AuthPageProps {
  onBack: () => void;
  onLoginSuccess: (userRole: 'CAREGIVER' | 'SENIOR') => void;
  onStartOnboarding: () => void;
}

export function AuthPage({ onBack, onLoginSuccess, onStartOnboarding }: AuthPageProps) {
  const [authRole, setAuthRole] = useState<'CAREGIVER' | 'SENIOR'>('CAREGIVER');
  const [email, setEmail] = useState('sarah.vance@example.com');
  const [password, setPassword] = useState('••••••••••••');
  const [seniorPin, setSeniorPin] = useState('4821');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLoginSuccess(authRole);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-center items-center p-4 relative selection:bg-rose-500 selection:text-white">
      {/* Background Ambience */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Back Button */}
      <button
        onClick={onBack}
        className="absolute top-6 left-6 flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-400 hover:text-white hover:border-slate-700 transition-all"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Home</span>
      </button>

      <div className="max-w-md w-full relative z-10">
        {/* Header Icon */}
        <div className="text-center mb-8">
          <div className="p-3 w-fit mx-auto rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-500 mb-3 shadow-lg">
            <ShieldAlert className="w-8 h-8 animate-pulse" />
          </div>
          <h2 className="text-3xl font-black text-white">Sign In to SilverGuard</h2>
          <p className="text-xs text-slate-400 mt-1">
            Caregiver Remote Monitoring & Senior Emergency System
          </p>
        </div>

        {/* Auth Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
          {/* Persona Switcher Tabs */}
          <div className="grid grid-cols-2 gap-2 p-1 bg-slate-950 rounded-2xl border border-slate-800">
            <button
              onClick={() => setAuthRole('CAREGIVER')}
              className={`py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-1.5 ${
                authRole === 'CAREGIVER' 
                  ? 'bg-rose-600 text-white shadow' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span>Family Caregiver</span>
            </button>

            <button
              onClick={() => setAuthRole('SENIOR')}
              className={`py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-1.5 ${
                authRole === 'SENIOR' 
                  ? 'bg-rose-600 text-white shadow' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Heart className="w-3.5 h-3.5" />
              <span>Senior Access</span>
            </button>
          </div>

          {/* Quick Demo Login Preset for Judges */}
          <div className="p-4 rounded-2xl bg-rose-950/30 border border-rose-500/40 text-left space-y-2">
            <div className="flex items-center space-x-1.5 text-rose-300 font-bold text-xs">
              <Sparkles className="w-3.5 h-3.5 text-rose-400" />
              <span>Hackathon Judge Quick Access:</span>
            </div>
            <p className="text-xs text-slate-300">
              Skip credential entry and jump straight into the caregiver dashboard.
            </p>
            <button
              onClick={() => onLoginSuccess('CAREGIVER')}
              className="w-full py-2.5 px-3 bg-rose-600 hover:bg-rose-500 text-white font-extrabold text-xs rounded-xl shadow-lg flex items-center justify-center space-x-1.5 transition-all"
            >
              <span>Instant Login as Sarah Vance (Caregiver)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="relative flex py-1 items-center">
            <div className="flex-grow border-t border-slate-800"></div>
            <span className="flex-shrink mx-4 text-xs uppercase tracking-wider text-slate-400 font-semibold">Or Sign In Manually</span>
            <div className="flex-grow border-t border-slate-800"></div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {authRole === 'CAREGIVER' ? (
              <>
                <div>
                  <label className="text-xs text-slate-400 font-semibold block mb-1">
                    Caregiver Email (Firebase Auth):
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-rose-500"
                    placeholder="sarah.vance@example.com"
                  />
                </div>

                <div>
                  <label className="text-xs text-slate-400 font-semibold block mb-1">
                    Password:
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-rose-500"
                    placeholder="••••••••••••"
                  />
                </div>
              </>
            ) : (
              <div>
                <label className="text-xs text-slate-400 font-semibold block mb-1">
                  Senior Device Key PIN (Lockbox / Guardian Code):
                </label>
                <input
                  type="text"
                  value={seniorPin}
                  onChange={e => setSeniorPin(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-center font-mono text-lg font-bold text-emerald-400 tracking-widest focus:outline-none focus:border-emerald-500"
                  placeholder="4821"
                />
                <span className="text-xs text-slate-400 block mt-1 text-center">
                  Enter senior quick access PIN
                </span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm border border-slate-700 transition-all flex items-center justify-center space-x-1.5"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Continue to Guardian Console</span>
            </button>
          </form>

          {/* New Setup Link */}
          <div className="pt-2 text-center text-xs text-slate-400 border-t border-slate-800">
            <span>Setting up a new device for a parent? </span>
            <button
              onClick={onStartOnboarding}
              className="text-rose-400 font-bold hover:underline"
            >
              Run Setup Wizard
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
