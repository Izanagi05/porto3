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
      &nbsp; About Me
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