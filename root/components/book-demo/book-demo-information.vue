<script setup>
import { ref, onMounted } from 'vue';

const calendlyIframe = ref(null);

onMounted(() => {
    calendlyIframe.value.src += `&embed_domain=${window.location.hostname}`;
});
</script>

<template>
    <div class="calendly-inline-widget">
        <iframe ref="calendlyIframe"
            src="https://calendly.com/ideazsabbir/30min?embed_domain=yourdomain.com&embed_type=Inline" width="100%"
            height="700" frameborder="0" scrolling="no" style="min-width: 320px; height: 700px;">
        </iframe>
    </div>
</template>

<style scoped></style>