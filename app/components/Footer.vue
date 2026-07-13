<template>
  <footer class="footer">
    <div class="container grid grid-cols-12">
      <div class="col-span-12 text-center">
        <p class="text-gray2">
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
.footer{
  margin-top:80px;
  padding:8px 0;

  border-top:1px solid var(--grid-color);
  background:var(--cswhite);
}

.footer p{
  font-size:.9rem;
  line-height:1.7;
}
</style>