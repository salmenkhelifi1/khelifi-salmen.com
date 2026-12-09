# Lessons

## 2026-05-16

- When a user says the overall redesign is fine but the hero feels boring, treat that as a signal to improve composition and memorability first, not just copy.
- For homepage redesigns, confirm the default palette direction early. Do not assume dark mode remains preferred after a first pass.
- When a user asks for both dark and light mode, implement real dual-theme support with a persistent toggle instead of swapping the default palette again.
- For simple local UI state like a theme toggle, prefer straightforward `useState` + `useEffect` synchronization over an external-store pattern unless cross-tab syncing is truly required.
- When a user says a hero looks AI-generated, remove jargon, chips, proof-box theatrics, and over-signaled marketing language before changing the rest of the page.
- When a user asks for "high-end," push the hero toward luxury restraint: fewer words, calmer surfaces, less startup energy, and stronger confidence through spacing and typography.
- When a user asks for "minimal Apple-style," simplify even further than "high-end": shorter copy, quieter contrast, more negative space, and less visible design effort.
