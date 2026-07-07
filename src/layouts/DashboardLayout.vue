<script setup lang="ts">
import { onMounted } from 'vue'
import { useDashboardStore } from '@/stores/dashboardStore'
import Clock from '@/components/Clock.vue'
import MetricCard from '@/components/MetricCard.vue'
import RealTimeAlert from '@/components/RealTimeAlert.vue'
import AccessTrend from '@/charts/AccessTrend.vue'
import CategoryPie from '@/charts/CategoryPie.vue'
import CityRankBar from '@/charts/CityRankBar.vue'
import RadarAbility from '@/charts/RadarAbility.vue'
import CenterSituation from '@/charts/CenterSituation.vue'

const store = useDashboardStore()

onMounted(() => {
  store.loadDashboardData()
})
</script>

<template>
  <div class="dashboard">
    <header class="dashboard-header">
      <div class="header-left">
        <h1 class="title">如意数据大屏</h1>
        <p class="subtitle">实时数据监控中心</p>
      </div>
      <Clock />
    </header>

    <section class="dashboard-top">
      <MetricCard v-for="metric in store.summary" :key="metric.id" :metric="metric" />
    </section>

    <section class="dashboard-main">
      <div class="main-left">
        <AccessTrend :data="store.accessTrend" />
        <CityRankBar :data="store.cityRank" />
      </div>

      <div class="main-center">
        <CenterSituation :data="store.centerSituation" />
      </div>

      <div class="main-right">
        <CategoryPie :data="store.categoryPie" />
        <RadarAbility :data="store.radarAbility" />
      </div>
    </section>

    <section class="dashboard-bottom">
      <RealTimeAlert :alerts="store.alerts" />
    </section>
  </div>
</template>

<style scoped>
.dashboard {
  width: 100vw;
  height: 100vh;
  background: linear-gradient(135deg, #0a0a1a 0%, #1a1a3a 50%, #0a0a1a 100%);
  display: flex;
  flex-direction: column;
  padding: 20px;
  box-sizing: border-box;
  position: relative;
  overflow: hidden;
}

.dashboard::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image:
    radial-gradient(circle at 20% 80%, rgba(0, 255, 255, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 80% 20%, rgba(0, 255, 136, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 50% 50%, rgba(255, 180, 0, 0.05) 0%, transparent 70%);
  pointer-events: none;
}

.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(0, 255, 255, 0.2);
  border-radius: 12px;
  margin-bottom: 20px;
  position: relative;
  z-index: 1;
}

.header-left {
  display: flex;
  flex-direction: column;
}

.title {
  font-size: 28px;
  font-weight: bold;
  color: #fff;
  margin: 0;
  text-shadow: 0 0 20px rgba(0, 255, 255, 0.5);
}

.subtitle {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.6);
  margin: 4px 0 0;
}

.dashboard-top {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 20px;
  position: relative;
  z-index: 1;
}

.dashboard-main {
  flex: 1;
  display: grid;
  grid-template-columns: 1fr 1.2fr 1fr;
  gap: 16px;
  margin-bottom: 20px;
  position: relative;
  z-index: 1;
}

.main-left,
.main-right {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.main-left > *,
.main-right > * {
  flex: 1;
}

.dashboard-bottom {
  height: 120px;
  position: relative;
  z-index: 1;
}
</style>
