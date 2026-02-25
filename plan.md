# Final Portfolio Website Implementation Plan

## Project Overview
Create a portfolio website inspired by https://roshan-sahu.com/ with identical animations and dark theme, using Next.js and your resume content.

## Technical Stack
- **Framework**: Next.js 14+ (App Router)
- **Styling**: Tailwind CSS (dark mode enabled)
- **Animations**: Framer Motion (for smooth scroll animations)
- **Icons**: Lucide React (modern icon set)
- **Deployment**: Railway

## Content Structure
### Personal Information
- **Name**: Shahzaib Amjad
- **Title**: Fullstack Developer / AI-Focused Full-Stack Developer
- **Contact**: 03044331655 | workshahzaib02@gmail.com | Lahore, Pakistan
- **Links**: LinkedIn, GitHub

### Professional Summary
Computer Science graduate with hands-on experience in JavaScript, Node.js, React, and database design. Skilled in building full-stack web applications using MERN stack. Experience with AI-powered applications (Gemini API integration).

### Professional Experience
1. **Associate Developer at Salsoft** (Feb 2026 - Present)
   - Developing cross-platform applications using React, Node.js, and Supabase
   - Building fullstack solutions to replace manual processes with automated systems

2. **Software Engineer Intern at SprintX** (Oct 2025 - Jan 2026)
   - Collaborated with designers to convert Figma wireframes to React components
   - Worked with backend APIs for data integration and performance optimization

3. **Intern Software Engineer at PITB** (Aug 2024 - Oct 2024)
   - Developed real-time data dashboard using MERN stack
   - Designed and integrated RESTful APIs for MongoDB

### Projects
1. **AI-Based HR Management System** (Oct 2024 - Jul 2025)
   - AI-powered resume screening system with Gemini API integration
   - Full-stack application using MERN Stack with MySQL
   - JWT authentication and role-based access control

2. **Timelapse Studio - Coworking Space Booking System** (2025)
   - Full-stack booking system using MERN
   - Interactive map-based UI with recurring booking logic
   - Tailwind CSS and ShadCN components

### Education
- **Bachelor of Science in Computer Science**, University of Management and Technology (UMT)
- Duration: Oct 2021 - Aug 2025 | GPA: 3.31/4.0

### Technical Skills
- **Languages**: JavaScript, Python, HTML, CSS
- **Frameworks**: React.js, Node.js, Express.js, Tailwind CSS, Bootstrap
- **Databases**: MongoDB, MySQL, Firebase, Supabase
- **Tools**: Git, REST APIs, Agile/Scrum, Figma
- **AI/Data**: Resume Parsing, AI API Integration, Recommendation Systems

## Design System (Dark Theme)
Based on https://roshan-sahu.com/ and UI/UX guidelines:

### Color Palette
```css
/* Dark Theme - Matches reference site */
--primary: #667eea;     /* Blue-purple */
--secondary: #f093fb;   /* Pink accent */
--text-primary: #ffffff; /* White text */
--text-secondary: #b0b0b0; /* Light gray */
--background: #0f0f0f; /* Dark background */
--surface: #1a1a1a;    /* Card background */
--border: #333333;     /* Border color */
--gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Typography
- **Primary**: Inter, Roboto, or system sans-serif
- **Headings**: Bold, slightly larger
- **Body**: Clean, readable size

### Animation Strategy (Framer Motion)
- **Duration**: 0.3-0.5s for most animations
- **Easing**: easeInOut for smooth transitions
- **Stagger**: 0.1s between list items
- **Scroll**: Fade-in + slide-up on scroll

## Site Structure & Sections
### 1. Navigation Bar
- Fixed/sticky header with smooth scroll
- Logo/name on left
- Navigation links on right (About, Experience, Projects, Skills, Contact)
- Mobile hamburger menu
- Dark theme with transparent background

### 2. Hero Section
- Full-screen with animated background
- Name and title with typewriter or fade-in animation
- Brief tagline or summary
- CTA buttons (Contact Me)
- Floating animations for elements
- Gradient overlay

### 3. About Section
- Profile image (placeholder for now)
- Professional summary
- Key skills overview
- Contact information
- Stats cards (animated numbers)

### 4. Experience Section
- Timeline view of your work experience
- Company logos, roles, dates, descriptions
- Animated transitions between entries
- Hover effects on cards

### 5. Projects Section
- Project cards with hover effects
- Tech stack badges
- Live demo and GitHub links
- Brief descriptions with key achievements
- Animated reveal on scroll

### 6. Skills Section
- Visual skill bars or chips
- Categories (Frontend, Backend, AI/ML, Tools)
- Animated progress indicators
- Icon-based skill representation

### 7. Education Section
- Degree, university, graduation date
- GPA and honors
- Animated timeline

### 8. Contact Section
- Contact information (as requested)
- Social media links
- Email address
- Location
- Simple layout without form

### 9. Footer
- Copyright notice
- Quick links
- Social media icons

## Implementation Phases

### Phase 1: Setup & Foundation
```bash
# Initialize Next.js project
npx create-next-app@latest portfolio --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
cd portfolio
npm install framer-motion lucide-react
```
- Configure Tailwind for dark mode
- Set up TypeScript
- Create basic folder structure
- Install and configure Framer Motion

### Phase 2: Core Components
- Create reusable components (Button, Card, Section)
- Build navigation bar with dark theme
- Create hero section with animations
- Build about section with profile image placeholder

### Phase 3: Content Sections
- Experience timeline component
- Projects showcase with hover effects
- Skills visualization with animated bars
- Education section
- Contact section

### Phase 4: Animations & Interactions
- Add Framer Motion animations
- Implement scroll effects (fade-in, slide-up)
- Add hover states on cards
- Create smooth transitions
- Add loading states

### Phase 5: Styling & Polish
- Refine dark theme colors
- Add responsive design
- Optimize performance
- Add micro-interactions
- Test cross-browser compatibility

### Phase 6: Final Touches
- Add social media links
- Create footer
- Add loading states
- Test on different devices
- Prepare for deployment

## File Structure
```
portfolio/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Section.tsx
│   │   │   └── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Experience.tsx
│   │   ├── Projects.tsx
│   │   ├── Skills.tsx
│   │   ├── Education.tsx
│   │   └── Contact.tsx
│   ├── lib/
│   │   ├── animations.ts
│   │   └── constants.ts
│   └── data/
│       └── content.ts
├── public/
│   └── images/
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.js
```

## Key Animation Features (Matching Reference)

### Scroll Animations
- Fade-in on scroll for sections
- Slide-in from different directions
- Staggered animations for lists
- Parallax effects for hero section

### Hover Effects
- Card lift on hover
- Scale transforms
- Color transitions
- Shadow effects

### Micro-interactions
- Button hover states
- Loading states
- Smooth transitions
- Parallax effects

### Page Transitions
- Smooth fade between sections
- Loading animations

## Responsive Design Strategy
- Mobile-first approach
- Tablet and desktop breakpoints
- Touch-friendly interactions
- Optimized performance

## Deployment to Railway
- Create Railway account
- Connect GitHub repository
- Set up build commands
- Configure environment variables
- Deploy and test

## Timeline Estimate
- **Phase 1-2**: 1-2 days
- **Phase 3**: 2-3 days
- **Phase 4**: 1-2 days
- **Phase 5**: 1 day
- **Phase 6**: 0.5 day

**Total**: ~7-9 days for full implementation
