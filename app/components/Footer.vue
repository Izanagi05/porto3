<template>
  <footer class="footer">
    <div class="container grid grid-cols-12">
      <div class="col-span-12 text-center">
        <div class="footer-mobile-contact">
          <span class="footer-contact-label">Let's Connect</span>
          <SocialLinks direction="horizontal" :icon-size="24" />
        </div>

        <p class="text-gray2 footer-copyright">
          © {{ year }} Izanagi Faris Aslam. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const year = new Date().getFullYear();
</script>

<style scoped>
.footer {
  margin-top: 80px;
  padding: 20px 0 16px;
  border-top: 1px solid var(--grid-color);
  background: var(--cswhite);
}

.footer-mobile-contact {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--grid-color);
}

.footer-contact-label {
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--csgray2);
}

.footer-copyright {
  font-size: 0.9rem;
  line-height: 1.7;
}

@media (min-width: 768px) {
  .footer {
    padding: 8px 0;
  }

  .footer-mobile-contact {
    display: none;
  }
}
</style>