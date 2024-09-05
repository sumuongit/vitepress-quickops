<script setup>
const props = defineProps({
    reviewers: {
        type: Array,
        required: true,
    },
});
</script>

<template>
    <v-carousel hide-delimiters>
        <v-carousel-item v-for="(reviewer, index) in reviewers" :key="index">
            <v-card>
                <v-card-title>reviewer.reviewText</v-card-title>
                <!-- <v-card-subtitle>{{ subtitle }}</v-card-subtitle> -->
                <v-card-text>{{ reviewer.reviewText }}</v-card-text>
                <v-card-actions>
                    <!-- <v-btn :color="btnColor">{{ btnText }}</v-btn> -->
                    reviewer.reviewText
                </v-card-actions>
            </v-card>
            <!-- <v-card class="review-card pa-4">
                <v-row>
                    <v-col cols="4">
                        <v-img :src="review.reviewerPhoto" alt="Reviewer Photo" class="reviewer-photo"></v-img>
                    </v-col>
                    <v-col cols="8">
                        <div class="review-details">
                            <v-img :src="review.companyLogo" alt="Company Logo" class="company-logo"></v-img>
                            <div class="review-text">{{ review.reviewText }}</div>
                            <div class="reviewer-info">
                                <div class="reviewer-name">{{ review.reviewerName }}</div>
                                <div class="reviewer-designation">{{ review.reviewerDesignation }}</div>
                            </div>
                        </div>
                    </v-col>
                </v-row>
            </v-card> -->
        </v-carousel-item>
    </v-carousel>
</template>

<style scoped>
.v-carousel {
    /* display: flex; */
   background-color: white;
}
.v-card {
    display: flex;
    flex-direction: column;
   
    /* justify-content: center; 
    align-items:flex-start; */

   padding: 5%;
   
}

.review-card {
    display: flex;
    justify-content: center;
    align-items: center;
    text-align: left;
    background-color: #f5f5f5;
}

.reviewer-photo {
    width: 100px;
    height: 100px;
    border-radius: 50%;
}

.company-logo {
    width: 120px;
    margin-bottom: 10px;
}

.review-details {
    display: flex;
    flex-direction: column;
}

.reviewer-info {
    margin-top: 10px;
}

.reviewer-name {
    font-weight: bold;
    font-size: 18px;
}

.reviewer-designation {
    font-size: 14px;
    color: #666;
}

.review-text {
    margin-bottom: 10px;
    font-style: italic;
}
</style>