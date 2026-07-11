<template>
  <div class="cta-box  mt-4">
    <span class="cross tl"></span>
    <span class="cross tr"></span>
    <span class="cross bl"></span>
    <span class="cross br"></span>

    <div class="cta-center">
      <div v-if="!showForm" class="cta-box-pd">
        <h2>If you think the same way, let's connect.</h2>

        <p>
          Whether you're building the next big thing or solving a system-level
          challenge, I'd love to explore opportunities where we can dig deeper
          together.
        </p>

        <div class="flex justify-center gap-4 mt-6">
          <button
            class="btn-default font-medium px-4 py-3 rounded-xl"
            @click="showForm = true"
          >
            Get in Touch →
          </button>
        </div>
      </div>

      <div v-else class="cta-box-pd-input">
        <h2>Get in Touch</h2>
        <p class="text-gray2">Getintouchhhhhhhh</p>

        <div class="contact-form grid grid-cols-12 mt-6 gap-4">
          <div :class="[lgAndUp ? 'col-span-6' : 'col-span-12']">
            <input class="mb-4" v-model="name" type="text" placeholder="Your Name" />

            <input class="mb-4" v-model="email" type="email" placeholder="Email" />

            <input class="mb-4" v-model="subject" type="text" placeholder="Subject" />
          </div>
          <div :class="['flex items-center', lgAndUp ? 'col-span-6' : 'col-span-12']">
            <textarea
              v-model="message"
              rows="5"
              placeholder="Message"
            ></textarea>
          </div>
          <div class="col-span-12 flex justify-end gap-4 mt-4">
            <button class="btn-default font-medium px-4 py-3 rounded-xl" @click="send" :disabled="loading">
              {{ loading ? "Sending..." : "Send Message" }}
            </button>

            <button class="btn-default-outline font-medium px-4 py-3 rounded-xl" @click="showForm = false">Cancel</button>
          </div>

        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import axios from "axios";

const showForm = ref(false);

const name = ref("");
const email = ref("");
const subject = ref("");
const message = ref("");

const loading = ref(false);
const { lgAndUp, mdAndUp } = useBreakpoint();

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
.contact-form input,
.contact-form textarea {
  width: 100%;
  padding: 14px 16px;

  border: 1px solid var(--grid-color);
  border-radius: 12px;

  background: var(--cswhite2);
  color: var(--csblack);

  outline: none;
}

.contact-form input:focus,
.contact-form textarea:focus {
  border-color: #52ffd0;
}

.contact-form textarea {
  resize: vertical;
  min-height: 140px;
}
</style>