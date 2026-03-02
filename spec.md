# Specification

## Summary
**Goal:** Add the official Imagine Unisex Salon logo to the Navigation bar, Footer, Loading Screen, and Favicon, replacing text-based branding with the uploaded circular black & gold badge logo.

**Planned changes:**
- Save the uploaded salon logo as a static asset at `frontend/public/assets/generated/salon-logo.png`
- Update Navigation component to replace the text-based salon name with the logo image (~48px tall on desktop, ~40px on mobile), using `mix-blend-mode: lighten` to blend the black background into the dark nav
- Update Footer component to display the logo in the brand area (~80px tall), using `mix-blend-mode: lighten` to blend seamlessly into the dark footer
- Update LoadingScreen component to feature the logo as the main visual element (~160px on desktop, ~120px on mobile), fading in as part of the existing loading animation, with `mix-blend-mode: lighten`
- Update `frontend/index.html` to set the favicon to the salon logo

**User-visible outcome:** The official circular black & gold Imagine Unisex Salon logo appears in the navigation bar, footer, loading screen, and browser tab favicon, blending naturally into the site's dark premium theme everywhere it appears.
