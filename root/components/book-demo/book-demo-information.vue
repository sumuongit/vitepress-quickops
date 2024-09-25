<script setup>
  import { ref, onMounted } from 'vue';

  const calendlyIframe = ref(null);

  onMounted(() => {
    if (typeof window !== 'undefined') {
      calendlyIframe.value.src += `&embed_domain=${window.location.hostname}`;
    }
  });
</script>

<template>
  <div class="calendly-inline-widget">
    <iframe
      ref="calendlyIframe"
      src="https://calendly.com/ideazsabbir/30min?embed_domain=yourdomain.com&embed_type=Inline"
      width="100%"
      height="700"
      frameborder="0"
      scrolling="no"
      style="min-width: 320px; height: 700px"
      class="iframe-height"
    >
    </iframe>
  </div>
</template>

<style scoped>
  /* Adjust size for a 1280px screen */
  @media screen and (max-width: 1280px) {
  }

  /* Further adjustments for smaller screens */
  @media screen and (max-width: 768px) {
    .iframe-height {
      height: 100vh !important;
    }
  }

  @media screen and (max-width: 480px) {
  }
</style>
