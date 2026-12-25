# Graph Report - Ezzy_booking  (2026-12-15)

## Corpus Check
- 29 files · ~6,976 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 3)

## Summary
- 181 nodes · 288 edges · 14 communities (12 shown, 2 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 8 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1fb24785`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Backend Package Configuration
- devDependencies
- Mongoose Data Models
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
- scripts

## God Nodes (most connected - your core abstractions)
1. `mongoose` - 13 edges
2. `getAuthenticatedUserId()` - 7 edges
3. `buildBookingMessage()` - 7 edges
4. `sendWithBrevo()` - 7 edges
5. `registerUser()` - 6 edges
6. `requestEmailOtp()` - 6 edges
7. `isValidObjectId()` - 5 edges
8. `findOwnedService()` - 5 edges
9. `sendOtpNotification()` - 5 edges
10. `verifyEmailOtp()` - 5 edges

## Surprising Connections (you probably didn't know these)
- `requestEmailOtp()` --calls--> `sendOtpNotification()`  [EXTRACTED]
  Backend/utils/emailOtp.js → Backend/utils/bookingnotification.util.js
- `startServer()` --calls--> `connectDB()`  [EXTRACTED]
  Backend/server.js → Backend/config/db.js
- `registerUser()` --calls--> `verifyEmailOtp()`  [EXTRACTED]
  Backend/controllers/auth.controller.js → Backend/utils/emailOtp.js
- `registerUser()` --calls--> `slugify()`  [EXTRACTED]
  Backend/controllers/auth.controller.js → Backend/utils/slug.util.js
- `requestRegistrationOtp()` --calls--> `requestEmailOtp()`  [EXTRACTED]
  Backend/controllers/auth.controller.js → Backend/utils/emailOtp.js

## Import Cycles
- None detected.

## Communities (14 total, 2 thin omitted)

### Community 0 - "Backend Package Configuration"
Cohesion: 0.08
Nodes (29): author, dependencies, bcryptjs@^3.0.3, cors@^2.8.6, dotenv@^18.0.9, express@^5.3.0, jsonwebtoken@^9.0.3, mongoose@^9.11.4 (+21 more)

### Community 1 - "devDependencies"
Cohesion: 0.11
Nodes (23): devDependencies, eslint@^9.36.0, @eslint/js@^9.36.0, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.4.20, globals@^16.4.0, @types/react@^19.1.13, @types/react-dom@^19.1.9 (+15 more)

### Community 2 - "Mongoose Data Models"
Cohesion: 0.09
Nodes (14): availabilitySchema, exceptionSchema, timeSlotSchema, weeklyScheduleSchema, bookingSchema, serviceSnapshotSchema, businessSchema, emailOtpSchema (+6 more)

### Community 3 - "Authentication & OTP Flow"
Cohesion: 0.22
Nodes (14): createToken(), getUserProfile(), loginUser(), registerUser(), requestRegistrationOtp(), toUserResponse(), updateBusinessProfile(), verifyRegistrationOtp() (+6 more)

### Community 4 - "Booking Email Notifications"
Cohesion: 0.22
Nodes (18): buildBookingMessage(), buildCompanyEmailHtml(), buildIntro(), buildSubject(), escapeHtml(), formatDateTime(), formatMoney(), getBrevoErrorMessage() (+10 more)

### Community 5 - "Frontend App & Dependencies"
Cohesion: 0.13
Nodes (16): dependencies, axios@^1.21.0, lucide-react@^1.64.0, react@^19.1.1, react-dom@^19.1.1, react-router-dom@^7.18.5, tailwindcss@^4.3.3, @tailwindcss/vite@^4.3.3 (+8 more)

### Community 6 - "server.js"
Cohesion: 0.32
Nodes (5): connectDB(), router, app, server, startServer()

### Community 7 - "Vite React Template Docs"
Cohesion: 0.33
Nodes (6): Babel, React + Vite Template, SWC, typescript-eslint, @vitejs/plugin-react, @vitejs/plugin-react-swc

### Community 8 - "Tailwind CSS Configuration"
Cohesion: 0.47
Nodes (5): dependencies, tailwindcss@^4.3.3, @tailwindcss/vite@^4.3.3, tailwindcss, @tailwindcss/vite

### Community 9 - "NPM Build Scripts"
Cohesion: 0.39
Nodes (11): createService(), deleteService(), findOwnedService(), getAuthenticatedUserId(), getPublicBusinessServices(), getServiceById(), isValidObjectId(), listServices() (+3 more)

### Community 10 - "Frontend HTML Entrypoint"
Cohesion: 1.00
Nodes (3): Frontend HTML Entry (index.html), Main JSX Entry Script (/src/main.jsx), DOM Root Container (#root)

### Community 14 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, preview

## Knowledge Gaps
- **5 isolated node(s):** `Vite Logo SVG`, `React Logo SVG`, `Babel`, `SWC`, `typescript-eslint`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 45 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `mongoose` connect `Mongoose Data Models` to `Backend Package Configuration`, `NPM Build Scripts`, `server.js`?**
  _High betweenness centrality (0.155) - this node is a cross-community bridge._
- **What connects `Vite Logo SVG`, `React Logo SVG`, `Babel` to the rest of the system?**
  _5 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Backend Package Configuration` be split into smaller, more focused modules?**
  _Cohesion score 0.08275862068965517 - nodes in this community are weakly interconnected._
- **Why does `bcryptjs` connect `Backend Package Configuration` to `Authentication & OTP Flow`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **Should `devDependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.11396011396011396 - nodes in this community are weakly interconnected._
- **Should `Mongoose Data Models` be split into smaller, more focused modules?**
  _Cohesion score 0.08695652173913043 - nodes in this community are weakly interconnected._
- **Should `Frontend App & Dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.1286549707602339 - nodes in this community are weakly interconnected._