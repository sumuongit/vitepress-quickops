<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vitepress';
import axios from 'axios';
import '@vueup/vue-quill/dist/vue-quill.snow.css';

const QuillEditor = ref(null);

onMounted(() => {
  // Lazy load the QuillEditor only in the client
  import('@vueup/vue-quill').then((module) => {
    QuillEditor.value = module.QuillEditor;
  });
});

const router = useRouter();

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
const isDatePickerShown = ref(false);

const quillEditorRef = ref(null);
const fileInputRef = ref(null);
const isEditorReady = ref(false);

const isSubmitting = ref(false);
let blogId = null;

const formData = ref({
  title: '',
  author: '',
  date: new Date(),
  category: null,
  description: '',
  banner: null,
  content: ''
});

const errors = ref({
  title: null,
  author: null,
  date: null,
  category: null,
  description: null,
  banner: null,
  content: null
});

const categories = [
  'Opinions & Insights',
  'The Platform',
  'Company Culture',
  'Highnote News'
];

const rules = {
  title: value => (value ? '' : 'Title is required'),
  author: value => (value ? '' : 'Author Name is required'),
  date: value => (value ? '' : 'Date is required'),
  category: value => (value ? '' : 'Category is required'),
  description: value => (value ? '' : 'Description is required'),
  banner: (value) => {
    if (!value) return 'Banner Image is required';
    if (value.size > 10 * 1024 * 1024) return 'Banner image size should be less than 10 MB!';
    return '';
  },
  content: (value) => {
    if (!value || typeof value !== 'string' || value.trim() === '') {
      return 'Content is required';
    }
    return '';
  },
};

const formattedDate = computed(() => {
  const date = new Date(formData.value.date);
  if (!isNaN(date)) {
    return `${date.getDate().toString().padStart(2, '0')}-${(date.getMonth() + 1)
      .toString()
      .padStart(2, '0')}-${date.getFullYear()}`;
  }
});

const closeDatePicker = () => {
  isDatePickerShown.value = false;
};

const isTokenExpired = (token) => {
  try {
    const payload = jwtDecode(token);
    const currentTime = Math.floor(Date.now() / 1000);
    return payload.exp < currentTime;
  } catch (error) {
    //console.error('Invalid token format:', error);
    return true;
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

const handleFileUpload = (event) => {
  const fileInput = event.target;
  if (fileInput.files && fileInput.files.length > 0) {
    const file = fileInput.files[0];
    formData.value.banner = file;
    errors.value.banner = '';
  } else {
    formData.value.banner = null;
    errors.value.banner = rules.banner(null);
  }
};

const onEditorReady = () => {
  isEditorReady.value = true;
};

const handleContentChange = () => {
  if (isEditorReady.value && quillEditorRef.value) {
    const content = quillEditorRef.value.getHTML();
    formData.value.content = content;
    errors.value.content = rules.content(content);
  }
};

const fetchBlogData = async (blogId) => {
  if (blogId) {
    try {
      const response = await axios.get(`${baseUrl}/api/blog/read/${blogId}`);
      const blogData = response.data.data;
      formData.value.title = blogData.title || '';
      formData.value.author = blogData.author || '';
      formData.value.date = blogData.date ? new Date(blogData.date) : new Date();
      formData.value.category = blogData.category || null;
      formData.value.description = blogData.description || '';
      formData.value.banner = blogData.banner || null;
      formData.value.content = blogData.content || '';
      if (formData.value.banner) {
        fileInputRef.value = formData.value.banner;
      }
      if (quillEditorRef.value) {
        quillEditorRef.value.setHTML(formData.value.content || '');
      }
    } catch (error) {
      console.error('Error fetching blog data:', error);
    }
  }
};

onMounted(async () => {
  const queryParams = new URLSearchParams(window.location.search);
  blogId = queryParams.get('id');
  if (blogId) {
    await fetchBlogData(blogId);
  } else {
    errors.value = 'Blog ID is missing in the URL.';
  }
});

const submitForm = async () => {
  if (validateForm()) {
    isSubmitting.value = true;
    try {
      const token = localStorage.getItem('authToken');
      if (token && isTokenExpired(token)) throw new Error('Token expired. Please log in again.');

      // Update FormData object
      const formDataObj = new FormData();
      formDataObj.append('title', formData.value.title);
      formDataObj.append('author', formData.value.author);
      formDataObj.append('date', formData.value.date.toISOString());
      formDataObj.append('category', formData.value.category);
      formDataObj.append('description', formData.value.description);
      // formDataObj.append('banner', formData.value.banner);
      // formDataObj.append('content', formData.value.content);
      if (formData.value.banner) {
        formDataObj.append('banner', formData.value.banner);
      }
      formDataObj.append('content', formData.value.content);

      await axios.patch(`${baseUrl}/api/blog/update/${blogId}`, formDataObj,
        {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
          withCredentials: true
        }
      );

      snackbarMessage.value = 'Blog has been updated successfully';
      snackbarColor.value = 'success';
      snackbar.value = true;
    } catch (error) {
      try {
        const refreshResponse = await axios.post(`${baseUrl}/api/auth/refreshToken`, {}, {
          withCredentials: true
        });

        localStorage.setItem('authToken', refreshResponse.data.token);

        // Update FormData object
        const formDataObj = new FormData();
        formDataObj.append('title', formData.value.title);
        formDataObj.append('author', formData.value.author);
        formDataObj.append('date', formData.value.date.toISOString());
        formDataObj.append('category', formData.value.category);
        formDataObj.append('description', formData.value.description);
        // formDataObj.append('banner', formData.value.banner);
        // formDataObj.append('content', formData.value.content);
        if (formData.value.banner) {
          formDataObj.append('banner', formData.value.banner);
        }
        formDataObj.append('content', formData.value.content);

        await axios.patch(`${baseUrl}/api/blog/update/${blogId}`, formDataObj,
          {
            headers: {
              'Authorization': `Bearer ${refreshResponse.data.token}`,
            },
            withCredentials: true
          }
        );

        snackbarMessage.value = 'Blog has been updated successfully';
        snackbarColor.value = 'success';
        snackbar.value = true;
      }

      catch {
        localStorage.removeItem('authToken');
        router.go('/sign-in');
      }
    } finally {
      isSubmitting.value = false;
    }
  } else {
    snackbarMessage.value = 'Please fill up all required fields correctly.';
    snackbarColor.value = 'error';
    snackbar.value = true;
  }
};
</script>

<template>
  <div class="d-flex flex-column justify-center align-center ga-5" style="margin-bottom: 200px;">
    <div class="d-flex flex-column justify-center align-center mt-10 wrapper">
      <v-form>
        <div class="d-flex flex-column align-center ga-5 create-blog-form">
          <div class="d-flex justify-space-between w-100 ga-5">
            <div class="d-flex flex-column w-50">
              <v-text-field variant="underlined" v-model="formData.title" label="Title"
                prepend-inner-icon="mdi-text-recognition" :error-messages="errors.title ? [errors.title] : []"
                @input="errors.title = rules.title(formData.title)" required />
            </div>

            <div class="d-flex flex-column w-50">
              <v-text-field variant="underlined" v-model="formData.description" label="Description"
                prepend-inner-icon="mdi-text-box-outline"
                :error-messages="errors.description ? [errors.description] : []"
                @input="errors.description = rules.description(formData.description)" required />
            </div>
          </div>

          <div class="d-flex justify-space-between w-100 ga-5">
            <div class="d-flex flex-column w-50">
              <v-text-field variant="underlined" v-model="formData.author" label="Author Name"
                prepend-inner-icon="mdi-account-outline" :error-messages="errors.author ? [errors.author] : []"
                @input="errors.author = rules.author(formData.author)" required />
            </div>

            <div class="d-flex flex-column w-50">
              <v-menu v-model="isDatePickerShown" :close-on-content-click="false">
                <template #activator="{ props }">
                  <v-text-field v-bind="props" v-model="formattedDate" label="Date"
                    prepend-inner-icon="mdi-calendar-range" readonly class="fromDate-bg-color" />
                </template>
                <v-date-picker v-model="formData.date" :hide-header="true"
                  @update:modelValue="closeDatePicker"></v-date-picker>
              </v-menu>
            </div>
          </div>

          <div class="d-flex justify-space-between w-100 ga-5">
            <div class="d-flex flex-column w-50">
              <v-select variant="underlined" v-model="formData.category" :items="categories" label="Select Category"
                prepend-inner-icon="mdi-alpha-c-circle-outline"
                :error-messages="errors.category ? [errors.category] : []"
                @input="errors.category = rules.category(formData.category)" required />
            </div>

            <div class="d-flex flex-column w-50">
              <v-text-field type="file" variant="underlined" @change="handleFileUpload" label="Banner Image"
                ref="fileInputRef" accept='.jpeg, .png, .jpg, .JPG, .JPEG, .PNG'
                :error-messages="errors.banner ? [errors.banner] : []"
                @input="errors.banner = rules.banner(formData.banner)" required />
              <!-- Display file name if banner is set -->
              <v-chip v-if="formData.banner && !fileInputRef.value" color="primary" text-color="white" small
                style="width: fit-content;">
                {{ formData.banner }}
              </v-chip>
            </div>
            <!-- <div class="d-flex flex-column w-50">
              <v-file-input variant="underlined" v-model="formData.banner" label="Banner Image" ref="fileInputRef"
                @change="handleFileUpload" accept="image/*" :error-messages="errors.banner ? [errors.banner] : []"
                required />
            </div> -->
          </div>

          <div v-if="QuillEditor" class="d-flex flex-column w-100">
            <v-label class="mb-1">Content</v-label>
            <QuillEditor v-model="formData.content" theme="snow" toolbar="full" @ready="onEditorReady"
              @textChange="handleContentChange" ref="quillEditorRef" />
            <p v-if="errors.content" class="contentErrorMessage">{{ errors.content }}</p>
          </div>

          <div class="d-flex justify-center">
            <v-btn @click="submitForm" :loading="isSubmitting" :disabled="isSubmitting"
              class="elevation-0 create-blog-btn">
              <span v-if="!isSubmitting" style="margin-right: 5px">Update</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2C6.477 2 2 6.477 2 12C2 17.523 6.477 22 12 22C17.523 22 22 17.523 22 12C22 6.477 17.523 2 12 2ZM16.6919 12.2871C16.6539 12.3791 16.599 12.462 16.53 12.531L13.53 15.531C13.384 15.677 13.192 15.751 13 15.751C12.808 15.751 12.616 15.678 12.47 15.531C12.177 15.238 12.177 14.763 12.47 14.47L14.1899 12.75H8C7.586 12.75 7.25 12.414 7.25 12C7.25 11.586 7.586 11.25 8 11.25H14.189L12.469 9.53003C12.176 9.23703 12.176 8.76199 12.469 8.46899C12.762 8.17599 13.237 8.17599 13.53 8.46899L16.53 11.469C16.599 11.538 16.6539 11.6209 16.6919 11.7129C16.7679 11.8969 16.7679 12.1031 16.6919 12.2871Z"
                  fill="url(#paint0_linear_5252_12040)" />
                <defs>
                  <linearGradient id="paint0_linear_5252_12040" x1="3.30567" y1="-1.97616" x2="27.2872" y2="5.89878"
                    gradientUnits="userSpaceOnUse">
                    <stop stop-color="#F5FDFF" />
                    <stop offset="1" stop-color="#F5FDFF" />
                  </linearGradient>
                </defs>
              </svg>
            </v-btn>
          </div>
          <a href="/blog" style="font-size: 14px; text-decoration: none;">Go to blog</a>
        </div>
        <v-snackbar v-model="snackbar" :color="snackbarColor" timeout="3000">
          {{ snackbarMessage }}
        </v-snackbar>
      </v-form>
    </div>
  </div>
</template>

<style scoped>
.wrapper {
  color: #000;
}

.v-text-field {
  width: 100%;
}

.create-blog-form {
  border: 1px solid #000;
  padding: 50px 55px;
  /* display: flex;
  flex-direction: column;
  gap: 16px;  */
  width: 1024px;
  /* margin: auto; */
}

.create-blog-btn {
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
  border-radius: 100px;
  background: #2A335D;
}

.create-blog-btn:hover {
  background: #3F476D;
}

.contentErrorMessage {
  color: rgb(176, 0, 32, 1);
  font-size: 12px;
}

/* Adjust size for a 1280px screen */
@media screen and (max-width: 1280px) {}

/* Further adjustments for smaller screens */
@media screen and (max-width: 768px) {
  .wrapper {
    padding: 20px;
  }

  .create-blog-form {
    padding: 50px 25px;
    width: unset;
  }
}

@media screen and (max-width: 480px) {}
</style>
