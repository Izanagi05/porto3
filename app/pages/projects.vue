<template>
  <div class="">
    <h3 class="mb-2 flex items-center font-semibold">
      <svg
        width="15"
        height="15"
        viewBox="0 0 15 15"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        class="size-5"
      >
        <path
          d="M9.96424 2.68571C10.0668 2.42931 9.94209 2.13833 9.6857 2.03577C9.4293 1.93322 9.13832 2.05792 9.03576 2.31432L5.03576 12.3143C4.9332 12.5707 5.05791 12.8617 5.3143 12.9642C5.5707 13.0668 5.86168 12.9421 5.96424 12.6857L9.96424 2.68571ZM3.85355 5.14646C4.04882 5.34172 4.04882 5.6583 3.85355 5.85356L2.20711 7.50001L3.85355 9.14646C4.04882 9.34172 4.04882 9.6583 3.85355 9.85356C3.65829 10.0488 3.34171 10.0488 3.14645 9.85356L1.14645 7.85356C0.951184 7.6583 0.951184 7.34172 1.14645 7.14646L3.14645 5.14646C3.34171 4.9512 3.65829 4.9512 3.85355 5.14646ZM11.1464 5.14646C11.3417 4.9512 11.6583 4.9512 11.8536 5.14646L13.8536 7.14646C14.0488 7.34172 14.0488 7.6583 13.8536 7.85356L11.8536 9.85356C11.6583 10.0488 11.3417 10.0488 11.1464 9.85356C10.9512 9.6583 10.9512 9.34172 11.1464 9.14646L12.7929 7.50001L11.1464 5.85356C10.9512 5.6583 10.9512 5.34172 11.1464 5.14646Z"
          fill="currentColor"
          fill-rule="evenodd"
          clip-rule="evenodd"
        ></path>
      </svg>
      &nbsp; My Projects
    </h3>
    <p class="text-gray2 mb-4">A collection of projects that reflects my journey in software engineering. Each project represents an opportunity to explore new technologies, solve real-world problems, and deepen my understanding of software architecture, backend systems, and modern web development.</p>
    <div class="line"></div>
    <br />
    <!-- <p>Filter</p> -->
    <div class="flex items-center justify-between">
      <p style="font-size: small">
        Showing {{ filteredProjects.length }} of {{ projects.length }} projects
      </p>
      <div>
        <div class="project-search mt-4 mb-6">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.3-4.3"></path>
          </svg>

          <input v-model="nyari" type="text" placeholder="Search projects..." />
        </div>
      </div>
    </div>
    <div class="projects grid grid-cols-12 gap-8 mt-4">
      <ProjectCard
        v-for="project in filteredProjects"
        :key="project.title"
        :project="project"
        @open="selectedProject = $event"
      />

      <ProjectModal
        :show="selectedProject !== null"
        :project="selectedProject"
        @close="selectedProject = null"
      />
    </div>
  </div>
</template>

<script setup lang="ts"> 
useSeoMeta({
  title: 'Projects | Izanagi Faris Aslam',
  description:
    'Explore software engineering projects built with Laravel, Nuxt, PostgreSQL, AI, REST APIs, and modern web technologies by Izanagi Faris Aslam.',
  keywords:
    'Projects, Software Engineering Projects, Backend Projects, Full Stack Projects, Laravel Projects, Nuxt Projects, PostgreSQL, AI Project Showcase, Portfolio Projects',
  ogTitle: 'Projects | Izanagi Faris Aslam',
  ogDescription:
    'Selected project showcase from backend, full stack, and AI-related development.',
  ogImage: '/og-image.png',
  twitterCard: 'summary_large_image',
})
interface Project {
  id: number;
  title: string;
  image: string;

  featured: boolean;
  category: string;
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
import { computed, ref } from "vue";
const selectedProject = ref<Project | null>(null);
const categories = ["All", "Web Development", "Web3 & Blockchain", "Security"];

const selected = ref("All");

const nyari = ref("");
const filteredProjects = computed(() => {
  const keyword = nyari.value.toLowerCase().trim();

  if (!keyword) return projects;

  return projects.filter((project) => {
    return (
      project.title.toLowerCase().includes(keyword) ||
      project.category.toLowerCase().includes(keyword) ||
      project.description.toLowerCase().includes(keyword) ||
      project.techStack.some((tech) =>
        tech.name.toLowerCase().includes(keyword)
      )
    );
  });
});
const projects = [
  {
    title: "GainJar: Payroll Stream Protocol",
    image: "https://picsum.photos/500/320?1",

    featured: true,
    category: "Web3 & Blockchain",
    year: "2026",

    description:
      "Smart contract protocol enabling real-time salary streaming with secure on-chain payroll infrastructure.",

    github: "https://github.com/izanagi/gainjar",
    demo: "https://gainjar.vercel.app",

    techStack: [
      { name: "Solidity", icon: "solidity.svg" },
      { name: "Foundry", icon: "foundry.svg" },
      { name: "Arbitrum", icon: "arbitrum.svg" },
      { name: "Next.js", icon: "nextjs.svg" },
      { name: "TypeScript", icon: "typescript.svg" },
    ],
  },

  {
    title: "Smart Contract Audit Portfolio",
    image: "https://picsum.photos/500/320?2",

    featured: true,
    category: "Security",
    year: "2026",

    description:
      "Collection of competitive smart contract security audits and vulnerability reports from various audit platforms.",

    github: "https://github.com/izanagi/smart-contract-audits",
    demo: "https://audits.izanagi.dev",

    techStack: [
      { name: "Solidity", icon: "solidity.svg" },
      { name: "Foundry", icon: "foundry.svg" },
      { name: "Slither", icon: "slither.svg" },
      { name: "CodeHawks", icon: "codehawks.svg" },
    ],
  },

  {
    title: "VokaHub",
    image: "https://picsum.photos/500/320?3",

    featured: false,
    category: "AI Platform",
    year: "2025",

    description:
      "AI-powered innovation marketplace connecting research, industry partners, and universities.",

    github: "https://github.com/izanagi/vokahub",
    demo: "https://vokahub.id",

    techStack: [
      { name: "Laravel", icon: "laravel.svg" },
      { name: "Nuxt", icon: "nuxt.svg" },
      { name: "MySQL", icon: "mysql.svg" },
      { name: "Supabase", icon: "supabase.svg" },
    ],
  },
];
</script>
<style scoped>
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
</style>