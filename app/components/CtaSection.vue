<template>
  <div class="">
    <h3 class="mb-2 flex items-center font-semibold">
      <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24">
        <path d="M0 0h24v24H0z" fill="none" />
        <path
          fill="currentColor"
          d="M12 4a4 4 0 0 1 4 4a4 4 0 0 1-4 4a4 4 0 0 1-4-4a4 4 0 0 1 4-4m0 2a2 2 0 0 0-2 2a2 2 0 0 0 2 2a2 2 0 0 0 2-2a2 2 0 0 0-2-2m0 7c2.67 0 8 1.33 8 4v3H4v-3c0-2.67 5.33-4 8-4m0 1.9c-2.97 0-6.1 1.46-6.1 2.1v1.1h12.2V17c0-.64-3.13-2.1-6.1-2.1"
        />
      </svg>
      &nbsp;Contact
    </h3>

    <p class="text-gray2 mb-4">
      If you have an idea, collaboration opportunity, internship offer, or freelance project, feel free to reach out.
    </p>

    <div class="line"></div>

    <div class="cta-box mt-6">
      <span class="cross tl"></span>
      <span class="cross tr"></span>
      <span class="cross bl"></span>
      <span class="cross br"></span>

      <div class="cta-center">
        <div v-if="!showForm" class="cta-box-pd">
          <h2>If you think the same way, let's connect.</h2>

          <p>
            Whether you're building something new, exploring collaboration, or solving a technical challenge,
            I’d love to hear from you.
          </p>

          <div class="flex justify-center gap-4 mt-6">
            <button
              class="btn-default font-medium px-5 py-3 rounded-xl"
              @click="showForm = true"
            >
              Get in Touch →
            </button>
          </div>
        </div>

        <div v-else class="cta-box-pd-input">
          <h2>Get in Touch</h2>
          <p class="text-gray2">
            Fill in the form below and I’ll reply as soon as possible.
          </p>

          <div class="contact-form grid grid-cols-12 mt-6 gap-4">
            <div class="col-span-12 lg:col-span-6">
              <input v-model="name" class="mb-4" type="text" placeholder="Your Name" />
              <input v-model="email" class="mb-4" type="email" placeholder="Email" />
              <input v-model="subject" class="mb-4" type="text" placeholder="Subject" />
            </div>

            <div class="col-span-12 lg:col-span-6">
              <textarea
                v-model="message"
                rows="5"
                placeholder="Message"
              ></textarea>
            </div>

            <div class="col-span-12 flex flex-col sm:flex-row justify-end gap-4 mt-4">
              <button
                class="btn-default font-medium px-5 py-3 rounded-xl"
                @click="send"
                :disabled="loading"
              >
                {{ loading ? "Sending..." : "Send Message" }}
              </button>

              <button
                class="btn-default-outline font-medium px-5 py-3 rounded-xl"
                @click="showForm = false"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import axios from "axios";

useSeoMeta({
  title: "Contact | Izanagi Faris Aslam",
  description:
    "Get in touch with Izanagi Faris Aslam for collaboration, freelance work, internship opportunities, or software engineering discussions.",
  keywords:
    "Contact Izanagi Faris Aslam, Software Engineer Contact, Freelance Developer, Internship, Collaboration, Backend Developer, Full Stack Developer",
  ogTitle: "Contact | Izanagi Faris Aslam",
  ogDescription:
    "Contact page for collaboration, freelance, internship, and software engineering discussion.",
  ogImage: "/og-image.png",
  twitterCard: "summary_large_image",
});

const showForm = ref(false);

const name = ref("");
const email = ref("");
const subject = ref("");
const message = ref("");
const loading = ref(false);

const send = async () => {
  if (!name.value || !email.value || !subject.value || !message.value) {
    alert("Mohon lengkapi semua data.");
    return;
  }

  loading.value = true;

  try {
    await axios.post("https://formspree.io/f/mdorzkzp", {
      email: email.value,
      message:
        "Name: " +
        name.value +
        "\nSubject: " +
        subject.value +
        "\nMessage: " +
        message.value,
    });

    alert("Pesan berhasil dikirim.");

    name.value = "";
    email.value = "";
    subject.value = "";
    message.value = "";
    showForm.value = false;
  } catch (e) {
    alert("Gagal mengirim pesan.");
  }

  loading.value = false;
};
</script>

<style scoped>
.cta-box {
  position: relative;
  border: 1px solid var(--grid-color);
  background: var(--cswhite2);
  border-radius: 24px;
  overflow: hidden;
}

.cta-center {
  padding: 28px;
}

.cta-box-pd,
.cta-box-pd-input {
  max-width: 900px;
  margin: 0 auto;
}

.cta-box h2 {
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 1.3;
  text-align: center;
  color: var(--csblack);
}

.cta-box p {
  margin-top: 12px;
  text-align: center;
  color: var(--csgray);
  line-height: 1.7;
}

.cross {
  position: absolute;
  width: 12px;
  height: 12px;
  border: 1.5px solid var(--grid-color);
}

.cross.tl { top: 12px; left: 12px; border-right: 0; border-bottom: 0; }
.cross.tr { top: 12px; right: 12px; border-left: 0; border-bottom: 0; }
.cross.bl { bottom: 12px; left: 12px; border-right: 0; border-top: 0; }
.cross.br { bottom: 12px; right: 12px; border-left: 0; border-top: 0; }

.contact-form input,
.contact-form textarea {
  width: 100%;
  padding: 14px 16px;
  border: 1px solid var(--grid-color);
  border-radius: 12px;
  background: var(--cswhite);
  color: var(--csblack);
  outline: none;
  transition: 0.25s;
}

.contact-form input:focus,
.contact-form textarea:focus {
  border-color: #52ffd0;
}

.contact-form textarea {
  resize: vertical;
  min-height: 140px;
}

.btn-default-outline {
  background: transparent;
  border: 1px solid var(--grid-color);
  color: var(--csblack);
  transition: 0.25s;
}

.btn-default-outline:hover {
  border-color: #52ffd0;
  background: var(--csbtnhoverblack);
}

@media (max-width: 640px) {
  .cta-center {
    padding: 20px;
  }

  .cta-box h2 {
    font-size: 1.25rem;
  }
}
</style>