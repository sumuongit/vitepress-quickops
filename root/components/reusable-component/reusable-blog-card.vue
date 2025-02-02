<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { formatDate } from '../../utils/formatDate';
import { jwtDecode } from 'jwt-decode';
import axios from 'axios';
import { useRouter } from 'vitepress';

const router = useRouter();

const props = defineProps({
  banner: String,
  date: String,
  author: String,
  title: String,
  category: String,
  id: String
});

let baseUrl = '';
if (import.meta.env.MODE === 'development') {
  baseUrl = import.meta.env.VITE_DEV_BASE_URL;
} else if (import.meta.env.MODE === 'production') {
  baseUrl = import.meta.env.VITE_PRO_BASE_URL;
} else {
  console.log('Running client in unknown or development mode');
}

const isAuthenticated = ref(false);
const userRole = ref('user');
const emit = defineEmits();

const isTokenExpired = (token) => {
  try {
    const payload = jwtDecode(token);
    const currentTime = Math.floor(Date.now() / 1000);
    return payload.exp < currentTime;
  } catch (error) {
    // console.error('Invalid token format:', error);
    return true;
  }
};

const windowWidth = ref(
  typeof window !== 'undefined' ? window.innerWidth : 0
);
const isMobile = computed(() => windowWidth.value < 768);

// Watch for window resize using a reactive windowWidth
const handleResize = () => {
  windowWidth.value = window.innerWidth;
};

const onDelete = async (id) => {
  try {
    const token = localStorage.getItem('authToken');
    if (token && isTokenExpired(token)) throw new Error('Token expired. Please log in again.');

    await axios.delete(`${baseUrl}/api/blog/delete/${id}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      withCredentials: true
    });
    // Emit an event to the parent component to update the blog list
    emit('blog-deleted', id);
    closeDialog();
  } catch (error) {
    try {
      const refreshResponse = await axios.post(`${baseUrl}/api/auth/refreshToken`, {}, {
        withCredentials: true
      });

      localStorage.setItem('authToken', refreshResponse.data.token);

      await axios.post(`${baseUrl}/api/blog/delete/${id}`,
        {
          headers: {
            'Authorization': `Bearer ${refreshResponse.data.token}`,
          },
          withCredentials: true
        }
      );
    }
    catch {
      localStorage.removeItem('authToken');
      router.go('/sign-in');
    }
  }
};

const dialog = ref(false);
const dialogBlogId = ref(null);

const showDialog = (id) => {
  dialogBlogId.value = id;
  dialog.value = true;
};

const closeDialog = () => {
  dialog.value = false;
  dialogBlogId.value = null;
};

onMounted(async () => {
  if (typeof window !== 'undefined') {
    windowWidth.value = window.innerWidth;
    window.addEventListener('resize', handleResize);
  }

  const token = localStorage.getItem('authToken');

  if (token) {
    if (!isTokenExpired(token)) {
      const decodedToken = jwtDecode(token);
      isAuthenticated.value = true;
      userRole.value = decodedToken.role || 'user';
    } else {
      //const refreshToken = Cookies.get('refreshToken');
      //if (!refreshToken) throw new Error('No refresh token found.');
      const refreshResponse = await axios.post(`${baseUrl}/api/auth/refreshToken`, {}, {
        withCredentials: true, // Ensures cookies are sent with the request
      });
      localStorage.setItem('authToken', refreshResponse.data.token);
      const decodedToken = jwtDecode(token);
      isAuthenticated.value = true;
      userRole.value = decodedToken.role || 'user';
    }
  }
});

onUnmounted(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('resize', handleResize);
  }
});

const minimizetitle = (title, maxlength) => {
  if (title.length > maxlength) {
    return title.slice(0, maxlength) + "...";
  }
  return title;
};
</script>

<template>
  <v-col :cols="isMobile ? 12 : 4" class="d-flex justify-center align-center" style="width: 200px; font:15px">
    <div class="d-flex">
      <!-- <a :href="`${baseUrl}/blogs/${props.slug}`"> -->
      <v-card class="d-flex flex-column elevation-0">
        <v-card-title class="d-flex flex-column ga-2">
          <div class="d-flex justify-center align-center">
            <v-img width="100%" :src="props.banner" aspect-ratio="16/9" cover></v-img>
          </div>
          <div class="d-flex ga-1 date-author">
            <span>{{ formatDate(props.date) }}</span>
            <span>-</span>
            <span>
              {{ props.author }}
            </span>
          </div>
        </v-card-title>
        <v-card-text class="d-flex pb-0">
          <span class="blog-title">{{ minimizetitle(props.title, 58) }}</span>
        </v-card-text>
        <!-- Add buttons container -->
        <div class="d-flex justify-space-between px-2 pt-2 pb-2">
          <!-- Left-aligned button -->
          <!-- <v-btn :href="`${baseUrl}/blogs/${props.id}`" density="default" -->
          <v-btn :href="`/blog-detail?id=${props.id}`" density="default" class="elevation-0 action-btn">
            Read More
          </v-btn>
          <!-- Right-aligned buttons -->
          <div class="d-flex ga-2">
            <v-btn v-if="isAuthenticated && userRole === 'admin'" :href="`/update-blog?id=${props.id}`"
              density="default" class="elevation-0 action-btn">
              Update
            </v-btn>
            <v-btn v-if="isAuthenticated && userRole === 'admin'" @click="showDialog(props.id)" density="default"
              class="elevation-0 action-btn">
              Delete
            </v-btn>
          </div>
        </div>
      </v-card>
      <!-- </a> -->
    </div>
    <v-dialog v-model="dialog" max-width="400">
      <v-card class="pa-5 v-card-bg-color">
        <v-card-title class="d-flex justify-center text-h6">Confirm Deletion</v-card-title>
        <v-card-text>Are you sure you want to delete this blog <b>{{ props.title }}</b>?</v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn text @click="closeDialog" density="default" class="elevation-0 action-btn">Cancel</v-btn>
          <v-btn text @click="onDelete(dialogBlogId)" density="default" class="elevation-0 action-btn">Delete</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-col>
</template>
<style scoped>
.v-card {
  /* background: transparent; */
  width: 500px;
  /* height: 450px; */
  overflow: hidden;
}

.v-card-bg-color:hover {
  background-color: #FFF !important;
}

.v-img {
  border-radius: 6px;
  height: 300px;
}

.date-author {
  color: #3f3e3e;
  font-family: Inter;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 20px;
  letter-spacing: -0.14px;
}

.blog-title {
  color: #12141d;
  font-family: 'General Sans Medium';
  font-size: 24px;
  font-style: normal;
  font-weight: 500;
  line-height: 36px;
}

a {
  text-decoration: none;
}

.v-card:hover {
  background-color: rgb(235, 245, 247);
}

.action-btn {
  /* width: 197px;
  height: 56px; */
  color: #fff;
  font-family: 'General Sans';
  font-size: 16px;
  font-style: normal;
  font-weight: 500;
  line-height: 24px;
  letter-spacing: -0.16px;
  border-radius: 6px;
  background: #2A335D;
  text-transform: unset !important;
  text-decoration: none;
}

.action-btn:hover {
  color: #fff;
  background: #3F476D;
}

/* Adjust size for a 1280px screen */
@media screen and (max-width: 1280px) {
  .v-card {
    width: 325px;
    height: 375px;
  }

  .v-img {
    height: 200px;
  }

  .blog-title {
    font-size: 18px !important;
  }
}

/* Further adjustments for smaller screens */
@media screen and (max-width: 768px) {
  .v-col {
    padding: unset;
  }

  .v-card {
    width: 400px;
    height: 375px;
  }
}

@media screen and (max-width: 480px) {}
</style>
