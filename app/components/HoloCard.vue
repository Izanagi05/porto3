<template>
  <div class="holo-stage">
    <div
      class="tilt-shell"
      ref="shell"
      @mousemove="move"
      @mouseleave="leave"
      @touchmove="move"
      @touchend="leave"
    >
      <div
        class="holo-card"
        ref="card"
        :class="{ flipped: isFlipped }"
        @click="flipCard"
      >
        <div class="card-inner">
          <!-- FRONT / DESAIN UTAMA TIDAK DIUBAH -->
          <section class="card-face front">
            <div class="noise"></div>
            <div class="bgtext">
              <span v-for="(w, i) in bgWords" :key="i">{{ w }} </span>
            </div>
            <div class="watermark">{{ logoText }}</div>

            <div class="header">
              <div class="badge">{{ eyebrow }}</div>
              <div class="name">{{ name }}</div>
            </div>

            <div class="photowrap">
              <div class="photoframe">
                <img :src="photoSrc" :alt="name" />
              </div>
              <div v-if="congratsText" class="congrats-tag">
                {{ congratsText }}
              </div>
            </div>

            <div class="footer">
              <div class="yearline">
                <span class="yearnum">{{ yearNumber }}</span>
                <span class="yearlabel">Years of<br> Learning in<br />{{ orgName }}</span>
              </div>
              <div class="brand">{{ brandName }}</div>
            </div>

            <div v-if="badgeText" class="achievement">
              <span class="pill">{{ badgeText }}</span>
            </div>

            <div class="reflection" ref="refl"></div>
          </section>

          <!-- BACK / KOSONG ISI TEKS ROLE -->
          <section class="card-face back">
            <div class="back-core">
              <div class="back-kicker">ROLE</div>
              <div class="back-role">{{ currentRole }}</div>
              <div class="back-note">click to return</div>
            </div>
          </section>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "HoloCard",
  props: {
    name: { type: String, default: "asdasdasd" },
    eyebrow: { type: String, default: "lkjkljlk" },
    photoSrc: { type: String, required: true },
    yearNumber: { type: [String, Number], default: 1 },
    orgName: { type: String, default: "smmsns" },
    brandName: { type: String, default: "sakkslww" },
    badgeText: { type: String, default: "lestss" },
    congratsText: { type: String, default: "llll" },
    logoText: { type: String, default: "kkkk" },
    bgPattern: {
      type: Array,
      default: () => ["MONOKROM", "FRAME"],
    },
    bgWordCount: { type: Number, default: 40 },
    roles: {
      type: Array,
      default: () => [
        "Serabutan",
        "Backend Dev",
        "Problem Solver",
        "Frontend Dev",
        "UI Builder",
      ],
    },
  },
  data() {
    return {
      bgWordsCache: [],
      isFlipped: false,
      activeRoleIndex: -1,
    };
  },
  computed: {
    bgWords() {
      const out = [];
      for (let i = 0; i < this.bgWordCount; i++) {
        out.push(this.bgPattern[i % this.bgPattern.length]);
      }
      return out;
    },
    currentRole() {
      const idx = this.activeRoleIndex < 0 ? 0 : this.activeRoleIndex;
      return this.roles[idx % this.roles.length] || "";
    },
  },
  mounted() {
    const shell = this.$refs.shell;
    const refl = this.$refs.refl;

    shell.addEventListener("mousemove", (event) => {
      const rect = shell.getBoundingClientRect();
      const relX = (event.clientX - rect.left) / rect.width;
      const relY = (event.clientY - rect.top) / rect.height;
      const rotY = (relX - 0.5) * 30;
      const rotX = (relY - 0.5) * -30;

      shell.style.transform = `rotateY(${rotY}deg) rotateX(${rotX}deg)`;
      shell.style.transition = "0s";

      const lightX = this.scale(relX, 0, 1, 130, -30);
      const lightY = this.scale(relY, 0, 1, 130, -30);
      refl.style.backgroundImage = `radial-gradient(circle at ${lightX}% ${lightY}%, rgba(255,255,255,.9) 0%, rgba(255,255,255,0) 60%)`;
      refl.style.opacity = 1;
    });

    shell.addEventListener("mouseleave", () => {
      shell.style.transform = "rotateY(0deg) rotateX(0deg)";
      shell.style.transition = ".6s ease";
      refl.style.opacity = 0;
    });

    shell.addEventListener("touchmove", (event) => {
      const rect = shell.getBoundingClientRect();
      const relX = (event.touches[0].clientX - rect.left) / rect.width;
      const relY = (event.touches[0].clientY - rect.top) / rect.height;
      const rotY = (relX - 0.5) * 30;
      const rotX = (relY - 0.5) * -30;

      shell.style.transform = `rotateY(${rotY}deg) rotateX(${rotX}deg)`;
      shell.style.transition = "0s";

      const lightX = this.scale(relX, 0, 1, 130, -30);
      const lightY = this.scale(relY, 0, 1, 130, -30);
      refl.style.backgroundImage = `radial-gradient(circle at ${lightX}% ${lightY}%, rgba(255,255,255,.9) 0%, rgba(255,255,255,0) 60%)`;
      refl.style.opacity = 1;
    });

    shell.addEventListener("touchend", () => {
      shell.style.transform = "rotateY(0deg) rotateX(0deg)";
      shell.style.transition = ".6s ease";
      refl.style.opacity = 0;
    });
  },
  methods: {
    scale(x, inMin, inMax, outMin, outMax) {
      return ((x - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;
    },
    move() {
      // sengaja kosong, karena efek mouse ditangani via event listener di mounted()
    },
    leave() {
      // sengaja kosong, karena efek mouse ditangani via event listener di mounted()
    },
    flipCard() {
      const card = this.$refs.card;
      if (!card) return;

      if (!this.isFlipped) {
        this.activeRoleIndex = (this.activeRoleIndex + 1) % this.roles.length;
      }

      this.isFlipped = !this.isFlipped;

      card.classList.remove("flip-pop");
      void card.offsetWidth;
      card.classList.add("flip-pop");
    },
  },
};
</script>

<style scoped>
.holo-stage {
  display: flex;
  justify-content: center;
  perspective: 1200px;
}

.tilt-shell {
  transform-style: preserve-3d;
  transition: transform 0.6s ease;
}

.holo-card {
  position: relative;
  width: 280px;
  height: 400px;
  border-radius: 18px;
  cursor: pointer;
  touch-action: none;
  transform-style: preserve-3d;
  transition: transform 0.6s ease;
}

.holo-card.flip-pop .card-inner {
  animation: flipCartoon 720ms cubic-bezier(0.18, 1.12, 0.24, 1) both;
}

.card-inner {
  position: absolute;
  inset: 0;
  transform-style: preserve-3d;
  transition: transform 0.72s ease;
}

.holo-card.flipped .card-inner {
  transform: rotateY(180deg);
}

.card-face {
  position: absolute;
  inset: 0;
  border-radius: 18px;
  overflow: hidden;
  backface-visibility: hidden;
  transform-style: preserve-3d;
  background: var(--card-bg);
  border:2px 
  ; 
  /* background: linear-gradient(var(--card-bg), var(--card-bg)) padding-box,
    repeating-linear-gradient(
        135deg,
        var(--card-border) 0 6px,
        var(--card-pattern) 6px 12px
      )
      border-box; */
      border: 3px solid var(--csgray2);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.6);
}

.card-face.back {
  transform: rotateY(180deg);
}

.card-face .noise {
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    0deg,
    rgba(255, 255, 255, 0.03) 0 1px,
    transparent 1px 3px
  );
  transform: translateZ(3px);
}

.card-face .bgtext {
  position: absolute;
  inset: 0;
  display: flex;
  flex-wrap: wrap;
  align-content: flex-start;
  color: var(--card-bgtext);
  font-weight: 800;
  font-size: 34px;
  line-height: 34px;
  letter-spacing: 2px;
  user-select: none;
  padding: 6px;
  transform: translateZ(2px);
}

.watermark {
  position: absolute;
  right: 6px;
  top: 60px;
  writing-mode: vertical-rl;
  font-size: 44px;
  font-weight: 900;
  color: rgba(255, 255, 255, 0.06);
  z-index: 1;
  transform: translateZ(1px);
}

.header {
  position: relative;
  z-index: 5;
  padding: 16px 18px 0;
  transform: translateZ(40px);
  color: var(--card-text);
}

.header .badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 10px;
  letter-spacing: 1px;
  /* color:var(--card-muted); */
    background: rgba(82, 255, 208, 0.1);
    border: 1px solid rgba(82, 255, 208, 0.3);
    color: #0aa37b;
  text-transform: uppercase;
}

.header .name {
  font-size: 22px;
  font-weight: 800;
  margin-top: 4px;
  color: var(--card-text);
  text-shadow: none;
  text-shadow: 0 0 8px rgba(255, 255, 255, 0.4);
}

.photowrap {
  position: relative;
  margin: 14px auto 0;
  width: 170px;
  height: 170px;
  transform: translateZ(70px);
}

.photoframe {
  position: absolute;
  inset: 0;
 border:3px solid var(--card-border);
box-shadow:none;
  border-radius: 10px; 
  overflow: hidden;
}

.photoframe img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(1) contrast(1.1);
}

.congrats-tag {
  position: absolute;
  bottom: -10px;
  right: -10px;
  background:var(--card-pill-bg);
color:var(--card-pill-text);
  font-size: 9px;
  font-weight: 800;
  padding: 4px 8px;
  border-radius: 20px;
  letter-spacing: 0.5px;
}

.footer {
  position: relative;
  z-index: 5;
  transform: translateZ(50px);
  padding: 20px 18px 0;
}

.footer .yearline {
  display: flex;
  align-items: center;
  gap: 8px;
}

.footer .yearnum {
  font-size: 52px;
  font-weight: 900;
  color: var(--card-text);
  text-shadow: none;
}

.footer .yearlabel {
  font-size: 13px;
  color:var(--card-muted);
}

.footer .brand {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 6px;
  font-size: 13px;
  font-weight: 600;
  color:var(--card-text);
}

.footer .brand .dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background:var(--card-text);
}

.achievement {
  position: absolute;
  bottom: 26px;
  right: 18px;
  transform: translateZ(50px);
}

.achievement .pill {
  background:var(--card-pill-bg);
color:var(--card-pill-text);
  font-size: 10px;
  font-weight: 800;
  padding: 5px 10px;
  border-radius: 20px;
}

.reflection {
  position: absolute;
  inset: 0;
  z-index: 80;
  mix-blend-mode: soft-light;
  opacity: 0;
  transition: opacity 0.15s ease;
  pointer-events: none;
}

.back-core {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  text-align: center;
  padding: 24px;
  color:var(--card-text);
text-shadow:none;
  transform: translateZ(40px);
}

.back-kicker {
  font-size: 10px;
  letter-spacing: 3px;
  /* color:var(--card-muted); */
  color: #0aa37b;
  text-transform: uppercase;
  margin-bottom: 10px;
}

.back-role {
  font-size: 28px;
  font-weight: 900;
  line-height: 1.05;
  text-transform: uppercase;
  text-shadow:none;
}

.back-note {
  margin-top: 10px;
  font-size: 10px;
  letter-spacing: 1px;
  color:var(--card-muted);
  text-transform: uppercase;
}

@keyframes flipCartoon {
  0% {
    transform: rotateY(0deg) scale(1);
  }
  22% {
    transform: rotateY(42deg) scale(1.06, 0.94);
  }
  48% {
    transform: rotateY(92deg) scale(0.86, 1.12);
  }
  70% {
    transform: rotateY(145deg) scale(1.05, 0.96);
  }
  86% {
    transform: rotateY(172deg) scale(0.98, 1.02);
  }
  100% {
    transform: rotateY(180deg) scale(1);
  }
}
</style>