# Modern Developer Portfolio

A premium, highly-responsive, modern developer portfolio built with React and Vite. It features a dark-themed glassmorphic design, smooth scroll animations powered by Framer Motion, and dynamic particle effects.

## Features Added

*   **Dark/Light Mode Theme Context:** A robust theme provider that persists user preference in `localStorage` and toggles Tailwind's dark mode.
*   **Framer Motion Animations:** Smooth scroll reveals (`whileInView`), hover interactions, and an animated custom cursor.
*   **Interactive Background:** Dynamic particle system customized with `tsparticles` to create a premium depth effect.
*   **Navigation & Layout:**
    *   Sticky, intelligently hiding Navbar.
    *   Responsive mobile menu.
    *   Smooth scrolling to section IDs.
    *   "Scroll to Top" interactive button.
*   **Core Content Sections:**
    *   `Hero`: Typewriter effect featuring dynamic traits.
    *   `About`: Glassmorphic feature cards and personal introduction.
    *   `Skills`: Grouped technical skills with scalable React Icons.
    *   `Projects`: Image-driven project showcase with glass overlay panels.
    *   `Experience`: Vertical timeline component for tracking progression.
    *   `Certifications`: Stylish award cards.
    *   `Contact`: Premium float-label form with social icons.
*   **Performance Optimization:**
    *   React `Suspense` configured for lazy-loading heavy section components.
    *   Icons imported explicitly to reduce bundle size.
    *   TailwindCSS v4 Vite integration for blazing-fast style compilation.

## Setup Instructions

To run this project locally, execute the following commands in your terminal:

1.  **Navigate directly to the project folder:**
    ```bash
    cd /Users/souravthakur/Desktop/newport
    ```

2.  **Install dependencies** (if you haven't already with the initial creation):
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

4.  **View the application:**
    Open `http://localhost:5173` (or the port specified in terminal) in your browser.

Enjoy exploring the portfolio!
