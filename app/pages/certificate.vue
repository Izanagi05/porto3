<template>
  <div>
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
        />
      </svg>
      &nbsp; My Certificates
    </h3>

    <p class="text-gray2 mb-4">
      A collection of certifications and completed courses that reflect my commitment to continuous learning and staying up to date with modern software engineering and web technologies.
    </p>

    <div class="line"></div>
    <br />

    <div class="flex items-center justify-between">
      <p style="font-size: small">
        Showing {{ filteredCertificates.length }} of {{ certificates.length }} certificates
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

          <input v-model="nyari" type="text" placeholder="Search certificates..." />
        </div>
      </div>
    </div>

    <div class="projects grid grid-cols-12 gap-8 mt-4">
      <CertificateCard
        v-for="certificate in filteredCertificates"
        :key="certificate.id"
        :certificate="certificate"
        @open="selectedCertificate = $event"
      />

      <CertificateModal
        :show="selectedCertificate !== null"
        :certificate="selectedCertificate"
        @close="selectedCertificate = null"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Certificates | Izanagi Faris Aslam',
  description: 
'Explore certifications and completed courses by Izanagi Faris Aslam, covering software engineering, backend development, full stack development, AI, and modern web technologies.',
  keywords:
    'Certificates, Course Certificates, Software Engineering Certificates, Laravel Certificate, Nuxt Certificate, Backend Development, Web Development Courses',
  ogTitle: 'Certificates | Izanagi Faris Aslam',
  ogDescription:
    'Certificate showcase and learning achievements.',
  ogImage: '/og-image.png',
  twitterCard: 'summary_large_image',
})
import { computed, ref } from "vue";

interface Certificate {
  id: number;
  title: string;
  source: string;
  image: string;
  year: string;
  url: string;
}

const selectedCertificate = ref<Certificate | null>(null);
const nyari = ref("");

const certificates = [
  {
    id: 1,
    title: "Responsive Web Design",
    source: "freeCodeCamp",
    image: "https://picsum.photos/700/450?1",
    year: "2025",
    url: "https://example.com",
  },
  {
    id: 2,
    title: "JavaScript Algorithms and Data Structures",
    source: "freeCodeCamp",
    image: "https://picsum.photos/700/450?2",
    year: "2025",
    url: "https://example.com",
  },
  {
    id: 3,
    title: "Google UX Design Certificate",
    source: "Coursera",
    image: "https://picsum.photos/700/450?3",
    year: "2026",
    url: "https://example.com",
  },
  {
    id: 4,
    title: "Belajar Dasar Pemrograman Web",
    source: "Dicoding",
    image: "https://picsum.photos/700/450?4",
    year: "2024",
    url: "https://example.com",
  },
];

const filteredCertificates = computed(() => {
  const keyword = nyari.value.toLowerCase().trim();

  if (!keyword) return certificates;

  return certificates.filter((certificate) => {
    return (
      certificate.title.toLowerCase().includes(keyword) ||
      certificate.source.toLowerCase().includes(keyword) ||
      certificate.year.toLowerCase().includes(keyword)
    );
  });
});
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