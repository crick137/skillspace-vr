# SkillSpace VR

**Vocational students practice equipment-safety steps in a browser-based 3D room — no headset, no lab booking.**

Built for the AWS Amplify Your Ideas hackathon (Social Good category) by Wang Jiahao, a second-year virtual-reality-technology student in Taiyuan, China.

## What it does
- One 3D VR-equipment room rendered with Three.js, playable with mouse or touch.
- An 8-step safety-inspection chain: cut power → check grounding → inspect cables → locate fire extinguisher → wear headset safely → clear the play boundary → check ventilation → reset the room.
- The current checkpoint glows and pulses; wrong order gives instant feedback and counts a mistake.
- Finish to get a score out of 100, elapsed time, and a shareable result link a teacher can open.
- English UI with a Chinese toggle.

## Run locally
```bash
npm install
npm run dev
```
Then open the URL Vite prints (default http://localhost:5173).

Production build: `npm run build` (output in `dist/`).

## Stack & cost
React + Vite + Three.js. Deployment target: AWS Amplify Basic (Tokyo) using only its built-in hosting/database/auth — **$0 running cost**, no other AWS services.

## Docs
- `docs/article-draft.md` — 500+ word article draft
- `docs/demo-script.md` — 2–3 minute demo video script
- `docs/amplify-skill-proof.md` — Amplify skill proof checklist

## License
MIT (OSI-approved). See `LICENSE`.
