<template>
  <div>
    <!-- HEADER -->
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
          d="m13 21l2-1l2 1v-7h-4m4-5V7l-2 1l-2-1v2l-2 1l2 1v2l2-1l2 1v-2l2-1m1-7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h7v-2H4V5h16v10h-1v2h1a2 2 0 0 0-2-2V5h16v10h-1v2h1a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2m-9 5H5V6h6m-2 5H5V9h4m2 5H5v-2h6Z"
        />
      </svg>

      &nbsp;My Certificates
    </h1>

    <!-- DESCRIPTION -->
    <p class="text-gray2 mb-4">
      A collection of certifications and completed courses that reflect my
      commitment to continuous learning and staying up to date with modern
      software engineering and web technologies.
    </p>

    <!-- DIVIDER -->
    <div class="line"></div>
    <br />

    <!-- FILTER + SEARCH -->
    <div class="grid grid-cols-12 mb-6">
      <!-- YEAR -->
      <div class="col-span-2 mr-4">
        <select
          v-model="selectedYear"
          class="project-select"
        >
          <option
            v-for="year in years"
            :key="year"
            :value="year"
          >
            {{ year }}
          </option>
        </select>
      </div>

      <!-- SEARCH -->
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
            placeholder="Search certificate, platform..."
          />
        </div>
      </div>
    </div>

    <!-- RESULT COUNT -->
    <div class="flex items-center justify-between mb-5">
      <p class="text-gray2 text-sm">
        Showing
        <strong>{{ displayedCertificates.length }}</strong>
        of
        <strong>{{ filteredCertificates.length }}</strong>
        certificates
      </p>
    </div>

    <!-- CERTIFICATE GRID -->
    <div class="projects grid grid-cols-12 gap-4 mt-4">
      <CertificateCard
        v-for="certificate in displayedCertificates"
        :key="certificate.id"
        :certificate="certificate"
        @open="selectedCertificate = $event"
      />

      <!-- MODAL -->
      <CertificateModal
        :show="selectedCertificate !== null"
        :certificate="selectedCertificate"
        @close="selectedCertificate = null"
      />
    </div>

    <!-- SHOW MORE -->
    <div
      v-if="visibleCount < filteredCertificates.length"
      class="col-span-12 flex justify-center items-center"
    >
      <div
        class="grid justify-center mt-8 cursor-pointer"
        @click="visibleCount += 6"
      >
        <button class="btn-showmore px-5 py-1 rounded-xl">
          Show More
        </button>

        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="12"
          height="24"
          viewBox="0 0 12 24"
          style="transform: rotate(90deg);"
        >
          <path
            d="M0 0h12v24H0z"
            fill="none"
          />

          <defs>
            <path
              id="certificate-arrow"
              fill="currentColor"
              d="m7.588 12.43l-1.061 1.06L.748 7.713a.996.996 0 0 1 0-1.413L6.527.52l1.06 1.06l1.061 1.06l-5.424 5.425z"
            />
          </defs>

          <use
            href="#certificate-arrow"
            transform="rotate(-180 5.02 9.505)"
          />
        </svg>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { useSeoMeta } from "#imports";

defineOgImage("Portfolio", {
  eyebrow: "CERTIFICATES • IZANAGI FARIS ASLAM",
  title: "My Certificates",
  description:
    "Certifications and completed courses in software engineering, backend development, AI, and modern web technologies.",
});

useSeoMeta({
  title: "Certificates | Izanagi Faris Aslam",
  description:
    "Certifications and completed courses by Izanagi Faris Aslam covering software engineering, backend development, AI, and modern web technologies.",
  keywords:
    "Certificates, Course Certificates, Software Engineering Certificates, Laravel Certificate, Nuxt Certificate, Backend Development, Web Development Courses",
  ogTitle: "Certificates | Izanagi Faris Aslam",
  ogDescription:
    "Certificate showcase and learning achievements.",
  twitterCard: "summary_large_image",
});

interface Certificate {
  id: number;
  title: string;
  source: string;
  image: string;
  year: string;
  url: string;
}

const selectedCertificate = ref<Certificate | null>(null);

const selectedYear = ref("All");
const visibleCount = ref(6);
const nyari = ref("");

const certificates: Certificate[] = [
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
    title: "Belajar Dasar Visualisasi Data",
    source: "Dicoding",
    image: "/img/certif/2.webp",
    year: "2024",
    url: "#",
  },

  {
    id: 3,
    title:
      "Machine Learning & AI Build Real World AI App with Gemini",
    source: "Google Cloud",
    image:
      "/img/certif/build-real-world-ai-applications-with-gemini-and-im.png",
    year: "2026",
    url:
      "https://www.credly.com/badges/cac0e72b-c5c5-4801-8c92-75fd57cbfc88/public_url",
  },

  {
    id: 4,
    title: "Prompt Design In Vertex AI",
    source: "Google Cloud",
    image:
      "/img/certif/prompt-design-in-vertex-ai-skill-badge.png",
    year: "2024",
    url:
      "https://www.credly.com/badges/ecb9d18e-8c70-42bf-b73f-290ba121fa47/linked_in_profile",
  },

  {
    id: 5,
    title: "Google Play Store Listing",
    source: "Google Play Academy",
    image: "/img/certif/studyjam.png",
    year: "2024",
    url:
      "https://www.credential.net/7f4256da-b9d5-4f47-be08-0049b48c6178#acc.GHusltgo",
  },
];

/* =========================
   YEARS
========================= */

const years = computed(() => {
  return [
    "All",
    ...new Set(
      certificates
        .map((certificate) => certificate.year)
        .sort((a, b) => Number(b) - Number(a))
    ),
  ];
});

/* =========================
   FILTER
========================= */

const filteredCertificates = computed(() => {
  const keyword = nyari.value.toLowerCase().trim();

  return certificates
    .filter((certificate) => {
      const matchSearch =
        !keyword ||
        certificate.title.toLowerCase().includes(keyword) ||
        certificate.source.toLowerCase().includes(keyword);

      const matchYear =
        selectedYear.value === "All" ||
        certificate.year === selectedYear.value;

      return matchSearch && matchYear;
    })
    .sort(
      (a, b) =>
        Number(b.year) - Number(a.year)
    );
});

/* =========================
   DISPLAYED CERTIFICATES
========================= */

const displayedCertificates = computed(() => {
  return filteredCertificates.value.slice(
    0,
    visibleCount.value
  );
});

/* =========================
   RESET PAGINATION
========================= */

watch(
  [nyari, selectedYear],
  () => {
    visibleCount.value = 6;
  }
);
</script>
 