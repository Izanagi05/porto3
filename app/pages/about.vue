<template>
  <div class="" >
    <div v-if="smAndDown">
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
    <br>
    </div>
    <h3 class="mb-2 flex items-center font-semibold">
    <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24">
	<path d="M0 0h24v24H0z" fill="none" />
	<path fill="currentColor" d="M12 4a4 4 0 0 1 4 4a4 4 0 0 1-4 4a4 4 0 0 1-4-4a4 4 0 0 1 4-4m0 2a2 2 0 0 0-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2m0 7c2.67 0 8 1.33 8 4v3H4v-3c0-2.67 5.33-4 8-4m0 1.9c-2.97 0-6.1 1.46-6.1 2.1v1.1h12.2V17c0-.64-3.13-2.1-6.1-2.1" />
</svg>
      &nbsp;About Me
    </h3>
    <p class="text-gray2 mb-4">
      Learn more about my journey, technical interests, skills, and the
      technologies I use to build modern software.
    </p>
    <div class="line"></div>
    <p class="mt-4 mb-4">
      I am a Software Engineering student passionate about building software and
      continuously learning new technologies. Beyond writing code, I enjoy
      exploring open-source projects, studying software architecture, and
      understanding the complete software lifecycle. My primary interest lies in
      backend and full stack development, where I enjoy designing reliable
      systems and solving real-world problems through technology. I actively
      keep up with emerging technologies, engage with developer communities, and
      continuously improve my skills through personal projects, experimentation,
      and hands-on learning. I believe that curiosity, continuous learning, and
      learning from failure are essential to becoming a better Software
      Engineer. Rather than simply using technologies, I enjoy understanding how
      they work, why they are designed that way, and how they can be applied to
      build reliable, maintainable, and scalable software.
    </p>
    <br />
    <div class="line"></div>
    <div class="skill mt-4 mb-4">
      <h3 class="mb-2 flex items-center font-semibold">
        <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24">
	<path d="M0 0h24v24H0z" fill="none" />
	<path fill="currentColor" d="M10.588 21.413Q10 20.825 10 20h4q0 .825-.587 1.413T12 22t-1.412-.587M8 19v-2h8v2zm.25-3q-1.725-1.025-2.738-2.75T4.5 9.5q0-3.125 2.188-5.312T12 2t5.313 2.188T19.5 9.5q0 2.025-1.012 3.75T15.75 16zm.6-2h6.3q1.125-.8 1.738-1.975T17.5 9.5q0-2.3-1.6-3.9T12 4T8.1 5.6T6.5 9.5q0 1.35.613 2.525T8.85 14M12 14" />
</svg>
        &nbsp;Skils
      </h3>
      <p class="text-gray2">Technical skills and tools I have learned and continuously improve through academic projects, personal development, and real-world practice.</p>
    </div>
    <div class="list-skill mb-4">
      <div class="running-container mt-4">
        <div class="running running-left">
          <div
            class="skill-item rounded-2xl mr-4 py-3 px-6"
            v-for="(tc, i) in [...specialized, ...specialized]"
            :key="'left' + i"
          >
            <img :src="'/img/icon/' + tc.src" height="20" class="mr-2" />
            <p class="text-gray">{{ tc.expm }}</p>
          </div>
        </div>
      </div>

      <div class="running-container mt-4">
        <div class="running running-right">
          <div
            class="skill-item rounded-2xl mr-4 py-3 px-6"
            v-for="(tc, i) in [...specialized, ...specialized]"
            :key="'right' + i"
          >
            <img :src="'/img/icon/' + tc.src" height="20" class="mr-2" />
            <p class="text-gray">{{ tc.expm }}</p>
          </div>
        </div>
      </div>
    </div>
    <br />
    <div class="line"></div>
    <div class="skill mt-4 mb-4">
      <h3 class="mb-2 flex items-center font-semibold">
       <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24">
	<path d="M0 0h24v24H0z" fill="none" />
	<path fill="none" stroke="currentColor" stroke-width="1.5" d="m5.212 15.111l-2.687-2.687a.6.6 0 0 1 0-.848l2.687-2.687a.6.6 0 0 1 .848 0l2.687 2.687a.6.6 0 0 1 0 .848L6.06 15.111a.6.6 0 0 1-.848 0Zm6.364 6.364l-2.687-2.687a.6.6 0 0 1 0-.849l2.687-2.687a.6.6 0 0 1 .848 0l2.687 2.687a.6.6 0 0 1 0 .849l-2.687 2.687a.6.6 0 0 1-.848 0Zm0-12.727L8.889 6.06a.6.6 0 0 1 0-.848l2.687-2.687a.6.6 0 0 1 .848 0l2.687 2.687a.6.6 0 0 1 0 .848l-2.687 2.688a.6.6 0 0 1-.848 0Zm6.364 6.363l-2.687-2.687a.6.6 0 0 1 0-.848l2.687-2.687a.6.6 0 0 1 .848 0l2.687 2.687a.6.6 0 0 1 0 .848l-2.687 2.687a.6.6 0 0 1-.848 0Z" />
</svg>

        &nbsp;Tech Stack
      </h3>
      <p class="text-gray2">These are the technologies I frequently use and continue exploring to build reliable, maintainable, and scalable software solutions.</p>
      <div class="tech-stack mt-4">
  <div
    v-for="tech in techStacks"
    :key="tech.name"
    class="tech-card rounded-2xl"
  >
    <img
      :src="'/img/icon/' + tech.icon"
      :alt="tech.name"
      class="tech-icon"
    />

    <div class="tech-content">
      <h4>{{ tech.name }}</h4>
      <p class="text-gray2">
        {{ tech.description }}
      </p>
    </div>
  </div>
</div>
    </div>

    <br />
    <CtaSection />
  </div>
</template>

<script setup lang="ts" >

const { smAndDown } = useBreakpoint();
useSeoMeta({
  title: 'About | Izanagi Faris Aslam',
  description:
    'Learn more about Izanagi Faris Aslam, a Software Engineering student specializing in backend and full stack development, software architecture, continuous learning, and modern web technologies.',
  keywords:
    'About Izanagi Faris Aslam, Software Engineering Student, Backend Developer, Full Stack Developer, Laravel, Nuxt, PostgreSQL, REST API, Software Architecture, Web Development',
  ogTitle:
    'About | Izanagi Faris Aslam',
  ogDescription:
    'Learn about my background, technical skills, technology stack, and continuous learning journey in software engineering.',
  ogImage:
    '/og-image.png',
  twitterCard:
    'summary_large_image',
})
import { ref } from "vue";

const specialized = ref([
  { expm: "HTML", src: "thtml.png" },
  { expm: "CSS", src: "tcss.png" },
  { expm: "Vuetify", src: "tvtv.png" },
  { expm: "JavaScript", src: "tjs.png" },
  { expm: "PHP", src: "tphp.png" },
  { expm: "Nuxt Js", src: "tnjs.png" },
  { expm: "Laravel", src: "tlv.png" },
  { expm: "Supabase", src: "tspbs.png" },
  { expm: "MYSQL", src: "tsql.png" },
  { expm: "Postman", src: "tpm.png" },
  { expm: "Github", src: "github.png" },
  { expm: "Git", src: "tgit.png" },
  { expm: "Figma", src: "tfm.png" },
]);
const techStacks = [
  {
    name: "Nuxt JS",
    icon: "tnjs.png",
    category: "Frontend",
    description:
      "Frontend framework built on Vue for creating fast, SEO-friendly, and maintainable web applications with SSR and CSR support.",
  },
  {
    name: "Laravel",
    icon: "tlv.png",
    category: "Backend",
    description:
      "Backend framework used to build REST APIs, authentication systems, business logic, and scalable web applications.",
  },
  {
    name: "PostgreSQL",
    icon: "tpostgres.png",
    category: "Database",
    description:
      "Reliable relational database system used to design efficient data models and build scalable applications with strong SQL capabilities.",
  },
]
</script>
<style scoped>
.tech-stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: 20px;
}

.tech-card {
  display: flex;
  align-items: center;
  gap: 18px;

  padding: 18px 22px;

  background: var(--cswhite2);
  border: 1.5px solid var(--grid-color);

  transition: 0.25s;
}

.tech-card:hover {
  border-color: #52ffd0;
}

.tech-icon {
  width: 52px;
  height: 52px;
  object-fit: contain;
  flex-shrink: 0;
}

.tech-content {
  flex: 1;
}

.tech-content h4 {
  margin: 0 0 6px;
  font-size: 1rem;
  font-weight: 600;
}

.tech-content p {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.6;
}
</style>