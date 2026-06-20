const CAREER_DATA = [
  {
    id: "ai_engineer",
    title: "AI & Machine Learning Engineer",
    category: "Software Engineering & Data Science",
    description: "Develops, deploys, and maintains machine learning models and artificial intelligence systems to solve complex cognitive tasks.",
    skillsWeights: {
      interests: { coding: 10, design: 2, data: 9, business: 4, security: 3, writing: 3 },
      competencies: { analytical: 10, communication: 6, problemSolving: 10, teamwork: 7, math: 9 },
      academics: { computerScience: 10, designArts: 1, businessCommerce: 2, mathStats: 9 }
    },
    certifications: [
      { name: "TensorFlow Developer Certificate", provider: "Google / Coursera", duration: "2-3 Months" },
      { name: "AWS Certified Machine Learning - Specialty", provider: "Amazon Web Services", duration: "3-4 Months" },
      { name: "Deep Learning Specialization", provider: "DeepLearning.AI", duration: "3 Months" }
    ],
    roadmap: [
      {
        stage: "Stage 1: Core Fundamentals",
        description: "Establish strong foundations in Python programming and math concepts required for machine learning.",
        items: [
          { title: "Master Python Programming", desc: "Learn data structures, algorithms, and OOP principles in Python." },
          { title: "Linear Algebra & Calculus", desc: "Study vectors, matrices, derivatives, and gradient descent algorithms." },
          { title: "Probability & Statistics", desc: "Understand distributions, hypothesis testing, Bayes theorem, and regression." }
        ]
      },
      {
        stage: "Stage 2: Data Science & Classical ML",
        description: "Learn standard libraries and packages to query, clean, analyze and train classical ML models.",
        items: [
          { title: "Data Wrangling & Visualization", desc: "Master Pandas, NumPy, Matplotlib, and Seaborn libraries." },
          { title: "Scikit-Learn & Classical Algorithms", desc: "Implement decision trees, SVMs, clustering, and ensemble methods." },
          { title: "SQL & Relational Databases", desc: "Write queries to aggregate data and join tables for pre-processing." }
        ]
      },
      {
        stage: "Stage 3: Deep Learning & Neural Networks",
        description: "Delve into cognitive frameworks, neural networks, and computer vision / natural language processing.",
        items: [
          { title: "Deep Learning Frameworks", desc: "Build neural network architectures using PyTorch and TensorFlow." },
          { title: "NLP & Large Language Models", desc: "Learn Transformers, attention mechanisms, HuggingFace ecosystem, and fine-tuning." },
          { title: "Computer Vision Systems", desc: "Understand CNNs, image segmentation, object detection, and OpenCV." }
        ]
      },
      {
        stage: "Stage 4: MLOps & Capstone Deployment",
        description: "Deploy models to production, build pipelines, and scale model inference.",
        items: [
          { title: "Model Packaging & APIs", desc: "Create APIs with FastAPI and bundle model code inside Docker containers." },
          { title: "Cloud ML Services & MLflow", desc: "Use AWS SageMaker or GCP Vertex AI for training and track runs via MLflow." },
          { title: "Portfolio Capstone Project", desc: "Build and deploy an end-to-end model with a frontend (e.g. Chatbot or recommendation web app)." }
        ]
      }
    ],
    trends: {
      avgSalary: 1500000,
      currency: "INR",
      currencySymbol: "₹",
      growth: 28,
      demandIndex: 96,
      keyTechs: ["PyTorch", "TensorFlow", "FastAPI", "Docker", "HuggingFace", "Python"],
      topEmployers: ["Google", "OpenAI", "Meta", "NVIDIA", "Microsoft", "Tesla"]
    }
  },
  {
    id: "fullstack_dev",
    title: "Full-Stack Web Developer",
    category: "Software Development",
    description: "Designs and builds both the front-end user interface and back-end logic, database structures, and server APIs of web applications.",
    skillsWeights: {
      interests: { coding: 10, design: 7, data: 6, business: 5, security: 5, writing: 4 },
      competencies: { analytical: 8, communication: 7, problemSolving: 9, teamwork: 8, math: 6 },
      academics: { computerScience: 9, designArts: 5, businessCommerce: 3, mathStats: 4 }
    },
    certifications: [
      { name: "Meta Front-End & Back-End Professional Certificate", provider: "Meta / Coursera", duration: "4-6 Months" },
      { name: "AWS Certified Solutions Architect - Associate", provider: "Amazon Web Services", duration: "3 Months" },
      { name: "MongoDB Certified Developer Associate", provider: "MongoDB", duration: "1 Month" }
    ],
    roadmap: [
      {
        stage: "Stage 1: Frontend Basics",
        description: "Learn how to structure, style, and make web pages interactive.",
        items: [
          { title: "HTML5 & CSS3 Essentials", desc: "Semantic tags, CSS grid, Flexbox, transitions, variables, and responsive design." },
          { title: "Modern JavaScript (ES6+)", desc: "DOM manipulation, fetch API, promises, async/await, array methods." },
          { title: "Git & Collaborative Workflows", desc: "Branching, committing, pulling, pushing, merging, and resolving conflicts on GitHub." }
        ]
      },
      {
        stage: "Stage 2: Frontend Frameworks & Tools",
        description: "Create complex user interfaces with structured frameworks.",
        items: [
          { title: "React or Next.js Ecosystem", desc: "Components, hooks, state management, routing, server actions, and fetching." },
          { title: "CSS Frameworks & Preprocessors", desc: "Build layouts quickly using TailwindCSS or custom modern layouts." },
          { title: "Build Tools & Package Managers", desc: "Understand npm, Vite, bundlers, and package dependencies." }
        ]
      },
      {
        stage: "Stage 3: Backend & Databases",
        description: "Learn server-side concepts, building APIs, and querying data storage engines.",
        items: [
          { title: "Node.js & Express API Development", desc: "Build RESTful services, router setup, middleware, and request/response lifecycles." },
          { title: "Databases (SQL & NoSQL)", desc: "Query relational databases (PostgreSQL/MySQL) and document databases (MongoDB)." },
          { title: "Authentication & Security Standards", desc: "JWT sessions, bcrypt password hashing, CORS configuration, and OAuth integrations." }
        ]
      },
      {
        stage: "Stage 4: Cloud Deployment & DevOps Basics",
        description: "Host applications and configure CI/CD automation pipelines.",
        items: [
          { title: "Docker Containerization", desc: "Write Dockerfiles, package the app, and manage multi-container systems with Docker Compose." },
          { title: "CI/CD & Serverless Deployments", desc: "Setup GitHub Actions and host frontend on Vercel/Netlify, backend on Render/AWS." },
          { title: "Testing (Unit & Integration)", desc: "Write test suites with Jest, Testing Library, or Cypress to verify application integrity." }
        ]
      }
    ],
    trends: {
      avgSalary: 950000,
      currency: "INR",
      currencySymbol: "₹",
      growth: 22,
      demandIndex: 92,
      keyTechs: ["React", "Node.js", "Express", "PostgreSQL", "Next.js", "TypeScript"],
      topEmployers: ["Amazon", "Netflix", "Shopify", "Stripe", "Atlassian", "Uber"]
    }
  },
  {
    id: "data_scientist",
    title: "Data Scientist",
    category: "Software Engineering & Data Science",
    description: "Extracts actionable insights and patterns from large structured and unstructured datasets to guide strategic business decisions.",
    skillsWeights: {
      interests: { coding: 7, design: 4, data: 10, business: 8, security: 3, writing: 6 },
      competencies: { analytical: 10, communication: 9, problemSolving: 8, teamwork: 7, math: 9 },
      academics: { computerScience: 8, designArts: 2, businessCommerce: 6, mathStats: 10 }
    },
    certifications: [
      { name: "Google Data Analytics Professional Certificate", provider: "Google / Coursera", duration: "3-4 Months" },
      { name: "IBM Data Science Professional Certificate", provider: "IBM / Coursera", duration: "4-5 Months" },
      { name: "Microsoft Certified: Azure Data Scientist Associate", provider: "Microsoft", duration: "2 Months" }
    ],
    roadmap: [
      {
        stage: "Stage 1: SQL & Data Wrangling Foundations",
        description: "Gather and prepare data for exploratory analysis.",
        items: [
          { title: "Master SQL Queries", desc: "Write advanced joins, subqueries, and window functions to pull and clean data." },
          { title: "Python for Data Analysis", desc: "Clean and manipulate datasets using Pandas, NumPy, and CSV parsers." },
          { title: "Exploratory Data Analysis (EDA)", desc: "Plot summaries, distributions, correlations, and uncover outliers using Seaborn." }
        ]
      },
      {
        stage: "Stage 2: Statistics & Modeling",
        description: "Apply statistical modeling to draw scientific conclusions from data.",
        items: [
          { title: "Statistical Inference", desc: "Implement hypothesis tests, ANOVA, Chi-square tests, and confidence intervals." },
          { title: "Regression Analysis", desc: "Build linear, logistic, and multiple regression models to examine variable relationships." },
          { title: "A/B Testing Methodology", desc: "Set up control groups, calculate sample sizes, and compute statistical significance." }
        ]
      },
      {
        stage: "Stage 3: Advanced Machine Learning",
        description: "Apply machine learning algorithms to predict and classify trends.",
        items: [
          { title: "Supervised & Unsupervised Learning", desc: "Train random forests, XGBoost, K-Means clustering, and PCA dimensionality reduction." },
          { title: "Feature Engineering & Selection", desc: "Transform variables, scale data, impute missing entries, and extract key features." },
          { title: "Model Evaluation & Tuning", desc: "Tune hyperparameters via grid search, evaluate using F1-score, ROC-AUC, and log loss." }
        ]
      },
      {
        stage: "Stage 4: Business Intelligence & Presentation",
        description: "Summarize data insights to corporate decision-makers.",
        items: [
          { title: "Dashboard Tools (Tableau / PowerBI)", desc: "Build interactive executive dashboards, map metrics, and connect live database streams." },
          { title: "Data Storytelling & Communication", desc: "Create reports translating equations and graphs into high-impact business advice." },
          { title: "Deployment of Analytical Dashboards", desc: "Build analytical web applications using Streamlit or Dash frameworks." }
        ]
      }
    ],
    trends: {
      avgSalary: 1200000,
      currency: "INR",
      currencySymbol: "₹",
      growth: 24,
      demandIndex: 90,
      keyTechs: ["Python", "SQL", "Tableau", "Pandas", "Scikit-Learn", "R"],
      topEmployers: ["Airbnb", "Capital One", "JPMorgan", "Spotify", "Meta", "Google"]
    }
  },
  {
    id: "ux_designer",
    title: "UI/UX Designer",
    category: "Design & Product Management",
    description: "Focuses on user research, usability engineering, wireframing, and visual design to create seamless, intuitive digital interfaces.",
    skillsWeights: {
      interests: { coding: 3, design: 10, data: 5, business: 6, security: 2, writing: 6 },
      competencies: { analytical: 7, communication: 10, problemSolving: 8, teamwork: 9, math: 2 },
      academics: { computerScience: 3, designArts: 10, businessCommerce: 5, mathStats: 2 }
    },
    certifications: [
      { name: "Google UX Design Professional Certificate", provider: "Google / Coursera", duration: "4-6 Months" },
      { name: "Interaction Design Foundation Membership & Courses", provider: "IxDF", duration: "Ongoing" },
      { name: "Figma UI/UX Design Specialization", provider: "Udemy / Figma Academy", duration: "1-2 Months" }
    ],
    roadmap: [
      {
        stage: "Stage 1: User Research & Empathy",
        description: "Learn how to uncover user needs, construct personas, and map customer journeys.",
        items: [
          { title: "User Research Methodologies", desc: "Conduct user interviews, surveys, field observations, and write findings reports." },
          { title: "User Persona & Journey Maps", desc: "Formulate archetypes representing the target audience and chart their interactive journeys." },
          { title: "Information Architecture (IA)", desc: "Design logical app structures, sitemaps, and conduct card-sorting exercises." }
        ]
      },
      {
        stage: "Stage 2: Wireframing & Usability",
        description: "Map design flows and test layout functionality before adding visual polish.",
        items: [
          { title: "Low-Fidelity Sketching", desc: "Iterate user flows quickly with paper sketches and structural block wireframes." },
          { title: "Interaction Design Principles", desc: "Study Fitts's Law, spacing, color psychology, typography, and readable line heights." },
          { title: "Usability Testing Protocols", desc: "Test clickable prototypes with users, identify friction points, and note usability metrics." }
        ]
      },
      {
        stage: "Stage 3: High-Fidelity Prototyping & Figma",
        description: "Build beautiful, highly animated screens and design libraries.",
        items: [
          { title: "Mastering Figma Design Tools", desc: "Use auto-layout, components, variants, dynamic libraries, and prototyping tools." },
          { title: "Design Systems & Tokens", desc: "Understand color definitions, font grids, sizing margins, and coordinate with developers." },
          { title: "Visual & Interface Styling", desc: "Design micro-animations, glassmorphic cards, custom vector assets, and dark/light UI modes." }
        ]
      },
      {
        stage: "Stage 4: Portfolio Prep & Handoff",
        description: "Document design case studies and package final designs for developer delivery.",
        items: [
          { title: "Developer Handoff Best Practices", desc: "Format components for export, use Figma Dev Mode, inspect dimensions, and explain transitions." },
          { title: "Case Study Writing", desc: "Document project processes outlining: Problem statement, Research, Wireframes, Iterations, and Final Design." },
          { title: "Create Interactive Design Portfolio", desc: "Host design achievements on Webflow, Framer, or Behance to attract recruiters." }
        ]
      }
    ],
    trends: {
      avgSalary: 800000,
      currency: "INR",
      currencySymbol: "₹",
      growth: 16,
      demandIndex: 85,
      keyTechs: ["Figma", "Adobe XD", "Miro", "Framer", "Webflow", "UserTesting"],
      topEmployers: ["Apple", "Airbnb", "Canva", "Pinterest", "Figma", "Slack"]
    }
  },
  {
    id: "product_manager",
    title: "Product Manager",
    category: "Design & Product Management",
    description: "Acts as the bridge between development, design, and business teams. Drives the product lifecycle from initial vision to commercial launch.",
    skillsWeights: {
      interests: { coding: 4, design: 6, data: 7, business: 10, security: 3, writing: 8 },
      competencies: { analytical: 8, communication: 10, problemSolving: 9, teamwork: 10, math: 4 },
      academics: { computerScience: 5, designArts: 4, businessCommerce: 10, mathStats: 5 }
    },
    certifications: [
      { name: "OneWeekPM Product Manager Certification", provider: "Product Manager HQ", duration: "1 Month" },
      { name: "Professional Scrum Product Owner (PSPO I)", provider: "Scrum.org", duration: "1 Month" },
      { name: "Product Management Certificate", provider: "Product School", duration: "2-3 Months" }
    ],
    roadmap: [
      {
        stage: "Stage 1: Core PM Fundamentals",
        description: "Learn product strategy, target market scoping, and operational frameworks.",
        items: [
          { title: "Product Development Lifecycle", desc: "Understand ideation, research, design, coding, testing, release, and feedback cycles." },
          { title: "Agile & Scrum Frameworks", desc: "Master sprint backlogs, daily standups, retrospectives, and velocity metrics." },
          { title: "Writing PRDs & User Stories", desc: "Draft Product Requirement Documents (PRDs) defining user personas, features, and success metrics." }
        ]
      },
      {
        stage: "Stage 2: Market Analysis & Strategy",
        description: "Evaluate target audiences and frame business objectives.",
        items: [
          { title: "Competitor Benchmarking", desc: "Analyze direct/indirect rivals, SWOT parameters, and trace positioning vectors." },
          { title: "KPI Definition & Tracking", desc: "Set and measure OKRs (Objectives & Key Results), churn rate, CLV, CAC, and NPS scores." },
          { title: "Customer Interviews & Scoping", desc: "Draft interview guides, isolate user pain points, and define feature priorities." }
        ]
      },
      {
        stage: "Stage 3: Tech & Design Literacy",
        description: "Engage productively with engineering and UX design cohorts.",
        items: [
          { title: "System Architecture Basics", desc: "Understand database models, caching layers, backend microservices, and REST APIs." },
          { title: "Figma and UX Foundations", desc: "Review wireframes, check prototype user flows, and critique styling layouts." },
          { title: "Data-Driven Analysis (SQL)", desc: "Write database queries to aggregate application usage and generate conversion reports." }
        ]
      },
      {
        stage: "Stage 4: Product Launch & Scaling",
        description: "Manage product positioning, pricing, and post-release support.",
        items: [
          { title: "Go-To-Market (GTM) Strategy", desc: "Plan marketing launch channels, product positioning, and coordinate customer support." },
          { title: "A/B Testing & Optimization", desc: "Design product feature tests, review analytics reports, and optimize layouts." },
          { title: "Product Roadmap Planning", desc: "Manage feature requests and prioritize timelines using frameworks like RICE or MoSCoW." }
        ]
      }
    ],
    trends: {
      avgSalary: 1600000,
      currency: "INR",
      currencySymbol: "₹",
      growth: 18,
      demandIndex: 88,
      keyTechs: ["Jira", "Amplitude", "Mixpanel", "Productboard", "Figma", "Slack"],
      topEmployers: ["Google", "Atlassian", "Uber", "Amazon", "Salesforce", "Zoom"]
    }
  },
  {
    id: "cybersecurity_analyst",
    title: "Cybersecurity Analyst",
    category: "Information Security & Infrastructure",
    description: "Monitors, detects, investigates, and responds to digital security threats to protect critical network infrastructures, files, and server systems.",
    skillsWeights: {
      interests: { coding: 7, design: 1, data: 7, business: 4, security: 10, writing: 4 },
      competencies: { analytical: 10, communication: 7, problemSolving: 9, teamwork: 7, math: 5 },
      academics: { computerScience: 10, designArts: 1, businessCommerce: 3, mathStats: 4 }
    },
    certifications: [
      { name: "CompTIA Security+", provider: "CompTIA", duration: "2 Months" },
      { name: "Certified Information Systems Security Professional (CISSP)", provider: "ISC2 (Advanced)", duration: "6 Months" },
      { name: "Certified Ethical Hacker (CEH)", provider: "EC-Council", duration: "3-4 Months" }
    ],
    roadmap: [
      {
        stage: "Stage 1: Networking & Systems",
        description: "Learn how internet protocols and server architectures communicate.",
        items: [
          { title: "TCP/IP & Computer Networks", desc: "Master IP addressing, subnets, DNS, routing protocols, firewalls, and proxy setups." },
          { title: "Linux Administration Essentials", desc: "Use Linux terminal commands, manage users, configure file permissions, and automate via Bash script." },
          { title: "Virtualization & Cloud Baselines", desc: "Set up local hypervisors (VirtualBox) and understand AWS EC2 virtual machines." }
        ]
      },
      {
        stage: "Stage 2: Security Foundations & Auditing",
        description: "Identify vulnerable components and implement security rules.",
        items: [
          { title: "Threat Landscapes & Vectors", desc: "Analyze common attack formats: phishing, SQL injection, XSS, DDoS, and malware types." },
          { title: "Cryptography & SSL/TLS Protocols", desc: "Differentiate symmetric vs asymmetric encryption, hashing (SHA-256), and public key infrastructure." },
          { title: "IAM & Firewall Management", desc: "Implement Identity & Access Management rules and configure firewalls (iptables, pfSense)." }
        ]
      },
      {
        stage: "Stage 3: Monitoring & Incident Response",
        description: "Detect anomalies, investigate logs, and resolve active security incidents.",
        items: [
          { title: "SIEM Systems & Log Parsing", desc: "Setup and analyze security logs in Splunk, ELK stack, or AlienVault." },
          { title: "Wireshark Network Analysis", desc: "Capture network packets, dissect protocols, and isolate data leak signatures." },
          { title: "Disaster Recovery Frameworks", desc: "Establish business continuity plans, file backup systems, and construct incident response runbooks." }
        ]
      },
      {
        stage: "Stage 4: Ethical Hacking & Hardening",
        description: "Test network defenses through penetration tests and security hardening.",
        items: [
          { title: "Penetration Testing (Kali Linux)", desc: "Conduct authorized security scans using Nmap, Metasploit, and Burp Suite." },
          { title: "System & Software Hardening", desc: "Configure secure kernel options, disable unused ports, and audit server configurations." },
          { title: "Security Compliance Audits", desc: "Align infrastructures with regulatory standards like ISO 27001, SOC2, or HIPAA." }
        ]
      }
    ],
    trends: {
      avgSalary: 850000,
      currency: "INR",
      currencySymbol: "₹",
      growth: 32,
      demandIndex: 98,
      keyTechs: ["Splunk", "Wireshark", "Kali Linux", "Nmap", "Metasploit", "Python"],
      topEmployers: ["CrowdStrike", "Palo Alto Networks", "Cisco", "IBM Security", "Lockheed Martin", "EY"]
    }
  },
  {
    id: "cloud_architect",
    title: "Cloud Solutions Architect",
    category: "Information Security & Infrastructure",
    description: "Designs, scales, and manages high-availability cloud infrastructure and orchestration strategies for enterprise application systems.",
    skillsWeights: {
      interests: { coding: 8, design: 2, data: 8, business: 6, security: 7, writing: 4 },
      competencies: { analytical: 9, communication: 8, problemSolving: 10, teamwork: 8, math: 5 },
      academics: { computerScience: 10, designArts: 1, businessCommerce: 4, mathStats: 5 }
    },
    certifications: [
      { name: "AWS Certified Solutions Architect - Associate / Professional", provider: "Amazon Web Services", duration: "3-5 Months" },
      { name: "Google Cloud Associate / Professional Cloud Architect", provider: "Google Cloud", duration: "3-4 Months" },
      { name: "Microsoft Certified: Azure Solutions Architect Expert", provider: "Microsoft Azure", duration: "4 Months" }
    ],
    roadmap: [
      {
        stage: "Stage 1: Core Networking & OS",
        description: "Build computer systems and networking fundamentals.",
        items: [
          { title: "Advanced TCP/IP & DNS", desc: "Understand HTTP/S, DNS routing, subnet allocations, and VPN topologies." },
          { title: "Linux & Bash Scripting", desc: "Master terminal commands, shell scripting, cron jobs, and SSH keys." },
          { title: "Virtualization & Hypervisors", desc: "Deploy VM instances, manage virtual disks, and allocate hardware resources." }
        ]
      },
      {
        stage: "Stage 2: Core Cloud Infrastructure",
        description: "Deploy and manage primary cloud resources on AWS, Azure, or GCP.",
        items: [
          { title: "Compute & Virtual Machines", desc: "Deploy server instances (AWS EC2), configure security groups, and manage auto-scaling clusters." },
          { title: "Cloud Storage Solutions", desc: "Configure object storage buckets (S3) and file systems (EBS) with proper permissions." },
          { title: "Virtual Private Clouds (VPC)", desc: "Build custom isolated subnets, setup internet gateways, and manage routing tables." }
        ]
      },
      {
        stage: "Stage 3: Scaling & Infrastructure as Code",
        description: "Automate infrastructure deployment and scale architectures.",
        items: [
          { title: "Terraform (IaC)", desc: "Write declarative configuration files to provision multi-cloud resources automatically." },
          { title: "Load Balancers & Caching", desc: "Configure application load balancers and Content Delivery Networks (CloudFront)." },
          { title: "Cloud Security Architecture", desc: "Configure IAM roles, KMS encryption keys, and implement security guardrails." }
        ]
      },
      {
        stage: "Stage 4: Enterprise Solutions Design",
        description: "Design fault-tolerant, disaster-resilient systems and optimize cloud spend.",
        items: [
          { title: "Disaster Recovery Systems", desc: "Configure multi-region database replication, backups, and failover architectures." },
          { title: "Microservices & Serverless", desc: "Design serverless flows with AWS Lambda, API Gateway, and database architectures (DynamoDB)." },
          { title: "Cost Optimization Auditing", desc: "Analyze resource usage and optimize instance sizes to minimize cloud expenditures." }
        ]
      }
    ],
    trends: {
      avgSalary: 1850000,
      currency: "INR",
      currencySymbol: "₹",
      growth: 26,
      demandIndex: 94,
      keyTechs: ["Terraform", "AWS", "Docker", "Kubernetes", "Linux", "Python"],
      topEmployers: ["Amazon Web Services", "Microsoft", "Google Cloud", "IBM", "Deloitte", "Capital One"]
    }
  },
  {
    id: "devops_engineer",
    title: "DevOps & Site Reliability Engineer",
    category: "Information Security & Infrastructure",
    description: "Bridges the gap between software developers and IT operations, automating build, test, and deployment workflows while ensuring high system reliability.",
    skillsWeights: {
      interests: { coding: 9, design: 1, data: 7, business: 4, security: 8, writing: 4 },
      competencies: { analytical: 9, communication: 7, problemSolving: 10, teamwork: 8, math: 5 },
      academics: { computerScience: 10, designArts: 1, businessCommerce: 3, mathStats: 4 }
    },
    certifications: [
      { name: "Certified Kubernetes Administrator (CKA)", provider: "Cloud Native Computing Foundation", duration: "3 Months" },
      { name: "HashiCorp Certified: Terraform Associate", provider: "HashiCorp", duration: "2 Months" },
      { name: "AWS Certified DevOps Engineer - Professional", provider: "Amazon Web Services", duration: "4-5 Months" }
    ],
    roadmap: [
      {
        stage: "Stage 1: Scripting & Linux Administration",
        description: "Master system utilities, configuration management, and scripting language frameworks.",
        items: [
          { title: "Bash & Python Automation", desc: "Write robust system admin scripts, parse logs, and interact with REST APIs." },
          { title: "Linux Process Management", desc: "Understand memory bounds, file descriptors, network sockets, systemd services, and log rotation." },
          { title: "Version Control (Git Branching)", desc: "Maintain source repositories, design branching models, and review pull requests." }
        ]
      },
      {
        stage: "Stage 2: CI/CD Pipelines & Containers",
        description: "Automate build and deployment packaging systems.",
        items: [
          { title: "Docker Containerization", desc: "Write Dockerfiles, build optimized images, and manage multi-container runtimes." },
          { title: "GitHub Actions / Jenkins", desc: "Build automated pipeline runners to test code and push built artifacts to image registries." },
          { title: "Artifact Registry Management", desc: "Publish and version control container images using DockerHub or AWS ECR." }
        ]
      },
      {
        stage: "Stage 3: Infrastructure Automation & Orchestration",
        description: "Deploy infrastructure via code and orchestrate containers at scale.",
        items: [
          { title: "Terraform Infrastructure Provisioning", desc: "Write modular Terraform configurations to manage server clusters and network layouts." },
          { title: "Kubernetes Cluster Management", desc: "Deploy Kubernetes pods, configure ingress controllers, persistent volumes, and write Helm charts." },
          { title: "Configuration Management (Ansible)", desc: "Write playbooks to automate package installation and configuration across multiple server nodes." }
        ]
      },
      {
        stage: "Stage 4: Monitoring & Reliability Engineering",
        description: "Set up instrumentation to track performance metrics and resolve system crashes.",
        items: [
          { title: "Prometheus & Grafana Monitoring", desc: "Scrape system metrics, configure alerting rules, and build real-time monitoring dashboards." },
          { title: "ELK / EFK Logging Stack", desc: "Deploy central log aggregation dashboards using Elasticsearch, Fluentd, and Kibana." },
          { title: "Chaos Engineering & Disaster Drills", desc: "Simulate service failure scenarios to test application resilience and self-healing systems." }
        ]
      }
    ],
    trends: {
      avgSalary: 1200000,
      currency: "INR",
      currencySymbol: "₹",
      growth: 25,
      demandIndex: 93,
      keyTechs: ["Kubernetes", "Docker", "Terraform", "GitHub Actions", "Prometheus", "Ansible"],
      topEmployers: ["Netflix", "Google", "HashiCorp", "Red Hat", "GitLab", "Atlassian"]
    }
  },
  {
    id: "blockchain_developer",
    title: "Blockchain & Web3 Developer",
    category: "Software Development",
    description: "Designs, audits, and builds decentralized protocols, consensus algorithms, and smart contracts for distributed ledger applications.",
    skillsWeights: {
      interests: { coding: 10, design: 3, data: 8, business: 6, security: 9, writing: 4 },
      competencies: { analytical: 10, communication: 7, problemSolving: 10, teamwork: 7, math: 8 },
      academics: { computerScience: 10, designArts: 1, businessCommerce: 5, mathStats: 7 }
    },
    certifications: [
      { name: "Certified Blockchain Developer (CBD)", provider: "Blockchain Council", duration: "2 Months" },
      { name: "Ethereum Smart Contract Developer Certificate", provider: "ConsenSys Academy", duration: "3 Months" },
      { name: "Certified Solidity Developer", provider: "Blockchain Council", duration: "1 Month" }
    ],
    roadmap: [
      {
        stage: "Stage 1: Cryptography & Decentralization",
        description: "Learn the foundational math and network mechanics of distributed networks.",
        items: [
          { title: "Hashing & Asymmetric Cryptography", desc: "Understand SHA-256, elliptic curve cryptography (ECDSA), and private/public key pairs." },
          { title: "Consensus Mechanisms", desc: "Differentiate Proof of Work (PoW), Proof of Stake (PoS), and Byzantine Fault Tolerance." },
          { title: "P2P Network Infrastructure", desc: "Study how nodes connect, share transaction pools, and validate new blocks." }
        ]
      },
      {
        stage: "Stage 2: Smart Contract Programming",
        description: "Write and compile business rules directly on distributed blockchains.",
        items: [
          { title: "Solidity Programming Core", desc: "Master Solidity data types, contract structures, modifiers, inheritance, and events." },
          { title: "Blockchain Developer Tooling", desc: "Configure Hardhat, Foundry, and Remix IDE workspaces to compile and test code." },
          { title: "Ethers.js / Web3.js Frameworks", desc: "Write scripts to deploy smart contracts, query transaction logs, and sign payloads." }
        ]
      },
      {
        stage: "Stage 3: Decentralized Applications (dApps)",
        description: "Build user-facing frontends that interact with distributed ledger contracts.",
        items: [
          { title: "Web3 Wallet Integrations", desc: "Connect web pages to MetaMask, WalletConnect, and handle chain switching." },
          { title: "State Synchronization", desc: "Synchronize localized state in React with asynchronous contract calls and process events." },
          { title: "IPFS Distributed Storage", desc: "Host media assets, images, and JSON metadata on decentralized storage networks." }
        ]
      },
      {
        stage: "Stage 4: Security Auditing & Advanced Web3",
        description: "Test smart contracts against common security exploits and implement optimization strategies.",
        items: [
          { title: "Security Exploit Mitigations", desc: "Secure contracts against Reentrancy, Overflow, Frontrunning, and Denial of Service vulnerabilities." },
          { title: "Solidity Gas Optimization", desc: "Write optimized assembly instructions (Yul) and design variable storage structures to minimize fees." },
          { title: "Layer-2 Scaling & Zero Knowledge", desc: "Understand Optimistic/ZK Rollups, Sidechains, and deploy contracts to Layer-2 networks." }
        ]
      }
    ],
    trends: {
      avgSalary: 1250000,
      currency: "INR",
      currencySymbol: "₹",
      growth: 19,
      demandIndex: 86,
      keyTechs: ["Solidity", "Hardhat", "Foundry", "Ethers.js", "Rust", "Web3.js"],
      topEmployers: ["ConsenSys", "Coinbase", "Chainlink", "Polygon", "Solana Foundation", "Uniswap"]
    }
  },
  {
    id: "digital_marketer",
    title: "Growth & Digital Marketer",
    category: "Design & Product Management",
    description: "Analyzes customer behavior, designs marketing campaigns, optimizes search rankings, and manages advertising budget spend to scale user bases.",
    skillsWeights: {
      interests: { coding: 2, design: 7, data: 8, business: 10, security: 1, writing: 10 },
      competencies: { analytical: 9, communication: 10, problemSolving: 8, teamwork: 8, math: 4 },
      academics: { computerScience: 2, designArts: 6, businessCommerce: 10, mathStats: 5 }
    },
    certifications: [
      { name: "Google Ads & Analytics Certifications", provider: "Google Skillshop", duration: "1 Month" },
      { name: "HubSpot Inbound Marketing Certification", provider: "HubSpot Academy", duration: "1 Month" },
      { name: "Meta Certified Digital Marketing Associate", provider: "Meta Blueprint", duration: "1-2 Months" }
    ],
    roadmap: [
      {
        stage: "Stage 1: Content Strategy & Copywriting",
        description: "Write compelling copy and organize cross-channel content distributions.",
        items: [
          { title: "Persuasive Copywriting", desc: "Draft high-converting ad copy, landing pages, and newsletters using psychological frameworks." },
          { title: "Social Media Distribution", desc: "Manage organic brand campaigns on LinkedIn, X, TikTok, and YouTube." },
          { title: "Email Marketing Automations", desc: "Design lifecycle sequences, user segmentations, and automated triggers in Mailchimp or Klaviyo." }
        ]
      },
      {
        stage: "Stage 2: SEO & Organic Growth",
        description: "Optimize web platforms to rank higher in organic search engine results pages.",
        items: [
          { title: "SEO Keyword Research", desc: "Identify high-volume keywords, evaluate search intent, and analyze competitors in Ahrefs or Semrush." },
          { title: "On-Page & Technical SEO", desc: "Optimize title tags, meta descriptions, image sizes, internal linking, and load speeds." },
          { title: "Link Building & Backlinks", desc: "Formulate outreach strategies to acquire high-authority references and links." }
        ]
      },
      {
        stage: "Stage 3: Paid Advertising & Budgets",
        description: "Run targeted PPC, Display, and Social media campaigns to capture user demand.",
        items: [
          { title: "Google Ads PPC Search", desc: "Structure search campaigns, select target match types, write ads, and monitor bidding algorithms." },
          { title: "Meta Paid Advertising", desc: "Define target demographics, upload visual creatives, build pixel tracking hooks, and run A/B copy tests." },
          { title: "Retargeting & Custom Audiences", desc: "Setup conversion tracking pixels and configure dynamic retargeting flows." }
        ]
      },
      {
        stage: "Stage 4: Data Analytics & Attribution",
        description: "Analyze campaign data to optimize budgets and calculate customer acquisition costs.",
        items: [
          { title: "Google Analytics 4 (GA4)", desc: "Build custom tracking events, isolate user referral funnels, and analyze landing page bounce rates." },
          { title: "Multi-Touch Attribution Modeling", desc: "Understand First-Touch, Last-Touch, and Linear attribution to attribute sales conversion channels." },
          { title: "LTV/CAC Metric Auditing", desc: "Calculate overall Customer Acquisition Cost, Customer Lifetime Value, and optimize ad spend ROI." }
        ]
      }
    ],
    trends: {
      avgSalary: 750000,
      currency: "INR",
      currencySymbol: "₹",
      growth: 14,
      demandIndex: 82,
      keyTechs: ["Google Analytics", "Google Ads", "Semrush", "HubSpot", "Meta Ads Manager", "Mailchimp"],
      topEmployers: ["HubSpot", "Shopify", "Salesforce", "WPP", "Publicis Groupe", "Duolingo"]
    }
  }
];

// Helper database of all distinct skills grouped by category
const SKILLS_LIST = {
  interests: [
    { key: "coding", label: "Software Programming / Coding" },
    { key: "design", label: "Visual Design & Aesthetics" },
    { key: "data", label: "Data Wrangling & Analysis" },
    { key: "business", label: "Business Operations & Strategy" },
    { key: "security", label: "System Security & Cryptography" },
    { key: "writing", label: "Writing & Content Creation" }
  ],
  competencies: [
    { key: "analytical", label: "Analytical Thinking & Research" },
    { key: "communication", label: "Communication & Public Speaking" },
    { key: "problemSolving", label: "Problem Solving & Logic" },
    { key: "teamwork", label: "Collaboration & Teamwork" },
    { key: "math", label: "Mathematics & Statistics" }
  ],
  academics: [
    { key: "computerScience", label: "Computer Science & Programming" },
    { key: "designArts", label: "Fine Arts, Media, or Product Design" },
    { key: "businessCommerce", label: "Business, Finance, or Management" },
    { key: "mathStats", label: "Advanced Mathematics or Statistics" }
  ]
};
