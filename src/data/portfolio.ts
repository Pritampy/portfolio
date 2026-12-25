export interface Project {
  slug: string;
  title: string;
  shortDescription: string;
  role: string;
  year: string;
  tags: string[];
  featuredPattern: "sunburst" | "grid" | "waves";
  image: string;
  heroSummary: string;
  challenge: string;
  solution: string;
  resultsHeadline: string;
  resultsDescription: string;
  metrics: { label: string; value: string }[];
  architectureNote: {
    highlight: string;
    detail: string;
  };
  liveUrl?: string;
  repoUrl?: string;
}

export interface HighlightItem {
  tag: string;
  headlineBefore: string;
  highlight: string;
  headlineAfter: string;
  title: string;
  subtitle: string;
  initials: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: string[];
  code?: {
    language: string;
    snippet: string;
  };
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  readTime: string;
  sections: BlogSection[];
}

export const siteConfig = {
  name: "Pritam Singh",
  wordmark: "pritamsingh.dev",
  initials: "PS",
  role: "Software Development Engineer (Backend & Applied AI)",
  heroHeadline: "Backend & Applied AI\nfor production scale",
  heroBio:
    "Software Development Engineer at CarePlix Healthcare (CareNow). I build real-time biometric liveness engines, speech AI, and FHIR/ABHA clinical infrastructure with Python, FastAPI, PyTorch, and AWS.",
  aboutHeadline: "Production AI, backend systems & applied research",
  aboutParagraphs: [
    "I'm a BCA graduate from MAKAUT (EIILM Kolkata) with a 8.97/10.0 CGPA (First Class distinction; 9.46 and 9.62 in my final two semesters) and over three years of experience building production AI and backend systems at CarePlix Healthcare (CareNow Healthcare Pvt. Ltd.) since March 2023.",
    "At CarePlix, I built the LipGuard audio-visual liveness engine (SyncNet v2 + ArcFace within 0.6s), a multi-stage EfficientNet deepfake cascade via ONNX Runtime, a 15-language clinical voice agent, sub-second offline Kokoro TTS, and FHIR/ABHA serverless APIs. Outside work, I deliver freelance hardware-integrated platforms (ZKTeco/Secureye) and am preparing for an Autumn 2027 MSc in Computer Science in Europe.",
  ],
  contact: {
    responseNote:
      "Open to backend & applied AI engineering roles, freelance systems delivery, and research collaborations. Reach out directly and I'll respond promptly.",
    phone: "+91 7596979596",
    email: "pritamsingh07102001@gmail.com",
    location: "Halisahar, West Bengal 743135, India",
  },
  socials: {
    github: "https://github.com/pritampy",
    linkedin: "https://linkedin.com/in/pritampy",
    x: "https://x.com",
  },
  copyrightYear: "2026",
};

export const projects: Project[] = [
  {
    slug: "wound-seg-edge",
    title: "wound-seg-edge",
    shortDescription:
      "Real-time wound segmentation & tissue proxy analysis using YOLO11n-seg (0.940 mAP@50), ONNX Runtime (95.5 ms CPU), and 3.3 MB INT8 LiteRT/TFLite.",
    role: "Applied AI & Edge Deployment",
    year: "2026",
    tags: [
      "Python",
      "PyTorch",
      "YOLO11n-seg",
      "ONNX Runtime",
      "LiteRT/TFLite",
      "OpenCV",
    ],
    featuredPattern: "sunburst",
    image: "/images/project-wound-seg.jpg",
    heroSummary:
      "Fine-tuned YOLO11n-seg on 2,760 clinical wound image-mask pairs (Medetec, FUSeg, WSNet) and packaged pre-trained ONNX (laptop) and 3.3 MB INT8 LiteRT/TFLite (mobile) models with a zero-dependency live camera web UI.",
    challenge:
      "Running instance segmentation on consumer laptops and mobile devices requires balancing clinical mask accuracy against tight model size and CPU inference latency without GPU hardware.",
    solution:
      "Fine-tuned YOLO11n-seg on 2,760 image-mask pairs, exported simplified ONNX weights for 95.5 ms CPU inference, quantized to INT8 LiteRT/TFLite (3.3 MB, 3.4× smaller than FP32), and built a zero-dependency ThreadingHTTPServer web UI with HSV/CIE-LAB tissue proxy analysis (granulation, slough, necrosis).",
    resultsHeadline: "0.940 Mask mAP@50 & 3.3 MB INT8 mobile model",
    resultsDescription:
      "Evaluated on 552 validation images (644 wound instances), reaching 0.914 precision, 0.874 recall, 0.940 mAP@50, and 0.680 mAP@50-95 with 95.5 ms CPU inference via ONNX Runtime.",
    metrics: [
      { label: "Mask mAP@50", value: "0.940" },
      { label: "INT8 Mobile", value: "3.3 MB" },
      { label: "ONNX CPU", value: "95.5 ms" },
    ],
    architectureNote: {
      highlight: "YOLO11n-seg → ONNX (11.1 MB) & INT8 LiteRT (3.3 MB)",
      detail:
        "Combines real-time instance segmentation with HSV + CIE-LAB color analysis inside the predicted mask for granulation, slough, and necrosis proxy estimates. Research/prototyping only.",
    },
    repoUrl: "https://github.com/Pritampy/wound-seg-edge",
  },
  {
    slug: "lipguard-deepfake-cascade",
    title: "LipGuard & Anti-Spoofing Cascade",
    shortDescription:
      "Real-time audio-visual liveness check (0.6s) with SyncNet v2 & ArcFace, plus an EfficientNet-B0/B2 ONNX deepfake cascade.",
    role: "SDE (Backend & Applied AI) · CarePlix",
    year: "2023–Present",
    tags: [
      "Python",
      "PyTorch",
      "ONNX Runtime",
      "SyncNet v2",
      "ArcFace",
      "OpenCV",
      "MediaPipe",
    ],
    featuredPattern: "sunburst",
    image: "/images/project-lipguard.jpg",
    heroSummary:
      "Engineered CarePlix's real-time biometric liveness and deepfake detection pipeline to block pre-recorded audio, silent-mimic spoofs, and face-swapped clinical video.",
    challenge:
      "Remote health screening and verification calls are vulnerable to replay attacks, silent lip-mimic spoofs, and AI face swaps—requiring sub-second verification without GPU bottlenecks.",
    solution:
      "Combined SyncNet v2, ArcFace face embeddings, and 3D facial landmarks in LipGuard to match lip movement with speech within 0.6 seconds, backed by a multi-stage EfficientNet-B0/B2 ensemble in ONNX Runtime using EAR and landmark signals trained on FaceForensics++ and DFDC.",
    resultsHeadline: "Sub-second liveness & multi-stage deepfake defense",
    resultsDescription:
      "Deployed in production to separate authentic clinical video from face-swapped and replayed media across live verification workflows.",
    metrics: [
      { label: "Liveness Match", value: "≤0.6s" },
      { label: "Inference", value: "ONNX" },
      { label: "Datasets", value: "FF++ / DFDC" },
    ],
    architectureNote: {
      highlight: "SyncNet v2 + ArcFace + EfficientNet-B0/B2",
      detail:
        "Pairs audio-visual lip synchronization with quality checks, Eye-Aspect-Ratio (EAR) signals, and ONNX Runtime acceleration.",
    },
  },
  {
    slug: "fitness-point-biometric",
    title: "Fitness Point / E-One Biometric",
    shortDescription:
      "Commercial gym management & billing platform with online payments connected to Secureye and ZKTeco fingerprint & card readers.",
    role: "Independent Systems & Full-Stack Engineer",
    year: "2024–Present",
    tags: ["Python", "REST APIs", "Secureye", "ZKTeco", "Cloud Billing"],
    featuredPattern: "grid",
    image: "/images/project-biometric.jpg",
    heroSummary:
      "Built and deployed a commercial hardware-integrated gym management and online billing platform connecting cloud memberships directly to entrance biometric hardware.",
    challenge:
      "Manual membership tracking and disconnected turnstile hardware caused unauthorized access and billing reconciliation delays at busy gym entrances.",
    solution:
      "Integrated online payment and subscription workflows in the cloud directly with Secureye and ZKTeco fingerprint and RFID card readers at the physical entrance.",
    resultsHeadline: "Live cloud-to-hardware access automation",
    resultsDescription:
      "Delivered end-to-end commercial deployment in West Bengal, synchronizing active memberships and billing states automatically with entrance readers.",
    metrics: [
      { label: "Hardware", value: "ZKTeco" },
      { label: "Readers", value: "Secureye" },
      { label: "Status", value: "Live Site" },
    ],
    architectureNote: {
      highlight: "Cloud Billing ↔ Secureye & ZKTeco",
      detail:
        "Bridges online payment state with physical entrance fingerprint and card access control in real time.",
    },
    liveUrl: "https://fitness-points.netlify.app/",
  },
  {
    slug: "brain-tumor-detection",
    title: "Brain Tumor Detection (MRI + Radiomics)",
    shortDescription:
      "Published final-year MRI classifier combining VGG19 deep learning with texture, shape & intensity radiomics (92–95% accuracy).",
    role: "Final Year Research Project · EIILM Kolkata",
    year: "2023",
    tags: ["Python", "TensorFlow/Keras", "VGG19", "OpenCV", "Flask", "Radiomics"],
    featuredPattern: "waves",
    image: "/images/project-mri.jpg",
    heroSummary:
      "Automated classifier for benign and malignant brain tumors from MRI scans combining a VGG19 CNN with radiomics-inspired feature extraction and a Flask inference API.",
    challenge:
      "Low-contrast and artifact-affected MRI scans often degrade pure CNN accuracy, while heavy architectures create deployment overhead for clinical workflows.",
    solution:
      "Applied denoising, skull-stripping, intensity normalization, and augmentation; benchmarked VGG19 against ResNet50 and MobileNetV2; fused texture, shape, and intensity radiomics features; and built a real-time Flask inference service.",
    resultsHeadline: "92–95% accuracy & published research",
    resultsDescription:
      "Achieved 92–95% accuracy across independent test sets and published the findings in the university's annual research magazine (Innovation Section).",
    metrics: [
      { label: "Test Accuracy", value: "92–95%" },
      { label: "Backbone", value: "VGG19" },
      { label: "Publication", value: "Innovation" },
    ],
    architectureNote: {
      highlight: "VGG19 CNN + Radiomics + Flask",
      detail:
        "Selected VGG19 for the best accuracy-to-complexity trade-off and reinforced robustness on noisy scans with radiomics features.",
    },
  },
  {
    slug: "clinical-voice-fhir-abha",
    title: "15-Language Voice Agent, Kokoro TTS & FHIR/ABHA",
    shortDescription:
      "Multilingual MER voice agent, sub-second offline Kokoro TTS, and FHIR/ABHA serverless APIs with Redis & AWS.",
    role: "SDE (Backend & Applied AI) · CarePlix",
    year: "2023–Present",
    tags: ["FastAPI", "Kokoro TTS", "GPT-4o-mini", "ElevenLabs", "FHIR", "ABHA", "Redis", "AWS"],
    featuredPattern: "grid",
    image: "/images/project-lipguard.jpg",
    heroSummary:
      "Built a 15-language medical examination report (MER) voice agent, local sub-second Kokoro TTS streaming, and FHIR-compliant ABHA backend orchestration.",
    challenge:
      "Cloud TTS latency and single-language workflows slowed clinical interviews, while national health ID integration demanded strict FHIR compliance, encryption, and auditability.",
    solution:
      "Built a 15-language MER agent using FastAPI, GPT-4o-mini, and ElevenLabs with follow-up questioning and second-speaker detection; replaced cloud TTS with local Kokoro TTS streaming word-by-word captions under 1s; and implemented REST/WebSocket FHIR & ABHA APIs with Redis caching and AWS.",
    resultsHeadline: "Sub-second offline speech & national health interoperability",
    resultsDescription:
      "Enabled large healthcare deployments with encrypted sessions, audit logs, and low-latency multilingual clinical voice automation.",
    metrics: [
      { label: "Languages", value: "15" },
      { label: "Local TTS", value: "<1s" },
      { label: "Standard", value: "FHIR / ABHA" },
    ],
    architectureNote: {
      highlight: "FastAPI + Kokoro TTS + FHIR/ABHA",
      detail:
        "Combines local neural speech synthesis and speaker-aware clinical interviewing with Redis-cached AWS serverless orchestration.",
    },
  },
  {
    slug: "localit-hyperlocal-commerce",
    title: "LocalIt, NutriScale & GestureAudio",
    shortDescription:
      "Hyperlocal multi-vendor commerce engine (React/Python/MySQL), Redis-cached nutrition API on AWS, and real-time CPU hand-gesture audio control.",
    role: "Open-Source & Personal Projects",
    year: "2023–2025",
    tags: ["React", "Python", "MySQL", "AWS", "Redis", "OpenCV", "MediaPipe"],
    featuredPattern: "waves",
    image: "/images/project-biometric.jpg",
    heroSummary:
      "Three focused engineering builds spanning hyperlocal multi-vendor commerce (LocalIt), nutrition estimation APIs (NutriScale), and 21-point CPU hand tracking (GestureAudio).",
    challenge:
      "Exploring practical systems problems across multi-vendor inventory REST APIs, low-latency health nutrition lookups, and real-time computer vision without GPU hardware.",
    solution:
      "Built LocalIt with React, Python, and MySQL for multi-seller local shopping; NutriScale on Python, AWS, and Redis for portion-adjusted nutrient estimation; and GestureAudio with OpenCV, MediaPipe, and Pycaw tracking 21 hand landmarks on CPU with shake smoothing.",
    resultsHeadline: "Full-stack, cloud API & CPU vision builds",
    resultsDescription:
      "Demonstrates breadth across relational multi-vendor backends, Redis-cached cloud APIs, and real-time computer vision.",
    metrics: [
      { label: "LocalIt", value: "Multi-Vendor" },
      { label: "NutriScale", value: "Redis + AWS" },
      { label: "GestureAudio", value: "21-Pt CPU" },
    ],
    architectureNote: {
      highlight: "Python + React + MediaPipe + AWS",
      detail:
        "Each project targets a concrete latency or usability constraint—live stock discovery, repeat-query caching, and GPU-free landmark smoothing.",
    },
    repoUrl: "https://github.com/pritampy",
  },
];

export const highlights: HighlightItem[] = [
  {
    tag: "EXPERIENCE",
    headlineBefore: "Software Development Engineer at ",
    highlight: "CarePlix Healthcare (Mar 2023 – Present)",
    headlineAfter:
      ", building LipGuard (0.6s liveness), EfficientNet ONNX deepfake cascades, a 15-language MER voice agent, sub-second Kokoro TTS, and FHIR/ABHA AWS APIs.",
    title: "CarePlix Healthcare (CareNow Pvt. Ltd.)",
    subtitle: "Kolkata · Python, PyTorch, FastAPI, ONNX, PostgreSQL, Redis, AWS",
    initials: "CP",
  },
  {
    tag: "EDUCATION",
    headlineBefore: "BCA from MAKAUT (EIILM Kolkata) with ",
    highlight: "CGPA 8.97/10.0 (82.2%)",
    headlineAfter:
      ", graduating with First Class distinction (9.46 & 9.62 in final two semesters) and targeting an Autumn 2027 MSc in CS in Europe.",
    title: "MAKAUT (EIILM Kolkata) → MSc CS 2027",
    subtitle: "English, Hindi, Bengali, Bhojpuri · Published MRI Research",
    initials: "MK",
  },
];

export const faqs: FaqItem[] = [
  {
    question: "What is your core technical stack?",
    answer:
      "Python, PyTorch, FastAPI, Django, Flask, OpenCV, MediaPipe, ONNX Runtime, SyncNet v2, Faster-Whisper, Kokoro TTS, PostgreSQL, MySQL, Redis, Docker, and AWS (Lambda, S3, SQS, SES, CloudWatch, Rekognition).",
  },
  {
    question: "What AI & biometric systems have you built in production?",
    answer:
      "At CarePlix, I built the LipGuard audio-visual liveness engine (0.6s match using SyncNet v2 & ArcFace), an EfficientNet-B0/B2 ONNX deepfake cascade, a 15-language MER voice agent, and sub-second local Kokoro TTS.",
  },
  {
    question: "Do you have experience with healthcare standards & compliance?",
    answer:
      "Yes—I build REST and WebSocket APIs following the HL7 FHIR standard integrated with India's ABHA health ID system, complete with encrypted sessions, audit logs, and Redis caching.",
  },
  {
    question: "What freelance or hardware-integrated work have you shipped?",
    answer:
      "I built and deployed the Fitness Point / E-One Biometric Access Platform, connecting cloud membership billing and online payments directly to Secureye and ZKTeco fingerprint and card readers.",
  },
  {
    question: "What is your academic background?",
    answer:
      "I graduated with a BCA from MAKAUT (EIILM Kolkata) with an 8.97/10.0 CGPA (First Class distinction; 9.46 and 9.62 in the final two semesters).",
  },
  {
    question: "How can we get in touch?",
    answer:
      "Email me at pritamsingh07102001@gmail.com, call +91 7596979596, or connect via GitHub and LinkedIn (@pritampy).",
  },
];

export const blogPosts: BlogPost[] = [
  {
    slug: "lipguard-audio-visual-liveness-under-600ms",
    title: "LipGuard: Audio-Visual Liveness Matching Within 0.6 Seconds",
    excerpt:
      "Combining SyncNet v2, ArcFace embeddings, and 3D facial landmarks to block silent-mimic and pre-recorded spoofs.",
    date: "Dec 18, 2026",
    category: "Applied AI",
    readTime: "5 min read",
    sections: [
      {
        id: "the-spoof-problem",
        heading: "Why Passive Video Isn't Enough",
        paragraphs: [
          "In remote verification, attackers often pair pre-recorded audio with silent lip movement or replay static clips. Checking frame quality alone misses audio-visual desynchronization.",
          "LipGuard aligns 3D facial landmarks and SyncNet v2 lip-sync embeddings against the incoming audio stream while verifying identity consistency with ArcFace—completing the check within 0.6 seconds.",
        ],
      },
      {
        id: "onnx-cascade",
        heading: "Multi-Stage ONNX Deepfake Cascade",
        paragraphs: [
          "Before and alongside liveness, an EfficientNet-B0/B2 ensemble running on ONNX Runtime evaluates facial landmarks and Eye-Aspect-Ratio (EAR) signals trained on FaceForensics++ and DFDC.",
        ],
      },
    ],
  },
  {
    slug: "sub-second-offline-tts-with-kokoro",
    title: "Sub-Second Offline Neural TTS with Kokoro and Word Captions",
    excerpt:
      "Replacing cloud TTS round-trips with a local Kokoro TTS streaming service and synchronized word-by-word captions.",
    date: "Dec 04, 2026",
    category: "Speech Systems",
    readTime: "4 min read",
    sections: [
      {
        id: "local-streaming",
        heading: "Eliminating Cloud Round-Trip Delay",
        paragraphs: [
          "For interactive clinical voice agents, waiting on external TTS APIs adds noticeable conversational lag and recurring per-character cost.",
          "Running Kokoro TTS locally lets us stream clear audio with under a second of delay while emitting word-level timing for live on-screen captions.",
        ],
      },
    ],
  },
  {
    slug: "fhir-abha-serverless-orchestration",
    title: "FHIR & ABHA Interoperability with FastAPI, Redis, and AWS",
    excerpt:
      "Designing encrypted REST and WebSocket clinical APIs with audit logging, Redis caching, and AWS serverless orchestration.",
    date: "Nov 19, 2026",
    category: "Backend & Cloud",
    readTime: "4 min read",
    sections: [
      {
        id: "standards-and-scale",
        heading: "Clinical Standards Meet Serverless Scale",
        paragraphs: [
          "Integrating with India's ABHA health ID ecosystem requires strict adherence to HL7 FHIR schemas, encrypted sessions, and tamper-evident audit logs.",
          "Pairing FastAPI REST/WebSocket endpoints with Redis caching and AWS (Lambda, SQS, S3) keeps deployments responsive under load.",
        ],
      },
    ],
  },
  {
    slug: "mri-brain-tumor-vgg19-radiomics",
    title: "Combining VGG19 and Radiomics for MRI Brain Tumor Classification",
    excerpt:
      "How texture, shape, and intensity radiomics improved robustness on noisy MRI scans (92–95% test accuracy).",
    date: "Oct 28, 2026",
    category: "Research",
    readTime: "5 min read",
    sections: [
      {
        id: "hybrid-features",
        heading: "Why Radiomics + CNN",
        paragraphs: [
          "After preprocessing with denoising, skull-stripping, and intensity normalization, we benchmarked VGG19, ResNet50, and MobileNetV2—finding VGG19 offered the best accuracy-to-complexity trade-off for clinical deployment.",
          "Adding texture, shape, and intensity radiomics features boosted resilience on low-contrast and artifact-affected scans, reaching 92–95% accuracy across independent test sets.",
        ],
      },
    ],
  },
];
