# Graph Report - Ezzy_booking  (2026-12-26)

## Corpus Check
- 43 files · ~9,492 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 3)

## Summary
- 222 nodes · 406 edges · 18 communities (14 shown, 4 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 26 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `20bff35f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Backend Package Configuration
- devDependencies
- mongoose
- Authentication & OTP Flow
- Booking Email Notifications
- Frontend App & Dependencies
- server.js
- Vite React Template Docs
- Tailwind CSS Configuration
- NPM Build Scripts
- Frontend HTML Entrypoint
- Vite Logo Asset
- React Logo Asset
- businessRoutes.js
- slotgenerator.js
- availability.controller.js

## God Nodes (most connected - your core abstractions)
1. `mongoose` - 16 edges
2. `generateSlots()` - 9 edges
3. `sendWithBrevo()` - 7 edges
4. `buildBookingMessage()` - 7 edges
5. `getAuthenticatedUserId()` - 7 edges
6. `express` - 7 edges
7. `registerUser()` - 6 edges
8. `timeToMinutes()` - 6 edges
9. `requestEmailOtp()` - 6 edges
10. `react-router-dom` - 6 edges

## Surprising Connections (you probably didn't know these)
- `getAvailableSlots()` --calls--> `generateSlots()`  [EXTRACTED]
  Backend/controllers/availability.controller.js → Backend/utils/slotgenerator.js
- `updateBusiness()` --calls--> `slugify()`  [EXTRACTED]
  Backend/controllers/business.controller.js → Backend/utils/slug.util.js
- `requestEmailOtp()` --calls--> `sendOtpNotification()`  [EXTRACTED]
  Backend/utils/emailOtp.js → Backend/utils/bookingnotification.util.js
- `registerUser()` --calls--> `verifyEmailOtp()`  [EXTRACTED]
  Backend/controllers/auth.controller.js → Backend/utils/emailOtp.js
- `registerUser()` --calls--> `slugify()`  [EXTRACTED]
  Backend/controllers/auth.controller.js → Backend/utils/slug.util.js

## Import Cycles
- None detected.

## Communities (18 total, 4 thin omitted)

### Community 0 - "Backend Package Configuration"
Cohesion: 0.08
Nodes (29): author, dependencies, bcryptjs@^3.0.3, cors@^2.8.6, dotenv@^18.0.9, express@^5.3.0, jsonwebtoken@^9.0.3, mongoose@^9.11.4 (+21 more)

### Community 1 - "devDependencies"
Cohesion: 0.09
Nodes (28): devDependencies, eslint@^9.36.0, @eslint/js@^9.36.0, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.4.20, globals@^16.4.0, @types/react@^19.1.13, @types/react-dom@^19.1.9 (+20 more)

### Community 2 - "mongoose"
Cohesion: 0.10
Nodes (13): availabilitySchema, exceptionSchema, timeSlotSchema, weeklyScheduleSchema, bookingSchema, serviceSnapshotSchema, emailOtpSchema, paymentSchema (+5 more)

### Community 3 - "Authentication & OTP Flow"
Cohesion: 0.26
Nodes (12): createToken(), getUserProfile(), loginUser(), registerUser(), requestRegistrationOtp(), toUserResponse(), verifyRegistrationOtp(), createCode() (+4 more)

### Community 4 - "Booking Email Notifications"
Cohesion: 0.22
Nodes (18): buildBookingMessage(), buildCompanyEmailHtml(), buildIntro(), buildSubject(), escapeHtml(), formatDateTime(), formatMoney(), getBrevoErrorMessage() (+10 more)

### Community 5 - "Frontend App & Dependencies"
Cohesion: 0.12
Nodes (20): dependencies, axios@^1.21.0, lucide-react@^1.64.0, react@^19.1.1, react-dom@^19.1.1, react-router-dom@^7.18.5, tailwindcss@^4.3.3, @tailwindcss/vite@^4.3.3 (+12 more)

### Community 6 - "server.js"
Cohesion: 0.22
Nodes (8): connectDB(), router, router, router, router, app, server, startServer()

### Community 7 - "Vite React Template Docs"
Cohesion: 0.33
Nodes (6): Babel, React + Vite Template, SWC, typescript-eslint, @vitejs/plugin-react, @vitejs/plugin-react-swc

### Community 8 - "Tailwind CSS Configuration"
Cohesion: 0.47
Nodes (5): dependencies, tailwindcss@^4.3.3, @tailwindcss/vite@^4.3.3, tailwindcss, @tailwindcss/vite

### Community 9 - "NPM Build Scripts"
Cohesion: 0.44
Nodes (11): createService(), deleteService(), findOwnedService(), getAuthenticatedUserId(), getPublicBusinessServices(), getServiceById(), isValidObjectId(), listServices() (+3 more)

### Community 10 - "Frontend HTML Entrypoint"
Cohesion: 1.00
Nodes (3): Frontend HTML Entry (index.html), Main JSX Entry Script (/src/main.jsx), DOM Root Container (#root)

### Community 13 - "businessRoutes.js"
Cohesion: 0.42
Nodes (7): createBusiness(), getAuthenticatedUserId(), getBusinessById(), getMyBusinesses(), isValidObjectId(), updateBusiness(), businessSchema

### Community 16 - "slotgenerator.js"
Cohesion: 0.35
Nodes (10): timeOverlap(), toMinutes(), dateToMinutes(), DAY_NAMES, formatDateString(), generateSlots(), getDayOfWeek(), isValidTimeRange() (+2 more)

### Community 17 - "availability.controller.js"
Cohesion: 0.44
Nodes (6): getAuthenticatedUserId(), getAvailability(), getAvailableSlots(), isValidObjectId(), upsertAvailability(), auth()

## Knowledge Gaps
- **5 isolated node(s):** `Vite Logo SVG`, `React Logo SVG`, `Babel`, `SWC`, `typescript-eslint`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 49 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `mongoose` connect `mongoose` to `Backend Package Configuration`, `server.js`, `NPM Build Scripts`, `businessRoutes.js`, `slotgenerator.js`, `availability.controller.js`?**
  _High betweenness centrality (0.179) - this node is a cross-community bridge._
- **What connects `Vite Logo SVG`, `React Logo SVG`, `Babel` to the rest of the system?**
  _5 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Backend Package Configuration` be split into smaller, more focused modules?**
  _Cohesion score 0.08275862068965517 - nodes in this community are weakly interconnected._
- **Why does `bcryptjs` connect `Backend Package Configuration` to `Authentication & OTP Flow`?**
  _High betweenness centrality (0.032) - this node is a cross-community bridge._
- **Should `devDependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.0907258064516129 - nodes in this community are weakly interconnected._
- **Why does `express` connect `Backend Package Configuration` to `Authentication & OTP Flow`, `server.js`, `NPM Build Scripts`, `businessRoutes.js`, `availability.controller.js`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Should `mongoose` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._