# Graph Report - Ezzy_booking  (2026-12-26)

## Corpus Check
- 43 files · ~9,920 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 3)

## Summary
- 227 nodes · 412 edges · 16 communities (13 shown, 3 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 26 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `20bff35f`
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
- businessRoutes.js
- googleCalender.js
- calinderlink.js

## God Nodes (most connected - your core abstractions)
1. `mongoose` - 16 edges
2. `generateSlots()` - 9 edges
3. `buildBookingMessage()` - 7 edges
4. `sendWithBrevo()` - 7 edges
5. `getAuthenticatedUserId()` - 7 edges
6. `express` - 7 edges
7. `timeToMinutes()` - 6 edges
8. `requestEmailOtp()` - 6 edges
9. `react-router-dom` - 6 edges
10. `getAuthenticatedUserId()` - 5 edges

## Surprising Connections (you probably didn't know these)
- `getAvailableSlots()` --calls--> `generateSlots()`  [EXTRACTED]
  Backend/controllers/availability.controller.js → Backend/utils/slotgenerator.js
- `startServer()` --calls--> `connectDB()`  [EXTRACTED]
  Backend/server.js → Backend/config/db.js
- `generateSlots()` --calls--> `timeOverlap()`  [EXTRACTED]
  Backend/utils/slotgenerator.js → Backend/utils/overlap.js
- `generateSlots()` --calls--> `getDayOfWeek()`  [EXTRACTED]
  Backend/utils/slotgenerator.js → Backend/utils/time.util.js
- `generateSlots()` --calls--> `minutesToTime()`  [EXTRACTED]
  Backend/utils/slotgenerator.js → Backend/utils/time.util.js

## Import Cycles
- None detected.

## Communities (16 total, 3 thin omitted)

### Community 0 - "Backend Package Configuration"
Cohesion: 0.09
Nodes (27): author, dependencies, bcryptjs@^3.0.3, cors@^2.8.6, dotenv@^18.0.9, express@^5.3.0, mongoose@^9.11.4, stripe@^23.0.1 (+19 more)

### Community 1 - "devDependencies"
Cohesion: 0.07
Nodes (39): dependencies, axios@^1.21.0, lucide-react@^1.64.0, react-dom@^19.1.1, tailwindcss@^4.3.3, @tailwindcss/vite@^4.3.3, devDependencies, eslint@^9.36.0 (+31 more)

### Community 2 - "Mongoose Data Models"
Cohesion: 0.08
Nodes (29): getAuthenticatedUserId(), getAvailability(), getAvailableSlots(), isValidObjectId(), upsertAvailability(), availabilitySchema, exceptionSchema, timeSlotSchema (+21 more)

### Community 3 - "Authentication & OTP Flow"
Cohesion: 0.21
Nodes (15): createToken(), getUserProfile(), loginUser(), registerUser(), requestRegistrationOtp(), toUserResponse(), verifyRegistrationOtp(), auth() (+7 more)

### Community 4 - "Booking Email Notifications"
Cohesion: 0.22
Nodes (17): buildBookingMessage(), buildCompanyEmailHtml(), buildIntro(), buildSubject(), escapeHtml(), formatDateTime(), formatMoney(), getBrevoErrorMessage() (+9 more)

### Community 5 - "Frontend App & Dependencies"
Cohesion: 0.24
Nodes (9): react@^19.1.1, react-router-dom@^7.18.5, businessApi, serviceApi, App(), BusinessesPage(), BusinessServicesPage(), react (+1 more)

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
Cohesion: 0.47
Nodes (7): createBusiness(), getAuthenticatedUserId(), getBusinessById(), getMyBusinesses(), isValidObjectId(), updateBusiness(), slugify()

### Community 14 - "googleCalender.js"
Cohesion: 1.00
Nodes (3): createGoogleCalendarEvent(), getGoogleAccessToken(), getGoogleConfig()

## Knowledge Gaps
- **5 isolated node(s):** `Vite Logo SVG`, `React Logo SVG`, `Babel`, `SWC`, `typescript-eslint`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 47 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `mongoose` connect `Mongoose Data Models` to `Backend Package Configuration`, `NPM Build Scripts`, `businessRoutes.js`, `server.js`?**
  _High betweenness centrality (0.181) - this node is a cross-community bridge._
- **What connects `Vite Logo SVG`, `React Logo SVG`, `Babel` to the rest of the system?**
  _5 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Backend Package Configuration` be split into smaller, more focused modules?**
  _Cohesion score 0.0873015873015873 - nodes in this community are weakly interconnected._
- **Why does `bcryptjs` connect `Backend Package Configuration` to `Authentication & OTP Flow`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **Should `devDependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.06755260243632337 - nodes in this community are weakly interconnected._
- **Why does `express` connect `Backend Package Configuration` to `Mongoose Data Models`, `Authentication & OTP Flow`, `server.js`, `NPM Build Scripts`, `businessRoutes.js`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `Mongoose Data Models` be split into smaller, more focused modules?**
  _Cohesion score 0.08084163898117387 - nodes in this community are weakly interconnected._