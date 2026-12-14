<template>
  <nav>
    <div class="container grid grid-cols-12">
      <div class="nav-desktop col-start-3 col-span-7 px-4 justify-between items-center">
        <div >
          <ul class="rute flex justify-start font-semibold">
            <li class="mr-6">
              <nuxt-link to="/">Home</nuxt-link>
            </li>
            <li class="mr-6">
              <nuxt-link to="/projects">Projects</nuxt-link>
            </li>
            <li class="mr-6">
              <nuxt-link to="/certificate">Certificate</nuxt-link>
            </li>
            <li class="mr-6">
              <nuxt-link to="/about">About</nuxt-link>
            </li>
            <li class="mr-6">
              <nuxt-link to="/contact">Contact</nuxt-link>
            </li>
          </ul>
        </div> 
        <button
          class="icon-cta p-2 rounded-full"
          @click="toggleTheme"
          :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
        >
          <svg
            v-if="!isDark"
            xmlns="http://www.w3.org/2000/svg"
            class="size-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 3v1m0 16v1m8-9h1M3 12H2m15.364 6.364.707.707M5.929 5.929l-.707-.707m12.142 0-.707.707M5.929 18.071l-.707.707M12 8a4 4 0 100 8 4 4 0 000-8z"
            />
          </svg>

          <svg
            v-else
            xmlns="http://www.w3.org/2000/svg"
            class="size-5"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              d="M21.75 15.5A9.75 9.75 0 0112.5 2.25a.75.75 0 00-.83.97 8.25 8.25 0 1010.08 10.08.75.75 0 00-.97-.83z"
            />
          </svg>
        </button>
      </div>
      <div class="nav-mobile col-span-12">
         <div class="flex justify-between items-center" >
           <button class="menu-btn" @click="openSidebar" aria-label="Open menu">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="icon icon-tabler icon-tabler-menu stroke-foreground"
              width="30"
              height="30"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
              fill="none"
              stroke-linecap="round"
              stroke-linejoin="round" 
            >
              <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
              <path d="M4 8l16 0"></path>
              <path d="M4 16l16 0"></path>
            </svg>
          </button>
             <button
          class="icon-cta p-2 rounded-full"
          @click="toggleTheme"
          :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
        >
          <svg
            v-if="!isDark"
            xmlns="http://www.w3.org/2000/svg"
            class="size-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 3v1m0 16v1m8-9h1M3 12H2m15.364 6.364.707.707M5.929 5.929l-.707-.707m12.142 0-.707.707M5.929 18.071l-.707.707M12 8a4 4 0 100 8 4 4 0 000-8z"
            />
          </svg>

          <svg
            v-else
            xmlns="http://www.w3.org/2000/svg"
            class="size-5"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              d="M21.75 15.5A9.75 9.75 0 0112.5 2.25a.75.75 0 00-.83.97 8.25 8.25 0 1010.08 10.08.75.75 0 00-.97-.83z"
            />
          </svg>
        </button>
         </div>
      </div>
    </div>
  </nav>

  <div
    class="sidebar-overlay"
    :class="{ active: sidebarOpen }"
    @click="closeSidebar"
  ></div>

  <div
    class="sidebar"
    :class="{ active: sidebarOpen }"
  >
    <div class="sidebar-header">
      <button @click="closeSidebar" class="close-btn" aria-label="Close menu">
        ✕
      </button>
    </div>

    <ul class="sidebar-menu">
      <li>
        <nuxt-link to="/" @click="closeSidebar">Home</nuxt-link>
      </li>
      <li>
        <nuxt-link to="/projects" @click="closeSidebar">Projects</nuxt-link>
      </li>
      <li>
        <nuxt-link to="/certificate" @click="closeSidebar">Certificate</nuxt-link>
        </li>
      <li>
        <nuxt-link to="/about" @click="closeSidebar">About</nuxt-link>
      </li>
      <li>
        <nuxt-link to="/contact" @click="closeSidebar">Contact</nuxt-link>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";

const isDark = ref(false);
const sidebarOpen = ref(false);

const openSidebar = () => {
  sidebarOpen.value = true;
};

const closeSidebar = () => {
  sidebarOpen.value = false;
};

const toggleTheme = () => {
  isDark.value = !isDark.value;
  document.documentElement.classList.toggle("dark", isDark.value);
  localStorage.setItem("theme", isDark.value ? "dark" : "light");
};

onMounted(() => {
  const theme = localStorage.getItem("theme");

  if (theme === "dark") {
    isDark.value = true;
    document.documentElement.classList.add("dark");
  }
});
</script>

<style scoped>
.nav-desktop {
  display: none;
}

.nav-mobile {
  display: block;
}

@media (min-width: 1024px) {
  .nav-desktop {
    display: flex;
  }

  .nav-mobile {
    display: none;
  }
}

.menu-btn{
  background:none;
  border:none;
  cursor:pointer;
  display:flex;
  align-items:center;
  justify-content:center;
}

.sidebar-overlay{
  position:fixed;
  inset:0;
  background:rgba(0,0,0,.45);
  opacity:0;
  visibility:hidden;
  transition:.3s;
  z-index:99;
}

.sidebar-overlay.active{
  opacity:1;
  visibility:visible;
}

.sidebar{
  position:fixed;
  display: flex;
  justify-content: flex-start;
  top:0;
  left:0;
  width:280px;
  height:100vh;
  background:var(--cswhite);
  transform:translateX(-100%);
  transition:.3s;
  z-index:999;
  padding:20px;

}

.sidebar.active{
  transform:translateX(0);
}

.sidebar-header{
  width:100%;
  display:flex;
  justify-content:flex-end;
}

.close-btn{
  background:none;
  border:none;
  cursor:pointer;
  font-size:26px;
  color:var(--csblack);
  line-height:1;
}

.sidebar-menu{
  width:100%;
  list-style:none;
  padding:0;
  margin:80px 0 0 20px;
}

.sidebar-menu li{
  margin-bottom:20px;
}

.sidebar-menu a{
  color:var(--csblack);
  text-decoration:none;
  font-weight:600;
}
</style>