<script setup>
  import { ref } from 'vue';
  import axios from 'axios';

  let baseUrl = '';
  if (import.meta.env.MODE === 'development') {
    baseUrl = import.meta.env.VITE_DEV_BASE_URL;
  } else if (import.meta.env.MODE === 'production') {
    baseUrl = import.meta.env.VITE_PRO_BASE_URL;
  } else {
    console.log('Running client in unknown or development mode');
  }

  const snackbar = ref(false);
  const snackbarMessage = ref('');
  const snackbarColor = ref('');

  const isSubmitting = ref(false);

  const formData = ref({
    Name: '',
    Designation: '',
    email: '',
    phoneNumber: '',
    message: '',
    companyName: '',
    industryName: null
  });

  const errors = ref({
    Name: null,
    Designation: null,
    email: null,
    phoneNumber: null,
    message: null,
    companyName: null,
    industryName: null
  });
  
  const industryOptions = [
  'Financial Services & Fintech',
  'Healthcare & Healthtech',
  'Retail, E-commerce & Digital Solutions',
  'Manufacturing & Smart Industry',
  'Telecommunications & Network Solutions',
  'Government & Public Sector',
  'Education, Edtech & E-learning',
  'Technology, Software & SaaS Solutions',
  'Others'
];
  const rules = {
    Name: value => (value ? '' : 'Name is required'),
    Designation: value => (value ? '' : 'Designation is required'),
    email: value => {
      if (!value) return 'Email is required';
      const emailPattern = /^\S+@\S+\.\S+$/;
      return emailPattern.test(value) ? '' : 'Email must be valid';
    },
    phoneNumber: value => (value ? '' : 'Phone Number is required'),
    message: value => (value ? '' : 'Message is required'),
    companyName: value => (value ? '' : 'Company Name is required'),
    industryName: value => (value ? '' : 'Industry Name is required')
  };

  const validateForm = () => {
    let isValid = true;
    Object.keys(rules).forEach(field => {
      const rule = rules[field];
      const error = rule(formData.value[field]);
      errors.value[field] = error;
      if (error) isValid = false;
    });
    return isValid;
  };

  const submitForm = async () => {
    //console.log(`${baseUrl}/api/send-email`)
    if (validateForm()) {
      isSubmitting.value = true;
      try {
        await axios.post(`${baseUrl}/api/send-email`, {
          Name: formData.value.Name,
          Designation: formData.value.Designation,
          email: formData.value.email,
          phoneNumber: formData.value.phoneNumber,
          message: formData.value.message,
          companyName: formData.value.companyName,
          industryName: formData.value.industryName
        });
        //console.log(response.data.message);
        snackbarMessage.value = 'Your message has been sent successfully!';
        snackbarColor.value = 'success';
        snackbar.value = true;
      } catch (error) {
        console.error('Error sending email:', error);
        snackbarMessage.value =
          'An error occurred while sending the email. Please try again later.';
        snackbarColor.value = 'error';
        snackbar.value = true;
      } finally {
        isSubmitting.value = false;
      }

      Object.keys(formData.value).forEach(key => {
        formData.value[key] = '';
      });
    } else {
      snackbarMessage.value = 'Please fill in all required fields correctly.';
      snackbarColor.value = 'error';
      snackbar.value = true;
    }
  };
</script>

<template>
  <div class="d-flex flex-column ga-16 wrapper">
    <div>
      <v-form>
        <div class="d-flex flex-column gap-4">
          <div class="d-flex justify-space-between">
            <div class="d-flex flex-column w-45">{{ baseUrl }}
              <v-text-field
                variant="underlined"
                v-model="formData.Name"
                label="Name"
                :error-messages="errors.Name ? [errors.Name] : []"
                @input="errors.Name = rules.Name(formData.Name)"
                required
              />
            </div>
            <div class="d-flex flex-column w-45">
              <v-text-field
                variant="underlined"
                v-model="formData.Designation"
                label="Designation"
                :error-messages="errors.Designation ? [errors.Designation] : []"
                @input="errors.Designation = rules.Designation(formData.Designation)"
                required
              />
            </div>
          </div>

          <div class="d-flex justify-space-between">
            <div class="d-flex flex-column w-45">
              <v-text-field
                variant="underlined"
                v-model="formData.email"
                label="Email"
                :error-messages="errors.email ? [errors.email] : []"
                @input="errors.email = rules.email(formData.email)"
                required
              />
            </div>
            <div class="d-flex flex-column w-45">
              <v-text-field
                variant="underlined"
                v-model="formData.phoneNumber"
                label="Phone Number"
                :error-messages="errors.phoneNumber ? [errors.phoneNumber] : []"
                @input="errors.phoneNumber = rules.phoneNumber(formData.phoneNumber)"
                required
              />
            </div>
          </div>

          <div class="d-flex justify-space-between">
            <div class="d-flex flex-column w-45">
              <v-text-field
                variant="underlined"
                v-model="formData.companyName"
                label="Company"
                :error-messages="errors.companyName ? [errors.companyName] : []"
                @input="errors.companyName = rules.companyName(formData.companyName)"
                required
              />
            </div>

            <div class="d-flex flex-column w-45">
              <v-select
                variant="underlined"
                v-model="formData.industryName"
                :items="industryOptions" 
                label="Select Industry"
                :error-messages="errors.industryName ? [errors.industryName] : []"
                @input="errors.industryName = rules.industryName(formData.industryName )"
                required
              />
            </div>
          </div>
       

        <div class="d-flex flex-column w-45">
          <div class="d-flex flex-column">
            <v-textarea
              variant="underlined"
              v-model="formData.message"
              label="Message"
              :error-messages="errors.message ? [errors.message] : []"
              @input="errors.message = rules.message(formData.message)"
              required
            />
          </div>
          <div class="d-flex justify-end">
            <v-btn
              @click="submitForm"
              :loading="isSubmitting"
              :disabled="isSubmitting"
              class="elevation-0 message-btn"
            >
              <span v-if="!isSubmitting" style="margin-right: 5px"
                >Send Message</span
              >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M12 2C6.477 2 2 6.477 2 12C2 17.523 6.477 22 12 22C17.523 22 22 17.523 22 12C22 6.477 17.523 2 12 2ZM16.6919 12.2871C16.6539 12.3791 16.599 12.462 16.53 12.531L13.53 15.531C13.384 15.677 13.192 15.751 13 15.751C12.808 15.751 12.616 15.678 12.47 15.531C12.177 15.238 12.177 14.763 12.47 14.47L14.1899 12.75H8C7.586 12.75 7.25 12.414 7.25 12C7.25 11.586 7.586 11.25 8 11.25H14.189L12.469 9.53003C12.176 9.23703 12.176 8.76199 12.469 8.46899C12.762 8.17599 13.237 8.17599 13.53 8.46899L16.53 11.469C16.599 11.538 16.6539 11.6209 16.6919 11.7129C16.7679 11.8969 16.7679 12.1031 16.6919 12.2871Z"
                  fill="url(#paint0_linear_5252_12040)"
                />
                <defs>
                  <linearGradient
                    id="paint0_linear_5252_12040"
                    x1="3.30567"
                    y1="-1.97616"
                    x2="27.2872"
                    y2="5.89878"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stop-color="#F5FDFF" />
                    <stop offset="1" stop-color="#F5FDFF" />
                  </linearGradient>
                </defs>
              </svg>
            </v-btn>
          </div>
        </div>
        <v-snackbar v-model="snackbar" :color="snackbarColor" timeout="3000">
          {{ snackbarMessage }}
        </v-snackbar>
        </div>
      </v-form>
    </div>
    <div class="d-flex justify-center">
      <v-img
        width="347px"
        height="129px"
        src="/images/contact-us/flying-arrow-plane.png"
        alt=""
      ></v-img>
    </div>
  </div>
</template>

<style scoped>
  .wrapper {
    width: 100%;
    padding: 50px;
    color: #000;
  }

  .w-45 {
    width: 45%;
  }

  .gap-4 {
    gap: 25px;
  }

  .message-btn {
    color: #fff;
    font-family: 'General Sans';
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 24px;
    letter-spacing: -0.16px;
    text-transform: unset;
    min-width: 177px;
    height: 52px;
    border-radius: 6px;
    background: var(--Color-3, #fc6200);
  }

  /* Adjust size for a 1280px screen */
  @media screen and (max-width: 1280px) {
  }

  /* Further adjustments for smaller screens */
  @media screen and (max-width: 768px) {
    .wrapper {
      padding: 20px;
    }
  }

  @media screen and (max-width: 480px) {
  }
</style>
