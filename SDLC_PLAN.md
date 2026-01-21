# Cannabis Website SDLC Plan

## 1. Planning & Requirements Analysis
**Objective:** Build a premium, age-gated Cannabis website to showcase inventory, run weekly competitions, and sell merchandise (payment integration later).

**Key Features:**
- **Age Verification (Age Gate):** Strict entry requirement (18/21+ depending on region, generic 18+ for now).
- **Physical Inventory Showcase:** Read-only view of Cannabis products available in-store. Prices visible. No online purchase for these.
- **Weekly Competitions:** Dynamic section showing current contests (e.g., "Best Roller", "Raffle").
- **Merchandise Store:** Online shopping capability for non-cannabis items (Hoodies, grinders, etc.). Cart functionality included. Payment system mocked for now.
- **Design:** Dark, premium, glassmorphism, high-end aesthetics.

**Tech Stack:**
- **Frontend:** HTML5, Vanilla JavaScript (ES6+), Vanilla CSS3 (Custom properties, Flexbox/Grid).
- **Assets:** High-quality generated placeholders.

## 2. Design Phase
- **Theme:** "Midnight Garden" - Deep blacks/greys with vibrant neon green and purple accents.
- **Typography:** Modern Sans-Serif (Inter/Roboto).
- **UI Elements:** Glassmorphism cards, glowing borders, smooth hover transitions.

## 3. Implementation (Development)
- **Phase 1: Foundation:** Setup folder structure, global styles, variables, and Age Gate.
- **Phase 2: Core Pages:** 
    - `index.html`: Hero, About, Featured.
    - `inventory.html`: Cannabis product grid.
    - `competitions.html`: Weekly event updates and entry forms.
    - `merch.html`: Merch store with cart logic.
- **Phase 3: Logic:** JS for Age Gate persistence (localStorage), Cart state, Competition form handling.

## 4. Testing
- Visual testing for responsiveness.
- Functional testing of Age Gate and Cart.

## 5. Deployment
- (Local delivery for this task)
