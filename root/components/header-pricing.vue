<script setup>
import NavBarHome from './nav-bar-home.vue'
import HeroPricing from './hero-pricing.vue';
</script>

<template>
    <div class="container">
        <NavBarHome></NavBarHome>  
        <HeroPricing></HeroPricing>     
    </div>
</template>

<style scoped>
.container {
    display: flex;
    flex-direction: column;
    /* gap: 80px; */
    background: url('/images/hero-pricing-bg.png') no-repeat;
    background-size: contain;
    /* background-position: 50% 15%; */

    
}

/* Adjust size for a 1280px screen */
@media screen and (max-width: 1280px) {
    .container {        
        background-position: 50% 5%;;
    }
}

/* Further adjustments for smaller screens */
@media screen and (max-width: 768px) {}

@media screen and (max-width: 480px) {}
</style>