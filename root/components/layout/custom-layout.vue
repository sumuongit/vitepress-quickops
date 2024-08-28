<script setup>
import '../../.vitepress/theme/style.css'
import AOS from 'aos';
import 'aos/dist/aos.css';

AOS.init({
  offset: 200, // Offset (in pixels) from the original trigger point
  duration: 800, // Animation duration (in milliseconds)
  easing: 'ease', // Easing type for the animation
  once: false, // Whether animations should only happen once  
})
</script>

<template>
  <slot name="header"></slot>
  <slot></slot>
  <slot name="footer"></slot>
</template>

<style scoped></style>