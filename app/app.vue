<template>
  <div>
    <div class="grid-bg"></div>
    <NavBar />

    <div
      class="container grid grid-cols-12 cs-pt cs-pb"
      style="min-height: 100vh"
    >
      <div class="col-span-2" v-if="lgAndUp">
        <div class="sidebar gap-4">
          <a
            href="https://id.linkedin.com/in/izanagi-faris-aslam-2b81842a2"
            target="_blank"
            rel="noopener noreferrer"
            class=""
          >
            <div class="icon-cta rounded-full p-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="36"
                height="36"
                viewBox="0 0 24 24"
              >
                <path d="M0 0h24v24H0z" fill="none" />
                <path
                  fill="currentColor"
                  d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93zM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37z"
                />
              </svg>
            </div>
          </a>

          <a
            href="https://github.com/Izanagi05/"
            target="_blank"
            rel="noopener noreferrer"
            class=""
          >
            <div class="icon-cta rounded-full p-2">
              <svg
                class=""
                xmlns="http://www.w3.org/2000/svg"
                width="36"
                height="36"
                viewBox="0 0 24 24"
              >
                <path d="M0 0h24v24H0z" fill="none" />
                <path
                  fill="currentColor"
                  d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5c.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34c-.46-1.16-1.11-1.47-1.11-1.47c-.91-.62.07-.6.07-.6c1 .07 1.53 1.03 1.53 1.03c.87 1.52 2.34 1.07 2.91.83c.09-.65.35-1.09.63-1.34c-2.22-.25-4.55-1.11-4.55-4.92c0-1.11.38-2 1.03-2.71c-.1-.25-.45-1.29.1-2.64c0 0 .84-.27 2.75 1.02c.79-.22 1.65-.33 2.5-.33s1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02c.55 1.35.2 2.39.1 2.64c.65.71 1.03 1.6 1.03 2.71c0 3.82-2.34 4.66-4.57 4.91c.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2"
                />
              </svg>
            </div>
          </a>

          <a
            href="https://www.instagram.com/zaa.frsslm"
            target="_blank"
            rel="noopener noreferrer"
            class=""
          >
            <div class="icon-cta rounded-full p-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="36"
                height="36"
                viewBox="0 0 24 24"
              >
                <path d="M0 0h24v24H0z" fill="none" />
                <path
                  fill="currentColor"
                  d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4zm9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8A1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5a5 5 0 0 1-5 5a5 5 0 0 1-5-5a5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3a3 3 0 0 0 3 3a3 3 0 0 0 3-3a3 3 0 0 0-3-3"
                />
              </svg>
            </div>
          </a>

          <a
            href="mailto:izanagifarisaslam5@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            class=""
          >
            <div class="icon-cta rounded-full p-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="36"
                height="36"
                viewBox="0 0 24 24"
              >
                <path d="M0 0h24v24H0z" fill="none" />
                <path
                  fill="currentColor"
                  d="M20 18h-2V9.25L12 13L6 9.25V18H4V6h1.2l6.8 4.25L18.8 6H20m0-2H4c-1.11 0-2 .89-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2"
                />
              </svg>
            </div>
          </a>
        </div>
      </div>

      <div :class="[lgAndUp ? 'col-span-7 px-4' : 'col-span-12 px-2', ' ']">
        <NuxtPage />
      </div>

      <div class="col-span-3" style="position: relative" v-if="lgAndUp">
        <div class="sidebar">
          <div class="flex items"></div>
          <HoloCard
            name="Izanagi Faris Aslam"
            eyebrow="◈ zaasunivers 2.0 ◈"
            photoSrc="./img/poto.webp"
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

    <LoadingScreen v-if="showLoading" class="loading-overlay" />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue"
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
  ogImage: "/og-image.png",
})

useHead({
  htmlAttrs: { lang: "en" },
  link: [
    { rel: "canonical", href: "https://www.izanagifaris.my.id/" },
    { rel: "icon", href: "/favicon.ico" },
    { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" }, 
    { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" },
  ], 
})

const { lgAndUp } = useBreakpoint()

const showLoading = ref(true)

const downloadCV = () => {
  const link = document.createElement("a")
  link.href = "/cv/Izanagi-Faris-Aslam-CV.pdf"
  link.download = "Izanagi-Faris-Aslam-CV.pdf"
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

onMounted(() => {
  setTimeout(() => {
    showLoading.value = false
  }, 1600)
})
</script>

<style scoped>
.loading-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>