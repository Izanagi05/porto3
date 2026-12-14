
<template>
  <div>
    <div class="grid-bg"></div>

    <NavBar />

    <div
      class="container grid grid-cols-12 cs-pt cs-pb"
      style="min-height: 100vh"
    > 
      <div class="hidden lg:block md:block md:col-span-2 lg:col-span-2">
        <div class="sidebar">
          <SocialLinks direction="vertical" :icon-size="36" />
        </div>
      </div> 
      <div class="col-span-12 px-2 lg:col-span-7 lg:px-6">
        <NuxtPage />
      </div> 
      <div class="hidden lg:block md:block md:col-span-3 lg:col-span-3 relative">
        <div class="sidebar">
          <div class="flex items"></div>

          <HoloCard
            name="Izanagi Faris Aslam"
            eyebrow="◈ zaasunivers 2.0 ◈"
            photoSrc="/img/poto.webp"
            orgName="Software Engineering"
            brandName="@zaa.frsslm"
            congratsText="Serabutan"
            :bgPattern="['Laravel', 'Nuxt JS', 'DB Designer']"
            badgeText="Let's Connect"
            logoText=""
            yearNumber="4"
          />

          <a
            @click="downloadCV"
            class="project-link btn-default font-medium px-4 py-3 rounded-2xl mt-4"
          >
            Download CV
          </a>
        </div>
      </div>
    </div>

    <Footer />
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue"

const route = useRoute()

const canonicalUrl = computed(() => {
  const path = route.path === "/" ? "/" : route.path.replace(/\/+$/, "")
  return `https://www.izanagifaris.my.id${path}`
})

defineOgImage("Portfolio", {
  title: "Izanagi Faris Aslam",
  description:
    "Software Engineering student building backend and full stack apps with Laravel, Nuxt JS, and PostgreSQL.",
})

useSeoMeta({
  title: "Izanagi Faris Aslam | Full Stack Developer",

  description:
    "Portfolio of Izanagi Faris Aslam — Software Engineering student building backend and full stack apps with Laravel, Nuxt, and PostgreSQL.",

  author: "Izanagi Faris Aslam",
  creator: "Izanagi Faris Aslam",
  publisher: "Izanagi Faris Aslam",

  robots: "index, follow",

  twitterCard: "summary_large_image",

  ogTitle: "Izanagi Faris Aslam | Full Stack Developer",

  ogDescription:
    "Portfolio of Izanagi Faris Aslam — Software Engineering student building backend and full stack apps with Laravel, Nuxt, and PostgreSQL.",
})

useHead({
  titleTemplate: "%s",
  htmlAttrs: {
    lang: "en",
  },

  link: [
    {
      rel: "canonical",
      href: canonicalUrl,
    },

    {
      rel: "icon",
      href: "/favicon.ico",
    },
  ],
})

const downloadCV = () => {
  const link = document.createElement("a")

  link.href = "/cv/Izanagi-Faris-Aslam-CV.pdf"
  link.download = "Izanagi-Faris-Aslam-CV.pdf"

  document.body.appendChild(link)

  link.click()

  document.body.removeChild(link)
}
</script>
