<script setup>
import { computed } from 'vue';
import ReusableCard from '../reusable-component/reusable-card.vue'

const cardsAnnually = [
    {
        title: 'Dev Run',
        subtitle: 'A place for small group to plan  & get organized.',
        content1: '$0',
        content2: 'per user / month billed annually',
        content1Color: '#000000',
        color: '#000000',
        btnText: 'Get Started',
        btnTextColor: '#000000',
        btnBgColor: '#FFFFFF',
        btnIcon: '../images/pricing/arrow-up-right-black.png',
        bgColor: '#FFFFFF'
    },
    {
        title: 'Team Plan',
        subtitle: 'This package includes 6 users at $10 per user.',
        content1: '$10',
        content2: 'per user / month billed annually',
        content1Color: '#FFFFFF',
        color: '#FFFFFF',
        btnText: 'Get Started',
        btnTextColor: '#FFFFFF',
        btnBgColor: '#FC6200',
        btnIcon: '../images/pricing/arrow-up-right-white.png',
        bgColor: '#111A4A'
    },
    {
        title: 'Enterprise Plan',
        subtitle: 'Advanced controls & support to run your entire organization.',
        content1: 'Let\'s\n Talk',
        content2: '',
        content1Color: '#FC6200',
        color: '#000000',
        btnText: 'Talk to Sales',
        btnTextColor: '#000000',
        btnBgColor: '#FFFFFF',
        btnIcon: '../images/pricing/arrow-up-right-black.png',
        bgColor: '#FFFFFF'
    }
];

const cardsMonthly = [
    {
        title: 'Dev Run',
        subtitle: 'A place for small group to plan  & get organized.',
        content1: '$10',
        content2: 'per user / month billed annually',
        content1Color: '#000000',
        color: '#000000',
        btnText: 'Get Started',
        btnTextColor: '#000000',
        btnBgColor: '#FFFFFF',
        btnIcon: '../images/pricing/arrow-up-right-black.png',
        bgColor: '#FFFFFF'
    },
    {
        title: 'Team Plan',
        subtitle: 'This package includes 6 users at $30 per user.',
        content1: '$30',
        content2: 'per user / month billed annually',
        content1Color: '#FFFFFF',
        color: '#FFFFFF',
        btnText: 'Get Started',
        btnTextColor: '#FFFFFF',
        btnBgColor: '#FC6200',
        btnIcon: '../images/pricing/arrow-up-right-white.png',
        bgColor: '#111A4A'
    },
    {
        title: 'Enterprise Plan',
        subtitle: 'Advanced controls & support to run your entire organization.',
        content1: 'Let\'s\n Talk',
        content2: '',
        content1Color: '#FC6200',
        color: '#000000',
        btnText: 'Talk to Sales',
        btnTextColor: '#000000',
        btnBgColor: '#FFFFFF',
        btnIcon: '../images/pricing/arrow-up-right-black.png',
        bgColor: '#FFFFFF'
    }
];

const props = defineProps({
    package: {
        type: String,
        required: true
    }
})

const selectedCards = computed(() => {
    return props.package === 'annually' ? cardsAnnually : cardsMonthly
})
</script>

<template>
    <v-container class="container">
        <div class="content-body">
            <ReusableCard v-for="(card, index) in selectedCards" :key="index" :title="card.title"
                :subtitle="card.subtitle" :content1="card.content1" :content2="card.content2"
                :content1Color="card.content1Color" :color="card.color" :btnText="card.btnText"
                :btnTextColor="card.btnTextColor" :btnBgColor="card.btnBgColor" :btnIcon="card.btnIcon"
                :bgColor="card.bgColor"></ReusableCard>
        </div>
    </v-container>
</template>

<style scoped>
.container {
    display: flex;
    justify-content: center;
    /* background: linear-gradient(180deg, #FFF 0%, #EDF2F6 100%); */
}

.content-body {
    display: flex;
    /* width: 80%; */
    /* padding: 0 0 50px 0; */
    gap: 70px;
}

/* Adjust size for a 1280px screen */
@media screen and (max-width: 1280px) {
    .content-body {
        gap: 25px;
    }
}

/* Further adjustments for smaller screens */
@media screen and (max-width: 768px) {
    .content-body {
        flex-direction: column;
        align-items: center;
    }
}

@media screen and (max-width: 480px) {}
</style>
