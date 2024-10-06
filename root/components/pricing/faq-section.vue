<script setup>
  import FAQComponent from '../../components/reusable-component/reusable-expansion-panels.vue';
  import ReviewerComponent from '../../components/pricing/reviewer-carousel.vue';
  const faqList = [
    {
      question: 'Can we modify our package plan if our usage changes?',
      answer:
        'Yes, you can adjust your package plan to accommodate changes in your usage. QuickOps allows you to upgrade or downgrade your plan based on your current needs. Adjustments will be applied starting from the next billing cycle.'
    },
    {
      question: 'What types of payments do you accept?',
      answer:
        'We accept a variety of payment methods, including: \n Credit and Debit Cards: Visa, MasterCard, American Express, and Discover. \n Other Payment Methods: Contact us for additional options or to inquire about specific requirements.'
    },
    {
      question: 'Are there any hidden costs?',
      answer:
        'QuickOps does not have any hidden costs. All pricing is transparent, and any additional charges will be clearly outlined before you finalize your purchase.'
    },
    {
      question: 'Do you offer a trial period for your paid plans?',
      answer:
        'Yes, we provide a 14-day free trial for both our Team and Enterprise plans. This trial lets you experience the full range of features available in these plans before making a commitment.'
    }
  ];
</script>

<template>
  <v-container class="container">
    <div class="content-body">
      <div
        class="d-flex ga-16 flex-direction-column"
        data-aos="fade-up"
        data-aos-delay="100"
      >
        <div class="d-flex flex-1-1 flex-column ga-5">
          <div class="d-flex ga-1 align-center">
            <div class="little-bar"></div>
            <div class="features">FAQs</div>
            <div>⚡️</div>
          </div>
          <div class="simplified-developer pb-5">
            Experience the Future of Cloud
          </div>

          <div>
                <v-btn
                 density="default"
                  href="http://172.17.18.33:4202/contact-us.html"
                 class="elevation-0 talk-to-expert-btn"
                >
                  <span style="margin-right: 5px">Talk to an Expert</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="15"
                    height="14"
                    viewBox="0 0 15 14"
                    fill="none"
                  >
                  <path
                  d="M13.1536 7.16751C13.1314 7.22118 13.0994 7.26954 13.0592 7.30979L8.97585 11.3931C8.89068 11.4783 8.77867 11.5214 8.66667 11.5214C8.55467 11.5214 8.44265 11.4789 8.35748 11.3931C8.18657 11.2222 8.18657 10.9451 8.35748 10.7742L11.6941 7.43753H2.25C2.0085 7.43753 1.8125 7.24153 1.8125 7.00003C1.8125 6.75853 2.0085 6.56253 2.25 6.56253H11.6936L8.35691 3.22588C8.186 3.05497 8.186 2.77786 8.35691 2.60695C8.52783 2.43603 8.80493 2.43603 8.97585 2.60695L13.0592 6.69028C13.0994 6.73053 13.1314 6.77889 13.1536 6.83255C13.1979 6.93989 13.1979 7.06018 13.1536 7.16751Z"
                  fill="black"
                />
                  </svg>
                </v-btn>
              </div>
              
          <!-- <div>
            <v-btn density="default" class="elevation-0 talk-to-expert-btn">
              <span style="margin-right: 5px">Talk to an Expert</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="15"
                height="14"
                viewBox="0 0 15 14"
                fill="none"
              >
                <path
                  d="M13.1536 7.16751C13.1314 7.22118 13.0994 7.26954 13.0592 7.30979L8.97585 11.3931C8.89068 11.4783 8.77867 11.5214 8.66667 11.5214C8.55467 11.5214 8.44265 11.4789 8.35748 11.3931C8.18657 11.2222 8.18657 10.9451 8.35748 10.7742L11.6941 7.43753H2.25C2.0085 7.43753 1.8125 7.24153 1.8125 7.00003C1.8125 6.75853 2.0085 6.56253 2.25 6.56253H11.6936L8.35691 3.22588C8.186 3.05497 8.186 2.77786 8.35691 2.60695C8.52783 2.43603 8.80493 2.43603 8.97585 2.60695L13.0592 6.69028C13.0994 6.73053 13.1314 6.77889 13.1536 6.83255C13.1979 6.93989 13.1979 7.06018 13.1536 7.16751Z"
                  fill="black"
                />
              </svg>
            </v-btn>
          </div> -->
          <div class="d-flex justify-center">
            <img src="/images/pricing/bubble-purple.png" />
          </div>
        </div>
        <div class="d-flex flex-1-1">
          <FAQComponent :faqs="faqList" />
        </div>
      </div>
      <div class="d-flex flex-direction-column">
        <ReviewerComponent></ReviewerComponent>
      </div>
    </div>
  </v-container>
</template>

<style scoped>
  .container {
    display: flex;
    justify-content: center;
    background: linear-gradient(180deg, #fff 0%, #edf2f6 100%);
  }

  .content-body {
    display: flex;
    flex-direction: column;
    width: 80%;
    gap: 100px;
    padding: 80px 0 100px 0;
  }

  .little-bar {
    width: 10px;
    height: 16px;
    border-radius: 1px;
    background: var(
      --gradiant,
      linear-gradient(180deg, #fc6200 0%, #d24121 100%)
    );
  }

  .features {
    color: var(--Black, #000);
    font-family: 'General Sans';
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
  }

  .simplified-developer {
    color: #000009;
    font-family: 'General Sans';
    font-size: 36px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
  }

  .talk-to-expert-btn {
    width: 197px;
    height: 52px;
    color: #000;
    border-radius: 6px;
    border: 1px solid #dce4ed;
    background: #fff;
    text-transform: unset !important;
    font-family: 'General Sans';
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 24px;
    letter-spacing: -0.16px;
  }

  .flex-1-1 {
    flex: 1 1 !important;
  }

  /* Adjust size for a 1280px screen */
  @media screen and (max-width: 1280px) {
    .content-body {
      gap: 80px;
      padding: 100px 0 100px 0;
    }
  }

  /* Further adjustments for smaller screens */
  @media screen and (max-width: 768px) {
    .content-body {
      width: 90%;
      padding: 25px 0 100px 0;
    }

    .flex-direction-column {
      flex-direction: column;
    }

    .simplified-developer {
      width: 100% !important;
    }
  }

  @media screen and (max-width: 480px) {
  }
</style>
