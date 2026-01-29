# Gagellan Website - Copilot Coding Agent Instructions

## Project Overview
Gagellan is a modern React 18 + Express.js full-stack website for an IT Solutions company. The frontend is a responsive SPA (Single Page Application) with 50+ pages covering services, industries, case studies, careers, and consulting. The backend handles form submissions, file uploads, and email notifications.

**Technology Stack:**
- Frontend: React 18, React Router v6, Tailwind CSS, Framer Motion, GSAP
- Backend: Node.js/Express, Nodemailer, Multer
- Styling: Tailwind CSS with PostCSS/Autoprefixer
- SEO: React Helmet for meta tags
- Search: Fuse.js for fuzzy search functionality

---

## Architecture & Data Flow

### Frontend Structure (src/)
- **pages/**: 50+ route pages (HomePage, ServicesPage, IndustriesPage, etc.)
  - Detail pages use template patterns: `*DetailPage.jsx` (e.g., CloudSolutionsDetailPage uses ServiceDetailTemplate)
  - Industry/domain pages follow `*DetailTemplate.jsx` pattern (ByIndustryPage, ByDomainPage)
- **components/**: Reusable UI components (Header, Footer, Hero, ServiceCard, etc.)
  - Animation components: AnimatedBackground, AnimatedButton, AnimatedCard
  - Layout components: PageBanner, GlassCard, Breadcrumb
  - Form components: ContactForm, JobApplicationForm
- **data/**: Centralized configuration objects
  - `servicesData.js`: Service definitions with title, description, link, icon
  - `navigationData.js`: Navigation menu structure
  - `companyData.js`: Company-wide constants
- **config/**: `seoConfig.js` contains SEO metadata for all pages (title, description, keywords, canonical URLs)
- **hooks/**: Custom React hooks
  - `useSearch.js`: Manages search state with debouncing and keyboard navigation
  - `useScrollAnimation.js`: Scroll-triggered animations (Intersection Observer)
  - `useVisitorTracking.js`: Analytics tracking
  - `useScrollRestoration.js`: Restores scroll position on navigation
- **context/**: `ThemeContext.jsx` for dark/light mode with localStorage persistence
- **utils/**: `searchIndex.js` contains Fuse.js search implementation

### Backend Structure (server/)
- **server.js**: Express app with CORS, form handling, health checks
  - Endpoints: `POST /api/contact`, `POST /api/careers`
  - File upload via Multer (10MB limit, PDF/Word only)
- **server/emailService.js**: Nodemailer transporter factory
  - `sendCareersEmail()`: Job applications with attachment
  - `sendContactEmail()`: Contact form submissions
  - Uses Office365 SMTP (configurable via .env)

### Routing (App.jsx)
- ~50 routes defined in React Router v6
- Uses `<Routes>` with `<Route>` elements
- All pages wrapped in `<HelmetProvider>`, `<ThemeProvider>`, `<HeaderNew>`, `<Footer>`
- Global components: Chatbot, CookieConsent

---

## Key Patterns & Conventions

### 1. **Page Template Pattern**
Most pages follow this structure:
```jsx
import React from 'react';
import { SEOHelmet } from '../components';
import { seoConfig } from '../config/seoConfig';

export default function ServiceDetailPage() {
  const seoData = seoConfig.pages.serviceName;
  return (
    <div>
      <SEOHelmet {...seoData} />
      <PageBanner title="Service Name" subtitle="Subtitle" />
      {/* Content sections */}
    </div>
  );
}
```

### 2. **SEO Implementation**
- Import from `seoConfig.pages.*` for each page's metadata
- Use `<SEOHelmet>` component to inject meta tags via React Helmet
- Ensure canonical URLs are set correctly
- All page titles follow pattern: "Gagellan – [Service/Page] – [Tagline]"

### 3. **Data Configuration Over Hardcoding**
- Service data, team members, and navigation defined in `src/data/`
- Pages map over data arrays to render content
- Update `servicesData.js` when adding new services (don't hardcode in pages)

### 4. **Component Composition**
- Reusable components in `src/components/` with clear naming
- Animated variants: `Animated*` prefix (AnimatedButton, AnimatedCard)
- Form components: ContactForm, JobApplicationForm (with validation)
- Container/layout components: GlassCard, PageBanner, Breadcrumb

### 5. **Animation Strategy**
- Use GSAP (`@gsap/react`) for complex animations
- Use Framer Motion for simpler transitions
- Scroll animations via `useScrollAnimation` hook (Intersection Observer pattern)
- ParticleBackground components for visual effects

### 6. **Form Handling**
- Contact/Careers forms POST to Express backend
- File uploads via Multer (careers form accepts resume/CV)
- Frontend validation before submission
- Error handling with user-friendly messages

### 7. **Search Implementation**
- Fuse.js fuzzy search in `utils/searchIndex.js`
- `useSearch` hook manages state with debouncing
- SearchModal component displays results
- Keyboard navigation (arrow keys, enter, escape)

---

## Critical Developer Workflows

### **Starting Development**
```bash
npm install              # Install dependencies
npm start               # Start frontend (port 3000) with npm
node server.js          # In another terminal, start backend (port 4000)
# Or use the convenience script:
node start-all.js       # Spawns both frontend and backend
```

### **Building for Production**
```bash
npm run build           # Creates optimized build in /build
# Frontend deploys to Netlify (netlify.toml configured)
# Backend runs on separate Node server
```

### **Testing Email Service**
- Run `test-email.js` to verify email configuration
- Uses Nodemailer with Office365 SMTP
- Required .env vars: `CAREERS_EMAIL`, `CAREERS_PASSWORD`, `CONTACT_EMAIL`, `CONTACT_PASSWORD`

### **Adding New Pages**
1. Create file in `src/pages/PageName.jsx`
2. Import and add route in `src/App.jsx` Routes
3. Export from `src/pages/index.js`
4. Add SEO config to `seoConfig.js`
5. For detail pages, use `ServiceDetailTemplate` or `IndustryDetailTemplate` pattern

### **Updating Services or Navigation**
- Edit `src/data/servicesData.js`, `navigationData.js`, or `companyData.js`
- Components map over these data arrays (avoid hardcoding content)

---

## Important Implementation Details

### **CORS Configuration**
Backend allows requests from:
- `http://localhost:3000` (dev frontend)
- `http://localhost:4001`, `http://localhost:5000` (alternate ports)
- `https://gagellan.com` (production)

Add new origins to server.js CORS middleware if deploying to different domain.

### **Environment Variables**
Backend requires:
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE` (email config)
- `CAREERS_EMAIL`, `CAREERS_PASSWORD` (job application emails)
- `CONTACT_EMAIL`, `CONTACT_PASSWORD` (contact form emails)

### **Multer File Upload Limits**
- 10MB file size limit
- Allowed: PDF, DOCX, DOC only
- Used in careers form for resume upload

### **Theme System**
- Light/dark mode toggle via ThemeContext
- Preference stored in localStorage as 'theme-preference'
- CSS class 'dark' added to root element in dark mode
- Tailwind dark mode configured in tailwind.config.js

### **SEO Best Practices**
- Every page must have SEOHelmet with metadata
- Canonical URLs prevent duplicate content issues
- og:image URLs point to gagellan.com CDN
- Page titles are descriptive and include primary keywords

---

## Common Pitfalls to Avoid

1. **Hardcoding content**: Put data in `src/data/` files, not in JSX
2. **Missing SEO config**: Add to `seoConfig.js` when creating new pages
3. **CORS errors**: Check server.js origin whitelist for deployment domains
4. **Multer issues**: Verify email service credentials before testing form uploads
5. **Route conflicts**: Check for duplicate paths in App.jsx Routes
6. **Animation performance**: Use requestAnimationFrame for frequent updates, not setInterval
7. **Search indexing**: Keep searchIndex.js in sync when adding major page content

---

## References
- **SEO Config**: [seoConfig.js](src/config/seoConfig.js) - all page metadata
- **Data Files**: [data/](src/data/) - services, navigation, company info
- **Components**: [components/](src/components/) - reusable UI components
- **Email Setup**: [emailService.js](server/emailService.js) - form submission handling
- **Routes**: [App.jsx](src/App.jsx) - all page routing
