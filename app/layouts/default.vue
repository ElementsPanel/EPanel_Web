<script setup lang="ts">
const bannerHeight = 32
</script>

<template>
  <v-app :style="{ '--site-banner-height': `${bannerHeight}px` }">
    <v-system-bar class="site-banner" color="warning" :height="bannerHeight" order="-1">
      <v-icon icon="mdi-alert-circle-outline" size="small" class="mr-1 flex-shrink-0" />
      <span class="text-body-small" lang="zh-CN">网站搭建中, 部分内容可能会发生变化或缺失</span>
    </v-system-bar>
    <AppHeader />
    <main class="site-main">
      <slot />
    </main>
    <AppFooter />
  </v-app>
</template>
