import type { z } from "zod";
import { siteSchema } from "./schema.ts";

const content: z.input<typeof siteSchema> = {
  name: "Vaibhav Deep Singh",
  location: "Jhansi, Uttar Pradesh, India",
  email: "podiavaibhav@gmail.com",
  status: "OPEN TO SOFTWARE / ENGINEERING OPPORTUNITIES",
  links: {
    github: "https://github.com/podiavaibhav",
    linkedin: "https://www.linkedin.com/in/podiavaibhav",
  },
  photo: {
    src: "/profile/vaibhav.jpg",
    alt: "Portrait of Vaibhav Deep Singh",
  },
  resumeFile: "Vaibhav_Deep_Singh_Resume.pdf",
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
      slug: "annotation-qa",
      title: "Annotation QA and Automated Dataset Cleaning",
      stack: ["Python", "PyTorch", "YOLOv8"],
      featured: true,
      blurb:
        "Finds wrong bounding boxes in an object-detection dataset and repairs them, then measures how much model accuracy the repair wins back.",
      bullets: [
        "Engineered an end-to-end deep learning pipeline for annotation auditing using synthetic noise injection, out-of-fold detection and YOLOv8-based dataset cleaning.",
        "Benchmarked YOLOv8n across 3 training seeds, recovering 53.6% of mAP50 performance loss caused by synthetic annotation noise.",
        "Achieved 71.8-82.9% detection recall across missing labels, class flips, localization errors & duplicates.",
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
      links: {
        repo: "https://github.com/podiavaibhav/annotation-qa-yolo",
        live: null,
      },
    },
    {
      slug: "ecommerce-warehouse",
      title: "E-commerce Analytics Warehouse",
      stack: ["PostgreSQL", "Python", "SQL"],
      featured: true,
      blurb:
        "A star-schema PostgreSQL warehouse with analytical SQL, and a benchmark of what indexes and materialized views do to query time.",
      bullets: [
        "Built a star-schema data warehouse with 445K+ sales records and 60K customers; automated synthetic data generation and PostgreSQL ingestion using Python and psycopg2.",
        "Developed advanced SQL analytics using CTEs, window functions, and aggregations for cohort retention, RFM segmentation, revenue trends, and moving-average anomaly detection.",
        "Implemented B-tree/composite indexing and materialized views; benchmarked query performance using execution plans and median runtimes, achieving up to 186.8x query speedup.",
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
      links: {
        repo: "https://github.com/podiavaibhav/ecom-warehouse",
        live: null,
      },
    },
    {
      slug: "rl-framework",
      title: "Reinforcement Learning Experiment Framework",
      stack: ["Python", "NumPy", "Matplotlib"],
      featured: true,
      blurb: "",
      bullets: [
        "Implemented tabular Q-learning with a custom stochastic MDP generator; evaluated epsilon-greedy exploration across configurable state-action spaces and visualized learning curves and reward trajectories using NumPy and Matplotlib.",
        "Compared epsilon-greedy exploration at 0.05, 0.1 and 0.3 across randomly generated MDPs, plotting average reward over 500 episodes for each setting.",
      ],
      stats: [],
      image: {
        src: "/visuals/rl-learning-curve.png",
        alt: "Learning curves titled Q-Learning Performance on Random MDPs: average reward over 500 episodes for exploration rates 0.05, 0.1 and 0.3. The 0.1 curve climbs the highest, around 27, while 0.3 stays the lowest, just under 20.",
        caption:
          "Learning curve from the project's experiment run: average reward per episode at three epsilon-greedy exploration rates.",
        width: 1200,
        height: 750,
      },
      links: {
        repo: "https://github.com/podiavaibhav/rl-mdp-experiments",
        live: null,
      },
    },
    {
      slug: "jigeesha-music",
      title: "Jigeesha Music — Classical Music Platform",
      stack: ["Next.js", "Supabase", "Tailwind CSS", "shadcn/ui", "TypeScript"],
      featured: true,
      blurb:
        "A production music platform for a classical vocalist: a searchable song library with a persistent player, favourites and queues, ratings and moderated comments, a parallax gallery and a full admin dashboard.",
      bullets: [
        "Built a full-stack classical music platform on Next.js 15 and Supabase with song search and sorting, a persistent global player, favourites, request queues, star ratings and moderated comments.",
        "Modelled the data in PostgreSQL through Supabase migrations with row-level security for songs, comments, ratings, likes and profiles, and exposed it through App Router API routes.",
        "Shipped an admin dashboard for songs, users, comments, analytics and site settings, a parallax gallery and PWA install support on a shadcn/ui and Tailwind interface.",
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
      links: {
        repo: "https://github.com/podiavaibhav/jigeesha-music",
        live: "https://v0-music-catalog-website-ten.vercel.app",
      },
    },
    {
      slug: "dominant-color",
      title: "Dominant Color Extraction with K-Means",
      stack: ["Python", "OpenCV", "scikit-learn", "NumPy", "Matplotlib"],
      featured: true,
      blurb:
        "Clusters every pixel of an image with K-Means, then ranks the resulting colours by how much of the image they actually cover.",
      bullets: [
        "Built an image colour-analysis pipeline in Python that loads images with OpenCV, reshapes every pixel into an RGB matrix and clusters them with scikit-learn K-Means to extract dominant colours.",
        "Ranked cluster centroids by assigned pixel count and produced proportional palette visualizations with Matplotlib, reporting each colour as RGB, HEX, pixel count and percentage.",
        "On a 2,666,000-pixel test image with 5 clusters, the leading centroid covered 45.01% of pixels, and the remaining four covered 18.38%, 14.63%, 14.59% and 7.38%.",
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
  skills: [
    {
      group: "Programming Languages",
      items: [
        {
          name: "Python",
          usedIn: [
            "annotation-qa",
            "ecommerce-warehouse",
            "rl-framework",
            "iit-roorkee",
            "iit-bhubaneswar",
          ],
        },
        { name: "Java" },
        { name: "C/C++" },
        { name: "JavaScript" },
        { name: "TypeScript" },
        { name: "SQL", usedIn: ["ecommerce-warehouse"] },
      ],
    },
    {
      group: "AI/ML",
      items: [
        { name: "Deep Learning" },
        {
          name: "Computer Vision",
          usedIn: ["annotation-qa", "iit-roorkee", "iit-bhubaneswar"],
        },
        { name: "CNNs" },
        { name: "NLP" },
        { name: "PyTorch", usedIn: ["annotation-qa"] },
        { name: "Scikit-learn" },
        { name: "YOLOv8", usedIn: ["annotation-qa"] },
        { name: "OpenCV", usedIn: ["iit-roorkee", "iit-bhubaneswar"] },
        { name: "NumPy", usedIn: ["rl-framework"] },
        { name: "Pandas" },
        { name: "Matplotlib", usedIn: ["rl-framework"] },
        { name: "K-Means", usedIn: ["iit-roorkee"] },
        { name: "Reinforcement Learning (Q-learning)", usedIn: ["rl-framework"] },
        { name: "Model Evaluation", usedIn: ["annotation-qa"] },
      ],
    },
    {
      group: "Databases and DevOps",
      items: [
        { name: "PostgreSQL", usedIn: ["ecommerce-warehouse"] },
        { name: "Supabase", usedIn: ["jigeesha-music"] },
        { name: "MongoDB" },
        { name: "Git" },
        { name: "GitHub" },
        { name: "Docker" },
        { name: "Linux" },
        { name: "Jupyter" },
      ],
    },
    {
      group: "Backend and Frameworks",
      items: [
        { name: "Next.js", usedIn: ["jigeesha-music"] },
        { name: "React.js" },
        { name: "Express.js" },
        { name: "Prisma ORM" },
        { name: "REST APIs" },
        { name: "UI/UX" },
      ],
    },
    {
      group: "Design Tools",
      items: [
        { name: "Blender", usedIn: ["iisc-bangalore"] },
        { name: "Photoshop", usedIn: ["iisc-bangalore"] },
        { name: "Figma" },
        { name: "Canva" },
        { name: "After Effects" },
      ],
    },
  ],
  visuals: [],
};

export const site = siteSchema.parse(content);
