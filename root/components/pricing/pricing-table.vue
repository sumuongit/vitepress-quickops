<script setup>
  import { computed } from 'vue';
  import ReusableTable from '../reusable-component/reusable-table.vue';

  //FOR ANNUALLY
  const columnsApplicationAnnually = [
    'Application Infrastructure',
    'Free Run',
    'Team',
    'Enterprise'
  ];
  const rowsApplicationAnnually = [
    {
      name: 'One-Click Deployment',
      tooltip: 'Frontend, Backend, Database, Messaging Queue',
      freeRun: '/images/pricing/check-circle.png',
      team: '/images/pricing/check-circle.png',
      enterprise: '/images/pricing/check-circle.png'
    },
    {
      name: 'Multi-Cluster Management',
      tooltip: 'Frontend, Backend, Database, Messaging Queue',
      freeRun: '/images/pricing/times-circle.png',
      team: '/images/pricing/check-circle.png',
      enterprise: 'Unlimited'
    },
    {
      name: 'End-to-End Monitoring',
      tooltip: 'Frontend, Backend, Database, Messaging Queue',
      freeRun: '/images/pricing/times-circle.png',
      team: 'Unlimited',
      enterprise: 'Unlimited'
    },
    {
      name: 'Log Monitoring',
      tooltip: 'Frontend, Backend, Database, Messaging Queue',
      freeRun: '5',
      team: '10',
      enterprise: '20'
    },
    {
      name: 'Database Management',
      tooltip: 'Frontend, Backend, Database, Messaging Queue',
      freeRun: '/images/pricing/times-circle.png',
      team: '5',
      enterprise: '10'
    },
    {
      name: 'Integrated CI/CD',
      tooltip: 'Frontend, Backend, Database, Messaging Queue',
      freeRun: '/images/pricing/check-circle.png',
      team: '/images/pricing/check-circle.png',
      enterprise: '/images/pricing/check-circle.png'
    },
    {
      name: 'Access Control',
      tooltip: 'Frontend, Backend, Database, Messaging Queue',
      freeRun: '/images/pricing/times-circle.png',
      team: '/images/pricing/check-circle.png',
      enterprise: '/images/pricing/check-circle.png'
    },
    {
      name: 'Dynamic Staging',
      tooltip: 'Frontend, Backend, Database, Messaging Queue',
      freeRun: '/images/pricing/check-circle.png',
      team: '/images/pricing/check-circle.png',
      enterprise: '/images/pricing/check-circle.png'
    },
    {
      name: 'Intelligent Auto Scaling',
      tooltip: 'Frontend, Backend, Database, Messaging Queue',
      freeRun: '/images/pricing/check-circle.png',
      team: '/images/pricing/check-circle.png',
      enterprise: '/images/pricing/check-circle.png'
    },
    {
      name: 'Integrated AI',
      tooltip: 'Frontend, Backend, Database, Messaging Queue',
      freeRun: '/images/pricing/check-circle.png',
      team: '/images/pricing/check-circle.png',
      enterprise: '/images/pricing/check-circle.png'
    }
  ];

  const columnsSecurityAnnually = [
    'Security',
    'Free Run',
    'Team',
    'Enterprise'
  ];
  const rowsSecurityAnnually = [
    {
      name: 'Network Policy',
      tooltip: 'Frontend, Backend, Database, Messaging Queue',
      freeRun: '/images/pricing/check-circle.png',
      team: '/images/pricing/check-circle.png',
      enterprise: '/images/pricing/check-circle.png'
    },
    {
      name: 'Pod Security Policy (PSP)',
      tooltip: 'Frontend, Backend, Database, Messaging Queue',
      freeRun: '/images/pricing/times-circle.png',
      team: '/images/pricing/check-circle.png',
      enterprise: 'Unlimited'
    },
    {
      name: 'SSL/TLS ',
      tooltip: 'Frontend, Backend, Database, Messaging Queue',
      freeRun: '/images/pricing/times-circle.png',
      team: 'Unlimited',
      enterprise: 'Unlimited'
    },
    {
      name: 'DDoS',
      tooltip: 'Frontend, Backend, Database, Messaging Queue',
      freeRun: '5',
      team: '10',
      enterprise: '20'
    },
    {
      name: 'CI/CD',
      tooltip: 'Frontend, Backend, Database, Messaging Queue',
      freeRun: '/images/pricing/times-circle.png',
      team: '5',
      enterprise: '10'
    },
    {
      name: 'Version Control',
      tooltip: 'Frontend, Backend, Database, Messaging Queue',
      freeRun: '/images/pricing/check-circle.png',
      team: '/images/pricing/check-circle.png',
      enterprise: '/images/pricing/check-circle.png'
    },
    {
      name: 'Logging',
      tooltip: 'Frontend, Backend, Database, Messaging Queue',
      freeRun: '/images/pricing/times-circle.png',
      team: '/images/pricing/check-circle.png',
      enterprise: '/images/pricing/check-circle.png'
    },
    {
      name: 'Auto ScaleUp',
      tooltip: 'Frontend, Backend, Database, Messaging Queue',
      freeRun: '/images/pricing/check-circle.png',
      team: '/images/pricing/check-circle.png',
      enterprise: '/images/pricing/check-circle.png'
    }
  ];

  const columnsSupportAnnually = ['Support', 'Free Run', 'Team', 'Enterprise'];
  const rowsSupportAnnually = [
    {
      name: 'Service Level Agreement',
      tooltip: 'Frontend, Backend, Database, Messaging Queue',
      freeRun: '/images/pricing/check-circle.png',
      team: '/images/pricing/check-circle.png',
      enterprise: '/images/pricing/check-circle.png'
    },
    {
      name: 'On Demand Enterprise',
      tooltip: 'Frontend, Backend, Database, Messaging Queue',
      freeRun: '/images/pricing/times-circle.png',
      team: '/images/pricing/check-circle.png',
      enterprise: 'Unlimited'
    }
  ];

  //FOR MONTHLY
  const columnsApplicationMonthly = [
    'Application Infrastructure',
    'Free Run',
    'Team',
    'Enterprise'
  ];
  const rowsApplicationMonthly = [
    {
      name: 'One-Click Deployment',
      tooltip: 'Frontend, Backend, Database, Messaging Queue',
      freeRun: '/images/pricing/times-circle.png',
      team: '/images/pricing/check-circle.png',
      enterprise: 'Unlimited'
    },
    {
      name: 'Multi-Cluster Management',
      tooltip: 'Frontend, Backend, Database, Messaging Queue',
      freeRun: '/images/pricing/times-circle.png',
      team: '/images/pricing/check-circle.png',
      enterprise: 'Unlimited'
    },
    {
      name: 'End-to-End Monitoring',
      tooltip: 'Frontend, Backend, Database, Messaging Queue',
      freeRun: '/images/pricing/times-circle.png',
      team: 'Unlimited',
      enterprise: 'Unlimited'
    },
    {
      name: 'Log Monitoring',
      tooltip: 'Frontend, Backend, Database, Messaging Queue',
      freeRun: '5',
      team: '10',
      enterprise: '20'
    },
    {
      name: 'Database Management',
      tooltip: 'Frontend, Backend, Database, Messaging Queue',
      freeRun: '/images/pricing/times-circle.png',
      team: '5',
      enterprise: '10'
    },
    {
      name: 'Integrated CI/CD',
      tooltip: 'Frontend, Backend, Database, Messaging Queue',
      freeRun: '/images/pricing/check-circle.png',
      team: '/images/pricing/check-circle.png',
      enterprise: '/images/pricing/check-circle.png'
    },
    {
      name: 'Access Control',
      tooltip: 'Frontend, Backend, Database, Messaging Queue',
      freeRun: '/images/pricing/times-circle.png',
      team: '/images/pricing/check-circle.png',
      enterprise: '/images/pricing/check-circle.png'
    },
    {
      name: 'Dynamic Staging',
      tooltip: 'Frontend, Backend, Database, Messaging Queue',
      freeRun: '/images/pricing/check-circle.png',
      team: '/images/pricing/check-circle.png',
      enterprise: '/images/pricing/check-circle.png'
    },
    {
      name: 'Intelligent Auto Scaling',
      tooltip: 'Frontend, Backend, Database, Messaging Queue',
      freeRun: '/images/pricing/check-circle.png',
      team: '/images/pricing/check-circle.png',
      enterprise: '/images/pricing/check-circle.png'
    },
    {
      name: 'Integrated AI',
      tooltip: 'Frontend, Backend, Database, Messaging Queue',
      freeRun: '/images/pricing/check-circle.png',
      team: '/images/pricing/check-circle.png',
      enterprise: '/images/pricing/check-circle.png'
    }
  ];

  const columnsSecurityMonthly = ['Security', 'Free Run', 'Team', 'Enterprise'];
  const rowsSecurityMonthly = [
    {
      name: 'Network Policy',
      tooltip: 'Frontend, Backend, Database, Messaging Queue',
      freeRun: '/images/pricing/check-circle.png',
      team: '/images/pricing/check-circle.png',
      enterprise: '/images/pricing/check-circle.png'
    },
    {
      name: 'Pod Security Policy (PSP)',
      tooltip: 'Frontend, Backend, Database, Messaging Queue',
      freeRun: '/images/pricing/times-circle.png',
      team: '/images/pricing/check-circle.png',
      enterprise: 'Unlimited'
    },
    {
      name: 'SSL/TLS ',
      tooltip: 'Frontend, Backend, Database, Messaging Queue',
      freeRun: '/images/pricing/times-circle.png',
      team: 'Unlimited',
      enterprise: 'Unlimited'
    },
    {
      name: 'DDoS',
      tooltip: 'Frontend, Backend, Database, Messaging Queue',
      freeRun: '5',
      team: '10',
      enterprise: '20'
    },
    {
      name: 'CI/CD',
      tooltip: 'Frontend, Backend, Database, Messaging Queue',
      freeRun: '/images/pricing/times-circle.png',
      team: '5',
      enterprise: '10'
    },
    {
      name: 'Version Control',
      tooltip: 'Frontend, Backend, Database, Messaging Queue',
      freeRun: '/images/pricing/check-circle.png',
      team: '/images/pricing/check-circle.png',
      enterprise: '/images/pricing/check-circle.png'
    },
    {
      name: 'Logging',
      tooltip: 'Frontend, Backend, Database, Messaging Queue',
      freeRun: '/images/pricing/times-circle.png',
      team: '/images/pricing/check-circle.png',
      enterprise: '/images/pricing/check-circle.png'
    },
    {
      name: 'Auto ScaleUp',
      tooltip: 'Frontend, Backend, Database, Messaging Queue',
      freeRun: '/images/pricing/check-circle.png',
      team: '/images/pricing/check-circle.png',
      enterprise: '/images/pricing/check-circle.png'
    }
  ];

  const columnsSupportMonthly = ['Support', 'Free Run', 'Team', 'Enterprise'];
  const rowsSupportMonthly = [
    {
      name: 'Service Level Agreement',
      tooltip: 'Frontend, Backend, Database, Messaging Queue',
      freeRun: '/images/pricing/check-circle.png',
      team: '/images/pricing/check-circle.png',
      enterprise: '/images/pricing/check-circle.png'
    },
    {
      name: 'On Demand Enterprise',
      tooltip: 'Frontend, Backend, Database, Messaging Queue',
      freeRun: '/images/pricing/times-circle.png',
      team: '/images/pricing/check-circle.png',
      enterprise: 'Unlimited'
    }
  ];

  const infoIcon = '/images/pricing/info-circle.png';

  const props = defineProps({
    package: String
  });

  const selectedTables = computed(() => {
    if (props.package === 'annually') {
      return {
        columnsApplication: columnsApplicationAnnually,
        rowsApplication: rowsApplicationAnnually,
        columnsSecurity: columnsSecurityAnnually,
        rowsSecurity: rowsSecurityAnnually,
        columnsSupport: columnsSupportAnnually,
        rowsSupport: rowsSupportAnnually
      };
    } else {
      return {
        columnsApplication: columnsApplicationMonthly,
        rowsApplication: rowsApplicationMonthly,
        columnsSecurity: columnsSecurityMonthly,
        rowsSecurity: rowsSecurityMonthly,
        columnsSupport: columnsSupportMonthly,
        rowsSupport: rowsSupportMonthly
      };
    }
  });
</script>

<template>
  <v-container class="container">
    <div class="content-body">
      <ReusableTable
        :columns="selectedTables.columnsApplication"
        :rows="selectedTables.rowsApplication"
        :infoIcon="infoIcon"
        class="w-100"
      />
      <ReusableTable
        :columns="selectedTables.columnsSecurity"
        :rows="selectedTables.rowsSecurity"
        :infoIcon="infoIcon"
        class="flex-grow-1"
      />
      <ReusableTable
        :columns="selectedTables.columnsSupport"
        :rows="selectedTables.rowsSupport"
        :infoIcon="infoIcon"
        class="flex-grow-1"
      />
    </div>
  </v-container>
</template>

<style scoped>
  .container {
    display: flex;
    justify-content: center;
    /* background: linear-gradient(180deg, #FFF 0%, #EDF2F6 100%); */
  }

  .content-body {
    display: flex;
    flex-direction: column;
    width: 80%;
    padding: 0 0 50px 0;
  }

  /* Adjust size for a 1280px screen */
  @media screen and (max-width: 1280px) {
  }

  /* Further adjustments for smaller screens */
  @media screen and (max-width: 768px) {
    .container {
      margin-top: -50px;
    }

    .content-body {
      width: 90%;
    }
  }

  @media screen and (max-width: 480px) {
  }
</style>
