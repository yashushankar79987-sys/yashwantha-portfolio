export const portfolioData = {
  owner: {
    // SHA-256 hashes keep personal email & passcode private in public bundle
    allowedEmailHash: "2628a12fac0d1b5936f0ddb52addead0cdee6db5cbf6e127308d038761c19831",
    passcodeHash: "041d5e11534023342ba62839411adf1d6e7ddc15de62460032918af058decf92"
  },

  identity: {
    firstName: "YASHWANTHA",
    lastName: "B U",
    fullName: "Yashwantha B U",
    monogram: "YB",
    roleHeadline: "Developer and professional video editor based in Bengaluru.",
    aboutStatement:
      "I'm a first-year computer science student at Sapthagiri NPS University and a Professional Video Editor. I build software people can actually use, and at Sturdydo I edit reels and aftermovies so a hackathon lasts longer than a weekend.",
    tagline: "Developer and professional video editor based in Bengaluru.",
    hashtags: [
      ["#ComputerVision"],
      ["#MachineLearning"],
      ["#WebApps", "#Python"],
      ["#VideoEditing", "#Photography"]
    ],
    location: "Bengaluru, Karnataka, India",
    university: "Sapthagiri NPS University",
    degree: "B.E. / B.Tech — Computer Science & Engineering (1st Year)",
    community: "Sturdydo",
    communityUrl: "https://sturdydo.in",
    avatar: "/yashwantha.jpg"
  },

  contact: {
    formspreeEndpoint: "https://formspree.io/f/mdezykyb",
    github: "https://github.com/yashushankar79987-sys",
    githubHandle: "@yashushankar79987-sys",
    linkedin: "https://www.linkedin.com/in/yashwantha-b-u-5a740942b",
    linkedinHandle: "in/yashwantha-b-u-5a740942b"
  },

  toolCategories: [
    {
      label: "Languages",
      items: [
        { id: "python", name: "Python" },
        { id: "c", name: "C" },
        { id: "js", name: "JavaScript" },
        { id: "html5", name: "HTML5" },
        { id: "css", name: "CSS" },
        { id: "sqlite", name: "SQLite" }
      ]
    },
    {
      label: "Vision and ML",
      items: [
        { id: "opencv", name: "OpenCV" },
        { id: "sklearn", name: "scikit-learn" },
        { id: "numpy", name: "NumPy" }
      ]
    },
    {
      label: "Web and deploy",
      items: [
        { id: "fastapi", name: "FastAPI" },
        { id: "flask", name: "Flask" },
        { id: "streamlit", name: "Streamlit" },
        { id: "vercel", name: "Vercel" },
        { id: "git", name: "Git" },
        { id: "github", name: "GitHub" }
      ]
    },
    {
      label: "Video & Media",
      items: [
        { id: "video", name: "Video Editing" },
        { id: "reels", name: "Reels & Cuts" },
        { id: "camera", name: "Photography" }
      ]
    }
  ],

  projects: [
    {
      id: "kisan-leaf-doctor",
      title: "Kisan Leaf Doctor",
      repoName: "plant-disease-detector",
      category: "AI & Computer Vision",
      year: "2026",
      visibility: "Public Repo",
      accent: "#1144ff",
      emblem: "leaf",
      summary:
        "A lightweight computer vision web app helping farmers diagnose leaf diseases across 101 crops using OpenCV HSV segmentation.",
      description:
        "Built with FastAPI, OpenCV, NumPy, and Pillow, Kisan Leaf Doctor lets farmers capture or upload a leaf photo on mobile or desktop. It rejects non-plant images using green/yellow-green foliage masking, counts spots, measures lesion sizes, classifies edge-vs-center spread, breaks down color ratios, and delivers both natural and scientific treatment guidance.",
      highlights: [
        "101-crop disease & treatment database (diseases.py)",
        "HSV foliage segmentation + morphological contour filtering",
        "Mobile camera capture & desktop upload UI",
        "Migrated from Streamlit to FastAPI for Vercel serverless deployment"
      ],
      stack: ["Python", "FastAPI", "OpenCV", "NumPy", "Pillow", "Vercel"],
      githubUrl: "https://github.com/yashushankar79987-sys/plant-disease-detector",
      liveNote: "101-Crop Leaf Analyzer"
    },
    {
      id: "wordmind",
      title: "WordMind",
      repoName: "wordmind-game",
      category: "Web & Games",
      year: "2026",
      visibility: "Public Repo",
      accent: "#1144ff",
      emblem: "grid",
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
      liveNote: "Web + C + Streamlit Game"
    },
    {
      id: "anti-meghana-ml",
      title: "Anti-Meghana System",
      repoName: "anti-meghana-ml",
      category: "ML & NLP",
      year: "2026",
      visibility: "Private Repo",
      accent: "#1144ff",
      emblem: "brain",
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
      liveNote: "ML Grievance Classifier"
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
      title: "Professional Video Editor & Media Team",
      issuer: "Sturdydo Student Community",
      date: "2026",
      credentialUrl: "https://sturdydo.in",
      note: "Active contributor in professional video editing, event photography, and community tech coverage including Build Bengaluru 2.0."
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
