# Gagellan Website - Copilot Coding Agent Instructions

## Project Overview
Gagellan is a production React 18 + Express.js full-stack website for an IT Solutions company. The frontend is a responsive SPA (Single Page Application) with 60+ pages covering services, industries, case studies, careers, and consulting. The backend handles form submissions, file uploads, and email notifications via Nodemailer.

**Technology Stack:**
- Frontend: React 18, React Router v6, Tailwind CSS, Framer Motion, GSAP, Fuse.js
- Backend: Node.js/Express (ES6 modules), Nodemailer, Multer, node-cron
- Styling: Tailwind CSS with PostCSS/Autoprefixer (dark mode supported)
- SEO: React Helmet Async for meta tag injection
- Icons: Lucide React, React Icons
- Animation: GSAP, Framer Motion, Particle effects via TSParticles

---

## Architecture & Data Flow

### Frontend Structure (src/)
- **pages/**: 60+ route pages organized by feature area
  - Main pages: HomePage, ServicesPage, IndustriesPage, CareersPage, ContactPage, AboutPage
  - Detail pages use templates: `*DetailPage.jsx` (e.g., `CloudSolutionsDetailPage.jsx` uses `ServiceDetailTemplate` component)
  - Subdirectories: `/ITServices/`, `/ConsultingServices/`, `/Industries/`, `/Domains/`, `/Products/`, `/CaseStudies/`
  - All pages exported via [index.js](src/pages/index.js) barrel export
- **components/**: Reusable UI components with clear naming
  - Templates: `ServiceDetailTemplate.jsx`, `IndustryDetailTemplate.jsx`, `DomainDetailTemplate.jsx` (take props and handle breadcrumbs, headers, content layout)
  - Animated: `AnimatedBackground.jsx`, `AnimatedButton.jsx`, `AnimatedCard.jsx` (use GSAP or Framer Motion)
  - Layout: `PageBanner.jsx`, `GlassCard.jsx`, `Breadcrumb.jsx`, `Header.jsx`, `HeaderNew.jsx`, `Footer.jsx`
  - Forms: `ContactForm.jsx`, `JobApplicationForm.jsx` (POST to backend with validation)
  - Global: `Chatbot.jsx`, `CookieConsent.jsx` (rendered in App.jsx wrapper)
- **data/**: Centralized configuration—DO NOT hardcode content in pages
  - `companyData.js`: Company info, careers data, about data, benefits, team structure
  - `servicesData.js`: Service definitions (title, description, link, icon)
  - `navigationData.js`: Menu structure and navigation paths
  - Files export objects/arrays that pages `.map()` over
- **config/**: 
  - `seoConfig.js`: Centralized SEO metadata for ALL pages (title, description, keywords, canonical URL, og:image)
  - Structure: `seoConfig.pages.home`, `seoConfig.pages.services`, etc.
  - Page titles follow: "Gagellan – [Page Name] – [Tagline]"
- **hooks/**: Custom React hooks
  - `useSearch.js`: Manages fuzzy search state with debouncing, keyboard shortcuts (arrow keys, enter, escape)
  - `useScrollAnimation.js`: Scroll-triggered animations using Intersection Observer pattern
  - `useVisitorTracking.js`: Analytics/visitor tracking
  - `useScrollRestoration.js`: Auto-restores scroll position on route navigation
- **context/**: 
  - `ThemeContext.jsx`: Dark/light mode toggle, stores preference in localStorage as `'theme-preference'`
  - Root element gets `dark` CSS class in dark mode (Tailwind dark mode configured in tailwind.config.js)
- **utils/**: 
  - `searchIndex.js`: Fuse.js fuzzy search implementation, indexes page content for search modal
- **tracking/**: 
  - `pageTracker.js`: Google Analytics and visitor tracking integration

### Backend Structure (server/)
- **server.js**: Express app (ES6 modules) with middleware stack
  - CORS whitelist: `localhost:3000`, `localhost:5000`, `https://gagellan.aigagellan.com`
  - Multer middleware configured: 10MB file size limit, PDF/DOCX only
  - Routes mounted: `/api/contact`, `/api/careers`, `/api/health`, `/api/tracking/*`, `/api/unsubscribe/*`
  - Crash handlers for uncaughtException and unhandledRejection logged to console
  - Request logging middleware logs all incoming requests with method and URL
- **emailService.js**: Nodemailer transporter factory
  - `sendCareersEmail(formData, file)`: Sends job application with resume attachment to CAREERS_EMAIL
  - `sendContactEmail(formData)`: Sends contact form submission to CONTACT_EMAIL
  - Uses Office365 SMTP configured via .env (SMTP_HOST, SMTP_PORT, SMTP_SECURE)
  - Error handling returns structured error objects with status codes
- **routes/**:
  - `tracking.js`: Visitor/page tracking analytics endpoint
  - `unsubscribe.js`: Email unsubscribe handling
- **cleanup/promoScheduler.js**: node-cron scheduled jobs for promotional emails (runs on server startup)
- **data/productPages.js**: Product configuration data for product detail pages

### Routing (App.jsx)
- ~70+ routes defined in React Router v6 using `<Routes>` and `<Route>` elements
- Single-page wrappers: All routes wrapped in `<BrowserRouter>`, `<HelmetProvider>`, `<ThemeProvider>`
- Global layout: `<HeaderNew>` and `<Footer>` wrap all page content
- Global components: `<Chatbot>` and `<CookieConsent>` rendered as singletons above routes
- Dynamic detail pages: Separate detail routes for Services, ITServices, ConsultingServices, Products, Industries, Domains, CaseStudies
- Route structure: Main pages at top level (`/services`, `/industries`), detail pages nested (`/services/cloud-solutions`, etc.)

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
npm install              # Install dependencies (includes backend as ES6 modules)
npm start               # Start frontend (port 3000) with react-scripts
# In another terminal:
npm run start:backend   # Start Express server (port 5000)
# Or use the convenience script:
npm run start:all       # Spawns both frontend and backend via start-all.js
```

### **Building for Production**
```bash
npm run build           # Creates optimized React build in /build
# Frontend deploys to Netlify (netlify.toml configured for SPA routing)
# Backend runs on separate Node.js server (start with: node server/server.js)
# Both must be deployed separately - frontend to Netlify, backend to Node hosting
```

### **Testing Email Service**
- Run `node test-email.js` to verify email configuration
- Uses Nodemailer with Office365 SMTP credentials
- Required .env vars: `CAREERS_EMAIL`, `CAREERS_PASSWORD`, `CONTACT_EMAIL`, `CONTACT_PASSWORD`
- Creates test SMTP account if no credentials provided

### **Adding New Pages**
1. Create file in `src/pages/PageName.jsx` (or subdirectory like `ConsultingServices/`)
2. Import and add route in `src/App.jsx` Routes section
3. Export from `src/pages/index.js` barrel export
4. Add SEO config to `src/config/seoConfig.js` 
5. For detail pages, use `ServiceDetailTemplate` or `IndustryDetailTemplate` as wrapper component
6. Update navigation in `src/data/navigationData.js` if adding to main menu

### **Updating Services or Navigation**
- Edit `src/data/servicesData.js`, `navigationData.js`, or `companyData.js`
- Components map over these data arrays - avoid hardcoding content in JSX
- Detail pages pull data from these files and pass to template components

### **Adding New Products**
- Update or create entry in `server/data/productPages.js`
- Create detail page in `src/pages/Products/` directory
- Add route in App.jsx and export from pages/index.js
- Follow naming convention: ProductNameDetailPage.jsx

---

## Important Implementation Details

### **CORS Configuration**
Backend allows requests from:
- `http://localhost:3000` (dev frontend)
- `http://localhost:5000` (dev backend)
- `https://gagellan.aigagellan.com` (production domain)

Add new origins to [server/server.js](server/server.js) CORS middleware if deploying to different domain.

### **Environment Variables**
Backend requires (create `.env` file in `/server` directory):
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE` (email SMTP config)
- `CAREERS_EMAIL`, `CAREERS_PASSWORD` (job application email account)
- `CONTACT_EMAIL`, `CONTACT_PASSWORD` (contact form email account)

Example .env:
```
SMTP_HOST=smtp.office365.com
SMTP_PORT=587
SMTP_SECURE=false
CAREERS_EMAIL=careers@gagellan.com
CAREERS_PASSWORD=xxxxx
CONTACT_EMAIL=contact@gagellan.com
CONTACT_PASSWORD=xxxxx
```

### **Multer File Upload Configuration**
- 10MB file size limit per upload
- Allowed MIME types: PDF (`application/pdf`), Word Doc (`application/msword`, `.docx` variant)
- Used in JobApplicationForm for resume/CV uploads
- Configured in [server/server.js](server/server.js) lines 54-64

### **Theme System (Dark/Light Mode)**
- Toggle via `ThemeContext.jsx` - provides `useTheme()` hook
- User preference stored in localStorage as `'theme-preference'` (values: 'light', 'dark')
- CSS class `'dark'` added to root `<html>` element when dark mode active
- Tailwind dark mode configured in [tailwind.config.js](tailwind.config.js)
- Components use Tailwind's `dark:` prefix for dark mode styles

### **SEO Best Practices**
- EVERY page must have `<SEOHelmet>` component with metadata from `seoConfig.pages.*`
- Canonical URLs prevent duplicate content issues (set in seoConfig)
- og:image URLs point to `https://gagellan.com/images/...` CDN
- Page titles follow pattern: "Gagellan – [Service/Feature] – [Benefit/Tagline]"
- Example from seoConfig: `"Gagellan – AI & Machine Learning Solutions – Gagellan"` 

### **Frontend Build & Deployment**
- Uses react-scripts with Create React App build process
- `NODE_OPTIONS=--no-deprecation` set in scripts to suppress warnings
- Builds to `/build` directory (deployed to Netlify via netlify.toml)
- SPA redirects all routes to index.html (configured in netlify.toml `_redirects`)
- PostCSS + Autoprefixer automatically prefixes CSS for browser compatibility

---

## Common Pitfalls to Avoid

1. **Hardcoding content**: Put data in `src/data/` files, not in JSX. Pages should `.map()` over data objects, not contain literal content.
2. **Missing SEO config**: EVERY new page needs an entry in `src/config/seoConfig.js` with title, description, keywords, canonical URL
3. **CORS errors**: When adding backend endpoints, verify origin is in server.js CORS whitelist (line ~40)
4. **Email not sending**: Verify .env file exists in `/server` directory with correct SMTP credentials (not in root)
5. **Route conflicts**: Check for duplicate paths in [App.jsx](src/App.jsx) Routes - React Router uses first match
6. **Animation performance**: Use GSAP's `useGSAP()` hook and requestAnimationFrame, never setInterval for animations
7. **Search indexing**: Keep [searchIndex.js](src/utils/searchIndex.js) in sync when adding major page content
8. **Form validation**: Always validate on frontend BEFORE sending to backend (prevents unnecessary API calls)
9. **Barrel exports**: Always export new pages from [src/pages/index.js](src/pages/index.js) - don't import direct paths in App.jsx
10. **Template misuse**: Use `ServiceDetailTemplate` for service pages, `IndustryDetailTemplate` for industry pages - don't mix patterns

---

## References
- **Routes**: [src/App.jsx](src/App.jsx) - all 70+ page routes and wrappers
- **SEO Config**: [src/config/seoConfig.js](src/config/seoConfig.js) - all page metadata (title, description, keywords, canonical)
- **Data Files**: [src/data/](src/data/) - services, navigation, company info (source of truth for content)
- **Components**: [src/components/](src/components/) - reusable UI components and templates
- **Email Setup**: [server/emailService.js](server/emailService.js) - Nodemailer configuration and send functions
- **Backend Server**: [server/server.js](server/server.js) - Express middleware, CORS, routes, file upload config
- **Build Config**: [netlify.toml](netlify.toml) - frontend deployment; [tailwind.config.js](tailwind.config.js) - styling
