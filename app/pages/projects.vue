<template>
  <div>
    <h1 class="mb-2 flex items-center font-semibold page-heading-h3">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="30"
        height="30"
        viewBox="0 0 24 24"
      >
        <path d="M0 0h24v24H0z" fill="none" />
        <path
          fill="currentColor"
          d="m12.89 3l1.96.4L11.11 21l-1.96-.4zm6.7 9L16 8.41V5.58L22.42 12L16 18.41v-2.83zM1.58 12L8 5.58v2.83L4.41 12L8 15.58v2.83z"
        />
      </svg>

      &nbsp;My Projects
    </h1>

    <p class="text-gray2 mb-4">
      A collection of projects that reflects my journey in software engineering.
      Each project represents an opportunity to explore new technologies, solve
      real-world problems, and deepen my understanding of software architecture,
      backend systems, and modern web development.
    </p>

    <div class="line"></div>
    <br />

    <div class="grid grid-cols-12 mb-6">
      <div class="col-span-2 mr-4">
        <select
          v-model="selectedYear"
          class="project-select"
        >
          <option v-for="year in years" :key="year" :value="year">
            {{ year }}
          </option>
        </select>
      </div>

      <div class="col-span-10">
        <div class="project-search p-3">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>

          <input
            v-model="nyari"
            type="text"
            placeholder="Search project, technology..."
          />
        </div>
      </div>
    </div>

    <div class="project-categories mb-4">
      <button
        v-for="category in categories"
        :key="category"
        type="button"
        class="category-btn rounded-full"
        :class="{
          active: selectedCategory === category,
        }"
        @click="selectedCategory = category"
      >
        {{ category }}
      </button>
    </div>

    <div class="flex items-center justify-between ">
      <p class="text-gray2 text-sm">
        Showing
        <strong>{{ displayedProjects.length }}</strong>
        of
        <strong>{{ filteredProjects.length }}</strong>
        projects
      </p>
    </div>

    <div class="projects grid grid-cols-12 gap-4 mt-4">
      <ProjectCard
        v-for="project in displayedProjects"
        :key="project.title"
        :project="project"
        @open="selectedProject = $event"
      />

      <ProjectModal
        :show="selectedProject !== null"
        :project="selectedProject"
        @close="selectedProject = null"
      />

      <div class="col-span-12 flex justify-center items-center">
        <div
          v-if="visibleCount < filteredProjects.length"
          class="flex justify-center mt-8"
        >
          <div
            class="flex flex-col items-center cursor-pointer"
            @click="visibleCount += 4"
          >
            <button type="button" class="btn-showmore px-5 py-1 rounded-xl">
              Show More
            </button>

            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="12"
              height="24"
              viewBox="0 0 12 24"
              style="transform: rotate(90deg)"
            >
              <path d="M0 0h12v24H0z" fill="none" />

              <defs>
                <path
                  id="SVG1pzpbdYY"
                  fill="currentColor"
                  d="m7.588 12.43l-1.061 1.06L.748 7.713a.996.996 0 0 1 0-1.413L6.527.52l1.06 1.06l1.061 1.06l-5.424 5.425z"
                />
              </defs>

              <use
                fill-rule="evenodd"
                href="#SVG1pzpbdYY"
                transform="rotate(-180 5.02 9.505)"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from "vue";

defineOgImage("Portfolio", {
  eyebrow: "PROJECTS • IZANAGI FARIS ASLAM",
  title: "My Projects",
  description:
    "Software engineering projects built with Laravel, Nuxt JS, PostgreSQL, AI, and modern web technologies.",
});

useSeoMeta({
  title: "Projects | Izanagi Faris Aslam",

  description:
    "Explore software engineering projects built with Laravel, Nuxt, PostgreSQL, AI, REST APIs, and modern web technologies by Izanagi Faris Aslam.",

  keywords:
    "Projects, Software Engineering Projects, Backend Projects, Full Stack Projects, Laravel Projects, Nuxt Projects, PostgreSQL, AI Project Showcase, Portfolio Projects",

  ogTitle: "Projects | Izanagi Faris Aslam",

  ogDescription:
    "Selected project showcase from backend, full stack, and AI-related development.",

  twitterCard: "summary_large_image",
});

interface Project {
  id: number;
  title: string;
  image: string;
  featured: boolean;
  category: string[];
  year: string;
  description: string;
  github: string;
  demo: string;
  tags: string[];
  techStack: {
    name: string;
    icon: string;
  }[];
}

const selectedProject = ref<Project | null>(null);

const selectedCategory = ref("All");
const selectedYear = ref("All");

const visibleCount = ref(6);

const nyari = ref("");

const categories = [
  "All",
  "Web Development",
  "UI/UX Design",
  "AI & Machine Learning",
  "3D & Interactive",
  "Game Development",
  "Mobile Apps",
];

const years = computed(() => {
  return [
    "All",
    ...new Set(
      projects
        .map((project) => project.year)
        .sort((a, b) => Number(b) - Number(a)),
    ),
  ];
});

const filteredProjects = computed(() => {
  const keyword = nyari.value.toLowerCase().trim();

  return projects
    .filter((project) => {
      const matchSearch =
        !keyword ||
        project.title.toLowerCase().includes(keyword) ||
        project.category.some((category) =>
          category.toLowerCase().includes(keyword),
        ) ||
        project.description.toLowerCase().includes(keyword) ||
        project.techStack.some((tech) =>
          tech.name.toLowerCase().includes(keyword),
        );

      const matchYear =
        selectedYear.value === "All" || project.year === selectedYear.value;

      const matchCategory =
        selectedCategory.value === "All" ||
        project.category.includes(selectedCategory.value);

      return matchSearch && matchYear && matchCategory;
    })
    .sort((a, b) => Number(b.year) - Number(a.year));
});

const displayedProjects = computed(() => {
  return filteredProjects.value.slice(0, visibleCount.value);
});

watch([nyari, selectedYear, selectedCategory], () => {
  visibleCount.value = 6;
});

const projects: Project[] = [
  {
    id: 1,
    title: "Game Tebak Angka",
    image: "/img/prj/samakanangka.webp",
    featured: false,
    category: ["Game Development"],
    year: "2023",
    description:
      "Game web sederhana yang menguji kecepatan pemain dalam mencocokkan angka dengan batas waktu tertentu menggunakan mekanisme keyboard interaktif.",
    github: "https://github.com/Izanagi05/myint/tree/main/gameku1",
    demo: "https://myintgameku1.vercel.app/",
    tags: [],
    techStack: [
      {
        name: "Nuxt 2",
        icon: "nuxt.svg",
      },
      {
        name: "Vue.js",
        icon: "vue.svg",
      },
      {
        name: "JavaScript",
        icon: "javascript.svg",
      },
    ],
  },

  {
    id: 2,
    title: "Tic Tac Toe",
    image: "/img/prj/tictactoe.webp",
    featured: false,
    category: ["Game Development"],
    year: "2023",
    description:
      "Implementasi permainan Tic Tac Toe berbasis web dengan logika permainan, validasi pemenang, dan antarmuka yang responsif.",
    github:
      "https://github.com/Izanagi05/myint/tree/main/tic-tac-toe/tictactoeku",
    demo: "https://tictactoeku.vercel.app/",
    tags: [],
    techStack: [
      {
        name: "Nuxt 2",
        icon: "nuxt.svg",
      },
      {
        name: "Vue.js",
        icon: "vue.svg",
      },
      {
        name: "JavaScript",
        icon: "javascript.svg",
      },
    ],
  },

  {
    id: 3,
    title: "Rock Paper Scissors",
    image: "/img/prj/guntingkertas.webp",
    featured: false,
    category: ["Game Development"],
    year: "2023",
    description:
      "Permainan Batu, Gunting, Kertas berbasis web dengan sistem random AI sederhana dan animasi interaktif.",
    github: "https://github.com/Izanagi05/myint/tree/main/su-it/suit-game",
    demo: "https://gunting-kertas-batu.vercel.app/",
    tags: [],
    techStack: [
      {
        name: "Nuxt 2",
        icon: "nuxt.svg",
      },
      {
        name: "Vue.js",
        icon: "vue.svg",
      },
      {
        name: "JavaScript",
        icon: "javascript.svg",
      },
    ],
  },

  {
    id: 4,
    title: "3D Portfolio Ramen Store",
    image: "/img/prj/3dweb.webp",
    featured: true,
    category: ["3D & Interactive"],
    year: "2024",
    description:
      "Portfolio interaktif bertema restoran ramen dalam lingkungan 3D, di mana setiap area menampilkan informasi, proyek, dan pengalaman secara eksploratif.",
    github: "",
    demo: "https://zaaasfood.izanagifaris.my.id/",
    tags: [],
    techStack: [
      {
        name: "Three.js",
        icon: "threejs.svg",
      },
      {
        name: "JavaScript",
        icon: "javascript.svg",
      },
      {
        name: "Blender",
        icon: "blender.svg",
      },
    ],
  },

  {
    id: 5,
    title: "Portfolio V1",
    image: "/img/prj/portov1.webp",
    featured: false,
    category: ["Web Development"],
    year: "2024",
    description:
      "Versi pertama website portfolio pribadi yang menampilkan profil, pengalaman, proyek, dan informasi kontak menggunakan Nuxt.",
    github: "",
    demo: "https://izanagifarisaslam.vercel.app/",
    tags: [],
    techStack: [
      {
        name: "Nuxt 2",
        icon: "nuxt.svg",
      },
      {
        name: "Vue.js",
        icon: "vue.svg",
      },
      {
        name: "JavaScript",
        icon: "javascript.svg",
      },
    ],
  },

  {
    id: 6,
    title: "Native Portfolio",
    image: "/img/prj/nativeporto.webp",
    featured: false,
    category: ["Web Development"],
    year: "2025",
    description:
      "Website portfolio pribadi yang dikembangkan tanpa framework menggunakan HTML, CSS, dan JavaScript murni sebagai latihan fundamental web development.",
    github: "",
    demo: "",
    tags: [],
    techStack: [
      {
        name: "HTML",
        icon: "html.svg",
      },
      {
        name: "CSS",
        icon: "css.svg",
      },
      {
        name: "JavaScript",
        icon: "javascript.svg",
      },
    ],
  },

  {
    id: 7,
    title: "CitroCell UI Design",
    image: "/img/prj/figmacitrocal.webp",
    featured: true,
    category: ["UI/UX Design"],
    year: "2025",
    description:
      "Desain aplikasi mobile untuk membantu pengguna memahami kandungan gizi makanan melalui pemindaian, pelacakan konsumsi harian, dan perhitungan kalori serta nutrisi.",
    github: "",
    demo: "https://www.figma.com/proto/aO6fC6AYKIYzWcf4pr21JL/Untitled?node-id=1-1327&p=f&t=jldQ60Z3O3WrUJS0-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A156",
    tags: [],
    techStack: [
      {
        name: "Figma",
        icon: "figma.svg",
      },
    ],
  },

  {
    id: 8,
    title: "3D Landing Page",
    image: "/img/prj/3dspline.webp",
    featured: true,
    category: ["3D & Interactive"],
    year: "2025",
    description:
      "Interactive 3D Ryo Yamada's page combining Spline scenes with smooth Framer Motion animations to create an engaging and modern web experience.",
    github: "",
    demo: "https://myfirstsplinezaa005.framer.website/",
    tags: [],
    techStack: [
      {
        name: "Spline",
        icon: "spline.svg",
      },
      {
        name: "Framer Motion",
        icon: "framer.svg",
      },
    ],
  },

  {
    id: 9,
    title: "Class Portfolio Website",
    image: "/img/prj/portokelas.webp",
    featured: false,
    category: ["Web Development"],
    year: "2024",
    description:
      "Mobile-first portfolio website developed for a classroom project. The application focuses on responsive layouts and an optimized browsing experience across mobile devices.",
    github: "",
    demo: "https://rplu18.vercel.app/",
    tags: [],
    techStack: [
      {
        name: "Nuxt 2",
        icon: "nuxt.svg",
      },
      {
        name: "Vue.js",
        icon: "vue.svg",
      },
      {
        name: "JavaScript",
        icon: "javascript.svg",
      },
    ],
  },
  {
    id: 10,
    title: "INNOFORGE",
    image: "/img/prj/innoforge.webp",
    featured: true,
    category: ["Web Development", "AI & Machine Learning"],
    year: "2026",
    description:
      "AI-powered innovation matchmaking platform yang menghubungkan inovasi mahasiswa vokasi dengan kebutuhan nyata industri melalui semantic search, AI recommendation, interactive chat, dan innovation discovery.",
    github: "",
    demo: "",
    tags: [
      "AI",
      "Semantic Search",
      "Innovation",
      "Industry Matching",
    ],
    techStack: [
      {
        name: "AI",
        icon: "ai.svg",
      },
      {
        name: "Web",
        icon: "web.svg",
      },
    ],
  },
  {
  id: 11,
  title: "DAURIN",
  image: "/img/prj/daurin.webp",
  featured: true,
  category: ["UI/UX Design", "Prototyping"],
  year: "2026",
  description:
    "UI/UX prototype aplikasi daur ulang untuk event Techconfest yang mengusung tema Digital Aksi Ulang, Reward, Interaksi & Navigasi. Daurin dirancang untuk memudahkan proses daur ulang sampah melalui fitur pemindaian sampah otomatis, sistem penukaran poin, dan navigasi menuju stasiun daur ulang terdekat.",
  github: "",
  demo: "",
  tags: [
    "Figma",
    "Prototyping",
    "UI/UX",
  ],
  techStack: [
    {
      name: "Figma",
      icon: "figma.svg",
    },
    {
      name: "UI/UX",
      icon: "uiux.svg",
    },
  ],
},
];
</script>

<style scoped>
.project-categories {
  display: flex;
  align-items: center;
  gap: 0.5rem;

  flex-wrap: wrap;
}

.category-btn {
  border: 1px solid var(--grid-color);
  background: var(--cswhite2);
  color: var(--csgray);
  padding: 0.45rem 0.9rem;
  font-size: 0.85rem;
  cursor: pointer;
  transition:
    color 0.2s ease,
    border-color 0.2s ease,
    background 0.2s ease,
    transform 0.2s ease;
}

.category-btn:hover {
  color: var(--csblack);
  border-color: #52ffd0;
  transform: translateY(-1px);
}

.category-btn.active {
  border-color: var(--grid-color);
  background: var(--cswhite2);

  color: var(--csblack);
}

.project-search {
  display: flex;
  align-items: center;

  gap: 0.75rem;

  padding: 0.8rem 1rem;

  border: 1px solid var(--grid-color);

  border-radius: 14px;

  background: var(--cswhite2);
}

.project-search svg {
  flex-shrink: 0;

  color: var(--csgray);
}

.project-search input {
  width: 100%;

  background: transparent;

  border: none;

  outline: none;

  color: var(--csblack);

  font-size: 0.95rem;
}

.project-search input::placeholder {
  color: var(--csgray);
}

.project-search:focus-within {
  border-color: #52ffd0;
}

@media (max-width: 768px) {
  .project-categories {
    gap: 0.4rem;
  }

  .category-btn {
    padding: 0.4rem 0.75rem;

    font-size: 0.78rem;
  }
}
</style> 