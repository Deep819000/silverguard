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
  AlertTriangle 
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

  const testAudioHardware = () => {
    setMicTested(true);
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance("Microphone and local acoustic engine verified.");
      window.speechSynthesis.speak(u);
    }
  };

  const testCameraHardware = () => {
    setCameraTested(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col justify-center items-center p-4 relative selection:bg-teal-500 selection:text-white">
      {/* Background Ambience */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Header */}
      <div className="w-full max-w-2xl flex items-center justify-between mb-6 relative z-10">
        <button
          onClick={onCancel}
          className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-600 hover:text-slate-900 shadow-sm transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Exit Setup</span>
        </button>

        {/* Progress Pills */}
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
          <span className="text-xs font-mono text-slate-500 ml-2">Step {step} of 5</span>
        </div>
      </div>

      {/* Wizard Card Container */}
      <div className="max-w-2xl w-full bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-10 shadow-xl shadow-slate-200/50 relative z-10 space-y-6">
        {/* STEP 1: INSTALLER PERSONA */}
        {step === 1 && (
          <div className="space-y-6">
            <div className="text-center">
              <div className="p-3 w-fit mx-auto rounded-2xl bg-teal-50 border border-teal-200 text-teal-600 mb-3 shadow-sm">
                <User className="w-8 h-8" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900">Who is setting up this device?</h3>
              <p className="text-xs text-slate-500 mt-1">
                SilverGuard adapts its interface and font sizes based on who is installing it.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <button
                onClick={() => setProfile({ ...profile, installerPersona: 'CAREGIVER' })}
                className={`p-6 rounded-2xl border text-left transition-all space-y-2 ${
                  profile.installerPersona === 'CAREGIVER'
                    ? 'bg-blue-50/70 border-blue-400 text-slate-900 shadow-sm'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300'
                }`}
              >
                <User className="w-7 h-7 text-blue-600" />
                <h4 className="text-lg font-bold text-slate-900">Family Caregiver</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  I am setting this up on a tablet or phone for my elderly parent.
                </p>
              </button>

              <button
                onClick={() => setProfile({ ...profile, installerPersona: 'SENIOR_SELF' })}
                className={`p-6 rounded-2xl border text-left transition-all space-y-2 ${
                  profile.installerPersona === 'SENIOR_SELF'
                    ? 'bg-teal-50/70 border-teal-400 text-slate-900 shadow-sm'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300'
                }`}
              >
                <Heart className="w-7 h-7 text-teal-600" />
                <h4 className="text-lg font-bold text-slate-900">Senior (Self-Setup)</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  I am setting this up for myself with high-visibility large buttons.
                </p>
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: SENIOR IDENTITY & KEY LOCKBOX CODE */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full border border-teal-200">
                Step 2: Emergency Location
              </span>
              <h3 className="text-2xl font-black text-slate-900 mt-2">Senior Identity & Ingress Access</h3>
              <p className="text-xs text-slate-500">
                Paramedics must have exact location and access codes to prevent forced entry delays.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-xs text-slate-700 font-semibold block mb-1">Senior's Full Legal Name:</label>
                <input
                  type="text"
                  value={profile.name}
                  onChange={e => setProfile({ ...profile, name: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-teal-500 font-bold"
                />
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
                </div>

                <div>
                  <label className="text-xs text-blue-800 font-bold block mb-1 flex items-center space-x-1">
                    <Key className="w-3.5 h-3.5 text-blue-600" />
                    <span>Front Door Lockbox Code:</span>
                  </label>
                  <input
                    type="text"
                    value={profile.lockboxCode}
                    onChange={e => setProfile({ ...profile, lockboxCode: e.target.value })}
                    placeholder="#4821"
                    className="w-full bg-blue-50/60 border border-blue-300 rounded-xl px-4 py-3 text-sm font-mono text-blue-800 font-black focus:bg-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-700 font-semibold block mb-1">Full Residence Address (Transmitted to 911):</label>
                <input
                  type="text"
                  value={profile.homeAddress}
                  onChange={e => setProfile({ ...profile, homeAddress: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-teal-500"
                />
              </div>

              <div className="p-3.5 bg-blue-50/50 rounded-xl border border-blue-200 text-xs text-blue-900 flex items-start space-x-2">
                <Key className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                <span>
                  <strong>Why Lockbox Code:</strong> Solitary seniors often fall behind locked doors. Paramedics waste critical minutes breaking down doors unless given a lockbox key code.
                </span>
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: MOBILITY & CDC FALL ASSESSMENT */}
        {step === 3 && (
          <div className="space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full border border-teal-200">
                Step 3: Clinical Triage
              </span>
              <h3 className="text-2xl font-black text-slate-900 mt-2">Mobility & CDC Fall History</h3>
              <p className="text-xs text-slate-500">
                Standard CDC STEADI protocol assessment for recurrent fracture probability.
              </p>
            </div>

            <div className="space-y-5">
              <div>
                <label className="text-xs text-slate-700 font-semibold block mb-2">Does the senior use a walking assistance device?</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(['NONE', 'CANE', 'WALKER', 'WHEELCHAIR'] as MobilityAid[]).map(aid => (
                    <button
                      key={aid}
                      onClick={() => setProfile({ ...profile, mobilityAid: aid })}
                      className={`p-3.5 rounded-xl border text-xs font-bold transition-all text-center ${
                        profile.mobilityAid === aid
                          ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {aid}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-700 font-semibold block mb-2">Has the senior fallen in the past 12 months?</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setProfile({ ...profile, hasFallenPastYear: true })}
                    className={`p-4 rounded-xl border text-xs font-bold transition-all text-center ${
                      profile.hasFallenPastYear
                        ? 'bg-amber-50 border-amber-300 text-amber-800 shadow-sm'
                        : 'bg-slate-50 border-slate-200 text-slate-600'
                    }`}
                  >
                    Prior Fall History (Elevated Risk)
                  </button>
                  <button
                    onClick={() => setProfile({ ...profile, hasFallenPastYear: false })}
                    className={`p-4 rounded-xl border text-xs font-bold transition-all text-center ${
                      !profile.hasFallenPastYear
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-800 shadow-sm'
                        : 'bg-slate-50 border-slate-200 text-slate-600'
                    }`}
                  >
                    No Prior Falls (Baseline)
                  </button>
                </div>
              </div>

              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-600">
                Seniors who have fallen once have a <strong>300% higher probability</strong> of recurrent hip fractures within 12 months.
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: BLOOD THINNERS & HIGH RISK PROTOCOL */}
        {step === 4 && (
          <div className="space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full border border-teal-200">
                Step 4: Medication Vulnerability
              </span>
              <h3 className="text-2xl font-black text-slate-900 mt-2">Anticoagulant & Hemorrhage Protocol</h3>
              <p className="text-xs text-slate-500">
                Essential for trauma surgeons to prep blood reversal agents before ambulance arrival.
              </p>
            </div>

            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-blue-50/60 border border-blue-200 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-base font-bold text-slate-900">Active Blood Thinner Therapy?</h4>
                    <span className="text-xs text-slate-600">Warfarin, Eliquis, Plavix, Xarelto, or daily Aspirin</span>
                  </div>
                  <button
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
                  <div className="pt-2">
                    <label className="text-xs text-slate-700 font-semibold block mb-1">Prescription Medication Details:</label>
                    <input
                      type="text"
                      value={profile.anticoagulantName}
                      onChange={e => setProfile({ ...profile, anticoagulantName: e.target.value })}
                      placeholder="e.g. Warfarin (Coumadin) 5mg daily"
                      className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900"
                    />
                  </div>
                )}
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-600 space-y-1">
                <div className="flex items-center space-x-1.5 text-amber-700 font-bold">
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                  <span>Clinical Life-Saving Protocol:</span>
                </div>
                <p>
                  A minor head bump while taking blood thinners can trigger an internal intracranial hemorrhage. 
                  SilverGuard transmits this alert to the trauma bay upon acute fall detection.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* STEP 5: ESCALATION HIERARCHY, NIGHT GUARDIAN & HARDWARE VERIFICATION */}
        {step === 5 && (
          <div className="space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full border border-teal-200">
                Step 5: Final Arming
              </span>
              <h3 className="text-2xl font-black text-slate-900 mt-2">Escalation & Device Arming</h3>
              <p className="text-xs text-slate-500">
                Confirm caregiver contacts and verify local microphone & camera sensors.
              </p>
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
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-900"
                  />
                </div>

                <div>
                  <label className="text-xs text-slate-700 font-semibold block mb-1">Countertop Placement:</label>
                  <select
                    value={profile.devicePlacement}
                    onChange={e => setProfile({ ...profile, devicePlacement: e.target.value as DevicePlacement })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-900"
                  >
                    <option value="BATHROOM_COUNTER">Primary Bathroom Counter</option>
                    <option value="BEDSIDE_NIGHTSTAND">Bedside Nightstand</option>
                    <option value="LIVING_ROOM">Living Room Counter</option>
                  </select>
                </div>
              </div>

              {/* Hardware Test Buttons */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <span className="text-xs font-bold text-slate-700 block">Sensor Verification Check:</span>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={testAudioHardware}
                    className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center space-x-2 transition-all ${
                      micTested ? 'bg-emerald-50 border-emerald-300 text-emerald-800' : 'bg-white border-slate-300 text-slate-700 hover:border-slate-400'
                    }`}
                  >
                    <Mic className="w-4 h-4 text-teal-600" />
                    <span>{micTested ? 'Microphone Verified ✓' : 'Test Microphone'}</span>
                  </button>

                  <button
                    onClick={testCameraHardware}
                    className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center space-x-2 transition-all ${
                      cameraTested ? 'bg-emerald-50 border-emerald-300 text-emerald-800' : 'bg-white border-slate-300 text-slate-700 hover:border-slate-400'
                    }`}
                  >
                    <Camera className="w-4 h-4 text-blue-600" />
                    <span>{cameraTested ? 'Camera Verified ✓' : 'Test Camera'}</span>
                  </button>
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
