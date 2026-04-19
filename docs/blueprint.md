# **App Name**: Atlas Drive Showcase

## Core Features:

- Dynamic Car Hero Management: An administrative interface to update and manage car variants, including their names, taglines, descriptions, unique theme colors, and associated WebP animation sequences. Data is persisted using Firestore.
- Scroll-Controlled Cinematic WebP Animation: Smoothly synchronize the hero section's full-screen WebP background animation with user scroll position, playing forward on scroll down and reversing on scroll up for a cinematic experience.
- Interactive Car Carousel Navigation: Enable users to seamlessly switch between different car variants using 'PREV' and 'NEXT' controls, triggering content updates, theme color changes, and loading of new WebP sequences with fluid transitions.
- Adaptive Light/Dark Mode Toggle: Provide a user-facing control to switch between a default dark, cinematic theme and an alternative soft light theme, ensuring consistent branding across both modes.
- Intelligent Content Suggester Tool: An AI-powered administrative tool to assist in generating creative descriptions and taglines for new car listings based on key attributes or keywords provided.
- Progressive WebP Asset Preloader: Display a full-screen loading overlay with company logo, loading bar, and percentage while initial WebP sequences load, and a subtle indicator for subsequent car switches, to prevent UI jank.

## Style Guidelines:

- Brand Accent Color: A vibrant orange (#ff6a00) will be used for interactive elements like buttons, active states, and highlights, providing a striking contrast to the darker palette.
- Default Dark Mode Background: A deep, near-black hue (#0e0d0c) with a subtle warm undertone, creating a premium and cinematic backdrop for the hero content and overall interface.
- Default Dark Mode Text: Pure white (#ffffff) to ensure maximum contrast and clarity for all textual information against the dark background.
- Light Mode Background: A soft, off-white (#f2f0ef) with a delicate warm undertone, designed to offer a clean and inviting alternative for users who prefer a lighter theme.
- Light Mode Text: A rich, desaturated dark gray (#282726) for optimal readability and a sophisticated appearance when light mode is active.
- Headline Font: 'Space Grotesk' (sans-serif) will be used for its bold, modern, and slightly technical feel, perfect for prominent titles and car names.
- Body Font: 'Inter' (sans-serif) for general text, including descriptions and navigation, chosen for its high legibility and neutral, professional aesthetic across all screen sizes.
- Minimal and clean line icons will be adopted for social media links, navigation controls, and UI elements to maintain a sleek and sophisticated appearance.
- A full-screen cinematic hero featuring a content overlay on the left, subtle car navigation on the right, and understated social icons at the bottom-center. Subsequent sections will be clear and logically structured.
- Fluid scroll-driven WebP frame transitions, elegant fade animations for dynamic content updates between car variants, and smooth loading indicators for a premium user experience.