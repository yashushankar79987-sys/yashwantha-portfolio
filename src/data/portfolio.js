export const portfolioData = {
  owner: {
    allowedEmail: "yashushankar79987@gmail.com",
    // SHA-256 hash of owner passcode (default: "Yashu@2026")
    passcodeHash: "041d5e11534023342ba62839411adf1d6e7ddc15de62460032918af058decf92"
  },

  identity: {
    name: "Yashwantha B U",
    monogram: "YBU",
    rolePrimary: "Developer & Hacker",
    roleSecondary: "Professional Video Editor",
    tagline:
      "I am a Developer, Hacker, and Professional Video Editor — building practical AI, computer vision, and full-stack web tools for the public, while crafting high-impact video edits and visual stories at Sturdydo.",
    extendedBio: [
      "First-year Computer Science & Engineering (CSE) undergraduate at Sapthagiri NPS University, Bengaluru, combining software engineering with creative production as a Professional Video Editor.",
      "On GitHub, I ship end-to-end projects built for real people — from a 101-crop plant leaf disease analyzer powered by OpenCV & FastAPI to ML-driven games in Python & C and NLP grievance classifiers with scikit-learn.",
      "As a Professional Video Editor and Media Team member at the Sturdydo student community, I edit reels, aftermovies, and event coverage alongside photography for Bengaluru hackathons like Build Bengaluru 2.0."
    ],
    location: "Bengaluru, Karnataka, India",
    university: "Sapthagiri NPS University",
    degree: "B.E. / B.Tech — Computer Science & Engineering (1st Year)",
    community: "Sturdydo",
    communityUrl: "https://sturdydo.in",
    avatar: "/yashwantha.jpg",
    availability: "Open to Hackathons, Internships & Creative Tech Collabs"
  },

  contact: {
    email: "yashushankar79987@gmail.com",
    gmailComposeUrl: "https://mail.google.com/mail/?view=cm&fs=1&to=yashushankar79987@gmail.com",
    github: "https://github.com/yashushankar79987-sys",
    githubHandle: "@yashushankar79987-sys",
    linkedin: "https://www.linkedin.com/in/yashwantha-b-u-5a740942b",
    linkedinHandle: "in/yashwantha-b-u-5a740942b",
    location: "Bengaluru, India"
  },

  stats: [
    { label: "GitHub Repositories", value: "3+", detail: "Python, ML & C builds" },
    { label: "Crops Analyzed", value: "101", detail: "Kisan Leaf Doctor CV" },
    { label: "Creative Stack", value: "Code + Lens", detail: "FastAPI, Flask & Media" },
    { label: "Base Camp", value: "BLR", detail: "Sapthagiri NPS Univ." }
  ],

  personas: {
    developer: {
      badge: "CODE & SYSTEMS MODE",
      headline: "Engineering public-first AI, Computer Vision & Web apps.",
      highlights: [
        "FastAPI & Flask backends ready for serverless Vercel deployment",
        "OpenCV HSV segmentation, morphological analysis & scikit-learn NLP pipelines",
        "Multi-runtime builders: Python, C frontends, SQLite & responsive web UIs"
      ]
    },
    creator: {
      badge: "PRO VIDEO EDITOR & MEDIA MODE",
      headline: "Professional video editing, post-production & event visuals for Bengaluru's builder culture.",
      highlights: [
        "Professional Video Editor crafting engaging reels, event recaps & story-driven cuts",
        "Media Team member at Sturdydo student community (sturdydo.in) covering Build Bengaluru 2.0",
        "Pairing rhythmic pacing, color/visual direction, and photography with modern web design"
      ]
    }
  },

  projects: [
    {
      id: "kisan-leaf-doctor",
      title: "Kisan Leaf Doctor",
      repoName: "plant-disease-detector",
      category: "AI & Computer Vision",
      year: "2026",
      visibility: "Public Repo",
      accent: "#10b981",
      summary:
        "A lightweight, non-AI-bloat computer vision web app that helps farmers diagnose leaf diseases across 101 crops using OpenCV HSV segmentation.",
      description:
        "Built with FastAPI, OpenCV, NumPy, and Pillow, Kisan Leaf Doctor lets farmers capture or upload a leaf photo on mobile or desktop. It rejects non-plant images using green/yellow-green foliage masking, counts spots, measures lesion sizes, classifies edge-vs-center spread, breaks down color ratios, and delivers both natural and scientific treatment guidance.",
      highlights: [
        "101-crop disease & treatment database (diseases.py)",
        "HSV foliage segmentation + morphological contour filtering",
        "Mobile camera capture & desktop upload UI",
        "Migrated from Streamlit to FastAPI for Vercel serverless deployment"
      ],
      stack: ["Python", "FastAPI", "OpenCV", "NumPy", "Pillow", "HTML/CSS/JS", "Vercel"],
      githubUrl: "https://github.com/yashushankar79987-sys/plant-disease-detector",
      liveNote: "Vercel-ready FastAPI deployment"
    },
    {
      id: "wordmind",
      title: "WordMind",
      repoName: "wordmind-game",
      category: "Web & Games",
      year: "2026",
      visibility: "Public Repo",
      accent: "#f59e0b",
      summary:
        "A multi-interface intelligent word puzzle game pairing a Flask & Vercel web app with an ML hint engine, Streamlit edition, and a C terminal frontend.",
      description:
        "WordMind blends classic word-guessing gameplay with a custom Python ML module (WordMindML) and smart letter-reveal hints. Engineered across multiple runtimes — including a responsive Flask web server with dynamic asset caching, a Streamlit app, and a native C frontend (game_frontend.c).",
      highlights: [
        "Custom ML word & hint scoring engine (wordmind_core.py & ml_backend.py)",
        "Category & difficulty selectors with 2-step letter reveal hints",
        "Dual-stack implementation: Flask web UI + C terminal frontend + Streamlit",
        "Deployed-ready architecture with static asset fallback for Vercel"
      ],
      stack: ["Python", "Flask", "C", "Machine Learning", "Streamlit", "Vercel"],
      githubUrl: "https://github.com/yashushankar79987-sys/wordmind-game",
      liveNote: "Multi-frontend (Web + C + Streamlit)"
    },
    {
      id: "anti-meghana-ml",
      title: "Anti-Meghana System",
      repoName: "anti-meghana-ml",
      category: "ML & NLP",
      year: "2026",
      visibility: "Private Repo",
      accent: "#8b5cf6",
      summary:
        "A playful full-stack Flask + SQLite grievance tracker powered by a scikit-learn TF-IDF & Naive Bayes classifier for automatic category and severity triage.",
      description:
        "Turns everyday sibling disputes into structured ML-classified tickets. Users sign in via session auth and submit grievances; a Multinomial Naive Bayes pipeline trained on TF-IDF features automatically classifies the incident (Food Theft, Tech/Wi-Fi, Snitching, Chores) and predicts severity from Low to Critical.",
      highlights: [
        "scikit-learn TfidfVectorizer + MultinomialNB auto-classification pipeline",
        "Predicts both grievance category and severity tier in real time",
        "SQLite persistence with Flask session authentication & Vercel /tmp DB support",
        "Clean dashboard timeline sorted by timestamp"
      ],
      stack: ["Python", "Flask", "scikit-learn", "SQLite", "NLP / TF-IDF", "Vercel"],
      githubUrl: "https://github.com/yashushankar79987-sys/anti-meghana-ml",
      liveNote: "Private GitHub Repository"
    }
  ],

  skills: [
    {
      group: "Languages & Core",
      items: ["Python 3", "C", "HTML5 / CSS3", "JavaScript", "SQL (SQLite)"]
    },
    {
      group: "AI, CV & Machine Learning",
      items: ["OpenCV", "scikit-learn", "TF-IDF & Naive Bayes", "NumPy", "Pillow (PIL)"]
    },
    {
      group: "Web & Deployment",
      items: ["FastAPI", "Flask", "Streamlit", "Vercel Serverless", "Git & GitHub"]
    },
    {
      group: "Creative & Media",
      items: ["Professional Video Editing", "Post-Production & Reels", "Event Photography", "Storytelling"]
    }
  ],

  journey: [
    {
      period: "2026 — Present",
      title: "B.E. / B.Tech in Computer Science & Engineering",
      org: "Sapthagiri NPS University, Bengaluru",
      type: "Education",
      description:
        "1st-year CSE student building practical ML, Computer Vision, and full-stack web projects alongside core CS fundamentals in Python and C."
    },
    {
      period: "2026 — Present",
      title: "Professional Video Editor & Media Team",
      org: "Sturdydo Student Community (sturdydo.in)",
      type: "Video Editing & Media",
      description:
        "Working as a Professional Video Editor and media contributor — shooting footage, editing event reels and aftermovies, and covering Bengaluru hackathons including Build Bengaluru 2.0."
    },
    {
      period: "Dec 2026",
      title: "Shipped 3 End-to-End Python/ML Web Apps",
      org: "GitHub (@yashushankar79987-sys)",
      type: "Engineering Milestone",
      description:
        "Built and published Kisan Leaf Doctor (FastAPI + OpenCV), WordMind (Flask + ML + C), and Anti-Meghana System (Flask + scikit-learn), all configured for Vercel."
    }
  ],

  certificates: [
    {
      id: "sturdydo-media-credential",
      title: "Media & Technical Team Contributor",
      issuer: "Sturdydo Student Community",
      date: "2026",
      credentialUrl: "https://sturdydo.in",
      note: "Active contributor in video editing, event photography, and community tech coverage including Build Bengaluru 2.0."
    },
    {
      id: "github-builder-credential",
      title: "Open-Source AI, CV & Web Builder",
      issuer: "GitHub (@yashushankar79987-sys)",
      date: "2026",
      credentialUrl: "https://github.com/yashushankar79987-sys",
      note: "Published FastAPI/OpenCV (Kisan Leaf Doctor), Flask/ML/C (WordMind), and scikit-learn NLP web applications."
    },
    {
      id: "linkedin-credentials-link",
      title: "LinkedIn Licenses & Certifications Profile",
      issuer: "LinkedIn Verified Profile",
      date: "2026",
      credentialUrl: "https://www.linkedin.com/in/yashwantha-b-u-5a740942b",
      note: "View full academic background, skills, and verified certifications directly on LinkedIn."
    }
  ]
};
