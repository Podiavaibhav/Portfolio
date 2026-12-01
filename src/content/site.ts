import type { z } from "zod";
import { projectDetails } from "./details.ts";
import { siteSchema } from "./schema.ts";
import { skills } from "./skills.ts";

const content: z.input<typeof siteSchema> = {
  name: "Vaibhav Deep Singh",
  location: "Jhansi, Uttar Pradesh, India",
  email: "podiavaibhav@gmail.com",
  status: "OPEN TO SOFTWARE / ENGINEERING OPPORTUNITIES",
  links: {
    github: "https://github.com/podiavaibhav",
    linkedin: "https://www.linkedin.com/in/podiavaibhav",
    twitter: "https://x.com/vaibhavpodia",
    discord: "https://discord.com/users/1268132178349391974",
    instagram: "https://www.instagram.com/re_vaibhav/",
  },
  photo: {
    src: "/profile/vaibhav.jpg",
    alt: "Portrait of Vaibhav Deep Singh",
  },
  resumeUrl:
    "https://drive.google.com/file/d/1tB6bCRZWKxvdvdMKFSiZmIOTIvfLRX_S/view?usp=sharing",
  hero: {
    roleLine: "SOFTWARE / RESEARCH / ENGINEERING",
    headline:
      "I turn ideas and complex problems into practical systems, then build, test, and improve them.",
    intro:
      "Computer Science undergraduate at BIET Jhansi (2023–2027), with research and engineering experience at IIT Roorkee, IIT Bhubaneswar, and IISc Bangalore.",
  },
  education: {
    degree: "Bachelor of Technology, Computer Science and Engineering",
    school: "Bundelkhand Institute of Engineering and Technology, Jhansi, UP",
    years: "2023 to 2027",
    cgpa: "7.0 (ongoing)",
  },
  projects: [
    {
      slug: "vantage-adnet",
      title: "Vantage",
      domain: "Full-stack",
      stack: [
        "C#",
        ".NET 10",
        "ASP.NET Core",
        "Vue 3",
        "TypeScript",
        "SQL Server",
        "RabbitMQ",
        "Docker",
        "ELK",
      ],
      featured: true,
      blurb:
        "A production-grade, multi-tenant advertising campaign management and analytics platform: row-level security, real-time event ingestion, three attribution models, and an AI assistant on Qwen, running as one Docker Compose stack.",
      bullets: [
        "Built a .NET 10 and ASP.NET Core API on SQL Server with EF Core, JWT role-based access and database-level row-level security, plus a full campaign lifecycle from draft to archived with optimistic concurrency.",
        "Streamed impressions, clicks and conversions through RabbitMQ into an idempotent background worker with retries and dead-letter handling, deduplicating 100K load-tested events with zero duplicates.",
        "Shipped a Vue 3 dashboard with ECharts trends and parallel prefetching on login, a FastAPI attribution service with three models, an Ask Vantage assistant on Qwen via Groq, and 122+ tests across backend, attribution, frontend and E2E suites.",
      ],
      stats: [
        {
          value: "122+",
          label: "automated tests across backend, attribution, frontend and E2E suites",
          note: "109 backend, 13 attribution, 18 frontend",
        },
        {
          value: "100K",
          label: "events load-tested through the queue with zero duplicates",
          note: "k6 run against the full stack",
        },
      ],
      mapResults: null,
      detail: projectDetails["vantage-adnet"],
      links: {
        repo: "https://github.com/Podiavaibhav/ADNET",
        live: "https://vantage-five-beta-43.vercel.app",
      },
    },
    {
      slug: "annotation-qa",
      title: "Annotation QA and Automated Dataset Cleaning",
      domain: "Computer Vision",
      stack: ["Python", "PyTorch", "YOLOv8"],
      featured: true,
      blurb:
        "Finds wrong bounding boxes in an object-detection dataset and repairs them, then measures how much model accuracy the repair wins back.",
      bullets: [
        "Built an annotation-audit pipeline with synthetic noise injection, out-of-fold detection and YOLOv8-based cleaning.",
        "Benchmarked YOLOv8n over 3 seeds, recovering 53.6% of the mAP50 loss from synthetic noise.",
        "Reached 71.8-82.9% detection recall across missing labels, class flips, localization errors and duplicates.",
      ],
      stats: [
        {
          value: "53.6%",
          label: "of the mAP50 loss from synthetic annotation noise recovered",
          note: "YOLOv8n, 3 training seeds",
        },
        {
          value: "71.8-82.9%",
          label:
            "detection recall across missing labels, class flips, localization errors and duplicates",
          note: "scored against the injected noise",
        },
      ],
      mapResults: null,
      detail: projectDetails["annotation-qa"],
      links: {
        repo: "https://github.com/podiavaibhav/annotation-qa-yolo",
        live: null,
      },
    },
    {
      slug: "ecommerce-warehouse",
      title: "E-commerce Analytics Warehouse",
      domain: "Data Engineering",
      stack: ["PostgreSQL", "Python", "SQL"],
      featured: true,
      blurb:
        "A star-schema PostgreSQL warehouse with analytical SQL, and a benchmark of what indexes and materialized views do to query time.",
      bullets: [
        "Built a star-schema warehouse with 445K+ sales records and 60K customers, loaded with Python and psycopg2.",
        "Wrote CTE and window-function analytics for cohort retention, RFM segments, revenue trends and moving-average anomalies.",
        "Added B-tree and composite indexes plus materialized views, reaching up to 186.8x query speedup.",
      ],
      stats: [
        {
          value: "186.8x",
          label: "query speedup, up to",
          note: "median runtimes from execution plans, synthetic data",
        },
        {
          value: "445K+",
          label: "sales records across 60K customers",
          note: "synthetic",
        },
      ],
      headlineSpeedup: 186.8,
      image: {
        src: "/visuals/ecommerce-warehouse-benchmark.png",
        alt: "Benchmark chart showing customer order history at 8.406 ms before indexing and 0.045 ms after, and product sales by month at 9.732 ms before and 0.304 ms after.",
        caption:
          "Median query time before and after indexing, from the project's benchmark results. Synthetic data, log scale.",
        width: 1200,
        height: 675,
      },
      benchmark: [],
      detail: projectDetails["ecommerce-warehouse"],
      links: {
        repo: "https://github.com/podiavaibhav/ecom-warehouse",
        live: null,
      },
    },
    {
      slug: "rl-framework",
      title: "Reinforcement Learning Experiment Framework",
      domain: "Machine Learning",
      stack: ["Python", "NumPy", "Matplotlib"],
      featured: true,
      blurb:
        "Tabular Q-learning experiments on custom stochastic MDPs, comparing epsilon-greedy exploration across random environments.",
      bullets: [
        "Implemented tabular Q-learning with a custom stochastic MDP generator and configurable state-action spaces.",
        "Compared epsilon-greedy rates of 0.05, 0.1 and 0.3 across random MDPs, plotting average reward over 500 episodes.",
      ],
      stats: [
        {
          value: "500",
          label: "episodes per learning curve",
          note: "average reward, per exploration rate",
        },
        {
          value: "0.1",
          label: "exploration rate that converged highest",
          note: "around 27 average reward, above 0.05 and 0.3",
        },
      ],
      image: {
        src: "/visuals/rl-learning-curve.png",
        alt: "Learning curves titled Q-Learning Performance on Random MDPs: average reward over 500 episodes for exploration rates 0.05, 0.1 and 0.3. The 0.1 curve climbs the highest, around 27, while 0.3 stays the lowest, just under 20.",
        caption:
          "Learning curve from the project's experiment run: average reward per episode at three epsilon-greedy exploration rates.",
        width: 1200,
        height: 750,
      },
      detail: projectDetails["rl-framework"],
      links: {
        repo: "https://github.com/podiavaibhav/rl-mdp-experiments",
        live: null,
      },
    },
    {
      slug: "jigeesha-music",
      title: "Jigeesha Music — Classical Music Platform",
      domain: "Full-stack",
      stack: ["Next.js", "Supabase", "Tailwind CSS", "shadcn/ui", "TypeScript"],
      featured: true,
      blurb:
        "A production music platform for a classical vocalist: searchable song library, persistent player, favourites, ratings, moderated comments and a full admin dashboard.",
      bullets: [
        "Built the platform on Next.js 15 and Supabase with song search, a persistent global player, favourites, queues and ratings.",
        "Modelled songs, comments, ratings, likes and profiles in PostgreSQL with row-level security, exposed through App Router API routes.",
        "Shipped an admin dashboard, parallax gallery and PWA install support on a shadcn/ui and Tailwind interface.",
      ],
      stats: [],
      image: {
        src: "/visuals/music-home.jpg",
        alt: "Home page of the Jigeesha Music site: a dark classical-music landing page with a green-clad performer behind large pink serif type reading Jigeesha Tripathi, the line Classical Music Artist, an introduction, and Listen Now and Surprise Me buttons, with Artist Corner, Gallery, Music and Favorites in the navigation.",
        caption:
          "Live site: the artist's landing page, with the persistent navigation, hero and a Meet the Artist section below.",
        width: 1600,
        height: 861,
      },
      detail: projectDetails["jigeesha-music"],
      links: {
        repo: "https://github.com/podiavaibhav/jigeesha-music",
        live: "https://v0-music-catalog-website-ten.vercel.app",
      },
    },
    {
      slug: "dominant-color",
      title: "Dominant Color Extraction with K-Means",
      domain: "Computer Vision",
      stack: ["Python", "OpenCV", "scikit-learn", "NumPy", "Matplotlib"],
      featured: true,
      blurb:
        "Clusters every pixel of an image with K-Means, then ranks the resulting colours by how much of the image they actually cover.",
      bullets: [
        "Built a Python pipeline that reshapes every pixel into an RGB matrix and clusters it with scikit-learn K-Means.",
        "Ranked centroids by pixel count and drew proportional palettes with RGB, HEX, count and percentage.",
        "On a 2,666,000-pixel image with 5 clusters, the dominant colour covered 45.01% of pixels.",
      ],
      stats: [
        {
          value: "45.01%",
          label: "of the image covered by its single dominant colour",
          note: "K-Means, 5 clusters, 2.67M pixels",
        },
        {
          value: "5",
          label: "colour clusters ranked by pixel count",
          note: "RGB centroids, random state 42",
        },
      ],
      image: {
        src: "/visuals/dominant-color-result.jpg",
        alt: "The project's output figure: a close-up of blue, teal, yellow and red flowers labelled Original Image, above a five-colour palette bar labelled Dominant Color Palette, running from near-black teal through two olive greens to blue and crimson.",
        caption:
          "Output of the main script on the sample image: the five cluster centroids drawn as a proportional palette bar.",
        width: 1400,
        height: 1117,
      },
      detail: projectDetails["dominant-color"],
      links: {
        repo: "https://github.com/podiavaibhav/Dormant-Color",
        live: null,
      },
    },
  ],
  experience: [
    {
      slug: "iit-roorkee",
      org: "IIT Roorkee",
      role: "AI/ML Intern",
      ongoing: false,
      summary:
        "Developed a computer vision system for dominant color extraction using Python, OpenCV and K-Means clustering, applying pixel quantization and automated palette visualization.",
      certificate: {
        file: "Vaibhav_IITR_Certificate.pdf",
        label: "Internship certificate",
      },
    },
    {
      slug: "iit-bhubaneswar",
      org: "IIT Bhubaneswar",
      role: "AI/ML Intern",
      ongoing: false,
      summary:
        "Built a computer vision data preprocessing pipeline in Python and OpenCV for automated video frame extraction, annotation transformation and bounding-box normalization, preparing object detection model training.",
      certificate: {
        file: "Vaibhav_IITB.pdf",
        label: "Internship certificate",
      },
    },
    {
      slug: "iisc-bangalore",
      org: "IISc Bangalore",
      role: "Research Intern",
      ongoing: true,
      summary:
        "Creating scientific visualizations and graphical abstracts for research publications; modelling T-cell morphology in Blender, colorizing SEM images in Photoshop and processing LLSM microscopy videos in Fiji.",
      certificate: null,
    },
  ],
  skills,
  visuals: [],
};

export const site = siteSchema.parse(content);
