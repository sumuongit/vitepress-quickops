<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vitepress';
import { jwtDecode } from 'jwt-decode';
import axios from 'axios';
import Blogs from './blog/blog-list.vue';

let baseUrl = '';
if (import.meta.env.MODE === 'development') {
  baseUrl = import.meta.env.VITE_DEV_BASE_URL;
} else if (import.meta.env.MODE === 'production') {
  baseUrl = import.meta.env.VITE_PRO_BASE_URL;
} else {
  console.log('Running client in unknown or development mode');
  baseUrl = import.meta.env.VITE_DEV_BASE_URL || '';
}

const isAuthenticated = ref(false);
const selectedCategory = ref('all');

const router = useRouter();
const userRole = ref('user');

const signout = async () => {
  try {
    const token = localStorage.getItem('authToken');
    await axios.post(`${baseUrl}/api/auth/signout`, {}, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      withCredentials: true
    });
    localStorage.removeItem('authToken');
    router.go('/sign-in');
  } catch (error) {
    console.error("Error during signout:", error);
  }
};

const handleCategoryClick = (cat) => {
  selectedCategory.value = cat;
};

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

onMounted(async () => {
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
</script>

<template>
  <div class="hero">
    <div class="d-flex flex-column justify-center align-center ga-5 hero-container">
      <div class="d-flex justify-center align-center ga-1 pa-2" data-aos="fade-up" data-aos-delay="100">
        <v-btn density="default" class="elevation-0 hero-featured">Blog </v-btn>
      </div>

      <div class="d-flex ga-2">
        <v-btn v-if="!isAuthenticated" density="default" href="/sign-in" class="elevation-0 signin-btn">
          <span style="margin-right: 5px">Sign In</span>
          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="14" viewBox="0 0 15 14" fill="none">
            <path
              d="M13.1536 7.16751C13.1314 7.22118 13.0994 7.26954 13.0592 7.30979L8.97585 11.3931C8.89068 11.4783 8.77867 11.5214 8.66667 11.5214C8.55467 11.5214 8.44265 11.4789 8.35748 11.3931C8.18657 11.2222 8.18657 10.9451 8.35748 10.7742L11.6941 7.43753H2.25C2.0085 7.43753 1.8125 7.24153 1.8125 7.00003C1.8125 6.75853 2.0085 6.56253 2.25 6.56253H11.6936L8.35691 3.22588C8.186 3.05497 8.186 2.77786 8.35691 2.60695C8.52783 2.43603 8.80493 2.43603 8.97585 2.60695L13.0592 6.69028C13.0994 6.73053 13.1314 6.77889 13.1536 6.83255C13.1979 6.93989 13.1979 7.06018 13.1536 7.16751Z"
              fill="white" />
          </svg>
        </v-btn>

        <v-btn v-if="isAuthenticated" density="default" href="/register" class="elevation-0 signin-btn">
          <span style="margin-right: 5px">User Register</span>
        </v-btn>

        <v-btn v-if="isAuthenticated" density="default" href="/create-blog" class="elevation-0 signin-btn">
          <span style="margin-right: 5px">Create Blog</span>
        </v-btn>

        <v-btn v-if="isAuthenticated" @click="signout" density="default" class="elevation-0 signin-btn">
          <span style="margin-right: 5px">Sign Out</span>
          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="14" viewBox="0 0 15 14" fill="none">
            <path
              d="M13.1536 7.16751C13.1314 7.22118 13.0994 7.26954 13.0592 7.30979L8.97585 11.3931C8.89068 11.4783 8.77867 11.5214 8.66667 11.5214C8.55467 11.5214 8.44265 11.4789 8.35748 11.3931C8.18657 11.2222 8.18657 10.9451 8.35748 10.7742L11.6941 7.43753H2.25C2.0085 7.43753 1.8125 7.24153 1.8125 7.00003C1.8125 6.75853 2.0085 6.56253 2.25 6.56253H11.6936L8.35691 3.22588C8.186 3.05497 8.186 2.77786 8.35691 2.60695C8.52783 2.43603 8.80493 2.43603 8.97585 2.60695L13.0592 6.69028C13.0994 6.73053 13.1314 6.77889 13.1536 6.83255C13.1979 6.93989 13.1979 7.06018 13.1536 7.16751Z"
              fill="white" />
          </svg>
        </v-btn>
      </div>

      <div class="d-flex flex-column" data-aos="fade-up" data-aos-delay="200">
        <div class="hero-title">Blog & Resources</div>
      </div>
      <div class="hero-sub-title" data-aos="fade-up" data-aos-delay="300">
        Discover our useful resources and read articles on different categories.
      </div>
      <div>
        <div class="d-flex justify-space-around pa-0 switch-btn" style="
            background: #ebf5f7;
            border-radius: 50px;
            margin: 1px !important;
            padding: 5px !important;
          ">
          <v-btn-toggle v-model="selectedCategory" rounded="xl" class="responsive-toggle">
            <span class="d-flex align-center" :class="selectedCategory === 'all' ? 'active' : ''"><v-btn value="all"
                :class="selectedCategory === 'all' ? 'active' : ''" class="switch-btn-inner"
                style="width: auto; padding: 10px; background-color: #ebf5f7"
                @click="handleCategoryClick('all')">All</v-btn></span>
            <span class="d-flex align-center" :class="selectedCategory === 'Opinions & Insights' ? 'active' : ''"><v-btn
                value="Opinions & Insights" :class="selectedCategory === 'Opinions & Insights' ? 'active' : ''" class="switch-btn-inner"
                style="width: auto; padding: 10px; background-color: #ebf5f7"
                @click="handleCategoryClick('Opinions & Insights')">Opinions & Insights</v-btn></span>
            <span class="d-flex align-center" :class="selectedCategory === 'The Platform' ? 'active' : ''"><v-btn
                value="The Platform" :class="selectedCategory === 'The Platform' ? 'active' : ''" class="switch-btn-inner"
                style="width: auto; padding: 10px; background-color: #ebf5f7"
                @click="handleCategoryClick('The Platform')">The Platform</v-btn></span>
            <span class="d-flex align-center" :class="selectedCategory === 'Company Culture' ? 'active' : ''"><v-btn
                value="Company Culture" :class="selectedCategory === 'Company Culture' ? 'active' : ''" class="switch-btn-inner"
                style="width: auto; padding: 10px; background-color: #ebf5f7"
                @click="handleCategoryClick('Company Culture')">Company Culture</v-btn></span>
            <span class="d-flex align-center" :class="selectedCategory === 'Highnote News' ? 'active' : ''"><v-btn value="Highnote News"
                :class="selectedCategory === 'Highnote News' ? 'active' : ''" class="switch-btn-inner"
                style="width: auto; padding: 10px; background-color: #ebf5f7"
                @click="handleCategoryClick('Highnote News')">Highnote News</v-btn></span>
          </v-btn-toggle>
        </div>
      </div>
    </div>
  </div>
  <Blogs :category="selectedCategory"></Blogs>
</template>

<style scoped>
.hero {
  position: relative;
  min-height: 350px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero-container {
  margin-top: 100px;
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
  background: var(--gradiant,
      linear-gradient(180deg, #fc6200 0%, #d24121 100%));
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

.responsive-toggle {
  display: flex;
  justify-content: center;
}

.switch-btn-inner {
  text-align: center;
  font-family: 'General Sans Bold';
  font-size: 18px;
  font-style: normal;
  font-weight: 500;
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
  background: var(--Linear,
      linear-gradient(90deg, #000 0.75%, #fc6200 59.42%));
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.active {
  background-color: #fff;
}

.signin-btn {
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

.signin-btn:hover {
  color: #fff;
  background: #3F476D;
}

/* Adjust size for a 1280px screen */
@media screen and (max-width: 1280px) {}

/* Further adjustments for smaller screens */
@media screen and (max-width: 768px) {
  .hero {
    padding: 20px;
  }

  .responsive-toggle {
    flex-wrap: wrap;
  }

  .switch-btn {
    background: transparent !important;
  }

  .v-btn-group--density-default.v-btn-group {
    height: unset;
  }

  .v-btn-group .v-btn {
    margin: 2px;
  }
}

@media screen and (max-width: 480px) {}
</style>
./blog/blog-list.vue
