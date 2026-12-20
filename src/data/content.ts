import mobileUrgent from '../assets/mobile/urgent-hca.webp';
import mobilePic from '../assets/mobile/pic.webp';
import mobileKaleido from '../assets/mobile/kaleido.webp';
import mobileClinic from '../assets/mobile/clinic.webp';
import mobileMarket from '../assets/mobile/market.webp';
import mobileMota from '../assets/mobile/mota.webp';
import motaCover from '../assets/case-studies/mota/cover.webp';
import motaRecommended from '../assets/case-studies/mota/roadmap-after.webp';
import uiSchedAfter from '../assets/case-studies/ui-refinements/sched-after.webp';
import uiSchedCover from '../assets/case-studies/ui-refinements/sched-cover.webp';
// Site copy: projects, articles, testimonials, stats, skills and contacts.
import kaleidoEvaluators from '../assets/screenshots/project4-kaleido-evaluators.webp';
import kaleidoGuide from '../assets/screenshots/project4-kaleido-guide.webp';
import kaleidoHome from '../assets/screenshots/project4-kaleido-home.webp';
import kaleidoQuestions from '../assets/screenshots/project4-kaleido-questions.webp';
import kaleidoSteps from '../assets/screenshots/project4-kaleido-steps.webp';
import project2NewHome from '../assets/screenshots/project2-new-home.webp';
import project2NewPractice from '../assets/screenshots/project2-new-practice.webp';
import project2NewProvider from '../assets/screenshots/project2-new-provider.webp';
import project2NewSearch from '../assets/screenshots/project2-new-search.webp';
import project1Poster from '../assets/posters/project1-demo-poster.webp';
import project1Cover from '../assets/posters/project1-cover.webp';
import project1Screenshot2SearchResults from '../assets/screenshots/project1-screenshot2-search-results.png';
import project1HeroNearby from '../assets/screenshots/project1-hero-nearby.webp';
import project1Screenshot3NearbyClinics from '../assets/screenshots/project1-screenshot3-nearby-clinics.png';
import project1Screenshot4MapView from '../assets/screenshots/project1-screenshot4-map-view.png';
import project3Screenshot1DashboardLight from '../assets/screenshots/project3-screenshot1-dashboard-light.png';
import project3Screenshot3DashboardDark from '../assets/screenshots/project3-screenshot3-dashboard-dark.png';
import project3Screenshot5DashboardFullAlt from '../assets/screenshots/project3-screenshot5-dashboard-full-alt.png';
import project4Screenshot1MarketToday from '../assets/screenshots/project4-screenshot1-market-today.png';
import project4Screenshot2MarketMonthly from '../assets/screenshots/project4-screenshot2-market-monthly.png';
import type { Article, Project, Quote, StatCard } from './types';

export const STATS: StatCard[] = [
  {
    "value": 20,
    "format": "plus",
    "label": "Large-scale Applications",
    "backTitle": "Selected Applications",
    "items": [
      "Healthcare Intelliboard",
      "Scheduling System",
      "Mobile Operations App",
      "Urgent Care Services Dashboard",
      "Electronic Logs",
      "Telehealth Dashboard"
    ]
  },
  {
    "value": 5000,
    "format": "thousandsPlus",
    "label": "Daily Users",
    "backTitle": "Who Uses Them",
    "items": [
      "Patients",
      "Providers",
      "Clinic Staff",
      "Operational Leaders",
      "Quality Managers"
    ]
  },
  {
    "value": 330,
    "format": "plus",
    "label": "Healthcare Clinics",
    "backTitle": "Multi-site Healthcare",
    "items": [
      "Deployed across 12 states",
      "Supported diverse clinical environments",
      "Designed for consistent workflows across multiple locations"
    ]
  },
  {
    "value": 30,
    "format": "approxPercent",
    "label": "Processing Time Reduced",
    "backTitle": "Key Improvements",
    "items": [
      "Improved Efficiency",
      "Reduced Support Requests",
      "Increased Task Completion Rates"
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    "title": "Urgent Care Services Dashboard",
    "caseStudy": "/case-studies/urgent-care",
    "caseStudyTeaser": "From calling clinics one by one to a single search",
    "cover": project1Cover,
    "mobile": mobileUrgent,
    "tab": "Helps call-center teams find clinic services faster",
    "kicker": "HCA HEALTHCARE · PRODUCT DESIGN · DESIGN ENGINEERING · FRONTEND",
    "client": "HCA Healthcare",
    "type": "Product design · Design engineering",
    "desc": "A production healthcare application that helps call-center teams find clinic services and availability faster.",
    "role": "Product Designer & Frontend Engineer",
    "live": "https://solgaezhova.github.io/servicesdashboard/",
    "liveLabel": "Try the demo",
    "github": "https://github.com/solgaezhova/servicesdashboard",
    "demo": {
      "note": "The production app is internal to HCA, so this demo is a recreation of it, built with my own code and mock data. It uses Leaflet instead of Azure Maps, so the map looks different.",
      "steps": [
        "Type “Woodlands” in the clinic search and pick it from the suggestions.",
        "Choose any service and click Search.",
        "Check availability for today, then click Check Tomorrow.",
        "Click Show Nearby Options and view them as a list or on the map."
      ]
    },
    "challenge": "When a patient called the call center, operators needed to find a clinic that could provide the requested service. Previously, operators had to contact clinics individually to find availability.",
    "stack": [
      "React",
      "TypeScript",
      "Vite",
      "Azure Maps",
      "Vitest",
      "Figma"
    ],
    "impactLabel": "AT A GLANCE",
    "biz": "Replaced a manual clinic-availability workflow with a guided search experience used across 330+ locations.",
    "bizMetric": "~30%",
    "impact": [
      {
        "title": "330+",
        "sub": "Clinics"
      },
      {
        "title": "5,000+",
        "sub": "Daily users"
      },
      {
        "title": "Production",
        "sub": "Application"
      },
      {
        "title": "WCAG 2.1 AA",
        "sub": "Accessibility"
      }
    ],
    "built": [
      "End-to-end product design - Designed the user experience and product workflow.",
      "Product architecture - Shaped the overall architecture and information hierarchy.",
      "API & data requirements - Defined what the frontend needed from the backend.",
      "Frontend implementation - Built the complete experience in React and TypeScript.",
      "Responsive + accessible - Designed touch-friendly experiences across desktop and mobile.",
      "Neutron design system - Used HCA's existing design system for consistent, accessible UI."
    ],
    "challenges": [
      {
        "title": "Progressive disclosure",
        "text": "Show only relevant clinics first; reveal nearby options when needed."
      },
      {
        "title": "Proximity-based alternatives",
        "text": "Show nearby clinics sorted by distance when the selected clinic has no availability."
      },
      {
        "title": "List + Map",
        "text": "Use the list for quick comparison and the map for geographic context."
      },
      {
        "title": "Responsive + accessible",
        "text": "Designed touch-friendly, accessible experiences across desktop and mobile."
      },
      {
        "title": "HCA Design System",
        "text": "Used Neutron components for consistency and established accessibility patterns."
      }
    ],
    "media": [
      {
        "caption": "The flow in the demo: search a clinic and service, check today and tomorrow, then nearby clinics as a list and on the map",
        "video": "/videos/project1-recording.mp4",
        "poster": project1Poster
      },
      {
        "caption": "Step 1 - Check service availability by clinic",
        "src": project1Screenshot2SearchResults
      },
      {
        "caption": "Step 2 - Compare nearby clinics",
        "src": project1Screenshot3NearbyClinics
      },
      {
        "caption": "Step 3 - Explore locations on the map",
        "src": project1Screenshot4MapView
      }
    ]
  },
  {
    "title": "Practice Information Card",
    "mobile": mobilePic,
    "tab": "UX audit and redesign of a provider lookup tool",
    "kicker": "HCA HEALTHCARE · RE-DESIGN",
    "client": "HCA Healthcare",
    "type": "UX audit · Redesign",
    "desc": "A UX redesign that makes provider and practice information faster to find, easier to scan, and more accessible.",
    "role": "UX Researcher & UI/UX Designer",
    "live": "https://provider-lookup-tool.vercel.app/",
    "caseStudy": "/case-studies/practice-information-card",
    "caseStudyTeaser": "9 usability issues, ranked by severity, and how I fixed them",
    "liveLabel": "Try the prototype",
    "demo": {
      "note": "A concept redesign built as a working prototype. All practices, providers and details are fictional.",
      "steps": [
        "Start typing “bro” in the search.",
        "Open Dr. Brown or the clinic from the grouped results.",
        "Move between the provider and clinic pages in either direction."
      ]
    },
    "challenge": "Call center teams needed a faster way to find providers, services, and practice details. The existing experience was difficult to scan and slowed access to critical information.",
    "stack": [
      "Figma Make",
      "Claude Design",
      "Claude Code",
      "UX Research",
      "Accessibility"
    ],
    "impactLabel": "BUSINESS IMPACT",
    "biz": "Turned a hard-to-scan provider lookup into a fast, accessible search experience for call-center teams.",
    "bizMetric": "~40%",
    "impact": [
      {
        "title": "WCAG AA",
        "sub": "Accessible design"
      },
      {
        "title": "~40% faster",
        "sub": "Search time"
      },
      {
        "title": "Real-time",
        "sub": "Autocomplete & filters"
      },
      {
        "title": "Direct search",
        "sub": "Provider & practice information"
      }
    ],
    "built": [
      "Redesigned the provider and practice information experience.",
      "Designed categorized autocomplete search and filters.",
      "Restructured dense provider and practice data.",
      "Built a working prototype in React and TypeScript."
    ],
    "challenges": [
      {
        "title": "Accessibility",
        "text": "Fixed WCAG issues across contrast, ARIA, and keyboard navigation."
      },
      {
        "title": "Search",
        "text": "Designed real-time autocomplete with categorized results and filters."
      },
      {
        "title": "Dense data",
        "text": "Reworked provider and practice information into scannable cards."
      },
      {
        "title": "Variable content",
        "text": "Designed layouts that adapt to different provider and practice data."
      }
    ],
    "media": [
      {
        "caption": "The flow: search for “bro”, open a provider, jump to their practice and its details",
        "video": "/videos/project2-flow.mp4",
        "poster": project2NewHome
      },
      {
        "caption": "Home - search with guidance text, recently viewed practices and help resources",
        "src": project2NewHome
      },
      {
        "caption": "Search - suggestions after 3 characters, grouped into Clinics and Providers, with filter chips",
        "src": project2NewSearch
      },
      {
        "caption": "Practice page - header card with address and hours, important notice, tabs and provider cards with status badges",
        "src": project2NewPractice
      },
      {
        "caption": "Provider page - status badges, specialty chips, quick actions and a link back to the practice",
        "src": project2NewProvider
      }
    ]
  },
  {
    "title": "Kaleido",
    "mobile": mobileKaleido,
    "tab": "Helps parents find the next step for a child’s focus or reading",
    "kicker": "PERSONAL PROJECT · UX RESEARCH · DESIGN & BUILD",
    "client": "Personal project",
    "type": "UX research · Design & build",
    "desc": "A free web app that helps parents worried about their child’s focus or reading find the next step: the school, the pediatrician or a specialist.",
    "role": "UX Researcher, Product Designer & Engineer",
    "live": "https://kaleido-next-step.vercel.app/",
    "liveLabel": "Try the app",
    "demo": {
      "note": "A free, working app. Answers stay on your device.",
      "steps": [
        "Pick your child’s age on the Home page.",
        "Answer six short questions.",
        "Open My steps, then compare Evaluators."
      ]
    },
    "caseStudy": "/case-studies/kaleido",
    "caseStudyTeaser": "From 42 parent posts and 6 usability tests to a working app",
    "challenge": "Parents who suspect ADHD or dyslexia don’t know whether to worry, are often told to wait, and can’t tell who evaluates what or what it will cost. Each delay can mean months without support at school.",
    "stack": [
      "Social listening",
      "Usability testing",
      "MoSCoW prioritization",
      "Claude (AI builder)",
      "Vercel",
      "WCAG 2.2 AA"
    ],
    "impactLabel": "KEY FEATURES",
    "impact": [
      {
        "title": "6 questions",
        "sub": "One recommended route, with reasons"
      },
      {
        "title": "Next steps",
        "sub": "In order, marked done as you go"
      },
      {
        "title": "Evaluators",
        "sub": "Compared by wait, cost and insurance"
      },
      {
        "title": "Private",
        "sub": "No account; answers stay on the device"
      }
    ],
    "built": [
      "Coded 42 parent posts from Reddit into five barriers, and let the evidence change my assumptions.",
      "Designed a next-step finder: six questions, one route, numbered steps and who to contact.",
      "Built a working app with Claude through 12 iterations, with accessibility, privacy and fact checks.",
      "Tested with six people, prioritized feedback with MoSCoW, and shipped every Must change."
    ],
    "challenges": [
      {
        "title": "Never a diagnosis",
        "text": "Rule-based, transparent routes and hedged claims, so the app guides without suggesting a condition."
      },
      {
        "title": "Designed for stress",
        "text": "One recommended route, plain language, calm colors and dyslexia-friendly type."
      },
      {
        "title": "Privacy by design",
        "text": "No account, no child’s name, answers stay on the device and delete after 90 days."
      },
      {
        "title": "Two systems",
        "text": "The journey crosses healthcare and schools, so the app explains both routes."
      }
    ],
    "media": [
      {
        "caption": "The flow: six answers, a recommended route and next steps, then evaluators and the Guide",
        "video": "/videos/project4-kaleido-flow.mp4",
        "poster": kaleidoHome
      },
      {
        "caption": "Six short questions, with privacy notes beside them",
        "src": kaleidoQuestions
      },
      {
        "caption": "Your next steps - one recommended route with reasons, numbered steps and progress",
        "src": kaleidoSteps
      },
      {
        "caption": "Evaluators - filtered by insurance, concern and age, with wait and cost",
        "src": kaleidoEvaluators
      },
      {
        "caption": "Guide - ADHD and dyslexia explained, with when to talk to your pediatrician",
        "src": kaleidoGuide
      }
    ]
  },
  {
    "title": "MOTA Care Roadmap & Story Guide",
    "caseStudy": "/case-studies/mota",
    "caseStudyTeaser": "Making a care plan easier to act on",
    "cover": motaCover,
    "mobile": mobileMota,
    "tab": "UX audit and design concept for a hereditary cancer care companion",
    "kicker": "MOTA · UX AUDIT · DESIGN CONCEPT",
    "client": "MOTA",
    "type": "UX audit · Design concept",
    "desc": "A UX audit, product recommendations and a design concept for MOTA, a digital companion for women navigating hereditary cancer risk.",
    "role": "UX Consultant",
    "challenge": "MOTA’s care roadmap held useful guidance that could be easier to act on, and its new AI Story Guide could help people turn short answers into a fuller story.",
    "stack": [
      "Hands-on usability testing",
      "UX audit",
      "Severity ranking",
      "Product strategy",
      "Accessibility review"
    ],
    "impactLabel": "AT A GLANCE",
    "impact": [
      { "title": "10 findings", "sub": "On the care roadmap, ranked by impact" },
      { "title": "6 groups", "sub": "Of AI Story Guide recommendations" },
      { "title": "4 care stages", "sub": "Recommended, planned, scheduled, completed" },
      { "title": "Adopted", "sub": "Most Story Guide recommendations" }
    ],
    "built": [
      "On my own initiative, reviewed the care roadmap hands-on, as a user and from a product perspective. MOTA found it very useful.",
      "Ranked 10 roadmap findings as major, medium or additional, each with a recommendation and why it matters.",
      "Designed a desktop concept for four care states, from recommended to completed, with a space to prepare for appointments.",
      "MOTA then asked me to evaluate its AI Story Guide. I tested the interview, draft and Polish, and most of my recommendations were adopted."
    ],
    "challenges": [],
    "media": [
      { "caption": "Roadmap concept: the plan at a glance, with counts per care state", "src": motaRecommended }
    ]
  },
  {
    "title": "Healthcare Clinic Dashboard",
    "mobile": mobileClinic,
    "cover": project3Screenshot1DashboardLight,
    "tab": "Accessible charts and tables for clinic operations",
    "kicker": "OPEN SOURCE · PERSONAL PROJECT · DESIGN & BUILD",
    "client": "Personal project · Open source",
    "type": "Design & build",
    "desc": "A personal healthcare dashboard exploring accessible data visualization, reusable UI patterns, and responsive clinical workflows.",
    "role": "Healthcare UI/UX Designer & Frontend Engineer",
    "live": "https://solgaezhova.github.io/shadcn-dashboard/",
    "liveLabel": "Try the demo",
    "demo": {
      "note": "A personal open-source project with sample data.",
      "steps": [
        "Switch the trend chart between 3 months, 30 days and 7 days.",
        "Sort, filter and customize the columns of the data table.",
        "Toggle dark mode."
      ]
    },
    "github": "https://github.com/solgaezhova/shadcn-dashboard",
    "challenge": "Built as a personal project to explore modern frontend patterns for healthcare dashboards, with a focus on accessibility, data visualization, and reusable UI components.",
    "stack": [
      "Next.js 16",
      "TypeScript",
      "shadcn/ui",
      "Tailwind CSS",
      "Recharts",
      "TanStack Table",
      "GitHub Pages",
      "GitHub Actions"
    ],
    "impactLabel": "KEY FEATURES",
    "impact": [
      {
        "title": "4 metric cards",
        "sub": "Patients, wait time, rooms, staff"
      },
      {
        "title": "Trend analysis",
        "sub": "3-month, 30-day, and 7-day"
      },
      {
        "title": "Data table",
        "sub": "Sorting, filtering, table controls"
      },
      {
        "title": "Dark mode",
        "sub": "Full theme switching"
      }
    ],
    "built": [
      "Designed and implemented the complete healthcare dashboard UI.",
      "Built interactive metric cards, charts, and data tables.",
      "Implemented responsive layouts and dark mode.",
      "Used Figma Make and GitHub Copilot to accelerate design and development."
    ],
    "challenges": [
      {
        "title": "Accessible data visualization",
        "text": "Designed an OKLCH-based color system to distinguish chart data without relying on color alone."
      },
      {
        "title": "Reusable UI system",
        "text": "Built dashboard components with shared tokens and shadcn/ui for consistent styling."
      },
      {
        "title": "Dense clinical data",
        "text": "Organized metrics, charts, and tables into a clear hierarchy without overwhelming the user."
      },
      {
        "title": "Responsive dashboard",
        "text": "Designed two-column layout to adapt across desktop, tablet, and mobile."
      }
    ],
    "media": [
      {
        "caption": "Interactive dashboard with trends, data tables, and dark mode",
        "video": "/videos/project3-recording.mp4",
        "poster": project3Screenshot3DashboardDark,
        "posterDark": project3Screenshot1DashboardLight
      },
      {
        "caption": "Light mode - metric cards (patients, wait time, exam rooms, staff) and patient trend chart",
        "src": project3Screenshot1DashboardLight
      },
      {
        "caption": "Full view - trend chart with tooltip active and clinic operations table",
        "src": project3Screenshot5DashboardFullAlt
      },
      {
        "caption": "Dark mode - full color token switching for 24/7 clinical operations",
        "src": project3Screenshot3DashboardDark
      }
    ]
  },
  {
    "title": "Healthcare Market Dashboard",
    "mobile": mobileMarket,
    "tab": "Multi-clinic performance and exceptions in one view",
    "kicker": "PERSONAL PROJECT · CONCEPT · DESIGN & BUILD",
    "client": "Personal project",
    "type": "Concept · Design & build",
    "role": "UI/UX Designer & Frontend Engineer",
    "desc": "A personal concept exploring how healthcare leaders can monitor multi-clinic performance, identify exceptions, and spot trends in one view.",
    "live": "https://solgaezhova.github.io/market-dashboard/",
    "cover": project4Screenshot1MarketToday,
    "liveLabel": "Try the demo",
    "demo": {
      "note": "All clinics and figures are fictional sample data.",
      "steps": [
        "Switch between the Today and Monthly views.",
        "Sort the clinic performance table by any column.",
        "Hover the charts, or open “Show chart data as a table”."
      ]
    },
    "challenge": "Designed as a personal concept to explore how healthcare leaders could monitor multi-clinic performance in one view, with a focus on prioritizing exceptions and trends.",
    "stack": [
      "Figma Make",
      "Claude Code",
      "Data Visualization",
      "Dashboard Design"
    ],
    "impactLabel": "KEY FEATURES",
    "impact": [
      {
        "title": "Today / Monthly",
        "sub": "Switch between operational and strategic views"
      },
      {
        "title": "Exception Panel",
        "sub": "Surface clinics requiring attention"
      },
      {
        "title": "Market Health",
        "sub": "Composite performance score"
      }
    ],
    "built": [
      "Designed a market-level dashboard for monitoring multiple clinics.",
      "Created a Market Health Score and executive KPIs.",
      "Designed exception monitoring and clinic performance rankings.",
      "Designed data visualizations for trends, utilization, and satisfaction.",
      "Built a working, interactive demo with Figma Make and Claude Code."
    ],
    "challenges": [
      {
        "title": "Information density",
        "text": "Created a clear hierarchy for KPIs, rankings, charts, and exceptions within one dashboard."
      },
      {
        "title": "Prioritization",
        "text": "Designed the Exception Panel to surface clinics requiring attention first."
      },
      {
        "title": "Composite metrics",
        "text": "Designed a Market Health Score that combines multiple performance dimensions into one readable signal."
      },
      {
        "title": "Data comparison",
        "text": "Used visual comparisons to make clinic performance, trends, and outliers easy to identify."
      }
    ],
    "media": [
      {
        "caption": "The flow in the demo: the Monthly trend, switch to Today, sort clinics, scan exceptions, then change market",
        "video": "/videos/project6-market-flow.mp4",
        "poster": project4Screenshot2MarketMonthly
      },
      {
        "caption": "Today view - market health score, live KPIs, clinic performance table, exception panel, and visit distribution",
        "src": project4Screenshot1MarketToday
      },
      {
        "caption": "Monthly view - rolling performance, market volume vs prior periods, satisfaction vs utilization scatter",
        "src": project4Screenshot2MarketMonthly
      }
    ]
  },
  {
    "title": "UI Refinements",
    "hidden": true,
    "tab": "Before-and-after redesigns of three production apps",
    "kicker": "MAJOR US HEALTHCARE SYSTEM · UI DESIGN · BEFORE & AFTER",
    "client": "Major US healthcare system",
    "type": "UI design · Before & after",
    "desc": "Refinements to three production apps used every day across clinics: a scheduling system, a mobile operations app and a clinic dashboard. Same data and workflows, clearer screens.",
    "role": "UI/UX Designer & Frontend Engineer",
    "page": "/projects/ui-refinements",
    "cover": uiSchedCover,
    "challenge": "",
    "stack": [],
    "impactLabel": "",
    "impact": [],
    "built": [],
    "challenges": [],
    "media": [{ "caption": "Scheduling system after refinement", "src": uiSchedAfter }]
  }
];

export const ARTICLES: Article[] = [
  {
    "series": "Practical Healthcare UX Insights #1",
    "title": "A Patient Questionnaire Is More Than a Form. It's Their Story.",
    "tags": [
      "#HealthcareUX",
      "#DigitalHealth",
      "#PatientExperience",
      "#UXDesign",
      "#HealthTech"
    ],
    "preview": "I recently evaluated a story-sharing experience for women with hereditary cancer risk, as a product designer and as a woman who lives with that risk. Here are the 10 questions I use to evaluate any patient questionnaire.",
    "body": [
      "I recently evaluated a story-sharing experience for women with hereditary cancer risk. **I saw it through two lenses: as a product designer and as a woman who lives with that risk.**",
      "MOTA does important work supporting women with hereditary cancer risk, helping them navigate their journey and connect through shared stories. Its new \"My Story\" feature guides women through questions that help them shape and share their story. **It's a questionnaire, but one where every answer is part of someone's life.** I'm grateful to MOTA and its inspiring founder Randi Eichenbaum for her openness and for trusting me with this UI/UX evaluation, which drew on my 3.5 years designing and building healthcare products at HCA Healthcare.",
      "The review reminded me how important patient questionnaires are across digital health. They're often treated as just another form, but **a good questionnaire is a great starting point for building trust with patients.** When it's designed around the person filling it in, it pays off: **more patients finish it, answers are more accurate, staff spend less time on follow-up calls, and patients feel heard.**",
      "Here are the **10 essential questions** I use to evaluate any patient questionnaire or digital health form:",
      "1. **Is every question necessary?** Ask only what serves a clear purpose.",
      "2. **Do patients know what to expect?** Share the purpose and time needed upfront.",
      "3. **Is privacy clear?** Say who sees their answers and whether they may be published.",
      "4. **Does the language feel human?** Use warm wording and let patients skip painful questions.",
      "5. **Do answer options fit every patient?** Include \"Other\" or \"Prefer not to say\" so no one is forced into a box that doesn't fit.",
      "6. **Can patients pause and come back?** Save progress automatically and let them know it's saved.",
      "7. **Can patients review and edit their answers?** Let them check and change everything before submitting.",
      "8. **Do patients stay in control of the final result?** If answers are summarized or rewritten, by AI or by staff, let patients review and approve the final version.",
      "9. **Is it clear what happens next?** Explain how answers will be used and what they mean for their care.",
      "10. **Is it accessible?** Check readability, contrast, screen-reader support, and clear error messages.",
      "In my review for MOTA, question 2 led to one of my recommendations: show one or two example stories before the interview, so women can see how their answers come together into a complete story and feel encouraged to share more context.",
      "**Designers:** what would you add to this list?",
      "**Founders and product leaders:** if you're building a product in healthcare or digital health, I'm always happy to chat."
    ]
  },
  {
    "series": "Practical Healthcare UX Insights #2",
    "title": "The Most Important Part of a Clinical Form Happens After Submit.",
    "tags": [
      "#HealthcareUX",
      "#DigitalHealth",
      "#PatientExperience",
      "#UXDesign",
      "#HealthTech",
      "#PatientSafety"
    ],
    "preview": "Clinic quality-control logs are forms patients never see, yet their quality affects every patient. A nicer-looking digital form fixes none of the problems. The real work starts after someone taps Submit.",
    "body": [
      "My first post in this series was about patient questionnaires. This one is about the forms patients never see. **Yet their quality still affects every patient.**",
      "These forms are a clinic's early warning system. Every day, staff record safety checks in quality control logs: fridge temperatures, humidity, equipment tests. When a check is missed or done wrong, a fridge holding lab samples or vaccines can drift out of range, or an X-ray machine can be used out of calibration before anyone notices. **That can mean wrong test results, vaccines that have to be thrown away, or even a patient put at risk.**",
      "**What goes wrong with paper logs**",
      "• Busy staff forget or skip checks.",
      "• When a value is out of range, the fix is buried in long, overwhelming paper instructions.",
      "• Managers can't see which checks are done or where the problems are.",
      "• At audit time, pulling records together from paper takes hours.",
      "**A nicer-looking digital form fixes none of that. The real work starts after someone taps Submit.**",
      "At HCA Healthcare, I worked on moving paper logs online for **330+ urgent care clinics**. I started by visiting a clinic, going through the paper forms, and talking with lab staff and quality managers.",
      "**The key decision was to design one system, not a separate digital form for every log.**",
      "Here are the **5 questions** I asked, and how our system answered them:",
      "1. **Does it record who and when?** Every entry is stamped automatically, with no extra typing.",
      "2. **What happens when a value is out of range?** It's flagged right away, and staff get clear steps on screen instead of a paper binder.",
      "3. **How do managers find out?** Reports build themselves from what staff entered.",
      "4. **Is it audit-ready?** Every check, issue and fix is recorded and easy to show.",
      "5. **Can new logs be added easily?** For simple forms, yes: leaders can add and edit them in an editor, no developer needed.",
      "The result: **much less time spent on paperwork, more accurate data, easier audits, and clear fix-it steps staff could actually follow.**",
      "**My main rule: always design the system, not the screens.** Being both the designer and the front-end engineer helped a lot here. I could follow the whole process, from the first tap to the manager's report, and see where it might break.",
      "**Designers:** when you digitize a form, do you also design what happens after Submit?",
      "**Founders and healthcare leaders:** what paper or manual process is still hiding in your product or your clinics? If you're turning clinical forms into digital tools, I'm always happy to chat."
    ]
  },
  {
    "series": "Practical Healthcare UX Insights #3",
    "title": "In Healthcare Apps, Search Has to Work at the Speed of a Phone Call.",
    "tags": [
      "#HealthcareUX",
      "#DigitalHealth",
      "#UXDesign",
      "#HealthTech",
      "#Accessibility",
      "#PatientExperience"
    ],
    "preview": "A patient calls urgent care: \"Can I get an X-ray today, somewhere close to home?\" How fast the agent finds the answer depends on how well search is designed. Here are 10 search patterns I used.",
    "body": [
      "A patient calls urgent care: \"Can I get an X-ray today, somewhere close to home?\" The agent has the patient on the line. **How fast they find the answer depends on how well search is designed.** If it takes too long, the patient may hang up and go somewhere else.",
      "**Search matters to everyone in healthcare:** agents finding clinics, patients finding doctors, staff finding records. I treat search as **a feature**, not just a box. Sometimes it's one field, sometimes a few, like a clinic and a service.",
      "At HCA Healthcare, I worked on search in two internal tools used across 330+ urgent care clinics:",
      "• **A services lookup tool.** Agents had to call clinics one by one to check who offered a service today.",
      "• **A clinic and provider directory.** Search only worked with the exact name, and details were buried in long tables.",
      "Here's how I solved it:",
      "1. **The right control.** Short list: a dropdown. Long list: search with suggestions.",
      "2. **Results after 3 characters.** A placeholder shows what to search for, and help text says: \"Type at least 3 characters of the clinic name.\" No need for the full, exact name.",
      "3. **Matching characters highlighted,** so agents see why each result came up.",
      "4. **Keyboard navigation.** Arrow keys and Enter, no mouse in the middle of a call.",
      "5. **Grouped results.** One search box found both clinics and providers. Splitting results into Clinics and Providers made the biggest difference.",
      "6. **Key details in the results.** Clinics show their ID and specialty; providers show their specialty and clinic. Often no need to open the record.",
      "7. **Filter chips.** \"Clinic Only\" or \"Provider Only\" in one click.",
      "8. **Recently viewed.** Frequent clinics and providers, one click away.",
      "9. **No empty searches.** When search needs two fields, like a clinic and a service, the Search button stays disabled until both are filled.",
      "10. **One-click reset.** An \"X\" button clears the search, so agents can start over right away.",
      "**The result:** much faster search for the people answering patient calls.",
      "**My main rule:** design search for the moment people actually use it. For call-center agents, that moment is a live phone call.",
      "**Designers:** what's one search pattern you always use?",
      "**Founders and healthcare leaders:** if search in your app is slowing your team down, I'm always happy to chat."
    ]
  },
  {
    "title": "Being product-oriented is becoming more important for frontend engineers than being great at React, Angular, or Vue.",
    "tags": [
      "#FrontendEngineering",
      "#ProductThinking",
      "#HealthTech"
    ],
    "preview": "Frameworks matter. Technical skills matter. But today, everyone has access to tools like GitHub Copilot, Claude Code, and ChatGPT that can generate components, write tests, and help build interfaces faster.",
    "body": [
      "Frameworks matter. Technical skills matter. But today, everyone has access to tools like GitHub Copilot, Claude Code, and ChatGPT that can generate components, write tests, and help build interfaces faster.",
      "Frameworks come and go. The ability to understand users and translate complex workflows into meaningful solutions is what remains most important.",
      "I've realized that frontend work becomes much more valuable when you understand the workflow behind the interface. The best projects I've worked on required a mix of: frontend development, UI/UX thinking, product understanding, and domain knowledge.",
      "In healthcare, that often means finding ways to reduce administrative burden and make people's jobs a little easier.",
      "One of the most interesting projects I worked on was replacing multiple paper-based clinic and laboratory logs with a digital workflow. Before building anything, I visited a clinic, reviewed the existing forms, and talked with technical staff and quality managers about their daily routines.",
      "The most useful insights didn't come from a requirements document. They came from watching how people worked. I learned where time was being lost, why compliance tracking was difficult, and where staff needed clearer guidance when issues occurred.",
      "The solution wasn't just about turning paper forms into digital forms. We automated reporting, made compliance issues easier to track, and introduced guided remediation workflows to help staff navigate challenging situations.",
      "As a result, clinic teams spent less time on administrative tasks, had better visibility into compliance, and could resolve issues more consistently.",
      "For me, the most rewarding part of frontend engineering isn't when a feature looks great or works exactly as designed. It's when a provider, clinic manager, or operations leader tells me that something that used to take a lot of time is now easier.",
      "Those conversations matter more than any deployment or release. Great frontend engineers don't just build interfaces. They understand the people, processes, and workflows behind them. And success isn't measured by features shipped - it's measured by the time, effort, and frustration removed from someone's day."
    ]
  },
  {
    "title": "People sometimes ask how I went from 10+ years in law to software engineering.",
    "tags": [
      "#SoftwareEngineering",
      "#CareerChange",
      "#WomenInTech",
      "#HealthTech"
    ],
    "preview": "Honestly? The two professions have more in common than they seem. Both are about translating complexity into something people can actually use.",
    "body": [
      "Honestly? The two professions have more in common than they seem. Both are about translating complexity into something people can actually use.",
      "In law, that meant turning dense regulations, contracts, and legal processes into clear advice and practical documents. In software engineering, it means turning business requirements, edge cases, and user pain points into products that actually work.",
      "Both require attention to detail, structured thinking, asking the right questions, spotting risks early, and staying calm when something important breaks at the last minute.",
      "So yes, one world has contracts and the other has code reviews… but both involve reading things very carefully and trying to prevent future problems before anyone else notices them.",
      "My legal background has made me a stronger engineer in ways I didn't fully appreciate at first. I'm comfortable working through ambiguity. I naturally think about workflows, rules, exceptions, and compliance. I care a lot about precision, clarity, and user impact. And I've probably been overtrained to document things properly.",
      "These days, I build frontend applications in healthcare, where that mix of problem-solving, structure, and empathy turns out to be incredibly useful.",
      "I'm grateful that my career path hasn't been linear. Law taught me how to think. Engineering taught me how to build. Together, they've shaped how I solve problems.",
      "Curious to hear from others who made a non-traditional move into tech - what skills from your previous career turned out to be unexpectedly valuable?"
    ]
  },
  {
    "title": "AI can compress weeks of product discovery and design exploration into days - while making human judgment even more important, not less.",
    "tags": [
      "#AI",
      "#UXDesign",
      "#FrontendDevelopment",
      "#ProductDesign"
    ],
    "preview": "As someone working across UI/UX Design and Frontend Development, I'm constantly exploring AI tools for both design and development. I recently completed the AI for Designers certification from the IxDF.",
    "body": [
      "As someone working across UI/UX Design and Frontend Development, I'm constantly exploring AI tools for both design and development. I recently completed the AI for Designers certification from the IxDF - The Interaction Design Foundation, and I'd highly recommend it to designers, developers, and product professionals looking to integrate AI more intentionally into their workflows.",
      "One insight that particularly resonated with me is that AI can compress weeks of product discovery and design exploration into days - while making human judgment even more important, not less.",
      "The course also helped me become more intentional about prompt engineering - learning how to provide better context, structure requests effectively, and use different prompting techniques to get more accurate and useful results.",
      "Currently, my AI toolkit looks like this: ChatGPT for ideation and problem-solving, Figma Make for rapid prototyping, and GitHub Copilot for accelerating frontend development.",
      "The course introduced me to a much broader workflow, where AI can support every stage of product development: Research analysis and insight generation (Dovetail), Problem definition (Claude), Feature planning and wireframing (Relume), UX writing and content creation (Frontitude), Usability testing and validation (Maze).",
      "My biggest takeaway: AI is most effective when you know which tool creates the most value at each stage of the product lifecycle - and where human expertise must take over."
    ]
  },
  {
    "title": "Every healthcare interface should follow one simple rule: CCS - Clean. Consistent. Simple.",
    "tags": [
      "#HealthcareUX",
      "#DesignPhilosophy",
      "#ProductDesign",
      "#HealthTech"
    ],
    "preview": "I call it CCS: Clean. Consistent. Simple. It guides almost every design decision I make in healthcare products, where success is measured by how confidently someone completes a task.",
    "body": [
      "Every healthcare interface should follow one simple rule. I call it CCS: Clean. Consistent. Simple.",
      "It is my personal design philosophy, shaped by building healthcare applications, and today it guides almost every design decision I make.",
      "I did not always think this way. When I moved from a SaaS company to healthcare, I wanted every interface to feel polished and visually impressive.",
      "I still appreciate beautiful design, and I still catch myself wanting to introduce a more creative interaction or visual pattern.",
      "But healthcare changed the way I measure success. Success is not measured by how beautiful an interface is. It is measured by how confidently someone completes a task.",
      "That is what CCS means to me.",
      "Clean: Remove anything that distracts users from the task.",
      "Consistent: Make layouts and interactions predictable so users do not have to stop and think, 'How does this work?'",
      "Simple: Reduce unnecessary choices. Every extra click, field, or decision adds cognitive load.",
      "When you are designing internal healthcare applications, people are not there to admire the UI. They are checking in patients, managing clinic operations, reviewing schedules, or making decisions that affect patient care.",
      "The interface should support those workflows, not compete for attention.",
      "The more I design, the more I realize CCS extends beyond healthcare.",
      "We live in a world full of notifications, dashboards, AI tools, and endless information. More than ever, people value products that feel simple, familiar, and predictable.",
      "Good design reduces cognitive load.",
      "Great design almost disappears. When people stop noticing the interface and stay focused on their work, the design has done its job.",
      "That is what CCS - Clean. Consistent. Simple. is all about."
    ]
  }
];

export const QUOTES: Quote[] = [
  {
    "name": "Chris Hart",
    "initials": "CH",
    "role": "AVP Application Development, HCA Healthcare",
    "text": "Olya has a unique ability to **bridge technical and business perspectives**, navigating ambiguity and complex requirements while helping drive successful outcomes. The positive feedback she receives from stakeholders is a testament to both the quality of her work and **the trust she earns** through her professionalism, communication, and partnership."
  },
  {
    "name": "Taylor Smith, MBA",
    "initials": "TS",
    "role": "Consulting Product Analyst, Software Development, HCA IT&S",
    "text": "Olya has **unmatched talent in UI/UX design and development**. Every time she touches a product, it is improved greatly. She has high attention to detail and **thinks about things that most others miss**. Olya would be a fantastic addition to any team and will greatly improve any product/solution she works with."
  },
  {
    "name": "Dan Garvin",
    "initials": "DG",
    "role": "Consulting Application System Engineer, HCA Healthcare",
    "text": "What sets Olya apart is her **rare combination of big-picture thinking and meticulous execution**. Her UI/UX instincts are second to none; she consistently creates solutions that are intuitive, elegant, and user-centered-even when the underlying problem is highly complex. Working with her, I saw firsthand how her design decisions **elevated not just the interface, but the entire product experience**."
  },
  {
    "name": "Randi Eichenbaum",
    "initials": "RE",
    "role": "Client · Building a digital companion for hereditary cancer risk (MOTA)",
    "text": "Olya did a tremendous job helping refine a key community-building feature for us on MOTA (mota.care). She took a thoughtful, thorough approach that was both user-centric and helped push our business objectives forward. Her work was not only tremendously helpful in getting us to focus our efforts but also **yielded the right outcomes in our funnel**."
  },
  {
    "name": "Hamid Bahrevar",
    "initials": "HB",
    "role": "Senior SQL Server Database Developer · Data Integration Engineer",
    "text": "From the moment Olya joined our team, she **made an immediate impact**. Olya is creative, exceptionally talented in UI/UX design, and a strong developer. Every product she touches becomes **more intuitive, polished, visually engaging, and effective** for the end user. Any organization would be fortunate to have Olya on their team."
  }
];

export const HERO_SHOTS = [
  { src: project1HeroNearby, n: '01', project: 'Urgent Care Services Dashboard', label: 'Urgent Care Services Dashboard: service hours and a list of nearby clinics' },
  { src: project2NewSearch, n: '02', project: 'Practice Information Card', label: 'Practice Information Card: search results grouped into clinics and providers' },
  { src: kaleidoHome, n: '03', project: 'Kaleido', label: 'Kaleido: home page asking parents their child’s age to start' },
  { src: motaCover, n: '04', project: 'MOTA Care Roadmap & Story Guide', label: 'MOTA care roadmap concept: your care at a glance, with counts per stage and what is coming up' },
  { src: project3Screenshot1DashboardLight, n: '05', project: 'Healthcare Clinic Dashboard', label: 'Healthcare Clinic Dashboard: patient metrics and trend chart' },
];

export const ENJOY = [
  'Complex dashboards',
  'Data visualization',
  'Workflow automation',
  'Internal business applications',
  'Accessible user interfaces',
];

export const STEPS = ['Research', 'Design', 'Code', 'Test', 'Ship'];

/** One-line description of each step in "How I work". */
export const STEP_NOTES = [
  'Talk to users and map the real workflow',
  'Flows, prototypes and design-system screens',
  'Production React and TypeScript',
  'Usability tests, accessibility and QA',
  'Launch, measure and iterate',
];

export const SKILLS = [
  { n: '01', title: 'Frontend Engineering', text: 'Building modern, responsive, accessible web applications using React, TypeScript, JavaScript, HTML, CSS, and REST APIs.' },
  { n: '02', title: 'UI/UX Design', text: 'Designing intuitive interfaces, simplifying complex workflows, creating wireframes, prototypes, and dashboards.' },
  { n: '03', title: 'Patient Experience', text: 'Recognizing challenges that may not be obvious from the screen alone, but matter to the people using the product.' },
  { n: '04', title: 'AI-Assisted Flow', text: 'Leveraging Claude Design, GitHub Copilot, and ChatGPT to accelerate design exploration, implementation, and development.' },
];

export const CONTACTS = [
  { label: 'olya.yezhova@gmail.com', sub: 'Preferred first contact', href: 'mailto:olya.yezhova@gmail.com' },
  { label: 'linkedin.com/in/oezhova', sub: 'Professional background', href: 'https://linkedin.com/in/oezhova' },
  { label: 'github.com/solgaezhova', sub: 'Open source & side projects', href: 'https://github.com/solgaezhova' },
  { label: 'Résumé', sub: 'One page, with a PDF download', href: '/resume/' },
];

export const EMAIL = 'olya.yezhova@gmail.com';

/** Projects shown in the projects list and the next/previous links. */
export const LISTED_PROJECTS = PROJECTS.filter(p => !p.hidden);
