<script setup lang="ts">
import Sidebar from './Layout/Sidebar.vue'
import Topbar from './Layout/Topbar.vue'
</script>

<template>
  <div class="dashboard-layout">

    <Topbar />

    <Sidebar />

    <main class="main-content">
      <div class="page-content">
        <RouterView />
      </div>
    </main>

  </div>
</template>

<style scoped>
.dashboard-layout {
    width: 100%;
    min-height: 100vh;
}

/* Main Content */
.main-content {
    width: 100%;
    min-height: 100vh;
    padding-top: 64px;
    box-sizing: border-box;
}

/* Desktop */
@media (min-width: 640px) {
    .main-content {
        margin-left: 256px;
        width: calc(100% - 256px);
    }
}

/* Mobile */
@media (max-width: 639px) {
    .main-content {
        margin-left: 0;
        width: 100%;
    }
}

.page-content {
    width: 100%;
    min-width: 0;
    padding: 24px;
    box-sizing: border-box;
}
</style>