<script setup>
import { onMounted } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();

onMounted(() => {
    const itemIndex = route.query.itemIndex;    
});
</script>

<template>
    <div>
        <h1>Item Detail Page</h1>
        <p>Display the item information here. {{ itemIndex }}</p>
    </div>
</template>
