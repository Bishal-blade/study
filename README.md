# StudyScout Pro

iPhone-first PWA prototype for personalized study-abroad opportunity tracking.

## Included
- Profile persistence with localStorage
- Opportunity scoring UI
- Shortlist
- Scholarship/funding focus
- Official-source links
- Offline shell via service worker
- PWA manifest for Add to Home Screen

## Important
A browser/PWA cannot directly access ChatGPT's private conversation database. Automatic live university monitoring and push notifications require a backend/API and a push-notification service. This prototype is structured so those services can be connected later without changing the iPhone UI.

For iPhone: deploy this folder to an HTTPS host, open it in Safari, Share → Add to Home Screen. Browser notification permission requires HTTPS and user opt-in.
