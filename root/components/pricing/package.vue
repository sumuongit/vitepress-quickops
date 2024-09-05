<script setup>
import ReusableTable from '../reusable-component/reusable-table.vue';

const columnsApplication = ['Application Infrastructure', 'Free Run', 'Team', 'Enterprise'];
const rowsApplication = [
    { name: 'One-Click Deployment', freeRun: '/images/pricing/check-circle.png', team: '/images/pricing/check-circle.png', enterprise: '/images/pricing/check-circle.png' },
    { name: 'Multi-Cluster Management', freeRun: '/images/pricing/times-circle.png', team: '/images/pricing/check-circle.png', enterprise: 'Unlimited' },
    { name: 'End-to-End Monitoring', freeRun: '/images/pricing/times-circle.png', team: 'Unlimited', enterprise: 'Unlimited' },
    { name: 'Log Monitoring', freeRun: '5', team: '10', enterprise: '20' },
    { name: 'Database Management', freeRun: '/images/pricing/times-circle.png', team: '5', enterprise: '10' },
    { name: 'Integrated CI/CD', freeRun: '/images/pricing/check-circle.png', team: '/images/pricing/check-circle.png', enterprise: '/images/pricing/check-circle.png' },
    { name: 'Access Control', freeRun: '/images/pricing/times-circle.png', team: '/images/pricing/check-circle.png', enterprise: '/images/pricing/check-circle.png' },
    { name: 'Dynamic  Staging', freeRun: '/images/pricing/check-circle.png', team: '/images/pricing/check-circle.png', enterprise: '/images/pricing/check-circle.png' },
    { name: 'Intelligent Auto Scaling', freeRun: '/images/pricing/check-circle.png', team: '/images/pricing/check-circle.png', enterprise: '/images/pricing/check-circle.png' },
    { name: 'Integrated AI', freeRun: '/images/pricing/check-circle.png', team: '/images/pricing/check-circle.png', enterprise: '/images/pricing/check-circle.png' },
];

const columnsSecurity = ['Security', 'Free Run', 'Team', 'Enterprise'];
const rowsSecurity = [
    { name: 'Network Policy', freeRun: '/images/pricing/check-circle.png', team: '/images/pricing/check-circle.png', enterprise: '/images/pricing/check-circle.png' },
    { name: 'Pod Security Policy (PSP)', freeRun: '/images/pricing/times-circle.png', team: '/images/pricing/check-circle.png', enterprise: 'Unlimited' },
    { name: 'SSL/TLS ', freeRun: '/images/pricing/times-circle.png', team: 'Unlimited', enterprise: 'Unlimited' },
    { name: 'DDoS', freeRun: '5', team: '10', enterprise: '20' },
    { name: 'CI/CD', freeRun: '/images/pricing/times-circle.png', team: '5', enterprise: '10' },
    { name: 'Version Control', freeRun: '/images/pricing/check-circle.png', team: '/images/pricing/check-circle.png', enterprise: '/images/pricing/check-circle.png' },
    { name: 'Logging', freeRun: '/images/pricing/times-circle.png', team: '/images/pricing/check-circle.png', enterprise: '/images/pricing/check-circle.png' },
    { name: 'Auto ScaleUp', freeRun: '/images/pricing/check-circle.png', team: '/images/pricing/check-circle.png', enterprise: '/images/pricing/check-circle.png' },
];

const columnsSupport = ['Support', 'Free Run', 'Team', 'Enterprise'];
const rowsSupport = [
    { name: 'Service level Agreement', freeRun: '/images/pricing/check-circle.png', team: '/images/pricing/check-circle.png', enterprise: '/images/pricing/check-circle.png' },
    { name: 'On Demand Enterprise', freeRun: '/images/pricing/times-circle.png', team: '/images/pricing/check-circle.png', enterprise: 'Unlimited' },
];
</script>

<template>
    <v-container class="container w-">
        <div class="content-body">
            <ReusableTable :columns="columnsApplication" :rows="rowsApplication" class="w-100" />
            <ReusableTable :columns="columnsSecurity" :rows="rowsSecurity" class="flex-grow-1" />
            <ReusableTable :columns="columnsSupport" :rows="rowsSupport" class="flex-grow-1" />
        </div>
    </v-container>
</template>


<style scoped>
.container {
    display: flex;
    justify-content: center;
    background: linear-gradient(180deg, #FFF 0%, #EDF2F6 100%);
}

.content-body {
    display: flex;
    flex-direction: column;
    width: 80%;
    padding: 100px 0 100px 0;
}
</style>