export interface CaseStudySection {
  title: string;
  paragraphs: string[];
  bullets?: string[];
  note?: string;
}

export interface ProjectEntry {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  summary: string;
  technologies: string[];
  contributions: string[];
  teamContext?: string;
  /** Leave empty if no verified repository URL is ready to publish. */
  repoUrl?: string;
  /** Leave empty if no verified live URL is available. */
  liveUrl?: string;
  /** Set to 'draft' to keep unpublished until verified details are provided. */
  status: 'published' | 'draft';
  /** Optional custom diagram identifier rendered on the case study page. */
  diagram?: 'memory-allocator';
  caseStudy?: CaseStudySection[];
}

export const projects: ProjectEntry[] = [
  {
    slug: 'silent-crisis',
    title: 'Silent Crisis',
    subtitle: 'Scalable Mental Health & Welfare Framework',
    category: 'Backend & Welfare Systems',
    summary:
      'An accessible support framework designed to provide low-bandwidth mental health and welfare support for industrial workers.',
    technologies: ['C', 'Node.js', 'RESTful APIs', 'PostgreSQL', 'Git'],
    contributions: [
      'Built lightweight backend services and RESTful data workflows tailored for low-bandwidth environments.',
      'Implemented privacy-aware data handling and offline-first data caching strategies.',
      'Collaborated using Git version control and prepared a working demo deployment.',
    ],
    repoUrl: '',
    liveUrl: '',
    status: 'published',
    caseStudy: [
      {
        title: 'Problem context',
        paragraphs: [
          'Industrial workers often face barriers to mental health and welfare resources, including limited connectivity, constrained devices, and privacy concerns around sensitive personal information.',
        ],
      },
      {
        title: 'Project objective',
        paragraphs: [
          'Design an accessible welfare and mental health support framework that remains usable over unreliable or low-bandwidth connections while keeping user data handled carefully.',
        ],
      },
      {
        title: 'Technical approach & implementation',
        paragraphs: [
          'The backend was structured around lightweight services and structured relational storage to keep payloads small and predictable.',
        ],
        bullets: [
          'Lightweight backend services with Node.js and RESTful APIs alongside C components.',
          'PostgreSQL schema for structured welfare records and workflow state.',
          'Offline-first data caching to preserve usability during intermittent connectivity.',
          'Privacy-aware data handling across request and storage paths.',
        ],
      },
      {
        title: 'What I learned',
        paragraphs: [
          'Designing for constrained connectivity forces clarity in API payloads, caching boundaries, and data minimization—making the overall architecture simpler and more resilient.',
        ],
        note: 'Editable placeholder: Add specific personal module ownership, architecture notes, or repository links here once finalized.',
      },
    ],
  },
  {
    slug: 'memory-allocator',
    title: 'Custom Memory Allocator & Data Engine',
    subtitle: 'Exploring dynamic memory management in C',
    category: 'Systems Programming',
    summary:
      'A custom dynamic heap memory manager in C simulating malloc and free with block splitting, coalescing, and Linux throughput benchmarking.',
    technologies: ['C', 'POSIX APIs', 'Linux', 'GCC', 'Makefiles'],
    contributions: [
      'Implemented custom dynamic heap allocation and deallocation simulating malloc and free.',
      'Added block splitting and coalescing logic to reduce external memory fragmentation.',
      'Benchmarked allocation throughput against standardized workloads in Linux environments.',
    ],
    repoUrl: '',
    liveUrl: '',
    status: 'published',
    diagram: 'memory-allocator',
    caseStudy: [
      {
        title: 'Why memory allocation matters',
        paragraphs: [
          'Standard library allocators hide significant engineering around alignment, fragmentation, and OS-level memory requests. Building a custom allocator from scratch makes those trade-offs concrete.',
        ],
      },
      {
        title: 'Project objective',
        paragraphs: [
          'Explore how a heap allocator manages contiguous memory regions, serves variable-sized allocation requests via POSIX interfaces, and reclaims freed space without excessive fragmentation.',
        ],
      },
      {
        title: 'Allocation, splitting, and coalescing',
        paragraphs: [
          'Each block tracks its size and allocation state so the heap can be traversed and reorganized as blocks are requested and freed.',
        ],
        bullets: [
          'Block splitting: when a free block is larger than the requested size plus metadata overhead, it is divided into an allocated block and a smaller remaining free block.',
          'Block coalescing: when adjacent blocks become free, they are merged into a single larger free block to limit external fragmentation.',
          'Built and tested with GCC and Makefiles in a Linux environment.',
        ],
      },
      {
        title: 'Benchmarking & lessons learned',
        paragraphs: [
          'Evaluated allocation-throughput behavior under standardized workload patterns on Linux to observe how splitting and coalescing strategies affect memory reuse.',
        ],
        note: 'Editable placeholder: Add verified benchmark methodology, specific POSIX syscalls used (e.g. sbrk/mmap), or repository link when ready.',
      },
    ],
  },
  {
    slug: 'bengalflare',
    title: 'BengalFlare',
    subtitle: 'Harmonization of MODIS and VIIRS Hot Spots',
    category: 'Data Engineering · NASA Space Apps Challenge 2026',
    teamContext: 'Team Bengal Flair',
    summary:
      'A collaborative challenge project harmonizing MODIS and VIIRS satellite active-fire observations into a consistent 1 km equal-area grid index for Bangladesh.',
    technologies: ['Python', 'EPSG:6933 Grid', 'MODIS & VIIRS FIRMS', 'Parquet'],
    contributions: [
      'Collaborative team project built by Team Bengal Flair for the NASA Space Apps Challenge 2026.',
      'Individual role breakdown is kept editable until confirmed.',
    ],
    repoUrl: 'https://github.com/mushfiq693-dotcom/NASA',
    liveUrl: 'https://bengalflare.vercel.app',
    status: 'published',
    caseStudy: [
      {
        title: 'Challenge & problem context',
        paragraphs: [
          'Active-fire monitoring relies on both MODIS (1,000 m nadir resolution, ~8–10 MW detection threshold) and VIIRS (375 m nadir resolution, ~1–3 MW threshold). Because VIIRS detects roughly 4–5× more small agricultural fires than MODIS and the sensors overpass at different local times, raw hotspot counts show an artificial jump after 2012.',
        ],
      },
      {
        title: 'Pipeline & harmonization approach',
        paragraphs: [
          'Team Bengal Flair implemented a deterministic four-stage physical pipeline (src/ingest.py, src/grid.py, src/hfai.py) to place both sensors onto a common spatial and temporal footing.',
        ],
        bullets: [
          'Equal-area spatial reprojection from WGS84 into World Cylindrical Equal Area (EPSG:6933), floored to uniform 1 km × 1 km grid cells.',
          'Local temporal binning shifting UTC observations by +6 hours to Bangladesh solar time (Asia/Dhaka).',
          'Deterministic sensitivity weighting computing a Harmonized Fire Activity Index (HFAI) with Weight_MODIS = 1.0 and Weight_VIIRS = 0.2.',
          '7-day rolling window smoothing per grid cell to reduce orbital revisit spikes.',
        ],
      },
      {
        title: 'Verification & honest limitations',
        paragraphs: [
          'Software integration tests (tests/test_science.py and tests/test_api.py) verify Parquet generation, schema consistency, and non-negative outputs. Independent scientific validation against external ground-truth datasets (such as NASA MCD64A1 burned area) is documented as future work.',
        ],
        note: 'Editable placeholder: Confirm and add your specific individual responsibilities within Team Bengal Flair here.',
      },
    ],
  },
  {
    slug: 'nexus-pay',
    title: 'Nexus Pay',
    subtitle: 'Pending project details',
    category: 'Draft',
    summary: 'Project details pending confirmation.',
    technologies: [],
    contributions: [],
    status: 'draft',
  },
];

export const publishedProjects = projects.filter(
  (project) => project.status === 'published'
);
