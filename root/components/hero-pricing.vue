<script setup>
  import { ref } from 'vue';
  import PricingCard from '../components/pricing/pricing-card.vue';
  import PricingTable from '../components/pricing/pricing-table.vue';

  const selectedPackage = ref('annually');

  const handlePackageClick = (pack) => {
  selectedPackage.value = pack;
};
</script>

<template>
  <div class="hero">
    <div
      class="d-flex flex-column justify-center align-center ga-5 hero-container"
    >
      <div
        class="d-flex justify-center align-center ga-1 pa-2"
        data-aos="fade-up"
        data-aos-delay="100"
      >
        <v-btn density="default" class="elevation-0 hero-featured"
          >Pricing
        </v-btn>
      </div>
      <div class="d-flex flex-column" data-aos="fade-up" data-aos-delay="200">
        <div class="hero-title">
          Choose the plan that fits your needs. Scale as you grow.
        </div>
      </div>
      <div class="hero-sub-title" data-aos="fade-up" data-aos-delay="300">
        Find new efficiencies and cut your cloud bill with all QuickOps plans.
      </div>
      <div>
        <div
          class="d-flex justify-space-around pa-0 switch-btn"
          style="
            background: #ebf5f7;
            border-radius: 50px;
            padding: 5px !important;
          "
        >
          <v-img
            v-if="selectedPackage === 'annually'"
            class="overlap-save"
            height="25"
            width="auto"
            src="/images/pricing/save.png"
            alt=""
          ></v-img>
          <v-btn-toggle v-model="selectedPackage" rounded="xl">
            <span
              class="d-flex align-center"
              :class="selectedPackage === 'annually' ? 'active' : ''"
              ><v-btn
                value="annually"
                :class="selectedPackage === 'annually' ? 'active' : ''"
                class="switch-btn-inner"
                style="width: auto; padding: 10px; background-color: #ebf5f7"
                @click="handlePackageClick('annually')">Annually (15%)</v-btn
              ></span
            >
            <span
              class="d-flex align-center"
              :class="selectedPackage === 'monthly' ? 'active' : ''"
              ><v-btn
                value="monthly"
                :class="selectedPackage === 'monthly' ? 'active' : ''"
                class="switch-btn-inner"
                style="width: auto; padding: 10px; background-color: #ebf5f7"
                @click="handlePackageClick('monthly')">Monthly</v-btn
              ></span
            >
          </v-btn-toggle>
        </div>
      </div>
    </div>
  </div>

  <v-img
    class="overlap-popular"
    height="25"
    width="auto"
    src="/images/pricing/popular.png"
    alt=""
  ></v-img>
  <PricingCard :package="selectedPackage" class="mt-n14"></PricingCard>
  <!-- <PricingTable :package="selectedPackage"></PricingTable> -->
</template>

<style scoped>
  .hero {
    position: relative;
    min-height: 350px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .hero-featured {
    cursor: default;
    color: #fff;
    font-family: 'General Sans';
    font-size: 13px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
    letter-spacing: -0.13px;
    height: 21px;
    border-radius: 4px;
    background: var(
      --gradiant,
      linear-gradient(180deg, #fc6200 0%, #d24121 100%)
    );
    text-transform: unset !important;
  }

  .hero-title {
    color: #1f2937;
    text-align: center;
    font-family: 'General Sans';
    font-size: 36px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
  }

  .hero-sub-title {
    color: #3f3e3e;
    text-align: center;
    font-family: Inter;
    font-size: 18px;
    font-style: normal;
    font-weight: 400;
    line-height: 30px;
  }

  .v-btn-group .v-btn,
  .v-btn-group span {
    border-radius: 50px;
  }

  .switch-btn-inner {
    text-align: center;
    font-family: 'General Sans Bold';
    font-size: 18px;
    font-style: normal;
    font-weight: 600;
    line-height: normal;
    height: 85px;
    padding: 10px 20px;
    text-transform: unset !important;
    letter-spacing: unset;
  }

  .switch-btn-inner:hover {
    background-color: #ffffff !important;
  }

  .v-btn--active.switch-btn-inner {
    font-weight: 600;
    background: var(
      --Linear,
      linear-gradient(90deg, #000 0.75%, #fc6200 59.42%)
    );
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .active {
    background-color: #fff;
  }

  .overlap-save {
    position: absolute;
    top: 230px;
    left: 795px;
    z-index: 1000;
  }

  .overlap-popular {
    position: absolute;
    top: 340px;
    left: 920px;
    z-index: 1000;
  }

  /* Adjust size for a 1280px screen */
  @media screen and (max-width: 1280px) {
    .overlap-save {
      top: 230px;
      left: 475px;
    }

    .overlap-popular {
      top: 340px;
      left: 600px;
    }
  }

  /* Further adjustments for smaller screens */
  @media screen and (max-width: 768px) {
    .hero {
      padding: 20px;
    }

    .switch-btn-inner {
      width: 175px !important;
    }

    .overlap-save {
      top: 315px;
      left: 20px;
    }

    .overlap-popular {
      top: 970px;
      left: 170px;
    }
  }

  @media screen and (max-width: 480px) {
  }
</style>
