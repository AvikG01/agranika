# 🏛️ Agranika Technical Architecture & End-to-End Workflow

This document provides a comprehensive, production-grade architectural and workflow specification for the **Agranika** platform, covering the **Frontend (React)**, **Backend (Express/Node.js)**, and **Database (MongoDB/Mongoose)** tiers.

---

## 1. High-Level System Architecture

```mermaid
flowchart TB
    subgraph ClientTier["Client Tier (React 19 SPA - Port 3000)"]
        UI["React Component Tree<br/>(Navbar, Pages, Modals)"]
        State["State Management<br/>(Local State, SponsorContext, Browser History)"]
        Storage["Client Storage<br/>(localStorage: token, user)"]
        EcoClient["CarbonFootprintDisplay<br/>(Performance API Telemetry)"]
    end

    subgraph ServerTier["Server Tier (Node.js & Express 5 - Port 5004)"]
        CORS["CORS Middleware<br/>(Origin: :3000, credentials: true)"]
        CarbonMW["carbonMiddleware<br/>(@tgwf/co2 byte tracking)"]
        AuthMW["authMiddleware<br/>(JWT verification: Cookie / Bearer)"]
        AdminMW["adminMiddleware<br/>(Role: admin check)"]
        
        subgraph Controllers["API Controllers"]
            AuthCtrl["authController<br/>(signup, login, logout)"]
            DonationCtrl["donationController<br/>(donate, history)"]
            SponsorCtrl["SponsorshipController<br/>(sponsor registration)"]
            VolCtrl["volunteerController<br/>(application)"]
            ContactCtrl["contactController<br/>(inquiries)"]
            AdminCtrl["adminController<br/>(stats, seed, delete)"]
        end
    end

    subgraph DataTier["Data Tier (MongoDB Atlas / Replica Set)"]
        UsersCol[("Users Collection")]
        DonationsCol[("Donations Collection")]
        SponsorsCol[("Sponsors Collection")]
        ChildrenCol[("Children Collection")]
        VolunteersCol[("Volunteers Collection")]
        ContactsCol[("Contacts Collection")]
    end

    UI -->|Fetch API with JSON & Credentials| CORS
    CORS --> CarbonMW
    CarbonMW --> AuthCtrl
    CarbonMW --> AuthMW
    AuthMW --> DonationCtrl
    AuthMW --> SponsorCtrl
    AuthMW --> VolCtrl
    AuthMW --> ContactCtrl
    AuthMW --> AdminMW
    AdminMW --> AdminCtrl

    AuthCtrl --> UsersCol
    DonationCtrl --> DonationsCol
    SponsorCtrl --> SponsorsCol
    AdminCtrl --> UsersCol
    AdminCtrl --> DonationsCol
    AdminCtrl --> SponsorsCol
    AdminCtrl --> ChildrenCol
    VolCtrl --> VolunteersCol
    ContactCtrl --> ContactsCol
```

---

## 2. Tier Breakdown & Core Responsibilities

### 2.1 Frontend Tier (`frontend/src`)
* **Framework**: React 19 SPA (Create React App structure).
* **Navigation & Routing**: Custom SPA history routing in [`App.js`](file:///D:/PROJECT_S/Agranika/Agranika/agranika/frontend/src/App.js) leveraging `window.history.pushState`, `replaceState`, and `popstate` events.
* **Route Protection**:
  * `protectedGoToPage(pageKey)`: Validates `localStorage.getItem("token")` prior to opening protected modules (`donate`, `sponsorPage`, `profile`).
  * `adminGoToPage()`: Validates token and checks `user.role === 'admin'` before allowing transition to the `admin` view.
* **Context State**: [`SponsorContext.js`](file:///D:/PROJECT_S/Agranika/Agranika/agranika/frontend/src/components/SponsorContext.js) manages global unsponsored child counts dynamically.
* **Green Computing Monitor**: [`CarbonFootprintDisplay.js`](file:///D:/PROJECT_S/Agranika/Agranika/agranika/frontend/src/components/CarbonFootprint.js) inspects `window.performance.getEntriesByType("resource")` at 3-second intervals to compute network transfer bytes and estimated CO2 emission (`(bytes / 1GB) * 442g`).

### 2.2 Backend Tier (`backend/`)
* **Runtime**: Node.js v20+ with ES Modules (`"type": "module"` in [`package.json`](file:///D:/PROJECT_S/Agranika/Agranika/agranika/backend/package.json)).
* **Framework**: Express.js 5.x.
* **Request Lifecycle**:
  1. **CORS Validation**: Allows requests from `http://localhost:3000` with credential support.
  2. **Body & Cookie Parsing**: Parses incoming JSON payloads and cookies via `cookie-parser`.
  3. **Carbon Telemetry**: [`carbonMiddleware.js`](file:///D:/PROJECT_S/Agranika/Agranika/agranika/backend/Middlewares/carbonMiddleware.js) wraps `res.write` and `res.end` to sum byte lengths, and uses `@tgwf/co2` (Sustainable Web Design model) to log per-request carbon footprint.
  4. **Authentication & Authorization**:
     - [`authMiddleware.js`](file:///D:/PROJECT_S/Agranika/Agranika/agranika/backend/Middlewares/authMiddleware.js): Extracts JWT from HTTP-only `token` cookie, validates signature with `process.env.JWT_SECRET`, attaches decoded payload to `req.user`.
     - [`adminMiddleware.js`](file:///D:/PROJECT_S/Agranika/Agranika/agranika/backend/Middlewares/adminMiddleware.js): Asserts `req.user.role === "admin"`.

### 2.3 Database Tier (MongoDB / Mongoose)
* **Object Data Modeling (ODM)**: Mongoose v9.x.
* **Connection**: Established via `mongoose.connect(process.env.MONGO_URI)` in [`server.js`](file:///D:/PROJECT_S/Agranika/Agranika/agranika/backend/server.js).

---

## 3. Database Entity Relationship (ER) Model

```mermaid
erDiagram
    USER ||--o{ DONATION : "makes"
    USER ||--o{ SPONSORSHIP : "sponsors"
    USER ||--o{ VOLUNTEER : "applies"
    USER ||--o{ CONTACT : "submits"
    CHILD ||--o{ SPONSORSHIP : "supported by"

    USER {
        ObjectId _id PK
        string name
        string email UK
        string phone
        string password "bcrypt hash"
        string role "user | admin"
        date createdAt
    }

    CHILD {
        ObjectId _id PK
        string name
        int age
        string className
        string gender
        date createdAt
        date updatedAt
    }

    DONATION {
        ObjectId _id PK
        ObjectId userId FK
        string name
        string email
        string phone
        number amount
        object gifts "bag, pencil, uniform"
        date createdAt
    }

    SPONSORSHIP {
        ObjectId _id PK
        ObjectId userId FK
        string firstName
        string lastName
        string email
        string phone
        int children
        string interval "monthly | yearly"
        date createdAt
    }

    VOLUNTEER {
        ObjectId _id PK
        ObjectId userId FK
        string fullName
        string email
        string phone
        int age
        string address
        string interest
        string message
        date createdAt
    }

    CONTACT {
        ObjectId _id PK
        ObjectId userId FK
        string name
        string email
        string phone
        string message
        date createdAt
    }
```

---

## 4. End-to-End Sequence Workflows

### 4.1 Authentication & Session Management

```mermaid
sequenceDiagram
    autonumber
    actor User as User Browser
    participant FE as React Frontend
    participant Server as Express Server
    participant DB as MongoDB

    %% Registration
    rect rgb(240, 248, 255)
    note right of User: 1. User Registration Flow
    User->>FE: Fill Signup form (Name, Email, Password, Phone)
    FE->>Server: POST /api/auth/signup {name, email, password, phone, role: 'user'}
    Server->>DB: User.findOne({ email })
    alt Email exists
        Server-->>FE: 409 Conflict ("Email already in use")
    else New User
        Server->>Server: hashPassword(password) via bcrypt
        Server->>DB: User.create(...)
        Server-->>FE: 201 Created { message, user }
        FE->>FE: Redirect to /login
    end
    end

    %% Login
    rect rgb(245, 255, 245)
    note right of User: 2. User Login Flow
    User->>FE: Submit credentials (Email, Password)
    FE->>Server: POST /api/auth/login {email, password}
    Server->>DB: User.findOne({ email })
    Server->>Server: comparePassword(password, user.password)
    alt Invalid Credentials
        Server-->>FE: 400/404 ("Wrong password" / "User not found")
    else Valid Credentials
        Server->>Server: jwt.sign({ id, email, role }, JWT_SECRET, 1h)
        Server-->>FE: Set-Cookie: token=JWT (httpOnly, lax) + 200 OK { token, _id, name, email, role }
        FE->>FE: localStorage.setItem("token", token) & localStorage.setItem("user", userObj)
        FE->>FE: Navigate to /home
    end
    end

    %% Logout
    rect rgb(255, 245, 245)
    note right of User: 3. Logout Flow
    User->>FE: Click Logout
    FE->>Server: POST /api/auth/logout (credentials: include)
    Server-->>FE: Clear-Cookie: token + 200 OK
    FE->>FE: localStorage.removeItem("token"), localStorage.removeItem("user")
    FE->>FE: Navigate to /login
    end
```

---

### 4.2 Donation Processing Workflow

```mermaid
sequenceDiagram
    autonumber
    actor Donor as Donor
    participant FE as DonatePage.js
    participant MW as authMiddleware
    participant Ctrl as donationController.js
    participant DB as MongoDB

    Donor->>FE: Select base amount (500 / 2500 / 5000 / Custom)
    Donor->>FE: Adjust gift counters (Bag: +500, Pencil: +200, Uniform: +1000)
    FE->>FE: Calculate Total: Amount + (Bag*500) + (Pencil*200) + (Uniform*1000)
    Donor->>FE: Click "Donate Now"
    FE->>FE: Verify localStorage.getItem("token")
    Donor->>FE: Enter Donor Name, Phone, and Select Payment Method (e.g., bKash)
    FE->>MW: POST /api/donation/donate<br/>Headers: Authorization: Bearer <token><br/>Cookies: token=<JWT>
    
    MW->>MW: Verify JWT from Cookie/Header
    alt Invalid / Expired Token
        MW-->>FE: 401 Unauthorized ("Invalid token")
        FE->>Donor: Alert: Login required
    else Valid Token
        MW->>Ctrl: req.user = { id, email, role }
        Ctrl->>DB: Donation.create({ userId, name, email: req.user.email, phone, amount, gifts })
        DB-->>Ctrl: Saved Donation Document
        Ctrl-->>FE: 201 Created { message: "Donation recorded successfully!", donation }
        FE->>Donor: Show confirmation alert & reset donation form
    end
```

---

### 4.3 Child Sponsorship Workflow

```mermaid
sequenceDiagram
    autonumber
    actor Sponsor as Sponsor
    participant Profile as Profile.js
    participant Form as Sponsor.js
    participant Context as SponsorContext
    participant Server as SponsorshipRoutes & Controller
    participant DB as MongoDB

    Sponsor->>Profile: Browse children profiles / filter by age
    Sponsor->>Profile: Click "Sponsor [Child Name]"
    Profile->>Form: Transition to Sponsor form
    Form->>Form: Check login token
    Sponsor->>Form: Enter Name, Phone, Child Count, Interval (Monthly/Yearly)
    Sponsor->>Form: Submit form
    Form->>Server: POST /api/sponsors/sponsor<br/>Body: { firstName, lastName, phone, children, interval }
    Server->>Server: checkToken middleware verifies JWT
    Server->>DB: Sponsor.create({ ...data, email: req.user.email, userId: req.user.id })
    DB-->>Server: Saved record
    Server-->>Form: 201 Created { message: "Sponsorship successful!", sponsor }
    Form->>Context: Decrement unsponsored counter: Math.max(prev - count, 0)
    Form->>Sponsor: Display success alert
```

---

### 4.4 Admin Dashboard Analytics Workflow

```mermaid
sequenceDiagram
    autonumber
    actor Admin as Admin User
    participant FE as AdminDashboard.js
    participant MW as checkToken & isAdmin
    participant Ctrl as adminController.js
    participant DB as MongoDB

    Admin->>FE: Navigate to /admin
    FE->>FE: Check role in localStorage (`user.role === 'admin'`)
    FE->>MW: GET /api/admin/stats (Credentials: include, Header: Bearer <token>)
    MW->>MW: checkToken verifies JWT
    MW->>MW: isAdmin checks `req.user.role === 'admin'`
    alt Not Admin
        MW-->>FE: 403 Forbidden ("Access denied! Admins only.")
    else Admin Authorized
        MW->>Ctrl: getAdminDashboardStats()
        par Parallel DB Aggregations
            Ctrl->>DB: User.countDocuments({ role: "user" })
            Ctrl->>DB: Child.countDocuments()
            Ctrl->>DB: Donation.find().sort({ createdAt: -1 })
            Ctrl->>DB: Sponsor.find()
            Ctrl->>DB: User.find({ role: "user" }).select("-password")
        end
        Ctrl->>Ctrl: Compute sponsoredChildrenCount (sum of sponsor.children)
        Ctrl->>Ctrl: Compute totalDonationAmount (sum of donation.amount)
        Ctrl-->>FE: 200 OK { stats, donations, users }
        FE->>Admin: Render Dashboard KPIs & Donation Audit Table
    end
```

---

### 4.5 Green Computing & Carbon Telemetry Workflow

```mermaid
sequenceDiagram
    autonumber
    actor Client as Client Browser
    participant Widget as CarbonFootprintDisplay.js
    participant App as Frontend SPA
    participant Backend as Express Backend
    participant EcoMW as carbonMiddleware.js

    note over Widget, Client: Client-Side Carbon Tracking
    loop Every 3 seconds
        Widget->>Client: window.performance.getEntriesByType("resource")
        Widget->>Widget: Calculate total transfer size (bytes)
        Widget->>Widget: Compute CO2 = (totalBytes / 1GB) * 442g
        Widget->>Client: Update floating Carbon Monitor UI
    end

    note over App, EcoMW: Server-Side Carbon Tracking
    App->>Backend: Any HTTP API Request
    Backend->>EcoMW: carbonMiddleware intercepts request
    EcoMW->>EcoMW: Read req.headers['content-length']
    EcoMW->>EcoMW: Hook res.write and res.end to sum chunk byteLengths
    Backend-->>App: Send Response payload
    EcoMW->>EcoMW: Total bytes = requestSize + responseSize
    EcoMW->>EcoMW: co2Emission.perByte(totalBytes, false) via @tgwf/co2
    EcoMW->>Backend: Output formatted ECO REPORT to console
```

---

## 5. Summary Table: API Endpoints & Access Control

| Method | Endpoint | Middleware / Auth | Request Body / Params | Primary DB Operation |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/signup` | Public | `{ name, email, password, phone }` | Create `User` document with hashed password |
| `POST` | `/api/auth/login` | Public | `{ email, password }` | Query `User`, issue JWT cookie & token |
| `POST` | `/api/auth/logout` | Public | None | Clear `token` HTTP-only cookie |
| `POST` | `/api/donation/donate` | `checkToken` | `{ name, phone, amount, gifts, paymentMethod }` | Insert `Donation` linked to `req.user.id` |
| `GET` | `/api/donation/history`| `checkToken` | None | Query `Donation.find({ userId })` |
| `POST` | `/api/sponsors/sponsor`| `checkToken` | `{ firstName, lastName, phone, children, interval }` | Insert `Sponsor` linked to `req.user.id` |
| `POST` | `/api/volunteer/apply` | `checkToken` | `{ fullName, phone, age, address, interest, message }` | Insert `Volunteer` linked to `req.user.id` |
| `POST` | `/api/contact/contacts`| `checkToken` | `{ name, phone, message }` | Insert `Contact` linked to `req.user.id` |
| `GET` | `/api/admin/stats` | `checkToken`, `isAdmin` | None | Aggregate counts & sums across collections |
| `POST` | `/api/admin/seed-children` | `checkToken`, `isAdmin` | None | Replace & seed 20 `Child` documents |
| `DELETE`| `/api/admin/user/:id` | `checkToken`, `isAdmin` | Param: `:id` | Delete user via `User.findByIdAndDelete` |
