<script setup>
import ContactInformation from '../contact-us/contact-information.vue'
</script>

<template>
    <v-container class="container">
        <div class="content-body">
            <ContactInformation></ContactInformation>
            <!-- <ContactInformation></ContactInformation> -->
        </div>
    </v-container>
</template>

<style scoped>
.container {
    display: flex;
    justify-content: center;
    background: #FFF;
}

.content-body {
    display: flex;
    flex-direction: column;
    width: 80%;
    gap: 100px;
    padding: 0 0 100px 0;
}
</style>