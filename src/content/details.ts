import type { z } from "zod";
import { projectDetailSchema } from "./schema.ts";

type Detail = z.input<typeof projectDetailSchema>;

const annotationQa: Detail = {
  tagline:
    "Bad labels hurt object detectors, and checking thousands of images by hand does not scale. This project finds suspicious labels automatically, cleans the dataset, and measures the accuracy the cleaning wins back.",
  overview: [
    "The experiment corrupts a clean dataset on purpose and keeps a record of every change. That makes two questions answerable with real numbers: how many of the planted errors the detector found, and how much of the lost accuracy cleaning recovered.",
    "Detection is out-of-fold. Images are split into folds, and for each fold a YOLO model trains on the other folds and predicts only the held-out one, so no image is judged by a model that has already seen its labels.",
  ],
  metrics: [
    {
      value: "53.6%",
      label: "of the mAP50 loss from synthetic noise recovered",
      note: "YOLOv8n, 3 training seeds",
    },
    {
      value: "96.73%",
      label: "mAP50 on the untouched original dataset",
      note: "against 95.26% noisy and 96.05% cleaned",
    },
    {
      value: "1,504",
      label: "images across 4 classes",
      note: "African Wildlife dataset",
    },
    {
      value: "71.8-82.9%",
      label: "detection recall across every error type",
      note: "scored against corruption_manifest.json",
    },
  ],
  motion: "detect",
  motionCaption:
    "Live sketch: noisy boxes are flagged, snapped back to their true position and class, and the cleaned label set is scored against the injected noise.",
  blocks: [
    {
      heading: "How it works",
      bullets: [
        "Analyze: rule-based checks on the labels for invalid coordinates, tiny or oversized boxes, odd aspect ratios, duplicate boxes and class counts.",
        "Corrupt: a noisy copy of the training labels deletes boxes, flips classes, shifts and resizes boxes, and adds duplicates, writing every change to corruption_manifest.json. The validation set is never touched.",
        "Detect: out-of-fold YOLO models predict only the images they never trained on, and confident disagreement with a label is recorded with its line number and box coordinates.",
        "Score: the detector's flags are compared with the manifest for recall and precision.",
        "Clean: exact duplicates are removed; in model_assisted mode boxes are also relabelled, moved and added where the model is confident.",
        "Train and compare: YOLO trains on Original, Noisy and Cleaned data, three seeds each, all evaluated on the same untouched validation set, reported as mean plus or minus standard deviation.",
      ],
    },
    {
      heading: "Benchmark summary",
      body: ["Mean results across three training seeds (42, 43, 44)."],
      table: {
        columns: ["Metric", "Original", "Noisy", "Cleaned"],
        rows: [
          ["mAP50", "96.73%", "95.26%", "96.05%"],
          ["mAP50-95", "82.17%", "79.21%", "80.68%"],
          ["Precision", "95.14%", "92.78%", "95.09%"],
          ["Recall", "92.51%", "90.49%", "91.08%"],
        ],
      },
    },
    {
      heading: "Annotation error detection",
      table: {
        columns: ["Error type", "Detection recall"],
        rows: [
          ["Missing annotations", "81.6%"],
          ["Incorrect class labels", "74.1%"],
          ["Localization errors", "71.8%"],
          ["Duplicate annotations", "82.9%"],
        ],
      },
    },
    {
      heading: "Key findings",
      bullets: [
        "Recovered 53.6% of the mAP50 performance loss introduced by synthetic annotation noise.",
        "Improved mAP50 from 95.26% (Noisy) to 96.05% (Cleaned).",
        "Improved on the Noisy condition across all three training seeds.",
        "Correctly restored 127 deleted annotations and diagnosed 125 class-flipped annotations with the correct class.",
      ],
      body: [
        "Cleaning improved performance over the noisy baseline but did not fully recover the original model's performance. Results are based on synthetic corruption and should not be read as proof that the original annotations are error-free.",
      ],
    },
    {
      heading: "Cleaning modes",
      bullets: [
        "conservative: removes invalid or malformed boxes and exact duplicates.",
        "model_assisted (default): also relabels, moves and adds boxes using the detector's output.",
        "aggressive: also deletes boxes the analyzer calls suspicious (tiny, extreme aspect ratio, huge). This can remove real small objects.",
      ],
      body: [
        "The confidence a prediction needs before it may change a label is set by clean_relabel_confidence, clean_replace_confidence and clean_add_confidence. Raising them makes the cleaner more careful.",
      ],
    },
    {
      heading: "Limitations",
      bullets: [
        "The noise is synthetic. Real labelling mistakes are messier and cluster on hard images.",
        "The detector's helper models learn from the noisy labels themselves, so heavy noise weakens the detector too.",
        "Precision is measured against planted errors only, so a flag on a pre-existing mistake counts as a false positive and reported precision is a lower bound.",
        "A model disagreeing with a label is evidence, not proof. Small or ambiguous objects get flagged more often.",
        "Detection only; segmentation labels are not supported.",
      ],
    },
  ],
};

const warehouse: Detail = {
  tagline:
    "A star-schema PostgreSQL warehouse for an online store, a set of analytical queries on top of it, and a benchmark measuring what indexes and materialized views actually do to query time.",
  overview: [
    "All the data is synthetic: a Python script generates 60,000 customers and 445,456 order lines, with patterns built in (holiday-season spikes, customers who gradually stop buying, a few bestselling products) so the queries have something meaningful to find.",
    "Timings come from one laptop, so they are relative benchmarks rather than universal performance figures. The fact table was created without secondary indexes first, to establish a baseline.",
  ],
  metrics: [
    {
      value: "186.8x",
      label: "query speedup, up to",
      note: "median of five runs after indexing",
    },
    {
      value: "445,456",
      label: "rows in the sales fact table",
      note: "synthetic, two years of order lines",
    },
    {
      value: "58,901x",
      label: "read speedup from the materialized view",
      note: "0.009 ms read against a 530.109 ms aggregation",
    },
    {
      value: "9",
      label: "analytical and benchmark queries",
      note: "cohort retention, RFM, anomalies, access patterns",
    },
  ],
  motion: "warehouse",
  motionCaption:
    "Live sketch: rows stream into the star schema, a sequential scan crawls the fact table, and the same lookup collapses into an index probe.",
  blocks: [
    {
      heading: "Schema",
      body: [
        "One fact table, fact_sales, with a row per order line, referencing three dimension tables: dim_customers, dim_products and dim_date.",
      ],
    },
    {
      heading: "Queries",
      bullets: [
        "q01: monthly revenue, month-over-month growth and a running total.",
        "q02: cohort retention, the share of each signup month's customers who order again in later calendar months.",
        "q03: RFM segmentation (recency, frequency, monetary value) and revenue by segment.",
        "q04: top three products per category by revenue, including gross profit.",
        "q05: acquisition-channel quality and customer value.",
        "q06: daily revenue anomalies measured against the previous seven calendar days.",
      ],
      body: [
        "Three additional b queries isolate access patterns for the benchmark: customer order history, category revenue over a date range, and product sales by month.",
      ],
    },
    {
      heading: "Benchmark, 445,456 fact rows",
      body: [
        "Each query ran once as a warm-up, then five measured executions. Median execution time in milliseconds.",
      ],
      table: {
        columns: ["Query", "Before indexes", "After indexes", "Speedup"],
        rows: [
          ["b01 Customer order history", "8.406 ms", "0.045 ms", "186.80x"],
          ["b02 Category revenue", "17.932 ms", "16.468 ms", "1.09x"],
          ["b03 Product sales by month", "9.732 ms", "0.304 ms", "32.01x"],
          ["q01 Monthly revenue growth", "347.952 ms", "350.096 ms", "0.99x"],
          ["q02 Cohort retention", "298.112 ms", "297.856 ms", "1.00x"],
          ["q03 RFM segmentation", "180.254 ms", "164.357 ms", "1.10x"],
          ["q04 Top products per category", "56.118 ms", "56.455 ms", "0.99x"],
          ["q05 Channel quality", "244.338 ms", "202.538 ms", "1.21x"],
          ["q06 Moving average anomalies", "26.083 ms", "26.436 ms", "0.99x"],
        ],
      },
    },
    {
      heading: "Materialized view comparison",
      table: {
        columns: ["Approach", "Execution time"],
        rows: [
          ["Raw aggregation", "530.109 ms"],
          ["Materialized view read", "0.009 ms"],
          ["Reported speedup", "58,901x"],
        ],
      },
      body: [
        "This compares query-read times, not total computation cost: creating and refreshing the materialized view also takes time.",
      ],
    },
    {
      heading: "What the results show",
      bullets: [
        "b01 improved 186.80x after indexing customer_id; b03 improved 32.01x with the composite (product_id, date_id) index.",
        "b02 improved only slightly. A broad date-range aggregation still processes many rows, so a sequential scan can stay competitive.",
        "q01, q02, q04 and q06 barely changed: the indexes could not eliminate most of the underlying work.",
        "Indexes are useful when they reduce the amount of data PostgreSQL has to touch, and are not automatically beneficial for every analytical query.",
      ],
    },
    {
      heading: "What the data shows",
      body: [
        "Revenue grows across the two-year period, with October spiking in both years (+56.6% in 2023 and +46.1% in 2024), reflecting the holiday pattern built into the generator. January 2024 drops 17.8% after the December peak, and early growth rates such as 186% need care because the business starts from a small customer base.",
      ],
    },
  ],
};

const rl: Detail = {
  tagline:
    "This project studies the empirical behaviour of tabular Q-learning on randomly generated Markov Decision Processes.",
  overview: [
    "Reinforcement learning algorithms often converge unstably or suboptimally depending on the environment. Rather than tune one benchmark task, this framework generates random MDPs, learns on them with tabular Q-learning, and plots average reward per episode so exploration settings can be compared across environments.",
  ],
  metrics: [
    {
      value: "500",
      label: "episodes per learning curve",
      note: "average reward, per exploration rate",
    },
    {
      value: "3",
      label: "epsilon-greedy rates compared",
      note: "0.05, 0.1 and 0.3",
    },
    {
      value: "0.1",
      label: "exploration rate that converged highest",
      note: "around 27 average reward, above 0.05 and 0.3",
    },
  ],
  motion: "rl",
  motionCaption:
    "Live sketch: three exploration rates learn in parallel, the greedy path sharpens, and the reward curves settle at different heights.",
  blocks: [
    {
      heading: "Components",
      bullets: [
        "Random MDP generator with configurable state and action counts.",
        "Tabular Q-learning implementation.",
        "Experiment runner across randomly generated environments.",
        "Learning-curve and reward-trajectory visualization with NumPy and Matplotlib.",
      ],
    },
    {
      heading: "Experiment",
      body: [
        "Exploration rates of 0.05, 0.1 and 0.3 were compared across randomly generated MDPs, plotting average reward over 500 episodes for each setting. Each curve is the average across multiple random environments, which is why the middle setting wins: too little exploration misses the good path, too much keeps discarding it.",
      ],
    },
    {
      heading: "Running it",
      code: {
        label: "Commands",
        body: "pip install -r requirements.txt\npython experiments.py\npython plot_results.py",
      },
    },
  ],
};

const music: Detail = {
  tagline:
    "A production music platform for a classical vocalist: a searchable song library with a persistent player, favourites and queues, ratings and moderated comments, a parallax gallery and a full admin dashboard.",
  overview: [
    "Built on Next.js 15 and Supabase, the site carries a real artist's catalogue: every song is playable from any page, favourites and queues persist, listeners rate and comment, and the artist manages content from an admin dashboard.",
    "Data lives in PostgreSQL through Supabase migrations with row-level security, and is exposed to the App Router through API routes. The interface is shadcn/ui on Tailwind, installable as a PWA.",
  ],
  metrics: [
    {
      value: "Next.js 15",
      label: "App Router front end on React 19",
      note: "shadcn/ui and Tailwind CSS",
    },
    {
      value: "RLS",
      label: "row-level security on songs, comments, ratings, likes and profiles",
      note: "Supabase migrations and policies",
    },
    {
      value: "PWA",
      label: "installable with offline support",
      note: "app icons and splash screens",
    },
  ],
  motion: "music",
  motionCaption:
    "Live sketch: the player keeps running across routes while favourites, ratings and the queue update around the waveform.",
  blocks: [
    {
      heading: "Listener features",
      bullets: [
        "Music library with advanced search and filtering by title, artist and genre.",
        "Persistent global player with queue management, shuffle, repeat and a fullscreen video mode.",
        "Favourites saved to the database and toggleable from any song page.",
        "Star ratings and moderated comments with aggregated overall ratings.",
        "User profiles with custom avatars, responsive layout and a dark or light theme.",
      ],
    },
    {
      heading: "Artist and admin features",
      bullets: [
        "Artist corner with biography, performance repertoire and direct song requests.",
        "Parallax photo gallery with category filters, lazy loading and a lightbox.",
        "Admin dashboard for songs, users, comments, analytics and site settings.",
        "Comment moderation and a private section restricted to configured admin emails.",
      ],
    },
    {
      heading: "Stack",
      bullets: [
        "Framework: Next.js 15 with React 19 and the App Router.",
        "Styling: Tailwind CSS with shadcn/ui components and Lucide icons.",
        "Data: Supabase for PostgreSQL, authentication and storage, with migrations kept in docs/database-setup.",
        "Delivery: Vercel, with pnpm as the package manager and PWA install support.",
      ],
    },
  ],
};

const dominantColor: Detail = {
  tagline:
    "A computer vision project that clusters every pixel of an image with K-Means, ranks the resulting colours by how much of the image they cover, and draws them as a proportional palette.",
  overview: [
    "Every pixel carries an RGB value. K-Means groups pixels with similar colour characteristics, the cluster centroids become the dominant colours, and the number of pixels assigned to each centroid decides its prominence.",
    "The output reports each colour as RGB, HEX, pixel count and percentage, then renders the palette with Matplotlib so the numbers can be checked against the image.",
  ],
  metrics: [
    {
      value: "45.01%",
      label: "of the image covered by its single dominant colour",
      note: "K-Means, 5 clusters, random state 42",
    },
    {
      value: "2,666,000",
      label: "pixels processed",
      note: "every pixel, RGB colour space",
    },
    {
      value: "5",
      label: "colour clusters ranked by pixel count",
      note: "from #0C1717 to #A80629",
    },
  ],
  motion: "color",
  motionCaption:
    "Live sketch: pixels are pulled toward their nearest centroid until five stable colours remain, then ranked into a palette bar.",
  blocks: [
    {
      heading: "Algorithm",
      bullets: [
        "Load the image with OpenCV and convert it from BGR to RGB.",
        "Reshape the image into a two-dimensional array of RGB pixel values.",
        "Apply K-Means clustering with a predefined number of clusters.",
        "Extract cluster centroids as representative colours and count pixel assignments.",
        "Rank clusters by pixel frequency and visualize the palette with Matplotlib.",
      ],
    },
    {
      heading: "Sample result",
      body: ["Five clusters on a 2,666,000 pixel image."],
      table: {
        columns: ["Rank", "RGB", "HEX", "Pixels", "Share"],
        rows: [
          ["1", "12, 23, 23", "#0C1717", "1,200,085", "45.01%"],
          ["2", "99, 104, 15", "#63680F", "490,126", "18.38%"],
          ["3", "183, 181, 61", "#B7B53D", "390,118", "14.63%"],
          ["4", "6, 105, 150", "#066996", "388,944", "14.59%"],
          ["5", "168, 6, 41", "#A80629", "196,727", "7.38%"],
        ],
      },
    },
    {
      heading: "Implementation",
      body: [
        "Three entry points: Color_extraction.py for the main K-Means workflow, Extraction.py as a consolidated implementation, and Extraction_GUI.py for an experimental Tkinter interface with image selection.",
      ],
    },
    {
      heading: "Limitations",
      bullets: [
        "RGB Euclidean distance does not perfectly represent human colour perception.",
        "Processing every pixel is expensive on high-resolution images.",
        "The number of clusters has to be chosen in advance.",
        "The main implementation reads a locally configured image path.",
      ],
    },
  ],
};

const adnet: Detail = {
  tagline:
    "A multi-tenant advertising campaign management and analytics platform built end to end: .NET 10 API, SQL Server with row-level security, RabbitMQ event ingestion, three attribution models and a Vue dashboard.",
  overview: [
    "Vantage plays the role of an agency tool: two tenants, three roles, campaigns from draft to archived, and a dashboard of spend, revenue, ROAS and conversions with period-over-period change. Impressions, clicks and conversions arrive through an API-key-authenticated endpoint, flow through RabbitMQ, and land in SQL Server through a background worker that is safe to retry.",
    "Attribution runs as its own Python and FastAPI service with last-touch, first-touch and linear models, switchable at query time, and an AI assistant answers questions in natural language from server-built data cards. The whole stack - eight services including nginx, SQL Server, RabbitMQ, Elasticsearch, Logstash and Kibana - comes up with one docker compose command on synthetic data.",
  ],
  metrics: [
    {
      value: "122+",
      label: "automated tests across backend, attribution, frontend and E2E suites",
      note: "109 backend (67 unit, 6 BDD, 36 Testcontainers), 13 attribution, 18 frontend",
    },
    {
      value: "100K",
      label: "events pushed through the pipeline in a load test",
      note: "k6, zero duplicates after deduplication",
    },
    {
      value: "3",
      label: "attribution models switchable at query time",
      note: "last-touch, first-touch, linear",
    },
    {
      value: "8",
      label: "services in one Docker Compose stack",
      note: "web, api, worker, attribution, sql server, rabbitmq, nginx, elk profile",
    },
  ],
  motion: "adtech",
  motionCaption:
    "Live sketch: impressions, clicks and conversions enter the API, queue up in RabbitMQ, drain through the worker into SQL Server, and resolve into per-channel ROAS.",
  blocks: [
    {
      heading: "Architecture",
      bullets: [
        "API: C# on .NET 10 with ASP.NET Core, EF Core and OpenAPI, split into Api, Application, Domain and Infrastructure projects.",
        "Database: SQL Server 2022 with least-privilege logins for the app and the migrator, separate from the sa account.",
        "Frontend: Vue 3 Composition API in TypeScript, built with Vite, styled with Tailwind CSS v4 and charted with ECharts.",
        "Messaging: RabbitMQ with publisher confirms and dead-letter queues, consumed by a background worker.",
        "Attribution: a standalone Python and FastAPI service called with an internal service token.",
        "Operations: nginx reverse proxy, health probes, deploy and rollback scripts, and an optional ELK profile.",
      ],
    },
    {
      heading: "Multi-tenancy and access control",
      body: [
        "Two tenants, Nova Digital and Meridian Media, each with an agency admin, a campaign manager and an advertiser viewer. Authorization is enforced twice: role checks in the API decide what an action allows, and row-level security in SQL Server decides which rows exist for that connection, so tenant isolation survives an application bug rather than depending on every query being written carefully.",
      ],
    },
    {
      heading: "Real-time event ingestion",
      body: [
        "A simulator posts impressions, clicks and conversions with an API key. The API publishes each event to RabbitMQ and returns; the worker consumes the queue, skips anything it has already processed by event ID, retries transient failures, and parks exhausted messages on a dead-letter queue instead of dropping them. Typed event IDs plus a deduplication check are what let a 100,000-event load test land with zero duplicates.",
      ],
      code: {
        label: "Pipeline, in order",
        body: "simulator -> POST /events (X-Api-Key)\n  -> API validates and publishes to RabbitMQ (publisher confirm)\n  -> worker consumes, deduplicates by event ID\n  -> SQL Server write, retry on failure, dead-letter on exhaustion\n  -> attribution service recalculates per model",
      },
    },
    {
      heading: "Attribution engine",
      bullets: [
        "Last-touch credits the final click before conversion, first-touch credits the first, and linear splits credit evenly across the journey.",
        "The model is a query-time choice, so the same stored events answer all three without a recalculation job.",
        "Each conversion exposes its full touch path, and the dashboard flags results as stale when events arrive after the last calculation.",
      ],
    },
    {
      heading: "Dashboard and AI assistant",
      bullets: [
        "KPI cards for spend, revenue, ROAS and conversions, each with its period-over-period change.",
        "Spend and revenue trend with daily, weekly, monthly, quarterly and yearly granularity.",
        "Channel breakdown with a spend pie, a ROAS bar chart, a conversions pie and a colour-coded performance table.",
        "Ask Vantage answers questions two ways: a guided mode that matches intent to six analytical tools on the server, and a model mode that runs Qwen on Groq with the same tools via function calling. Every number comes from server-built data cards, so the assistant cannot invent figures, and answers stay scoped to the caller's tenant.",
      ],
    },
    {
      heading: "Testing and operations",
      table: {
        columns: ["Suite", "Count", "Notes"],
        rows: [
          ["Backend unit", "67", "dotnet test, Release"],
          ["BDD scenarios", "6", "behaviour-level API contracts"],
          ["Integration", "36", "Testcontainers, real SQL Server"],
          ["Attribution", "13", "pytest"],
          ["Frontend", "18", "vitest, plus a typecheck and build step"],
          ["End-to-end", "smoke", "Playwright against the running stack"],
        ],
      },
      body: [
        "On login the frontend prefetches the dashboard, advertisers, attribution and budget data in parallel, deduplicates in-flight requests, and serves later visits from a 30-minute local cache while it revalidates. Liveness and readiness probes gate the deploy script, which rolls back to the previous tag if health checks fail. Structured JSON logs ship to Logstash and Elasticsearch, with a Kibana export included for saved views.",
      ],
    },
    {
      heading: "Limits",
      bullets: [
        "All data is synthetic: there is no ad-network connection, real spend or PII.",
        "Deployment target is a single machine behind a loopback-bound port; this is a demo-ready stack, not a hosted service.",
        "The SQL Server image is amd64, so it runs under Rosetta on Apple Silicon with a slower cold start.",
        "CI workflows are defined but were not verified against a remote GitHub runner.",
      ],
    },
  ],
};

export const projectDetails: Record<string, Detail> = {
  "vantage-adnet": adnet,
  "annotation-qa": annotationQa,
  "ecommerce-warehouse": warehouse,
  "rl-framework": rl,
  "jigeesha-music": music,
  "dominant-color": dominantColor,
};
