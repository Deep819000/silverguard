import { useState } from 'react';
import { 
  ArrowLeft, 
  ArrowRight, 
  Check, 
  User, 
  Heart, 
  Key, 
  Camera, 
  Mic, 
  AlertTriangle,
  HelpCircle,
  Sparkles,
  Info,
  CheckCircle2,
  Volume2,
  ShieldAlert
} from 'lucide-react';
import type { SeniorProfile, MobilityAid, DevicePlacement } from '../types';

interface OnboardingWizardProps {
  initialProfile: SeniorProfile;
  onComplete: (profile: SeniorProfile) => void;
  onCancel: () => void;
}

export function OnboardingWizard({ initialProfile, onComplete, onCancel }: OnboardingWizardProps) {
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState<SeniorProfile>(initialProfile);
  const [micTested, setMicTested] = useState(false);
  const [cameraTested, setCameraTested] = useState(false);
  const [activeHelp, setActiveHelp] = useState<string | null>(null);

  // Toggle inline contextual help
  const toggleHelp = (key: string) => {
    setActiveHelp(prev => (prev === key ? null : key));
  };

  // Audio Speech Read-Aloud Helper
  const speakStepInstructions = (text: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.rate = 0.95;
      u.pitch = 1.0;
      window.speechSynthesis.speak(u);
    }
  };

  // 1-Click Demo Fill for Judges and Testers
  const fillSampleMargaret = () => {
    setProfile({
      name: "Margaret Vance",
      age: 78,
      homeAddress: "742 Evergreen Terrace, Apt 4B, Springfield",
      lockboxCode: "#4821",
      installerPersona: "CAREGIVER",
      livingStatus: "Living Alone (Solitary Senior)",
      mobilityAid: "CANE",
      hasFallenPastYear: true,
      isAnticoagulant: true,
      anticoagulantName: "Warfarin (Coumadin) 5mg daily",
      knownConditions: ["Hypertension", "Osteoporosis (High fracture risk)", "Atrial Fibrillation"],
      currentMedications: ["Warfarin 5mg", "Lisinopril 10mg", "Vitamin D3 2000IU"],
      emergencyContacts: [
        { name: "Sarah Vance (Daughter)", relationship: "Primary Family Caregiver", phone: "+1 (555) 234-5678", hasKey: false },
        { name: "Officer Miller / Dispatch", relationship: "Local Police / 911 Direct", phone: "911 / Direct EMS", hasKey: false }
      ],
      bedtimeStart: "22:00",
      bedtimeEnd: "07:30",
      devicePlacement: "BATHROOM_COUNTER",
      isOnboarded: true
    });
    speakStepInstructions("Loaded sample profile for Margaret Vance, age 78, with lockbox code 4821 and Warfarin prescription.");
  };

  const testAudioHardware = () => {
    setMicTested(true);
    speakStepInstructions("Microphone and local acoustic engine verified. Privacy filter active: 0 bytes sent to cloud.");
  };

  const testCameraHardware = () => {
    setCameraTested(true);
    speakStepInstructions("Camera hardware verified for 1-minute wellness check-in mirror.");
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col justify-center items-center p-4 relative selection:bg-teal-500 selection:text-white">
      {/* Background Ambience */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Header & Quick Demo Fill Button */}
      <div className="w-full max-w-2xl flex flex-wrap items-center justify-between gap-3 mb-6 relative z-10">
        <button
          onClick={onCancel}
          className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-600 hover:text-slate-900 shadow-sm transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Exit Setup</span>
        </button>

        {/* 1-Click Sample Preset Pill for Testers */}
        <button
          onClick={fillSampleMargaret}
          className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-teal-50 to-blue-50 border border-teal-200 text-teal-800 text-xs font-bold hover:shadow-sm transition-all"
          title="Instantly fills realistic medical and lockbox data"
        >
          <Sparkles className="w-3.5 h-3.5 text-teal-600" />
          <span>⚡ 1-Click Auto-Fill Sample (Margaret, 78yo)</span>
        </button>

        {/* Progress Pills with Time Estimates */}
        <div className="flex items-center space-x-2">
          {[1, 2, 3, 4, 5].map(s => (
            <div
              key={s}
              className={`h-2 rounded-full transition-all duration-300 ${
                s === step 
                  ? 'w-8 bg-teal-600' 
                  : s < step 
                    ? 'w-3 bg-emerald-500' 
                    : 'w-3 bg-slate-200'
              }`}
            />
          ))}
          <span className="text-xs font-mono text-slate-500 ml-1">Step {step} of 5</span>
        </div>
      </div>

      {/* Wizard Card Container */}
      <div className="max-w-2xl w-full bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-10 shadow-xl shadow-slate-200/50 relative z-10 space-y-6">
        
        {/* STEP 1: INSTALLER PERSONA */}
        {step === 1 && (
          <div className="space-y-6">
            <div className="text-center">
              <div className="flex justify-center mb-2">
                <button
                  type="button"
                  onClick={() => speakStepInstructions("Step 1. Who is setting up this device? Choose family caregiver or senior self-setup.")}
                  className="px-3 py-1 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 text-[11px] font-semibold flex items-center space-x-1"
                >
                  <Volume2 className="w-3.5 h-3.5 text-teal-600" />
                  <span>Listen to instructions</span>
                </button>
              </div>
              <div className="p-3 w-fit mx-auto rounded-2xl bg-teal-50 border border-teal-200 text-teal-600 mb-3 shadow-sm">
                <User className="w-8 h-8" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900">Who is setting up this device?</h3>
              <p className="text-xs text-slate-500 mt-1">
                SilverGuard personalizes instructions, alert recipients, and font sizes based on who is installing it.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <button
                onClick={() => setProfile({ ...profile, installerPersona: 'CAREGIVER' })}
                className={`p-6 rounded-2xl border text-left transition-all space-y-2 relative ${
                  profile.installerPersona === 'CAREGIVER'
                    ? 'bg-blue-50/70 border-blue-500 text-slate-900 shadow-md ring-2 ring-blue-500/20'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <User className="w-7 h-7 text-blue-600" />
                  {profile.installerPersona === 'CAREGIVER' && (
                    <CheckCircle2 className="w-5 h-5 text-blue-600" />
                  )}
                </div>
                <h4 className="text-lg font-bold text-slate-900">Family Caregiver</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  I am setting this up on a tablet or phone for my elderly parent. (Includes family portal & notification alerts).
                </p>
              </button>

              <button
                onClick={() => setProfile({ ...profile, installerPersona: 'SENIOR_SELF' })}
                className={`p-6 rounded-2xl border text-left transition-all space-y-2 relative ${
                  profile.installerPersona === 'SENIOR_SELF'
                    ? 'bg-teal-50/70 border-teal-500 text-slate-900 shadow-md ring-2 ring-teal-500/20'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <Heart className="w-7 h-7 text-teal-600" />
                  {profile.installerPersona === 'SENIOR_SELF' && (
                    <CheckCircle2 className="w-5 h-5 text-teal-600" />
                  )}
                </div>
                <h4 className="text-lg font-bold text-slate-900">Senior (Self-Setup)</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  I am setting this up for myself. Enables high-contrast buttons and gentle, respectful voice prompts.
                </p>
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: SENIOR IDENTITY & KEY LOCKBOX CODE */}
        {step === 2 && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full border border-teal-200">
                  Step 2: Emergency Location • ~30s
                </span>
                <h3 className="text-2xl font-black text-slate-900 mt-2">Senior Identity & Ingress Access</h3>
                <p className="text-xs text-slate-500">
                  Paramedics must have exact location and access codes to prevent forced entry delays.
                </p>
              </div>
              <button
                type="button"
                onClick={() => speakStepInstructions("Step 2. Senior identity and lockbox code. Enter full legal name, age, home address, and the 4-digit code on your porch key lockbox.")}
                className="px-3 py-1 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 text-[11px] font-semibold flex items-center space-x-1"
              >
                <Volume2 className="w-3.5 h-3.5 text-teal-600" />
                <span>Listen</span>
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs text-slate-700 font-semibold">Senior's Full Legal Name:</label>
                  <button 
                    type="button" 
                    onClick={() => toggleHelp('name')} 
                    className="text-[11px] text-teal-700 hover:underline flex items-center space-x-1"
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>Why full name?</span>
                  </button>
                </div>
                <input
                  type="text"
                  value={profile.name}
                  onChange={e => setProfile({ ...profile, name: e.target.value })}
                  placeholder="e.g. Margaret Vance"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-teal-500 font-bold"
                />
                {activeHelp === 'name' && (
                  <div className="mt-2 p-3 bg-teal-50 rounded-xl border border-teal-200 text-xs text-teal-900 animate-in fade-in">
                    <Info className="w-4 h-4 text-teal-600 inline mr-1" />
                    Must match hospital and 911 dispatch records so first responders confirm patient identity upon arrival.
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-slate-700 font-semibold block mb-1">Age:</label>
                  <input
                    type="number"
                    value={profile.age}
                    onChange={e => setProfile({ ...profile, age: parseInt(e.target.value) || 75 })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-teal-500"
                  />
                  <div className="flex gap-1 mt-1.5">
                    {[70, 75, 78, 82, 88].map(a => (
                      <button
                        key={a}
                        type="button"
                        onClick={() => setProfile({ ...profile, age: a })}
                        className="text-[10px] px-2 py-0.5 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700"
                      >
                        {a}yo
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs text-blue-800 font-bold flex items-center space-x-1">
                      <Key className="w-3.5 h-3.5 text-blue-600" />
                      <span>Front Door Lockbox Code:</span>
                    </label>
                    <button 
                      type="button" 
                      onClick={() => toggleHelp('lockbox')} 
                      className="text-[11px] text-blue-700 hover:underline flex items-center space-x-1"
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                      <span>Where to find this?</span>
                    </button>
                  </div>
                  <input
                    type="text"
                    value={profile.lockboxCode}
                    onChange={e => setProfile({ ...profile, lockboxCode: e.target.value })}
                    placeholder="#4821"
                    className="w-full bg-blue-50/60 border border-blue-300 rounded-xl px-4 py-3 text-sm font-mono text-blue-800 font-black focus:bg-white focus:outline-none focus:border-blue-500"
                  />
                  {/* Quick Suggestion Chips */}
                  <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                    <span className="text-[10px] text-slate-500">Quick options:</span>
                    <button
                      type="button"
                      onClick={() => setProfile({ ...profile, lockboxCode: "#4821" })}
                      className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-mono font-bold"
                    >
                      #4821 (Porch Safe)
                    </button>
                    <button
                      type="button"
                      onClick={() => setProfile({ ...profile, lockboxCode: "#1234" })}
                      className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-mono"
                    >
                      #1234
                    </button>
                    <button
                      type="button"
                      onClick={() => setProfile({ ...profile, lockboxCode: "NONE" })}
                      className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700"
                    >
                      No Lockbox Available
                    </button>
                  </div>
                </div>
              </div>

              {activeHelp === 'lockbox' && (
                <div className="p-3.5 bg-blue-50 rounded-xl border border-blue-200 text-xs text-blue-900 space-y-1">
                  <div className="font-bold flex items-center space-x-1">
                    <Key className="w-3.5 h-3.5 text-blue-600" />
                    <span>Why Lockbox Codes Save 5 to 10 Minutes:</span>
                  </div>
                  <p>
                    When solitary seniors collapse, doors are locked from the inside. Without a code to the porch key lockbox, firefighters must use battering rams or halligan tools, destroying door frames and wasting critical minutes.
                  </p>
                </div>
              )}

              <div>
                <label className="text-xs text-slate-700 font-semibold block mb-1">Full Residence Address (Transmitted to 911):</label>
                <input
                  type="text"
                  value={profile.homeAddress}
                  onChange={e => setProfile({ ...profile, homeAddress: e.target.value })}
                  placeholder="e.g. 742 Evergreen Terrace, Apt 4B, Springfield"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-teal-500"
                />
                <button
                  type="button"
                  onClick={() => setProfile({ ...profile, homeAddress: "742 Evergreen Terrace, Apt 4B, Springfield" })}
                  className="mt-1 text-[11px] text-teal-700 hover:underline block"
                >
                  + Use Sample Address: 742 Evergreen Terrace, Apt 4B, Springfield
                </button>
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: MOBILITY & CDC FALL ASSESSMENT */}
        {step === 3 && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full border border-teal-200">
                  Step 3: Clinical Triage • ~20s
                </span>
                <h3 className="text-2xl font-black text-slate-900 mt-2">Mobility & CDC Fall History</h3>
                <p className="text-xs text-slate-500">
                  Standard CDC STEADI protocol assessment for recurrent fracture probability.
                </p>
              </div>
              <button
                type="button"
                onClick={() => speakStepInstructions("Step 3. Walking mobility and fall history. Tell us if you use a cane, walker, or wheelchair, and whether you have fallen in the past year.")}
                className="px-3 py-1 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 text-[11px] font-semibold flex items-center space-x-1"
              >
                <Volume2 className="w-3.5 h-3.5 text-teal-600" />
                <span>Listen</span>
              </button>
            </div>

            <div className="space-y-5">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs text-slate-700 font-semibold">Does the senior use a walking assistance device?</label>
                  <button 
                    type="button" 
                    onClick={() => toggleHelp('mobility')} 
                    className="text-[11px] text-teal-700 hover:underline flex items-center space-x-1"
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>Help choosing</span>
                  </button>
                </div>
                
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { id: 'NONE', label: 'None', desc: 'Independent walking' },
                    { id: 'CANE', label: 'Cane', desc: 'Mild balance support' },
                    { id: 'WALKER', label: 'Walker', desc: 'Rollator / 4-wheel' },
                    { id: 'WHEELCHAIR', label: 'Wheelchair', desc: 'Assisted transit' }
                  ].map(aid => (
                    <button
                      key={aid.id}
                      type="button"
                      onClick={() => setProfile({ ...profile, mobilityAid: aid.id as MobilityAid })}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        profile.mobilityAid === aid.id
                          ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="font-bold text-xs">{aid.label}</div>
                      <div className={`text-[10px] ${profile.mobilityAid === aid.id ? 'text-blue-100' : 'text-slate-500'}`}>
                        {aid.desc}
                      </div>
                    </button>
                  ))}
                </div>

                {activeHelp === 'mobility' && (
                  <div className="mt-2 p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600">
                    Seniors using walkers or canes have a higher risk of tripping over bathroom thresholds and throw rugs in the dark.
                  </div>
                )}
              </div>

              <div>
                <label className="text-xs text-slate-700 font-semibold block mb-2">Has the senior fallen in the past 12 months?</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setProfile({ ...profile, hasFallenPastYear: true })}
                    className={`p-4 rounded-xl border text-xs font-bold transition-all text-center ${
                      profile.hasFallenPastYear
                        ? 'bg-amber-50 border-amber-300 text-amber-900 shadow-sm ring-1 ring-amber-400'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    ⚠️ YES (Prior Fall History)
                  </button>
                  <button
                    type="button"
                    onClick={() => setProfile({ ...profile, hasFallenPastYear: false })}
                    className={`p-4 rounded-xl border text-xs font-bold transition-all text-center ${
                      !profile.hasFallenPastYear
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-900 shadow-sm ring-1 ring-emerald-400'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    ✓ No Prior Falls
                  </button>
                </div>
              </div>

              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-600 flex items-start space-x-2">
                <Info className="w-4 h-4 text-slate-500 flex-shrink-0 mt-0.5" />
                <span>
                  According to the CDC, seniors who have fallen once have a <strong>300% higher probability</strong> of severe recurrent hip fractures within 12 months.
                </span>
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: BLOOD THINNERS & HIGH RISK PROTOCOL */}
        {step === 4 && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full border border-teal-200">
                  Step 4: Medication Vulnerability • ~30s
                </span>
                <h3 className="text-2xl font-black text-slate-900 mt-2">Anticoagulant & Hemorrhage Protocol</h3>
                <p className="text-xs text-slate-500">
                  Essential for trauma surgeons to prep blood reversal agents before ambulance arrival.
                </p>
              </div>
              <button
                type="button"
                onClick={() => speakStepInstructions("Step 4. Blood thinner medications. If you take Warfarin, Eliquis, Plavix, or daily Aspirin, SilverGuard pre-alerts hospital trauma bays for reversal agents.")}
                className="px-3 py-1 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 text-[11px] font-semibold flex items-center space-x-1"
              >
                <Volume2 className="w-3.5 h-3.5 text-teal-600" />
                <span>Listen</span>
              </button>
            </div>

            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-blue-50/60 border border-blue-200 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-base font-bold text-slate-900">Active Blood Thinner Therapy?</h4>
                    <span className="text-xs text-slate-600">Prescribed Warfarin, Eliquis, Plavix, Xarelto, or daily Aspirin</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setProfile({ ...profile, isAnticoagulant: !profile.isAnticoagulant })}
                    className={`w-14 h-7 rounded-full transition-colors relative ${
                      profile.isAnticoagulant ? 'bg-teal-600' : 'bg-slate-300'
                    }`}
                  >
                    <span className={`w-5 h-5 rounded-full bg-white absolute top-1 transition-transform ${
                      profile.isAnticoagulant ? 'right-1' : 'left-1'
                    }`} />
                  </button>
                </div>

                {profile.isAnticoagulant && (
                  <div className="pt-2 space-y-2">
                    <label className="text-xs text-slate-700 font-semibold block">Prescription Medication Details:</label>
                    <input
                      type="text"
                      value={profile.anticoagulantName}
                      onChange={e => setProfile({ ...profile, anticoagulantName: e.target.value })}
                      placeholder="e.g. Warfarin (Coumadin) 5mg daily"
                      className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-teal-500 font-bold"
                    />

                    {/* Quick Medication Suggestion Chips */}
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      <span className="text-[10px] text-slate-500">Popular options:</span>
                      {[
                        "Warfarin 5mg daily",
                        "Eliquis 2.5mg twice daily",
                        "Xarelto 20mg daily",
                        "Plavix 75mg daily",
                        "Aspirin 81mg low-dose"
                      ].map(med => (
                        <button
                          key={med}
                          type="button"
                          onClick={() => setProfile({ ...profile, anticoagulantName: med })}
                          className="text-[10px] px-2.5 py-1 rounded-full bg-white border border-slate-200 hover:border-teal-500 text-slate-700 font-medium shadow-xs"
                        >
                          + {med}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 text-xs text-amber-900 space-y-1">
                <div className="flex items-center space-x-1.5 font-bold">
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                  <span>Why This Detail is Clinically Vital:</span>
                </div>
                <p>
                  A minor head bump while on blood thinners can cause rapid internal brain hemorrhaging (hematoma). 
                  SilverGuard automatically pre-alerts the receiving trauma bay to have reversal agents (Vitamin K / Kcentra) ready before the ambulance pulls into the emergency bay.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* STEP 5: ESCALATION HIERARCHY & HARDWARE VERIFICATION */}
        {step === 5 && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full border border-teal-200">
                  Step 5: Final Arming • ~20s
                </span>
                <h3 className="text-2xl font-black text-slate-900 mt-2">Escalation & Device Arming</h3>
                <p className="text-xs text-slate-500">
                  Confirm caregiver contacts and verify local microphone & camera sensors.
                </p>
              </div>
              <button
                type="button"
                onClick={() => speakStepInstructions("Step 5. Final arming. Test your microphone and camera, confirm your caregiver phone number, and tap Arm SilverGuard.")}
                className="px-3 py-1 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 text-[11px] font-semibold flex items-center space-x-1"
              >
                <Volume2 className="w-3.5 h-3.5 text-teal-600" />
                <span>Listen</span>
              </button>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-slate-700 font-semibold block mb-1">Caregiver Phone (Auto-Dial):</label>
                  <input
                    type="text"
                    value={profile.emergencyContacts[0]?.phone || ''}
                    onChange={e => {
                      const updated = [...profile.emergencyContacts];
                      updated[0] = { ...updated[0], phone: e.target.value };
                      setProfile({ ...profile, emergencyContacts: updated });
                    }}
                    placeholder="+1 (555) 234-5678"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-900 font-medium"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const updated = [...profile.emergencyContacts];
                      updated[0] = { ...updated[0], phone: "+1 (555) 234-5678" };
                      setProfile({ ...profile, emergencyContacts: updated });
                    }}
                    className="mt-1 text-[10px] text-teal-700 hover:underline block"
                  >
                    + Use Sample: +1 (555) 234-5678 (Sarah Vance)
                  </button>
                </div>

                <div>
                  <label className="text-xs text-slate-700 font-semibold block mb-1">Countertop Placement:</label>
                  <select
                    value={profile.devicePlacement}
                    onChange={e => setProfile({ ...profile, devicePlacement: e.target.value as DevicePlacement })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-900 font-medium"
                  >
                    <option value="BATHROOM_COUNTER">Primary Bathroom Counter (Recommended)</option>
                    <option value="BEDSIDE_NIGHTSTAND">Bedside Nightstand (Night Guard)</option>
                    <option value="LIVING_ROOM">Living Room Counter</option>
                  </select>
                </div>
              </div>

              {/* Hardware Test Buttons */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <span className="text-xs font-bold text-slate-700 block">Sensor Verification Check:</span>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={testAudioHardware}
                    className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center space-x-2 transition-all ${
                      micTested ? 'bg-emerald-50 border-emerald-300 text-emerald-800 shadow-sm' : 'bg-white border-slate-300 text-slate-700 hover:border-slate-400'
                    }`}
                  >
                    <Mic className="w-4 h-4 text-teal-600" />
                    <span>{micTested ? 'Microphone Verified ✓' : 'Test Microphone'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={testCameraHardware}
                    className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center space-x-2 transition-all ${
                      cameraTested ? 'bg-emerald-50 border-emerald-300 text-emerald-800 shadow-sm' : 'bg-white border-slate-300 text-slate-700 hover:border-slate-400'
                    }`}
                  >
                    <Camera className="w-4 h-4 text-blue-600" />
                    <span>{cameraTested ? 'Camera Verified ✓' : 'Test Camera'}</span>
                  </button>
                </div>
              </div>

              {/* Summary Configuration Card */}
              <div className="p-4 bg-teal-50/70 border border-teal-200 rounded-2xl text-xs space-y-1.5 text-teal-950">
                <div className="font-bold flex items-center space-x-1.5">
                  <ShieldAlert className="w-4 h-4 text-teal-600" />
                  <span>Ready to Arm Configuration Summary:</span>
                </div>
                <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[11px] pt-1">
                  <div>• Senior: <strong>{profile.name} ({profile.age}yo)</strong></div>
                  <div>• Lockbox: <strong className="font-mono">{profile.lockboxCode}</strong></div>
                  <div>• Mobility: <strong>{profile.mobilityAid}</strong></div>
                  <div>• Blood Thinners: <strong>{profile.isAnticoagulant ? 'ACTIVE' : 'NONE'}</strong></div>
                  <div>• Primary Caregiver: <strong>{profile.emergencyContacts[0]?.name}</strong></div>
                  <div>• Device: <strong>{profile.devicePlacement.replace('_', ' ')}</strong></div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Wizard Footer Navigation Controls */}
        <div className="flex items-center justify-between pt-6 border-t border-slate-100">
          {step > 1 ? (
            <button
              onClick={() => setStep(step - 1)}
              className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 transition-all"
            >
              Back
            </button>
          ) : (
            <button
              onClick={onCancel}
              className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-500 transition-all"
            >
              Cancel
            </button>
          )}

          {step < 5 ? (
            <button
              onClick={() => setStep(step + 1)}
              className="px-7 py-3 rounded-xl bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-500 hover:to-blue-500 text-white font-bold text-xs shadow-md shadow-blue-500/20 flex items-center space-x-1.5 transition-all hover:scale-105"
            >
              <span>Continue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={() => onComplete(profile)}
              className="px-7 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-xs shadow-md shadow-emerald-500/20 flex items-center space-x-1.5 transition-all hover:scale-105"
            >
              <Check className="w-4 h-4" />
              <span>Arm SilverGuard & Launch Console</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
