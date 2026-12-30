
import React from 'react';
import {
  Linkedin,
  Github,
  Mail,
  Zap,
  BrainCircuit,
  Cloud,
  Share2
} from 'lucide-react';
import { Project, Experience, Language, Translation } from './types';

export const COLORS = {
  blue: '#4285F4',
  red: '#DB4437',
  yellow: '#F4B400',
  green: '#0F9D58',
};

export const TRANSLATIONS: Record<Language, Translation> = {
  en: {
    hero_title: "Adrián Navarro",
    hero_subtitle: "Forward Deployed Engineer (FDE) · Production LLM Agents, RAG, Evals & MCP",
    hero_cta: "View My Projects",
    about_title: "About Me",
    experience_title: "Professional Path & Education",
    projects_title: "Featured Case Studies",
    tech_stack_title: "Tech Stack",
    contact_title: "Let's Connect",
    alert_error: "There was an error sending the message. Please try again or contact me directly via email.",
    alert_success: "Please fill in all the fields before sending.",
    cv_label: "Download CV",
    context_quote: "Always strive to be the dumbest person in the room.",
    about_desc_1: "As a Forward Deployed Engineer (FDE) at Minsait and former Founding Engineer at IngenIA, I embed directly with enterprise clients to take ambiguous AI initiatives from 0-to-1—shipping production LLM/agent workflows, RAG pipelines, MCP integrations, and backend APIs.",
    about_desc_2: "Graduated #1 in my class (BSc Mathematical Engineering in Data Science, UPF) and presented my thesis at ACM KDD 2024. Certified in Google Cloud (Professional Data Engineer & Gemini Enterprise Agent Development / Deployment).",
    impact_title: "Impact & Results",
    repo_btn: "Open Repository",
    case_btn: "Case Study",
    private_msg: "Private Architecture",
    paper_btn: "View Paper PDF",
    live_btn: "Live Demo",
    soon_btn: "Live Demo (Soon)",
    tech_cat_1: "Gen AI & NLP",
    tech_cat_2: "Programming & Theory",
    tech_cat_3: "Cloud & MLOps",
    tech_cat_4: "Engineering & Lifecycle",
    faq_title: "Industry Insights & FAQ",
    faq_btn_open: "View Industry Insights & FAQ",
    faq_btn_close: "Close Insights",
    faq_q1: "What makes a resilient RAG system?",
    faq_a1: "A production-grade RAG needs more than just embeddings. It requires robust retrieval strategies, evaluation via Ragas, and agentic reasoning as defined in recent LLM research.",
    faq_q2: "How to evaluate AI summarization?",
    faq_a2: "As presented in our KDD24 research, we leverage large-scale datasets and human-aligned metrics to ensure fidelity and hallucination reduction in multi-turn summarization.",
    faq_q3: "Is GCP or AWS better for AI?",
    faq_a3: "Both have strengths. GCP Vertex AI excels in developer experience, while AWS offers deep SageMaker integration. I am certified in both ecosystems.",
    faq_q4: "What does a Forward Deployed Engineer (FDE) do in AI?",
    faq_a4: "An FDE embeds directly with clients to bridge ambiguity and production: scoping workflows, building LLM agents, RAG, MCP integrations, backend APIs, and eval harnesses that automate repetitive work and deliver measurable business impact.",
    about_cards: [
      {
        title: 'Mathematical Engineer & KDD24 Research',
        subtitle: '#1 in Class · LLM Summarization',
        image: 'about_cards/KDD_photo.webp',
        color: COLORS.blue,
        icon: <Zap size={24} />
      },
      {
        title: 'Fine-Tuner & Eval Engineer',
        subtitle: 'GRPO, DeepSeek, Llama & Ragas',
        image: 'about_cards/Photo_GRPO.webp',
        color: COLORS.green,
        icon: <BrainCircuit size={24} />
      },
      {
        title: 'Forward Deployed Engineer',
        subtitle: '0-to-1 Client AI Deployments & Founding Engineer',
        image: 'about_cards/Photo_fullstack.webp',
        color: COLORS.yellow,
        icon: <Zap size={24} />
      },
      {
        title: 'Multi-Cloud AI Architect',
        subtitle: 'GCP Data Engineer · Gemini Enterprise · AWS & Azure',
        image: 'about_cards/Photo_google.webp',
        color: COLORS.red,
        icon: <Cloud size={24} />
      }
    ],
    projects: [
      {
        id: 'rag-enterprise',
        title: 'Enterprise RAG & Multi-Agent Workflows',
        description: 'Embedded with enterprise clients to architect production RAG pipelines, multi-agent workflows, MCP/tool integrations, and backend APIs across frontier (OpenAI, Anthropic, Gemini) and open-source models (DeepSeek, Llama)—automating repetitive tasks like report drafting.',
        metrics: ['🚀 80% reduction in processing latency', '🎯 Faithfulness > 0.9 & QA cut from 2 days to 30 min', '🤖 Production multi-agent & MCP tool integrations'],
        tech: ['AI AGENTS', 'MCP', 'LANGCHAIN', 'RAGAS', 'PYTHON'],
        image: 'projects/Photo_Chat.webp'
      },
      {
        id: 'finetuning-grpo',
        title: 'GRPO Reasoning Model Fine-Tuning',
        description: 'Fine-tuned a reasoning model (GRPO) specifically for complex integral resolution and mathematical reasoning tasks.',
        metrics: ['📈 94% accuracy improvement', '🧠 Reduced hallucination rate by 45%', '⚡ Optimized for low-resource inference'],
        tech: ['Reinforcement Learning', 'HuggingFace', 'Collab GPUs', 'DeepSeek'],
        image: 'projects/GRPO_photo.webp',
        repo: 'http://github.com/Adri-Data/FineTuning_GRPO',
        demo: 'https://ollama.com/ImFineThanks/Integrator-1-R1-ZERO-3B'
      },
      {
        id: 'kdd24-research',
        title: 'Summarization Research (KDD24)',
        description: 'Published and presented research on "Summarization of Large Text Volumes Using LLMs" at the prestigious KDD24 Congress.',
        metrics: [
          '🎤 Presented at KDD24',
          '🔗 Solved LLM Context Window limits',
          '📊 Evaluated on billion-token datasets'
        ],
        tech: ['Python', 'LLMs', 'Academic Research', 'NLP'],
        image: 'projects/KDD_2024_UC_Poster_Adrian_Navarro.webp',
        repo: 'https://github.com/Adri-Data/TFG_Summarization_Large_Texts',
        demo: 'https://kdd2024.kdd.org/wp-content/uploads/2024/08/15-KDD-UC-Betrian.pdf'
      },
      {
        id: 'mlops-platform',
        title: 'Multi-Cloud AI Platform Architecture',
        description: 'Architected scalable AI pipelines on AWS, Azure, and GCP using Infrastructure as Code (AWS CDK), Docker, Kubernetes, and CI/CD via GitHub Actions.',
        metrics: [
          '🛠️ 99.9% pipeline reliability',
          '🔄 Automated evals & CI/CD deployments',
          '🌐 Zero-downtime multi-cloud delivery'
        ],
        tech: ['AWS CDK', 'DOCKER', 'KUBERNETES', 'GITHUB ACTIONS', 'FASTAPI'],
        image: 'projects/cloud_photo.webp'
      }
    ],
    experiences: [
      {
        company: 'Minsait (Indra Group)',
        role: 'Forward Deployed Engineer (FDE)',
        period: 'June 2024 – Present',
        points: [
          'Progression: AI Engineer | NLP (2024–2025) → Advanced AI Engineer (2025–2026) → Forward Deployed Engineer (2026–Present).',
          'Embedded directly with Public & Private sector clients to scope ambiguous AI initiatives and deliver 3+ production deployments from 0-to-1—automating repetitive workflows such as end-to-end report drafting.',
          'Architected production LLM agent workflows, RAG pipelines (+1K docs, 90% accuracy), MCP/tool integrations, and backend APIs across OpenAI, Anthropic, Gemini, DeepSeek, and Llama with AI Guardrails.',
          'Refactored and parallelized AI orchestration pipelines (80% latency reduction) and standardized Ragas/LangSmith evals, cutting QA cycles from 2 days to 30 minutes across AWS (CDK), Azure, and GCP.'
        ],
        logo: 'logos/minsait.webp'
      },
      {
        company: 'IngenIA (Pre-launch Venture)',
        role: 'Founding Engineer & Co-Founder',
        period: 'June 2025 – Nov 2026',
        points: [
          'Built a 0-to-1 full-stack industrial AI platform (Next.js, TypeScript, React, Python, SQLite) for natural-language process modeling, discrete-event simulation (throughput, queues, WIP), and automated technical reporting (simulacion.ingenia.page).',
          'Engineered a compliant, local-first data ingestion & account-intelligence pipeline (10k+ Spanish industrial/logistics companies) with an async SQLite-WAL crawler, evidence-backed entity reconciliation, HITL approval gates, Baserow CRM sync, and Docker Compose automation.'
        ],
        logo: 'logos/ingenia.jpeg'
      },
      {
        company: 'Hiberus (Grupo Henneo)',
        role: 'Machine Learning & AI Engineer Intern',
        period: 'June 2023 – Sept 2023',
        points: [
          'Developed computer vision algorithms using Python and PyTorch for image analysis and pattern recognition.',
          'Prototyped initial LLM-based workflows and deployed AI resources on Microsoft Azure in Agile sprints.'
        ],
        logo: 'logos/hiberus.webp'
      },
      {
        company: 'Universitat Pompeu Fabra (UPF)',
        role: 'BSc in Mathematical Engineering in Data Science',
        period: '2020 – 2024',
        points: [
          'Academic Rank: #1 in class (GPA: 8.26/10, taught in English).',
          'Honors in Linear Algebra, Algorithm Design, Visual Analytics, and Project Management.',
          'Final Degree Project (9.5/10): "Summarization of Large Text Volumes Using LLMs" — published & presented at ACM KDD 2024.'
        ],
        logo: 'logos/UPF.webp',
        isEducation: true
      }
    ]
  },
  es: {
    hero_title: "Adrián Navarro",
    hero_subtitle: "Forward Deployed Engineer (FDE) · Agentes LLM en Producción, RAG, Evals y MCP",
    hero_cta: "Ver Proyectos",
    about_title: "Sobre Mí",
    experience_title: "Trayectoria Profesional y Educación",
    projects_title: "Casos de Éxito",
    tech_stack_title: "Stack Tecnológico",
    contact_title: "Contactar",
    alert_error: "Hubo un error al enviar el mensaje. Por favor, inténtalo de nuevo o contacta por email directo.",
    alert_success: "Por favor, rellena todos los campos antes de enviar.",
    cv_label: "Descargar CV",
    context_quote: "Esfuérzate siempre por ser la persona más ignorante de la sala.",
    about_desc_1: "Como Forward Deployed Engineer (FDE) en Minsait y ex-Founding Engineer en IngenIA, me integro directamente con clientes para llevar iniciativas de IA de 0 a 1: agentes LLM en producción, sistemas RAG, integraciones MCP y APIs backend.",
    about_desc_2: "Graduado n.º 1 de mi promoción en Ingeniería Matemática en Ciencia de Datos (UPF) y ponente en ACM KDD 2024. Certificado en Google Cloud (Professional Data Engineer y Gemini Enterprise Agent Development / Deployment).",
    impact_title: "Impacto y Resultados",
    repo_btn: "Ver Repositorio",
    case_btn: "Ver Proyecto",
    private_msg: "Arquitectura Privada",
    paper_btn: "Ver Paper PDF",
    live_btn: "Demo en Vivo",
    soon_btn: "Demo en Vivo (Pronto)",
    tech_cat_1: "Gen AI y NLP",
    tech_cat_2: "Programación y Teoría",
    tech_cat_3: "Cloud y MLOps",
    tech_cat_4: "Ingeniería y Ciclo de Vida",
    faq_title: "Industry Insights y FAQ",
    faq_btn_open: "Ver Industry Insights y FAQ",
    faq_btn_close: "Cerrar Insights",
    faq_q1: "¿Qué hace que un sistema RAG sea resiliente?",
    faq_a1: "Un RAG de grado de producción necesita más que solo embeddings. Requiere estrategias de recuperación robustas, evaluación mediante Ragas y razonamiento agentístico como se define en la investigación reciente sobre LLMs.",
    faq_q2: "¿Cómo evaluar el resumen por IA?",
    faq_a2: "Como se presentó en nuestra investigación de KDD24, aprovechamos conjuntos de datos a gran escala y métricas alineadas con humanos para garantizar la fidelidad y la reducción de alucinaciones en el resumen multi-turno.",
    faq_q3: "¿Es mejor GCP o AWS para la IA?",
    faq_a3: "Ambos tienen puntos fuertes. GCP Vertex AI destaca en la experiencia del desarrollador, mientras que AWS ofrece una integración profunda con SageMaker. Estoy certificado en ambos ecosistemas.",
    faq_q4: "¿Qué hace un Forward Deployed Engineer (FDE) en IA?",
    faq_a4: "Un FDE se integra directamente con clientes para conectar la ambigüedad del negocio con producción: definiendo flujos, construyendo agentes LLM, RAG, integraciones MCP, APIs backend y evaluaciones que automatizan tareas repetitivas.",
    about_cards: [
      {
        title: 'Ingeniero Matemático e Investigador KDD24',
        subtitle: '#1 de Promoción · Resumen con LLMs',
        image: 'about_cards/KDD_photo.webp',
        color: COLORS.blue,
        icon: <Zap size={24} />
      },
      {
        title: 'Fine-Tuning y Evaluación LLM',
        subtitle: 'GRPO, DeepSeek, Llama y Ragas',
        image: 'about_cards/Photo_GRPO.webp',
        color: COLORS.green,
        icon: <BrainCircuit size={24} />
      },
      {
        title: 'Forward Deployed Engineer',
        subtitle: 'Despliegues 0-to-1 en Cliente y Ex-Founding Engineer',
        image: 'about_cards/Photo_fullstack.webp',
        color: COLORS.yellow,
        icon: <Zap size={24} />
      },
      {
        title: 'Arquitecto IA Multi-Cloud',
        subtitle: 'GCP Data Engineer · Gemini Enterprise · AWS y Azure',
        image: 'about_cards/Photo_google.webp',
        color: COLORS.red,
        icon: <Cloud size={24} />
      }
    ],
    projects: [
      {
        id: 'rag-enterprise',
        title: 'Sistemas RAG y Agentes Empresariales',
        description: 'Integrado con clientes corporativos para diseñar y desplegar sistemas RAG, flujos multi-agente, integraciones MCP y APIs backend con modelos frontera (OpenAI, Anthropic, Gemini) y open-source (DeepSeek, Llama), automatizando tareas repetitivas como borradores de informes.',
        metrics: ['🚀 Reducción del 80% en latencia', '🎯 Fidelidad > 0.9 y QA de 2 días a 30 min', '🤖 Flujos multi-agente e integraciones MCP'],
        tech: ['AI AGENTS', 'MCP', 'LANGCHAIN', 'RAGAS', 'PYTHON'],
        image: 'projects/Photo_Chat.webp'
      },
      {
        id: 'finetuning-grpo',
        title: 'Fine-Tuning de Modelo GRPO',
        description: 'Fine-tuning de un modelo de razonamiento (GRPO) específicamente para resolución de integrales complejas y tareas matemáticas.',
        metrics: ['📈 94% de mejora en precisión', '🧠 Reducción del 45% en alucinaciones', '⚡ Optimizado para inferencia en bajos recursos'],
        tech: ['Reinforcement Learning', 'HuggingFace', 'Collab GPUs', 'DeepSeek'],
        image: 'projects/GRPO_photo.webp',
        repo: 'http://github.com/Adri-Data/FineTuning_GRPO',
        demo: 'https://ollama.com/ImFineThanks/Integrator-1-R1-ZERO-3B'
      },
      {
        id: 'kdd24-research',
        title: 'Investigación en Resumen (KDD24)',
        description: 'Presentación de la investigación "Resumen de grandes volúmenes de texto usando LLMs" en el prestigioso congreso KDD24.',
        metrics: [
          '🎤 Presentado en KDD24',
          '🔗 Solución a límites de ventana de contexto',
          '📊 Evaluado en datasets de miles de millones de tokens'
        ],
        tech: ['Python', 'LLMs', 'Academic Research', 'NLP'],
        image: 'projects/KDD_2024_UC_Poster_Adrian_Navarro.webp',
        repo: 'https://github.com/Adri-Data/TFG_Summarization_Large_Texts',
        demo: 'https://kdd2024.kdd.org/wp-content/uploads/2024/08/15-KDD-UC-Betrian.pdf'
      },
      {
        id: 'mlops-platform',
        title: 'Arquitectura IA Multi-Cloud',
        description: 'Arquitectura de pipelines de IA escalables en AWS, Azure y GCP usando Infrastructure as Code (AWS CDK), Docker, Kubernetes y CI/CD con GitHub Actions.',
        metrics: [
          '🛠️ 99.9% de fiabilidad en pipelines',
          '🔄 Evaluaciones y despliegues CI/CD automatizados',
          '🌐 Entregas multi-cloud sin tiempo de inactividad'
        ],
        tech: ['AWS CDK', 'DOCKER', 'KUBERNETES', 'GITHUB ACTIONS', 'FASTAPI'],
        image: 'projects/cloud_photo.webp'
      }
    ],
    experiences: [
      {
        company: 'Minsait (Indra Group)',
        role: 'Forward Deployed Engineer (FDE)',
        period: 'Junio 2024 – Actualidad',
        points: [
          'Progresión: AI Engineer | NLP (2024–2025) → Advanced AI Engineer (2025–2026) → Forward Deployed Engineer (2026–Actualidad).',
          'Integración directa con clientes del sector Público y Privado para llevar más de 3 iniciativas de IA de 0 a 1 en producción, automatizando tareas operativas repetitivas como la generación de borradores de informes.',
          'Arquitectura de agentes LLM, sistemas RAG (+1K docs, 90% precisión), integraciones MCP/herramientas y APIs backend con OpenAI, Anthropic, Gemini, DeepSeek y Llama con AI Guardrails.',
          'Refactorización y paralelización de pipelines (-80% latencia) y estandarización de evaluaciones con Ragas y LangSmith (QA de 2 días a 30 min) sobre AWS (CDK), Azure y GCP.'
        ],
        logo: 'logos/minsait.webp'
      },
      {
        company: 'IngenIA (Venture Pre-lanzamiento)',
        role: 'Founding Engineer & Cofundador',
        period: 'Junio 2025 – Nov 2026',
        points: [
          'Desarrollo full-stack 0-to-1 (Next.js, TypeScript, React, Python, SQLite) para modelado de procesos industriales por lenguaje natural, simulación de eventos discretos e informes técnicos automáticos (simulacion.ingenia.page).',
          'Ingeniería de un pipeline local-first de ingesta y enriquecimiento (+10.000 empresas industriales/logísticas españolas) con crawler asíncrono SQLite-WAL, reconciliación basada en evidencias, revisión humana (HITL), Baserow CRM y Docker Compose.'
        ],
        logo: 'logos/ingenia.jpeg'
      },
      {
        company: 'Hiberus (Grupo Henneo)',
        role: 'Machine Learning & AI Engineer Intern',
        period: 'Junio 2023 – Sept 2023',
        points: [
          'Desarrollo de algoritmos de visión por computador con Python y PyTorch para análisis de imágenes y reconocimiento de patrones.',
          'Prototipado de flujos basados en LLM y despliegue de recursos en Microsoft Azure en sprints Agile.'
        ],
        logo: 'logos/hiberus.webp'
      },
      {
        company: 'Universitat Pompeu Fabra (UPF)',
        role: 'Grado en Ingeniería Matemática en Ciencia de Datos',
        period: '2020 – 2024',
        points: [
          'Rango Académico: #1 de la promoción (Nota media: 8.26/10, impartido en inglés).',
          'Matrículas de honor en Álgebra Lineal, Diseño de Algoritmos, Visual Analytics y Gestión de Proyectos.',
          'TFG (9.5/10): "Summarization of Large Text Volumes Using LLMs" — publicado y presentado en ACM KDD 2024.'
        ],
        logo: 'logos/UPF.webp',
        isEducation: true
      }
    ]
  }
};

export const SOCIAL_LINKS = [
  { icon: <Linkedin size={20} />, url: "https://linkedin.com/in/adrian-ai-datascience", label: "LinkedIn" },
  { icon: <Github size={20} />, url: "https://github.com/Adri-Data", label: "GitHub" },
  { icon: <Mail size={20} />, url: "mailto:Dlearning43@gmail.com", label: "Email" },
  { icon: <Share2 size={20} />, url: "#share", label: "Share Profile" }
];
