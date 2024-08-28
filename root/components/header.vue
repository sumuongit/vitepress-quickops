<script setup>
import NavBarHome from './nav-bar-home.vue';
import Hero from './hero.vue';
</script>

<template>
    <div class="container">
        <NavBarHome></NavBarHome>
        <Hero></Hero>
    </div>
</template>

<style scoped>
.container {
    display: flex;
    flex-direction: column;
    gap: 100px;
    background: url('../assets/images/hero-bg.png') no-repeat;
    background-size: cover;
    background-position: 50% 15%;
}
</style>