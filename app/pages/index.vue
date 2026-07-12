<template>
  <div class="">
    <div class="availability-wrapper ">
      <span class="availability-badge p-2">
        <span class="availability-dot">
          <span class="availability-dot-ping"></span>
          <span class="availability-dot-core"></span>
        </span>
        Available for Internship, Freelance & Collaboration
      </span>
    </div>
    <div class="flex">
      <h1 class="mb-2">Hey buddy 👋, Im&nbsp;</h1>
      <ScrambleText
        tag="h1"
        text="Izanagi"
        class="mb-4"
        :interval-min="1000"
        :interval-max="7500"
      />
    </div>
    <ul class="mb-4 flex text-gray2" style="list-style: none">
      <li class="mr-2 flex items-center">
        <svg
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
        <span> Software Engineer </span>
      </li>
      <li class="flex items-center">
        <svg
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
        <span> Based in Indonesia </span>
      </li>
    </ul> 
    <p class="text-justify mb-4 text-csblack">
    I am a Software Engineering student passionate about building software and continuously learning new technologies. Beyond writing code, I enjoy exploring open-source projects, studying software architecture, and understanding the complete software lifecycle. I actively follow industry trends, engage with developer communities, and believe that every challenge and failure is an opportunity to grow into a better engineer.
    </p>
    <br />
    <div class="line"></div>
    <div class="mt-4">
      <h3 class="mb-2 flex items-center">
        <svg
          width="15"
          height="15"
          viewBox="0 0 15 15"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          class="size-5"
        >
          <path
            d="M13.15 7.49998C13.15 4.66458 10.9402 1.84998 7.50002 1.84998C4.7217 1.84998 3.34851 3.90636 2.76336 4.99997H4.5C4.77614 4.99997 5 5.22383 5 5.49997C5 5.77611 4.77614 5.99997 4.5 5.99997H1.5C1.22386 5.99997 1 5.77611 1 5.49997V2.49997C1 2.22383 1.22386 1.99997 1.5 1.99997C1.77614 1.99997 2 2.22383 2 2.49997V4.31318C2.70453 3.07126 4.33406 0.849976 7.50002 0.849976C11.5628 0.849976 14.15 4.18537 14.15 7.49998C14.15 10.8146 11.5628 14.15 7.50002 14.15C5.55618 14.15 3.93778 13.3808 2.78548 12.2084C2.16852 11.5806 1.68668 10.839 1.35816 10.0407C1.25306 9.78536 1.37488 9.49315 1.63024 9.38806C1.8856 9.28296 2.17781 9.40478 2.2829 9.66014C2.56374 10.3425 2.97495 10.9745 3.4987 11.5074C4.47052 12.4963 5.83496 13.15 7.50002 13.15C10.9402 13.15 13.15 10.3354 13.15 7.49998ZM7 10V5.00001H8V10H7Z"
            fill="currentColor"
            fill-rule="evenodd"
            clip-rule="evenodd"
          ></path>
        </svg>
        &nbsp; Work Experience
      </h3>
      <p class="mb-4 text-gray2">A summary of my professional, academic, and project experiences that have shaped my journey as a Software Engineer.</p>
      <br />
      <div class="timeline">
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
      <br />
      <div class="line"></div>
    </div>
    <div class="mt-4">
      <h3 class="mb-2 flex items-center">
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
        &nbsp; Services
      </h3>
      <p class="">I help transform ideas into modern, maintainable, and scalable software solutions with a strong focus on backend architecture and user experience.</p>
      <br />
      <div class="grid grid-cols-12">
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
useSeoMeta({
  title: 'Izanagi Faris Aslam | Software Engineer',
 description:
'Portfolio of Izanagi Faris Aslam, a Software Engineering student specializing in backend and full stack development with Laravel, Nuxt, PostgreSQL, and modern web technologies.',
 keywords:
    'Software Engineer, Backend Developer, Full Stack Developer, Laravel Developer, Nuxt Developer, PostgreSQL, REST API, Web Developer Portfolio, Indonesia',
  ogTitle: 'Izanagi Faris Aslam | Software Engineer',
  ogDescription:
    'Portfolio, services, and experience in backend and full stack development.',
  ogImage: '/og-image.png',
  twitterCard: 'summary_large_image',
})
const experiences = [
  {
    company: "PT Blablabla",
    location: "Indonesia",
    period: "Maret 2026 - Present",
    position: "Backend Developer",
  },
  {
    company: "PT mencari cinta",
    location: "Indonesia",
    period: "Januari 2025 - Februari 2026",
    position: "Fullstack Developer",
  },
  {
    company: "Freelance",
    location: "Remote",
    period: "2024 - 2025",
    position: "Frontend Developer",
  },
];
const services = [
  {
    title: "Backend Development",
    icon: "backend",
    description:
      "Designing REST APIs, authentication systems, database architecture, and server-side applications using Laravel and PostgreSQL.",
  },
  {
    title: "Full Stack Development",
    icon: "stack",
    description:
      "Building responsive web applications with Nuxt, Vue, Laravel, and modern development practices from frontend to backend.",
  },
  {
    title: "UI & Product Design",
    icon: "figma",
    description:
      "Creating clean interfaces and interactive user experiences with Figma while keeping usability and developer implementation in mind.",
  },
  {
    title: "Database Design",
    icon: "database",
    description:
      "Designing efficient relational database structures with PostgreSQL and MySQL that prioritize maintainability and scalability.",
  },
]

// const startExperience = async () => {
//   navigateTo("/video");
//   console.log("ppp");
// };
</script>
