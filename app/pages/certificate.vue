<template>
  <div>
    <h3 class="mb-2 flex items-center font-semibold">
<svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24">
	<path d="M0 0h24v24H0z" fill="none" />
	<path fill="currentColor" d="m13 21l2-1l2 1v-7h-4m4-5V7l-2 1l-2-1v2l-2 1l2 1v2l2-1l2 1v-2l2-1m1-7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h7v-2H4V5h16v10h-1v2h1a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2m-9 5H5V6h6m-2 5H5V9h4m2 5H5v-2h6Z" />
</svg>


      &nbsp;My Certificates
    </h3>

    <p class="text-gray2 mb-4">
      A collection of certifications and completed courses that reflect my
      commitment to continuous learning and staying up to date with modern
      software engineering and web technologies.
    </p>

    <div class="line"></div>
    <br />

    <div class="flex items-center justify-between">
      <p style="font-size: small">
        Showing {{ filteredCertificates.length }} of
        {{ certificates.length }} certificates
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

          <input
            v-model="nyari"
            type="text"
            placeholder="Search certificates..."
          />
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
  title: "Certificates | Izanagi Faris Aslam",
  description:
    "Explore certifications and completed courses by Izanagi Faris Aslam, covering software engineering, backend development, full stack development, AI, and modern web technologies.",
  keywords:
    "Certificates, Course Certificates, Software Engineering Certificates, Laravel Certificate, Nuxt Certificate, Backend Development, Web Development Courses",
  ogTitle: "Certificates | Izanagi Faris Aslam",
  ogDescription: "Certificate showcase and learning achievements.",
  ogImage: "/og-image.png",
  twitterCard: "summary_large_image",
});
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
    title: "Memulai Pemrograman dengan Python",
    source: "Dicoding",
    image: "/img/certif/1.webp",
    year: "2024",
    url: "#",
  },
  {
    id: 2,
    title: "Belajar dasar visualisasi data",
    source: "Dicoding",
    image: "/img/certif/2.webp",
    year: "2024",
    url: "#",
  },
  {
    id: 3,
    title: "Machine Learning & AI Buil Real World AI App with Gemini",
    source: "Google Cloud",
    image:
      "/img/certif/build-real-world-ai-applications-with-gemini-and-im.png",
    year: "2026",
    url: "https://www.credly.com/badges/cac0e72b-c5c5-4801-8c92-75fd57cbfc88/public_url",
  },
  {
    id: 4,
    title: "Prompt Design In Vertex AI",
    source: "Google Cloud",
    image: "/img/certif/prompt-design-in-vertex-ai-skill-badge.png",
    year: "2024",
    url: "https://www.credly.com/badges/ecb9d18e-8c70-42bf-b73f-290ba121fa47/linked_in_profile",
  },
  {
    id: 4,
    title: "Google Play Store Listing",
    source: "Google Play Academy",
    image: "/img/certif/studyjam.png",
    year: "2024",
    url: "https://www.credential.net/7f4256da-b9d5-4f47-be08-0049b48c6178#acc.GHusltgo",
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