<template>
  <div class="">
    <div class="availability-wrapper">
      <span class="availability-badge p-2">
        <span class="availability-dot">
          <span class="availability-dot-ping"></span>
          <span class="availability-dot-core"></span>
        </span>
        Available for Collaboration
      </span>
    </div>
    <div class="flex" v-if="lgAndUp">
      <h1 class="mb-2">Hey buddy 👋, Im&nbsp;</h1>
      <ScrambleText
        tag="h1"
        text="Izanagi"
        class="mb-4"
        :interval-min="1000"
        :interval-max="7500"
      />
    </div>
    <div class="" v-else>
      <h1 class="mb-2">Hey buddy 👋,</h1>
      <div class="flex" style="font-size: x-large">
        <h1 class="mb-2">Im&nbsp;</h1>
        <ScrambleText
          tag="h1"
          text="Izanagi"
          class="mb-4"
          :interval-min="1000"
          :interval-max="7500"
        />
      </div>
    </div>
    <div :class="[ mdAndUp?'':'justify-between','flex mb-4 text-gray2']">
      <div  :class="['mr-2 flex items-center']">
        <svg v-if="mdAndUp"
          width="15"
          height="15"
          viewBox="0 0 15 15"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M9.875 7.5C9.875 8.81168 8.81168 9.875 7.5 9.875C6.18832 9.875 5.125 8.81168 5.125 7.5C5.125 6.18832 6.18832 5.125 7.5 5.125C8.81168 5.125 9.875 6.18832 9.875 7.5Z"
            fill="currentColor"
          ></path>
        </svg>
        <span :style="{
  fontSize: mdAndUp ? 'normal' : 'small'
}"> Software Engineer </span>
      </div>
      <div :class="['flex items-center']">
        <svg v-if="mdAndUp"
          width="15"
          height="15"
          viewBox="0 0 15 15"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M9.875 7.5C9.875 8.81168 8.81168 9.875 7.5 9.875C6.18832 9.875 5.125 8.81168 5.125 7.5C5.125 6.18832 6.18832 5.125 7.5 5.125C8.81168 5.125 9.875 6.18832 9.875 7.5Z"
            fill="currentColor"
          ></path>
        </svg>
        <span :style="{
  fontSize: mdAndUp ? 'normal' : 'small'
}"> Based in Indonesia </span>
      </div>
    </div>
    <p class="text-justify mb-4 text-csblack">
      I am a Software Engineering student passionate about building software and
      continuously learning new technologies. Beyond writing code, I enjoy
      exploring open-source projects, studying software architecture, and
      understanding the complete software lifecycle. I actively follow industry
      trends, engage with developer communities, and believe that every
      challenge and failure is an opportunity to grow into a better engineer.
    </p>
    <br />
    <div class="line"></div>
    <div class="mt-4">
      <h3 class="mb-2 flex items-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="30"
          height="30"
          viewBox="0 0 24 24"
        >
          <path d="M0 0h24v24H0z" fill="none" />
          <path
            fill="currentColor"
            d="M12 21q-3.15 0-5.575-1.912T3.275 14.2q-.1-.375.15-.687t.675-.363q.4-.05.725.15t.45.6q.6 2.25 2.475 3.675T12 19q2.925 0 4.963-2.037T19 12t-2.037-4.962T12 5q-1.725 0-3.225.8T6.25 8H8q.425 0 .713.288T9 9t-.288.713T8 10H4q-.425 0-.712-.288T3 9V5q0-.425.288-.712T4 4t.713.288T5 5v1.35q1.275-1.6 3.113-2.475T12 3q1.875 0 3.513.713t2.85 1.924t1.925 2.85T21 12t-.712 3.513t-1.925 2.85t-2.85 1.925T12 21m1-9.4l2.5 2.5q.275.275.275.7t-.275.7t-.7.275t-.7-.275l-2.8-2.8q-.15-.15-.225-.337T11 11.975V8q0-.425.288-.712T12 7t.713.288T13 8z"
          />
        </svg>

        &nbsp;Work Experience
      </h3>
      <p class="mb-4 text-gray2">
        A summary of my professional, academic, and project experiences that
        have shaped my journey as a Software Engineer.
      </p>
      <br />
      <div class="timeline mb-4">
        <div
          v-for="(experience, index) in experiences"
          :key="index"
          class="timeline-item"
        >
          <div class="timeline-marker"></div>
          <div class="timeline-content">
            <div class="flex justify-between">
              <div>
                <div class="flex items-center">
                  <p class="font-semibold">
                    {{ experience.company }}
                  </p>
                  <span class="text-gray location" style="font-size: small">
                    • {{ experience.location }}
                  </span>
                </div>
                <p class="text-gray mt-1">
                  {{ experience.position }}
                </p>
              </div>
              <p class="text-gray2 font-medium">
                {{ experience.period }}
              </p>
            </div>
          </div>
        </div>
      </div>
      <!-- <br /> -->
      <div class="line"></div>
    </div>
    <div class="mt-4">
      <h3 class="mb-2 flex items-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="30"
          height="30"
          viewBox="0 0 24 24"
        >
          <path d="M0 0h24v24H0z" fill="none" />
          <path
            fill="currentColor"
            d="M12 8a4 4 0 0 1 4 4a4 4 0 0 1-4 4a4 4 0 0 1-4-4a4 4 0 0 1 4-4m0 2a2 2 0 0 0-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2m-2 12c-.25 0-.46-.18-.5-.42l-.37-2.65c-.63-.25-1.17-.59-1.69-.99l-2.49 1.01c-.22.08-.49 0-.61-.22l-2-3.46a.493.493 0 0 1 .12-.64l2.11-1.66L4.5 12l.07-1l-2.11-1.63a.493.493 0 0 1-.12-.64l2-3.46c.12-.22.39-.31.61-.22l2.49 1c.52-.39 1.06-.73 1.69-.98l.37-2.65c.04-.24.25-.42.5-.42h4c.25 0 .46.18.5.42l.37 2.65c.63.25 1.17.59 1.69.98l2.49-1c.22-.09.49 0 .61.22l2 3.46c.13.22.07.49-.12.64L19.43 11l.07 1l-.07 1l2.11 1.63c.19.15.25.42.12.64l-2 3.46c-.12.22-.39.31-.61.22l-2.49-1c-.52.39-1.06.73-1.69.98l-.37 2.65c-.04.24-.25.42-.5.42zm1.25-18l-.37 2.61c-1.2.25-2.26.89-3.03 1.78L5.44 7.35l-.75 1.3L6.8 10.2a5.55 5.55 0 0 0 0 3.6l-2.12 1.56l.75 1.3l2.43-1.04c.77.88 1.82 1.52 3.01 1.76l.37 2.62h1.52l.37-2.61c1.19-.25 2.24-.89 3.01-1.77l2.43 1.04l.75-1.3l-2.12-1.55c.4-1.17.4-2.44 0-3.61l2.11-1.55l-.75-1.3l-2.41 1.04a5.42 5.42 0 0 0-3.03-1.77L12.75 4z"
          />
        </svg>

        &nbsp;Services
      </h3>
      <p class="">
        I help transform ideas into modern, maintainable, and scalable software
        solutions with a strong focus on backend architecture and user
        experience.
      </p>
      <br />
      <div class="grid grid-cols-12 gap-4 mt-4">
        <div
          v-for="service in services"
          :key="service.title"
          class="col-span-12 md:col-span-6"
        >
          <h3 class="mb-2">
            {{ service.title }}
          </h3>

          <p class="text-gray2">
            {{ service.description }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup  lang="ts">
const { lgAndUp, mdAndUp } = useBreakpoint();
useSeoMeta({
  title: "Izanagi Faris Aslam | Software Engineer",
  description:
    "Portfolio of Izanagi Faris Aslam, a Software Engineering student specializing in backend and full stack development with Laravel, Nuxt, PostgreSQL, and modern web technologies.",
  keywords:
    "Software Engineer, Backend Developer, Full Stack Developer, Laravel Developer, Nuxt Developer, PostgreSQL, REST API, Web Developer Portfolio, Indonesia",
  ogTitle: "Izanagi Faris Aslam | Software Engineer",
  ogDescription:
    "Portfolio, services, and experience in backend and full stack development.",
  ogImage: "/og-image.png",
  twitterCard: "summary_large_image",
});
const experiences = [
  {
    company: "PT Traspac Makmur Sejahtera",
    location: "Jakarta, Indonesia",
    period: "Desember 2022 - Maret 2023",
    position: "Web Developer, UI/UX Design",
  },
  {
    company: "PT Traspac Makmur Sejahtera",
    location: "Jakarta, Indonesia",
    period: "Juli 2023 - Oktober 2023",
    position: "Web Developer, UI/UX Design, Web Tester",
  },
];
const services = [
  {
    title: "Backend Web Development",
    icon: "backend",
    description:
      "Building REST APIs, authentication systems, role-based authorization, ORM relationships, caching strategies, background jobs, and scalable backend architectures.",
  },
  {
    title: "Full Stack Web Development",
    icon: "stack",
    description:
      "Developing responsive web applications with modern frontend architecture, state management, API integration, form validation, and optimized user experiences.",
  },
  {
    title: "Database Design",
    icon: "database",
    description:
      "Designing normalized database schemas, defining relationships, indexing, query optimization, migrations, and data modeling for scalable applications.",
  },
  {
    title: "UI & Product Design",
    icon: "figma",
    description:
      "Designing user-centered interfaces, interactive prototypes, design systems, and developer-friendly UI components with a focus on usability.",
  },
]; 
</script>
