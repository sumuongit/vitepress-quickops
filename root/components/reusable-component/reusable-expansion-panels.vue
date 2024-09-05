<script setup>
const props = defineProps({
    faqs: {
        type: Array,
        required: true,
    },
});
</script>

<template>
    <v-expansion-panels>
        <v-expansion-panel v-for="(faq, index) in faqs" :key="index" elevation="0">
            <v-expansion-panel-title collapse-icon="mdi-minus" expand-icon="mdi-plus" class="question-answer">
                {{ faq.question }}
            </v-expansion-panel-title>
            <v-expansion-panel-text class="question-answer">
                {{ faq.answer }}
            </v-expansion-panel-text>
        </v-expansion-panel>
    </v-expansion-panels>
</template>

<style scoped>
.v-expansion-panel {
    background: transparent;
}

.question-answer {
    color: var(--Black, #000);
    font-family: "General Sans";
    font-size: 30px;
    font-style: normal;
    font-weight: 400;
    line-height: 32px;
}
</style>