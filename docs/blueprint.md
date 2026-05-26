# **App Name**: FlexFit Canvas

## Core Features:

- Local Image Importer: Natively select high-resolution images from the device gallery for immediate processing without server upload.
- Mathematical Interpolation Slider: A precision input control that linearly modulates image dimensions between proportional cropping and anamorphic stretching based on localized scaling math.
- Constraint-Based Pan & Clamp: Touch-driven kinetic manipulation of the image within the target frame, enforcing hard mathematical boundaries to prevent transparency gaps.
- Ratio Blueprint Toggles: Instant frame adjustments for 1:1, 4:3, 16:9, and other standard print/digital aspect ratios using local UI calculations.
- Hardware-Accelerated Preview: A dedicated HTML5 Canvas or React Native Matrix view that provides instant visual feedback of scaling transformations without data overhead.
- Local High-Fidelity Export: Re-renders the transformed matrix at original source resolution to produce a lossless local file for immediate device storage.

## Style Guidelines:

- Primary color: Electric Indigo (#5B5BF2) to represent technical precision and digital craftsmanship.
- Background color: Deep Obsidian (#13131F), providing a high-contrast dark environment ideal for photography editing and mathematical clarity.
- Accent color: Vibrant Sky Blue (#5398EB), used for the 'Magic Slider' handle and active interaction nodes.
- Headline and body font: 'Inter' for its objective, machined, and neutral character, perfect for UI with high information density.
- Code and metrics font: 'Source Code Pro' to display calculated mathematical scales and coordinate data with technical legibility.
- Mobile-first ergonomic layout with a focus on 'thumb-reach' ergonomics, placing all scaling and ratio controls at the bottom third of the screen.
- Fluid 60fps linear transitions for the interpolation slider to give tactile weight to the stretch/crop transformation.