# Gagellan - IT Solutions Website

A modern, production-ready React.js website for Gagellan IT Solutions company. This project recreates the Gagellan website with enhanced design, professional UI/UX, and comprehensive features.

## 🚀 Features

### Pages Included
- **Home Page**: Hero section, services showcase, statistics, testimonials, case studies
- **Services**: Detailed service listings (IT Services, Blockchain, AI/ML, Big Data)
- **Industries**: Industry-specific solutions (Banking, Capital Market, Education, Supply Chain)
- **Case Studies**: Real-world project examples with category filtering and PDF downloads
- **About Us**: Company story, mission, vision, and values
- **Careers**: Job listings, company culture, and benefits
- **Contact Us**: Contact form with validation and success feedback
- **Legal Pages**: Privacy Policy and Terms of Use

### Design Features
- ✨ Modern, responsive design with Tailwind CSS
- 🎨 Professional color scheme and typography
- 📱 Mobile-first responsive layout
- ⚡ Smooth animations and transitions
- 🎯 Optimized for performance
- ♿ Accessible UI components
- 🔍 SEO-friendly structure

### Technologies Used
- **React 18**: Modern UI library
- **React Router v6**: Client-side routing
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide Icons**: Beautiful icon library
- **Axios**: HTTP client for API calls
- **Framer Motion**: Animation library
- **React Helmet**: SEO meta tag management

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Setup Steps

1. **Navigate to project directory**
```bash
cd gagellan-website
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm start
```

The application will open at `http://localhost:3000`

## 🏗️ Project Structure

```
gagellan-website/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── ServiceCard.jsx
│   │   ├── Testimonials.jsx
│   │   ├── Stats.jsx
│   │   ├── CaseStudies.jsx
│   │   ├── Pricing.jsx
│   │   ├── ContactForm.jsx
│   │   ├── CTA.jsx
│   │   └── index.js
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── ServicesPage.jsx
│   │   ├── IndustriesPage.jsx
│   │   ├── CaseStudiesPage.jsx
│   │   ├── AboutPage.jsx
│   │   ├── CareersPage.jsx
│   │   ├── ContactPage.jsx
│   │   ├── PrivacyPage.jsx
│   │   ├── TermsPage.jsx
│   │   └── index.js
│   ├── data/
│   │   ├── servicesData.js
│   │   ├── navigationData.js
│   │   └── companyData.js
│   ├── styles/
│   │   └── global.css
│   ├── assets/
│   │   └── images/
│   ├── App.jsx
│   ├── index.js
│   └── index.css
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
```
