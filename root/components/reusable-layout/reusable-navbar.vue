<script setup>
const props = defineProps({
    menuItems: Array,
    currentPath: String,
    navBarMenuClass: String
});
</script>

<template>
    <div class="navbar-menu" :class="navBarMenuClass">
        <v-btn v-for="item in menuItems" :key="item.title" :href="item.link"
            :class="{ 'isActive': item.link === currentPath.split('.')[0] }" flat>{{ item.title
            }}</v-btn>
    </div>
</template>

<style scoped>
.navbar-menu {
    display: flex;
}

/* HOME */
.navbar-menu-home .v-btn {
    color: var(--Grey-600, #637381);
    font-family: Inter;
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
    text-decoration: none;
    cursor: pointer;
    height: 44px !important;
    width: 120px;
    text-transform: unset !important;
}

.navbar-menu-home .v-btn:hover {
    color: #FC6200;
}

.navbar-menu-home .isActive {
    color: #FC6200;
    font-weight: 800;
    position: relative;
}

.navbar-menu-home .isActive::before {
    content: "";
    position: absolute;
    bottom: -10px;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 25%;
    border-bottom: 2px solid #FC6200;
}
</style>
