/* All portfolio content lives here. Edit this file to update the site. */
window.PORTFOLIO = {
  profile: {
    name: "Suyash Verma",
    email: "suyashv560@gmail.com",
    github: "https://github.com/suyashverma0",
    linkedin: "https://www.linkedin.com/in/suyash-verma-65b678331/",
    resume: "assets/Suyash_Verma_Resume.pdf",
    location: "Lucknow, India"
  },
  hero: {
    lead: "I work at the intersection of data analytics and machine learning — exploring data, uncovering useful insights, and building applications that turn ideas into practical solutions.",
    body: "I am a BCA student specializing in Data Science and Artificial Intelligence at Shri Ramswaroop Memorial University (SRMU), Lucknow. I recently completed a Machine Learning internship at FlyRank, where I worked on problem framing, exploratory data analysis, data contracts and data-leakage checks. My projects cover predictive modeling, analytics and practical applications, from a personal finance advisor to a RAG-based teaching agent, and I am building hands-on knowledge of deep learning and MLOps with tools such as Docker, MLflow and DVC."
  },
  experience: [
    {
      role: "Machine Learning Intern", org: "FlyRank", period: "July 2026 – September 2026", status: "Completed",
      points: [
        "Worked on ML problem framing, defining prediction objectives and success metrics for machine learning tasks.",
        "Performed exploratory data analysis to understand dataset structure, distributions, and data-quality issues.",
        "Worked on data contracts, feature analysis, and identifying potential data leakage in ML workflows.",
        "Used Python, Pandas, Google Colab, Hugging Face Datasets, and DuckDB for ML assignments."
      ]
    },
    {
      role: "AI Fluency Trainee", org: "FlyRank", period: "Professional Training", status: "Completed",
      points: [
        "Exploring practical AI workflows and human–AI collaboration.",
        "Learning to evaluate AI-generated outputs and apply AI tools effectively and responsibly."
      ]
    }
  ],
  projects: [
    { name: "Artha AI", category: "Personal Finance & Spending Insights",
      description: "A personal finance application that turns everyday expense entries into structured financial insights. It understands natural-language expenses in English and Hinglish, forecasts month-end spending with Linear Regression, raises budget alerts, tracks savings goals, and includes a local LLM-powered finance coach built on Ollama.",
      stack: ["Python", "Flask", "SQLite", "Scikit-learn", "Pandas", "Ollama"],
      repo: "https://github.com/suyashverma0/Artha-Ai" },
    { name: "FinSight", category: "Income & Spending Prediction System",
      description: "A machine learning application that predicts customer income and spending behaviour from financial and demographic data. It covers preprocessing, EDA, feature engineering and evaluation (R² above 0.80), and is served through Flask REST APIs in a Docker container.",
      stack: ["Python", "Scikit-learn", "XGBoost", "Flask", "Docker"],
      repo: "https://github.com/suyashverma0/finsight" },
    { name: "Toylytics", category: "E-commerce Sales Analytics",
      description: "An e-commerce analytics project focused on sales performance, product trends, revenue, costs, and refunds through data analysis and interactive dashboards.",
      highlights: ["Analysis of 32K+ records", "Revenue and profitability analysis", "Product performance and refund analysis", "Interactive Excel and Power BI dashboards"],
      stack: ["Excel", "SQL", "Python", "Pandas", "Power BI"],
      repo: "https://github.com/suyashverma0/Toylytics-Ecommerce-Sales-Analytics" },
    { name: "Planova", category: "Goal & Task Management Platform",
      description: "A goal and task management platform focused on structured goal management, task workflows, authentication, and reliable backend APIs.",
      stack: ["Python", "FastAPI", "SQLAlchemy", "JWT", "React", "TypeScript"],
      repo: "https://github.com/suyashverma0/Planova" },
    { name: "RAG-Based AI Teaching Agent", category: "Generative AI · NLP · RAG",
      description: "An AI teaching assistant that converts video and audio lectures into searchable text and uses retrieval-augmented generation with Ollama-based embeddings and LLM inference to answer questions grounded in lecture content.",
      flow: ["Lecture Audio/Video", "Speech-to-Text", "Transcript Chunking", "Embeddings", "Retrieval", "Context-Grounded Answers"],
      stack: ["Python", "RAG", "Whisper", "Ollama", "FFmpeg"],
      repo: "https://github.com/suyashverma0/RAG-base-ai-teaching-agent" }
  ],
  gallery: [
    { title: "The Hackathon Moment", caption: "A moment from the IBM National Hackathon at AURO University.", src: "assets/images/hackathon.jpg", alt: "Suyash standing in front of the IBM National Hackathon banner" },
    { title: "My Workspace", caption: "The desk where ideas turn into experiments and projects.", src: "assets/images/workspace.jpg", alt: "Desk with a laptop, a plant and LED lighting" },
    { title: "Campus Life", caption: "The energy of teams, collaboration, and building something together.", src: "assets/images/campus.jpg", alt: "Lecture hall during the hackathon" },
    { title: "Evening by the Water", caption: "A quiet moment away from the screen.", src: "assets/images/water.jpg", alt: "Sunset over the sea" }
  ],
  skills: [
    { group: "Programming Languages", tags: ["Python", "SQL", "Java", "C++"] },
    { group: "Core Computer Science", tags: ["Object-Oriented Programming (OOP)", "DBMS", "Operating Systems"] },
    { group: "Data Science & Analytics", tags: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Excel", "Power Query", "Power BI", "Tableau", "Exploratory Data Analysis (EDA)", "Data Cleaning", "Statistical Analysis", "KPI Analysis", "Predictive Analytics"] },
    { group: "Machine Learning", featured: true, tags: ["Scikit-learn", "Supervised Learning", "Regression", "Classification", "Random Forest", "XGBoost", "Feature Engineering", "Predictive Modeling", "Model Evaluation", "Cross-Validation"] },
    { group: "Deep Learning", featured: true, tags: ["Deep Learning", "Neural Networks", "Artificial Neural Networks (ANN)", "Convolutional Neural Networks (CNN)", "Recurrent Neural Networks (RNN)"] },
    { group: "NLP & Generative AI", tags: ["Natural Language Processing (NLP)", "Text Processing", "Retrieval-Augmented Generation (RAG)", "Embeddings", "Semantic Search", "Prompt Engineering", "Large Language Models (LLMs)", "Ollama"] },
    { group: "MLOps & Model Deployment", featured: true, tags: ["MLflow", "DVC", "Docker", "Model Versioning", "Experiment Tracking", "Model Deployment", "Vercel"] },
    { group: "Backend & Databases", tags: ["Flask", "FastAPI", "REST API Development", "MySQL", "SQLite", "SQLAlchemy"] },
    { group: "Developer Tools", tags: ["Git", "GitHub", "Google Colab", "Jupyter Notebook", "VS Code"] }
  ],
  achievements: [
    { title: "IBM National Hackathon 2026", meta: "Finalist", text: "Recognised as a finalist for problem-solving and developing technology-based solutions.", link: "https://lnkd.in/p/gg5ezdqC", linkLabel: "View achievement" },
    { title: "APL Hackathon", meta: "Hackathon achievement", rank: "3rd Position", text: "Secured 3rd position." }
  ],
  certifications: [
    { title: "IBM Data Science", issuer: "IBM" },
    { title: "IBM Data Science and Artificial Intelligence", issuer: "IBM" },
    { title: "IBM Data Analytics", issuer: "IBM" }
  ],
  /* Blog posts, newest first. Set `url` (https://...) to make a row a link; leave empty until the post is published. */
  blog: [
    { title: "How Not to Give Up", read: "6 mins read", date: "SEPTEMBER 2025", url: "" },
    { title: "The Education Trap", read: "15 mins read", date: "NOVEMBER 2024", url: "" },
    { title: "Hello World", read: "5 mins read", date: "JULY 2024", url: "" }
  ],
  contact: {
    x: "https://x.com/SuyashVerse",
    quote: "You have the right to work, but never to the fruit of work. You should never engage in action for the sake of reward, nor should you long for inaction.",
    quoteBy: "BHAGAVAD GITA 2:47"
  },
  education: { degree: "Bachelor of Computer Applications (BCA)", spec: "Specialization: Data Science & Artificial Intelligence", school: "Shri Ramswaroop Memorial University (SRMU), Lucknow", period: "2024 – 2027" }
};
