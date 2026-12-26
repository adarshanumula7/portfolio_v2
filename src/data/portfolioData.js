export const experienceSectionData = {
  eyebrow: "03 / Career History",
  heading: "Professional Experience",
  desc: "Enterprise application development across presentation, application, and data-access layers, with a focus on .NET technologies, REST APIs, SQL Server, and modular workflows.",
  experiences: [
    {
      id: "proclink",
      isCurrentRole: true,
      role: "Associate Software Engineer",
      company: "Proclink Consulting Services",
      location: "Hyderabad, Telangana, India",
      timeline: "August 2025 – Present",
      summary:
        "Develop and maintain enterprise application features, REST APIs, and database-driven workflows using C#, .NET 8, ASP.NET Core, ASP.NET MVC, and Microsoft SQL Server.",
      achievements: [
        {
          title: "Enterprise Application Development:",
          detail:
            "Develop and maintain application features using C#, .NET 8, ASP.NET Core, and ASP.NET MVC, applying object-oriented design and modular implementation practices.",
        },
        {
          title: "REST API & Data Access:",
          detail:
            "Build and enhance REST APIs and application workflows; integrate SQL Server through ADO.NET, DataTable-based models, parameterized queries, and stored procedures.",
        },
        {
          title: "Database-Driven Module Configuration:",
          detail:
            "Implemented a module configuration page supporting configurable main tabs and sub-tabs, dynamic view rendering, and module-/role-based navigation.",
        },
        {
          title: "Enterprise Approval Workflows:",
          detail:
            "Contribute to approval workflows, including role-aware Reviewer/Approver functionality across presentation, application, and data-access layers.",
        },
        {
          title: "Debugging & Optimization:",
          detail:
            "Investigate application and database issues, trace root causes, examine performance bottlenecks, optimize SQL queries, and maintain technical and migration documentation.",
        },
        {
          title: "Collaboration:",
          detail:
            "Collaborate through Agile delivery, participate in code reviews, incorporate feedback, and use Git-based development practices.",
        },
      ],
      skills: [
        "C#",
        ".NET 8",
        "ASP.NET Core",
        "ASP.NET MVC",
        "REST APIs",
        "ADO.NET",
        "SQL Server",
        "DataTable Models",
        "Stored Procedures",
        "Parameterized Queries",
        "JWT",
        "RBAC",
        "Git",
        "Visual Studio",
      ],
    },
  ],
};

export const projectsSectionData = {
  eyebrow: "04 / Engineering Portfolio",
  heading: "Featured Projects & Systems",
  subtitle:
    "Selected work spanning LLM-powered applications, enterprise software, machine learning, and full-stack web development.",
  projects: [
    {
      id: 1,
      name: "1. AI Software Engineer Assistant",
      skills: [
        "Python",
        "Groq LLM API",
        "Panel",
        "Docker",
        "GitHub Actions",
        "Hugging Face Spaces",
      ],
      links: [
        {
          name: "GitHub",
          url: "https://github.com/adarshanumula7/AI_Software_Engineer_Assistant_Chatbot",
        },
        {
          name: "Live App",
          url: "https://huggingface.co/spaces/adarsh-anumula7/AI_Software_Engineer_Assistant",
        },
      ],
      timeline: "May 2026",
      highlights: [
        "Built and deployed an interactive assistant for programming guidance, debugging, code review, software design, and interview preparation by integrating a hosted LLM through the Groq API.",
        "Implemented session-aware conversation handling and reusable prompt templates to support contextual interactions.",
        "Containerized the application with Docker and automated deployment to Hugging Face Spaces using GitHub Actions.",
      ],
    },
    {
      id: 2,
      name: "2. Employee Management System",
      skills: [
        "C#",
        "ASP.NET Core 8",
        "WinForms",
        "ADO.NET",
        "REST APIs",
        "JWT",
        "RBAC",
      ],
      links: [
        {
          name: "Backend",
          url: "https://github.com/adarshanumula7/Employee-Management-System-Backend",
        },
        {
          name: "Frontend",
          url: "https://github.com/adarshanumula7/Employee-Management-System-Frontend",
        },
      ],
      timeline: "June 2025",
      highlights: [
        "Developed secure REST APIs for employee login, CRUD operations, and filtering, implementing JWT authentication and role-based access control.",
        "Built a Windows Forms client communicating with the backend over HTTP/JSON.",
        "Used parameterized ADO.NET queries to protect database access against SQL injection.",
      ],
    },
    {
      id: 3,
      name: "3. Developer Portfolio v2",
      skills: [
        "React",
        "Vite",
        "JavaScript (ES6+)",
        "Docker",
        "Nginx",
        "GitHub Actions",
        "Hugging Face Spaces",
      ],
      links: [
        {
          name: "GitHub",
          url: "https://github.com/adarshanumula7/portfolio_v2",
        },
        {
          name: "Live Portfolio",
          url: "https://adarsh-anumula7-my-portfolio.static.hf.space/",
        },
      ],
      timeline: "Dec 2026",
      highlights: [
        "Engineered a responsive, component-based portfolio using React, Vite, and JavaScript (ES6+), separating UI components from structured data files for clean maintainability and rapid content updates.",
        "Containerized the application using Docker Compose for live-reloading local development and a multi-stage Dockerfile (Node.js build + unprivileged Nginx with SPA fallback routing) for production readiness.",
        "Built an automated GitHub Actions CI/CD pipeline that compiles optimized production bundles and deploys directly to Hugging Face Spaces on every push to main, eliminating manual release steps.",
      ],
    },
    {
      id: 4,
      name: "4. AI Project Architect – AI-Assisted Project Planning Platform",
      skills: [
        "Python",
        "Streamlit",
        "LlamaIndex",
        "LiteLLM",
        "FAISS",
        "HuggingFace Embeddings",
        "MarkItDown",
        "RAG",
        "Prompt Engineering",
        "Pytest",
      ],
      links: [
        {
          name: "GitHub",
          url: "https://github.com/adarshanumula7/AI-Project-Architect"
        },
        {
          name: "Live App",
          url: "https://ai-project-architect-v1.streamlit.app/"
        }
      ],
      timeline: "Dec 2026",
      highlights: [
        "Built a guided SDLC planning platform that turns raw project ideas into step-by-step approved engineering documentation (Discovery → SRS → HLD → TDD → LLD → Workflows) with Mermaid diagrams, copyable Markdown, and individual .md exports.",
        "Engineered a unified LiteLLM BYOK gateway supporting OpenAI, Groq, and HuggingFace with UI model selection, session-RAM-only key isolation, tunable generation/retrieval parameters, and live API token and rate-limit tracking.",
        "Implemented session-isolated LlamaIndex + FAISS RAG (384-dim HuggingFace embeddings) with multi-format extraction via MarkItDown, automatic zero-document bypass, and frontend validation rejecting images and scanned PDFs.",
        "Designed portable JSON/Markdown chat-history export and session-resume recovery for stateless Streamlit deployments, backed by full SDLC traceability docs and modular pytest unit tests.",
      ],
    },
    {
      id: 5,
      name: "5. Safe Driver / Insurance Claim Prediction (Porto Seguro)",
      skills: [
        "Python",
        "NumPy",
        "pandas",
        "scikit-learn",
        "XGBoost",
        "LightGBM",
        "Flask",
      ],
      links: [
        {
          name: "GitHub",
          url: "https://github.com/adarshanumula7/Insurance_Claim_Predictions",
        },
      ],
      timeline: "December 2025 – February 2026",
      highlights: [
        "Built an end-to-end classification workflow on a 600K+ record, highly imbalanced insurance dataset.",
        "Performed exploratory analysis, missing-value handling, categorical encoding, and feature engineering.",
        "Compared Decision Tree, Random Forest, XGBoost, and LightGBM using SMOTE-based class-imbalance treatment, cross-validation, hyperparameter tuning, and ROC-AUC evaluation.",
        "Exposed model predictions through a Flask inference API.",
      ],
    },
    // {
    //   id: 6,
    //   name: "6. Developer Portfolio Website",
    //   skills: ["HTML5", "CSS3", "Vanilla JavaScript (ES6+)", "GitHub REST API"],
    //   links: [
    //     {
    //       name: "Live Portfolio",
    //       url: "https://adarsh-anumula7-my-portfolio.static.hf.space/",
    //     },
    //   ],
    //   timeline: "Personal Project",
    //   highlights: [
    //     "Built a responsive portfolio using semantic HTML, CSS Grid/Flexbox, and dark/light themes to present projects.",
    //   ],
    // },
    {
      id: 6,
      name: "6. Digit Recognition (MNIST)",
      skills: ["Python", "TensorFlow", "Keras", "Convolutional Neural Networks"],
      links: [
        {
          name: "GitHub",
          url: "https://github.com/adarshanumula7/Digit_Recognition",
        },
      ],
      timeline: "March – May 2024",
      highlights: [
        "Developed a CNN for handwritten-digit classification, achieving 98%+ accuracy.",
        "Applied dropout and data augmentation to improve generalization.",
        "Evaluated model behavior using confusion matrices and learning curves.",
      ],
    },
    {
      id: 7,
      name: "7. Air Quality Index Prediction",
      skills: [
        "Python",
        "Jupyter Notebook",
        "Linear Regression",
        "Decision Tree",
        "Random Forest",
        "Support Vector Regression",
      ],
      links: [
        {
          name: "GitHub",
          url: "https://github.com/adarshanumula7/ML_Project",
        },
      ],
      timeline: "February – April 2024",
      highlights: [
        "Implemented Linear Regression, Decision Tree, Random Forest, and Support Vector Regression algorithms from scratch on a 30,000-row air-quality dataset.",
        "Performed data cleaning, normalization, and feature selection; evaluated models using Mean Squared Error (MSE) and R-squared and iteratively tuned parameters.",
      ],
    },
    {
      id: 8,
      name: "8. Smart City Management System",
      skills: ["VB.NET", "Windows Forms"],
      links: [
        {
          name: "GitHub",
          url: "https://github.com/adarshanumula7/Smart_City_Management_System",
        },
      ],
      timeline: "February – April 2024",
      highlights: [
        "Led development of the Transportation module in a collaborative desktop application and coordinated integration with other system components.",
        "Implemented citizen workflows for driver’s license and vehicle registration, along with administrative workflows for toll records and ride-sharing request approvals.",
      ],
    },
  ],
};

export const educationSectionData = {
  eyebrow: "05 / Academic Credentials & Honors",
  heading: "Education & Achievements",
  education: {
    degreeType: "Undergraduate Degree",
    institution: "Indian Institute of Technology Guwahati",
    field: "Bachelor of Technology (B.Tech) in Computer Science and Engineering",
    timeline: "2021 – 2025",
    metrics: [{ label: "Department", value: "Computer Science & Engg." }],
    notes: [
      "Relevant coursework: Data Structures and Algorithms, Operating Systems, Computer Networks, Computer Architecture and Organization, Formal Languages and Automata Theory, Database Management Systems, Machine Learning, High-Performance Computing, Optimization, Discrete Mathematics, and Probability and Random Processes.",
      "Class XII: 99% (2021) • Class X: GPA 10.0 (2019). Participated in community service events through COS, IIT Guwahati (2023–2025).",
    ],
  },
  achievements: [
    {
      id: "jee-adv",
      highlight: "AIR 1529",
      heading: "JEE Advanced 2021",
      description:
        "Secured All India Rank 1529 among more than 105,000 candidates.",
    },
    {
      id: "jee-main",
      highlight: "99.8828%",
      heading: "JEE Main 2021",
      description:
        "Achieved 99.8828 percentile and All India Rank 1462 among approximately 1,050,000 candidates.",
    },
    {
      id: "ntse",
      highlight: "Top 0.85%",
      heading: "National Talent Search Examination (NTSE) 2019",
      description:
        "Qualified among the top 0.85% of approximately one million students shortlisted for the final round.",
    },
    {
      id: "codechef",
      highlight: "Global 794",
      heading: "CodeChef Starters 264",
      description:
        "Achieved Global Rank 794 in the November 2026 contest.",
    },
  ],
};