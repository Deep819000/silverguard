<p align="center">
  <img src="public/silverguard-branding.png" alt="SilverGuard Banner" width="750" />
</p>

# 🛡️ SilverGuard: The Privacy-First Senior Crisis & Ambient Care Guardian

<p align="center">
  <a href="https://silverguard-app.web.app"><img src="https://img.shields.io/badge/Live_Demo-silverguard--app.web.app-orange?style=for-the-badge&logo=firebase" alt="Live Demo" /></a>
  <a href="https://github.com/Deep819000/silverguard"><img src="https://img.shields.io/badge/GitHub-Deep819000%2Fsilverguard-181717?style=for-the-badge&logo=github" alt="GitHub Repo" /></a>
  <a href="https://github.com/Deep819000/silverguard/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MIT-teal?style=for-the-badge" alt="MIT License" /></a>
  <a href="https://github.com/Deep819000/silverguard"><img src="https://img.shields.io/badge/Tests-97%2F97%20Passed-emerald?style=for-the-badge" alt="Tests" /></a>
  <a href="https://firebasehybridaihackathon.devpost.com/"><img src="https://img.shields.io/badge/Hackathon-BuildHybridAI%202026-blue?style=for-the-badge" alt="Hackathon" /></a>
</p>

> **Live Hosted Application**: [https://silverguard-app.web.app](https://silverguard-app.web.app) (Google Firebase Global CDN)  
> **Public Repository URL**: [https://github.com/Deep819000/silverguard](https://github.com/Deep819000/silverguard)  
> **Built for**: Google Firebase #BuildHybridAI 2026 Hackathon  
> **Core Architecture**: Firebase AI Logic (Gemini 2.5 Flash), Firebase App Check, & On-Device Gemini Nano

SilverGuard is a privacy-first ambient crisis guardian designed for solitary seniors in private rooms (bathrooms and bedrooms) where cameras cannot go. Powered by a hybrid AI architecture, on-device Gemini Nano screens acoustic fall impacts, groans, and phone scams locally with zero audio bytes ever leaving the residence. When an uncancelled fall occurs, Firebase AI Logic escalates structured clinical dossiers to emergency responders within 30 seconds. Arriving paramedics receive exterior key lockbox access codes to avoid forced-entry delays, alongside critical trauma pre-alerts for active blood-thinning medications (Warfarin/Eliquis). The system seamlessly integrates timed medication alarms with dietary pairings, predatory scam screening, and a 3-strike welfare check-in chain to safeguard aging adults with complete dignity.

---

## 📌 Executive Summary & The Problem

Over **1.19 million seniors suffer fatal or catastrophic injuries from falls every year**—predominantly elderly women living alone. 

### The Bathroom Privacy Dilemma:
* **80% of severe senior falls occur in bathrooms and bedrooms.**
* When seniors slip on wet tiles or experience nighttime strokes, they often lie on the floor for hours or days ("the long lie") unable to reach a phone.
* **Why traditional smart tech fails:** Seniors refuse to put cloud-connected smart speakers (like Amazon Echo) or cloud security cameras in bathrooms and bedrooms due to personal dignity and privacy concerns.
* **Why wearable panic pendants fail:** Over 80% of seniors remove pendants before showering or going to sleep—the exact times they are most vulnerable.

### The SilverGuard Solution:
**SilverGuard** resolves this privacy dilemma using **Firebase AI Logic Hybrid Inference**:
* **🟢 100% On-Device (Gemini Nano):** Ambient acoustic fall detection and voice checks run completely in local device memory on bathroom countertops or bedside tables. **Zero audio or video packets ever leave the room.**
* **🔵 Cloud Escalation (Firebase AI Logic via `firebase/ai`):** Only when an unacknowledged emergency or 3-strike check-in occurs, the system escalates to **Gemini 2.5 Flash** in the cloud to generate a structured, clinical-grade Paramedic Dispatch Dossier complete with the senior's Key Lockbox code and Anticoagulant (Warfarin) trauma alerts.

---

## 🏗️ Hybrid Architecture

```
[ Ambient Room / Bathroom Dead Zone ]
                   │
                   ▼
  🟢 ON-DEVICE LAYER: Gemini Nano (Chrome Prompt API / Local Engine)
  • 100% Private local speech & acoustic triage (0 bytes sent to network)
  • Real-time fall impact detection (~140ms latency)
  • Predatory phone scam screening without cloud uploads
  • Night Guardian (Sleep Shield) continuous bedside monitoring
                   │
                   │ (Unacknowledged Countdown / 3-Strike Escalation)
                   ▼
  🔵 CLOUD LAYER: Firebase AI Logic (Gemini 2.5 Flash)
  • Verified integration using official `firebase/ai` SDK
  • Protected by Firebase App Check debug token architecture
  • Clinical Paramedic Dispatch Dossier generation
  • Front Door Key Lockbox ingress code transmission (#4821)
  • Anticoagulant (Warfarin) internal hemorrhage warning for trauma bays
  • Multi-agency caregiver SMS alerts and direct 911 police dispatch
```

---

## ✨ Core Capabilities

1. **Acoustic Fall & Distress Triage (On-Device):**
   * Listens ambiently for acute fall impacts, cries for help, or chest pain.
   * Responds instantly with calm spoken voice guidance and initiates a 30-second caregiver countdown.

2. **1-Minute Visual Check-In & 3-Strike Police Escalation:**
   * Activates front camera mirror for active daytime check-ins.
   * 3-strike safety protocol: 3 visual prompts → 3 family auto-dial attempts → direct 911 Police dispatch with emergency address and lockbox entry code.

3. **Night Guardian (Sleep Shield Mode):**
   * Dark soothing display with muted visual popups so the senior can sleep undisturbed.
   * Keeps on-device acoustic crash listening 100% armed 24/7 for 3:00 AM bathroom slips.

4. **Medication & Nutrition Adherence with Auto-Refill:**
   * Timed voice reminders with food pairings (e.g. Warfarin with breakfast oatmeal).
   * Automatically decrements pill inventory upon confirmation.
   * Low-stock warnings (<5 pills remaining) with 1-click pharmacy refill requests.

5. **Caregiver CCTV & Two-Way Intercom Portal:**
   * Family members can view connected living area cameras and speak directly through the device speaker into the room.

6. **Predatory Phone Scam Defense:**
   * Screens telephone conversations on-device for Grandparent bail scams, IRS arrest threats, and wire transfer extortion.

7. **4-Step Clinical Onboarding Wizard:**
   * Supports both Caregiver setup and Senior self-setup.
   * Gathers CDC STEADI mobility scores, anticoagulant risk factors, and front door key lockbox codes.

---

## 🚀 Quickstart & Local Installation

### Prerequisites:
* Node.js v18+ (tested on Node v24)
* Google Chrome (supports Built-in AI Prompt API flags)

### Installation:
```bash
# Clone the repository
git clone https://github.com/your-username/silverguard.git
cd silverguard

# Install dependencies
npm install

# Run the local development server
npm run dev
```

Open `http://localhost:5173` in Google Chrome.

---

## 🧪 Testing Instructions for Hackathon Judges

1. **Test On-Device Fall Triage:**
   * Open the **Emergency Fall Guardian** tab.
   * Click **"Severe Bathroom Fall"** or **"Cardiac / Chest Distress"**.
   * Observe the on-device latency metrics (~140ms) and zero network bytes sent.
   * Listen to the calm spoken voice reassurance.
2. **Test Cloud Escalation (Firebase AI Logic):**
   * Let the 30-second countdown run out or click **"Escalate Now"**.
   * Observe the generated Paramedic Handoff Dossier containing Key Lockbox Code (`#4821`) and Warfarin Anticoagulant Trauma alerts.
3. **Test Night Guardian (Sleep Shield):**
   * Click **"Sleep Mode"** in the top navigation.
   * Click **"Simulate 3 AM Night Fall"** to see how Gemini Nano reacts during bedtime hours.
4. **Test Visual Check-In & Police Chain:**
   * Open the **Visual Check-In & Police** tab and click **"Trigger Check-In Now"**.
   * Observe the live front camera mirror and the 3-strike escalation.
5. **Test Medication & Refill Guardian:**
   * Open the **Medications & Meals** tab.
   * Click **"Test 8 AM Med Alarm"** and click **"I Have Taken My Medicines"** to see the inventory decrement live.
   * Click **"Request Refill"** on the low-stock Lisinopril card.
6. **Architecture Inspector:**
   * Open the **Architecture Inspector** tab to view code-level verification of `firebase/ai` and on-device Prompt API integration.

---

## 📄 License
This project is open-source under the MIT License.
