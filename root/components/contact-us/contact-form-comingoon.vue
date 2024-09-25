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

  // Snackbar state
  const snackbar = ref(false);
  const snackbarMessage = ref('');
  const snackbarColor = ref('');

  // Button loading state
  const isSubmitting = ref(false);

  const formData = ref({
    email: ''
  });

  const errors = ref({
    email: null
  });

  const rules = {
    email: value => {
      if (!value) return 'Email is required';
      const emailPattern = /^\S+@\S+\.\S+$/;
      return emailPattern.test(value) ? '' : 'Email must be valid';
    }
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
        const response = await axios.post(`${baseUrl}/api/send-email`, {
          email: formData.value.email
        });
        //console.log(response.data.message);
        snackbarMessage.value =
          'Your email address has been sent successfully!';
        snackbarColor.value = 'success';
        snackbar.value = true;
      } catch (error) {
        //console.error('Error sending email:', error);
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
      snackbarMessage.value = 'Please fill in the required field correctly.';
      snackbarColor.value = 'error';
      snackbar.value = true;
    }
  };
</script>

<template>
  <v-form class="d-flex align-center justify-space-between email-notify">
    <v-text-field
      rounded
      variant="solo"
      v-model="formData.email"
      label="Email"
      :error-messages="errors.email ? [errors.email] : []"
      @input="errors.email = rules.email(formData.email)"
      required
      placeholder="Enter your email address"
      density="compact"
      hide-details
      flat
    />
    <v-btn
      density="default"
      @click="submitForm"
      :loading="isSubmitting"
      :disabled="isSubmitting"
      class="elevation-0 message-btn"
    >
      <span v-if="!isSubmitting">Notify Me</span>
    </v-btn>
    <v-snackbar v-model="snackbar" :color="snackbarColor" timeout="3000">
      {{ snackbarMessage }}
    </v-snackbar>
  </v-form>
</template>

<style scoped>
  .message-btn {
    width: 108px;
    height: 44px;
    border-radius: 22px;
    background: var(--Color-3, #fc6200);
    color: #fff;
    text-align: center;
    font-family: Inter;
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
    text-transform: unset !important;
    text-decoration: none;
  }

  .message-btn:hover {
    color: #fff;
  }

  .email-notify {
    width: 450px;
    background-color: #fff;
    border: 1px solid #e0e0e0;
    border-radius: 50px;
    padding: 5px;
  }

  /* Adjust size for a 1280px screen */
  @media screen and (max-width: 1280px) {
  }

  /* Further adjustments for smaller screens */
  @media screen and (max-width: 768px) {
    .email-notify {
      width: 350px;
    }
  }

  @media screen and (max-width: 480px) {
  }
</style>
