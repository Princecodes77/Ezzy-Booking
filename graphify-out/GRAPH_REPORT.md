# Graph Report - Ezzy_booking  (2026-12-14)

## Corpus Check
- Corpus is ~5,662 words - fits in a single context window. You may not need a graph.

## Summary
- 171 nodes · 260 edges · 13 communities (11 shown, 2 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 8 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Backend Package Configuration
- Frontend Tooling & ESLint
- Mongoose Data Models
- Authentication & OTP Flow
- Booking Email Notifications
- Frontend App & Dependencies
- Server & Database Bootstrap
- Vite React Template Docs
- Tailwind CSS Configuration
- NPM Build Scripts
- Frontend HTML Entrypoint
- Vite Logo Asset
- React Logo Asset

## God Nodes (most connected - your core abstractions)
1. `mongoose` - 12 edges
2. `sendWithBrevo()` - 7 edges
3. `buildBookingMessage()` - 7 edges
4. `registerUser()` - 6 edges
5. `requestEmailOtp()` - 6 edges
6. `parseEmailAddress()` - 5 edges
7. `getSender()` - 5 edges
8. `getEmailConfigStatus()` - 5 edges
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

## Communities (13 total, 2 thin omitted)

### Community 0 - "Backend Package Configuration"
Cohesion: 0.09
Nodes (27): author, dependencies, bcryptjs@^3.0.3, cors@^2.8.6, dotenv@^18.0.9, express@^5.3.0, mongoose@^9.11.4, stripe@^23.0.1 (+19 more)

### Community 1 - "Frontend Tooling & ESLint"
Cohesion: 0.11
Nodes (23): devDependencies, eslint@^9.36.0, @eslint/js@^9.36.0, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.4.20, globals@^16.4.0, @types/react@^19.1.13, @types/react-dom@^19.1.9 (+15 more)

### Community 2 - "Mongoose Data Models"
Cohesion: 0.08
Nodes (14): availabilitySchema, exceptionSchema, timeSlotSchema, weeklyScheduleSchema, bookingSchema, serviceSnapshotSchema, businessSchema, emailOtpSchema (+6 more)

### Community 3 - "Authentication & OTP Flow"
Cohesion: 0.19
Nodes (16): createToken(), getUserProfile(), loginUser(), registerUser(), requestRegistrationOtp(), toUserResponse(), updateBusinessProfile(), verifyRegistrationOtp() (+8 more)

### Community 4 - "Booking Email Notifications"
Cohesion: 0.22
Nodes (18): buildBookingMessage(), buildCompanyEmailHtml(), buildIntro(), buildSubject(), escapeHtml(), formatDateTime(), formatMoney(), getBrevoErrorMessage() (+10 more)

### Community 5 - "Frontend App & Dependencies"
Cohesion: 0.13
Nodes (16): dependencies, axios@^1.21.0, lucide-react@^1.64.0, react@^19.1.1, react-dom@^19.1.1, react-router-dom@^7.18.5, tailwindcss@^4.3.3, @tailwindcss/vite@^4.3.3 (+8 more)

### Community 6 - "Server & Database Bootstrap"
Cohesion: 0.32
Nodes (5): connectDB(), router, app, server, startServer()

### Community 7 - "Vite React Template Docs"
Cohesion: 0.33
Nodes (6): Babel, React + Vite Template, SWC, typescript-eslint, @vitejs/plugin-react, @vitejs/plugin-react-swc

### Community 8 - "Tailwind CSS Configuration"
Cohesion: 0.47
Nodes (5): dependencies, tailwindcss@^4.3.3, @tailwindcss/vite@^4.3.3, tailwindcss, @tailwindcss/vite

### Community 9 - "NPM Build Scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, preview

### Community 10 - "Frontend HTML Entrypoint"
Cohesion: 1.00
Nodes (3): Frontend HTML Entry (index.html), Main JSX Entry Script (/src/main.jsx), DOM Root Container (#root)

## Knowledge Gaps
- **5 isolated node(s):** `Babel`, `SWC`, `typescript-eslint`, `Vite Logo SVG`, `React Logo SVG`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 46 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `mongoose` connect `Mongoose Data Models` to `Backend Package Configuration`, `Server & Database Bootstrap`?**
  _High betweenness centrality (0.137) - this node is a cross-community bridge._
- **What connects `Babel`, `SWC`, `typescript-eslint` to the rest of the system?**
  _5 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Backend Package Configuration` be split into smaller, more focused modules?**
  _Cohesion score 0.0873015873015873 - nodes in this community are weakly interconnected._
- **Why does `bcryptjs` connect `Backend Package Configuration` to `Authentication & OTP Flow`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `Frontend Tooling & ESLint` be split into smaller, more focused modules?**
  _Cohesion score 0.11396011396011396 - nodes in this community are weakly interconnected._
- **Should `Mongoose Data Models` be split into smaller, more focused modules?**
  _Cohesion score 0.08 - nodes in this community are weakly interconnected._
- **Should `Frontend App & Dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.1286549707602339 - nodes in this community are weakly interconnected._