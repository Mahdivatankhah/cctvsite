# Design Guidelines: CCTV & Network Security Professional Website

## Design Approach

**Selected Approach:** Professional Corporate Design System with Security Industry Best Practices

**Rationale:** This is a B2B security services platform requiring trust, credibility, and clear communication. Drawing inspiration from enterprise security leaders and professional service providers, the design prioritizes clarity, professionalism, and visual credibility while maintaining accessibility for technical and non-technical users.

**Key Design Principles:**
1. Trust through transparency - Clear service presentation and team visibility
2. Professional hierarchy - Structured information architecture
3. Visual credibility - High-quality imagery demonstrating expertise
4. Accessibility - RTL support with strong readability
5. Mobile-responsive security - Professional appearance across all devices

## Typography System

**Font Families:**
- Primary: Vazir (Persian/Farsi optimized) for all body text and headings
- Fallback: System fonts (Tahoma, Arial) for maximum compatibility

**Type Scale:**
- Hero Headline: 3.5rem (desktop) / 2.5rem (mobile), font-weight: 800
- Section Headings: 2.5rem (desktop) / 2rem (mobile), font-weight: 700
- Subsection Titles: 1.75rem, font-weight: 600
- Card Titles: 1.25rem, font-weight: 700
- Body Text: 1rem, font-weight: 400
- Small Text/Captions: 0.875rem, font-weight: 400

**Line Heights:**
- Headings: 1.2
- Body: 1.6
- Captions: 1.4

## Layout System

**Spacing Primitives (Tailwind Units):**
- Core spacing set: 2, 4, 8, 12, 16, 20, 24, 32
- Section vertical padding: py-20 (desktop), py-12 (mobile)
- Card padding: p-6 for content areas
- Component gaps: gap-8 for grids, gap-4 for inline elements
- Container margins: mx-auto with max-width constraints

**Grid Structure:**
- Portfolio/Services: 3-column grid (lg:grid-cols-3, md:grid-cols-2, grid-cols-1)
- Team Members: 4-column grid (lg:grid-cols-4, md:grid-cols-2, grid-cols-1)
- Content sections: max-w-7xl centered containers
- Reading content: max-w-4xl for optimal readability

**Container Strategy:**
- Full-width sections with inner max-w-7xl containers
- Consistent horizontal padding: px-4 (mobile), px-8 (tablet), px-12 (desktop)

## Component Library

### Navigation
- Fixed top navigation with company logo (left for RTL), menu items (right)
- Sticky behavior on scroll with subtle shadow
- Mobile: Hamburger menu with slide-in drawer
- Height: 64px with 16px vertical padding
- CTA button in navigation ("تماس با ما" / Contact Us)

### Hero Section
- **Layout:** Full-viewport height (min-h-screen) background image slider with overlay
- **Image:** High-quality CCTV installation or security monitoring room images (3-4 rotating backgrounds)
- **Content Structure:**
  - Centered content with max-w-4xl
  - Company tagline/headline at top
  - Subheading describing core services
  - Dual CTA buttons (Primary: "مشاهده خدمات" / View Services, Secondary: "تماس با ما" / Contact)
  - Trust indicators below (e.g., "بیش از 500 پروژه موفق" / Over 500 successful projects)
- **Overlay:** Semi-transparent dark overlay (rgba 0,0,0,0.5) for text readability
- **Buttons:** Blurred glass-morphism background effect for buttons over images

### Portfolio/Services Section
- **Layout:** Grid of category cards with consistent aspect ratios
- **Card Structure:**
  - Image at top (16:9 aspect ratio, 240px height)
  - Title below image with 8px bottom margin
  - Description text (3-4 lines max)
  - Hover effect: Lift with subtle shadow enhancement
  - Border radius: 12px for modern feel
- **Spacing:** gap-8 between cards
- **Section:** Contained width (max-w-7xl) with generous top/bottom padding (py-24)

### Manager Profile Section
- **Layout:** Horizontal card layout (desktop) / Stacked (mobile)
- **Structure:**
  - Circular profile image (180px diameter) with shadow treatment
  - Name and title beside image
  - Bio/description paragraph (max-w-2xl)
  - Optional certifications or credentials display
- **Placement:** Dedicated section between portfolio and team
- **Background:** Subtle differentiation from surrounding sections

### Team/Employees Section
- **Layout:** 4-column card grid showcasing team members
- **Card Design:**
  - Square profile images (aspect-square)
  - Name centered below image
  - Role/title in smaller text
  - Minimal hover interaction (slight scale)
- **Spacing:** Tighter gap (gap-6) for cohesive team feel

### Call-to-Action Sections
- **Primary CTA:** Floating action button (fixed position, bottom-right)
  - Phone icon with text "تماس فوری" / Urgent Call
  - Circular or pill-shaped design
  - High visibility without obstruction (z-index management)
- **Secondary CTAs:** Throughout page at logical conversion points
  - After portfolio: "درخواست مشاوره رایگان" / Request Free Consultation
  - Before footer: "شروع پروژه جدید" / Start New Project

### Footer
- **Layout:** Three-column structure (desktop) / Stacked (mobile)
  - Column 1: Company info, brief description, logo
  - Column 2: Quick links (Services, About, Contact, Privacy)
  - Column 3: Contact information (phone, email, address)
- **Bottom Bar:** Copyright notice, social media icons (LinkedIn, Instagram, Telegram)
- **Spacing:** Generous padding (py-16) with subtle top border

## Images

**Hero Background Images (3-4 rotating):**
1. Professional CCTV monitoring control room with multiple screens
2. Close-up of high-end network security equipment installation
3. Wide-angle shot of commercial building with visible security cameras
4. Team member installing surveillance system on-site

**Portfolio Category Images:**
- High-quality photos of completed installations per category
- Consistent lighting and professional photography
- Minimum 1200x800px resolution

**Team Photos:**
- Professional headshots with consistent background treatment
- Square crop (500x500px minimum)
- Uniform lighting and style across all team members

**Additional Visual Elements:**
- Trust badges/certifications (if applicable)
- Client logos (if showcase needed)
- Before/after installation comparisons (optional showcase)

## Responsive Behavior

**Breakpoints:**
- Mobile: < 768px (single column layouts)
- Tablet: 768px - 1024px (2-column grids)
- Desktop: > 1024px (full multi-column layouts)

**Mobile Optimizations:**
- Navigation collapses to hamburger menu
- Portfolio grid: 1 column
- Team grid: 2 columns maximum
- Hero text size reduced appropriately
- Floating CTA button sized for touch (minimum 48px)
- Reduced section padding (py-12 vs py-24)

## Interaction Patterns

**Hover States:**
- Cards: Subtle lift (translateY(-4px)) with shadow enhancement
- Buttons: Slight scale (1.02) with smooth transition
- Navigation links: Underline animation from center
- Images: Subtle zoom effect (scale 1.05) within container

**Transitions:**
- Standard duration: 300ms
- Easing: ease-in-out for most interactions
- Background slider: 1.5s fade transition between images

**Loading States:**
- Skeleton screens for dynamic content
- Fade-in animations for sections on scroll (stagger by 100ms)

## Accessibility Considerations

**RTL Support:**
- All layouts mirror appropriately for Persian/Farsi
- Icon directions reversed where contextually appropriate
- Text alignment: right-aligned for RTL

**Contrast & Readability:**
- Maintain WCAG AA contrast ratios throughout
- Text over images: Guaranteed overlay or blur treatment
- Interactive elements: Clear focus states with visible outlines

**Touch Targets:**
- Minimum 44x44px for all interactive elements
- Adequate spacing between clickable items (minimum 8px)

This comprehensive design system ensures a professional, trustworthy appearance suitable for a security services company while maintaining modern web standards and excellent user experience across all devices.