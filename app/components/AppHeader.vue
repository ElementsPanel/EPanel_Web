<script setup lang="ts">
const route = useRoute()
const { language, toggleLanguage } = useSiteLanguage()
const isScrolled = ref(false)
const isTransparent = computed(() => route.path === '/' && !isScrolled.value)

function updateScrollState(): void {
  isScrolled.value = window.scrollY > 0
}

onMounted(() => {
  updateScrollState()
  window.addEventListener('scroll', updateScrollState, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateScrollState)
})

watch(() => route.path, async () => {
  await nextTick()
  updateScrollState()
})

const labels = computed(() => language.value === 'zh'
  ? {
      home: '首页',
      docs: '文档',
      market: '市场',
      marketAria: '市场（在新标签页打开）',
      navigation: '主导航',
      homeAria: 'ElementsPanel 首页',
      switchLanguage: 'Switch to English',
      languageTarget: 'English',
    }
  : {
      home: 'Home',
      docs: 'Docs',
      market: 'Market',
      marketAria: 'Market (opens in a new tab)',
      navigation: 'Main navigation',
      homeAria: 'ElementsPanel home',
      switchLanguage: '切换为中文',
      languageTarget: '中文',
    })
</script>

<template>
  <v-app-bar
    class="site-header"
    style="top: var(--site-banner-height)"
    :class="{ 'is-transparent': isTransparent }"
    :color="isTransparent ? 'transparent' : 'surface'"
    :elevation="0"
  >
    <div class="site-container header-inner">
      <NuxtLink class="brand" to="/" :aria-label="labels.homeAria">
        <img
          class="brand-logo"
          src="/images/elements-panel-logo.svg"
          alt=""
          width="32"
          height="32"
        >
      </NuxtLink>

      <div class="header-actions">
        <nav class="header-nav" :aria-label="labels.navigation">
          <v-btn to="/" variant="text">{{ labels.home }}</v-btn>
          <v-btn to="/docs" variant="text">{{ labels.docs }}</v-btn>
          <v-btn
            href="https://market.elementspanel.top/"
            target="_blank"
            rel="noopener noreferrer"
            variant="text"
            :aria-label="labels.marketAria"
          >
            {{ labels.market }}
            <v-icon icon="mdi-open-in-new" size="small" class="d-none d-sm-inline-flex ml-1" />
          </v-btn>
        </nav>

        <v-btn
          class="language-toggle"
          prepend-icon="mdi-translate"
          variant="flat"
          size="small"
          :aria-label="labels.switchLanguage"
          :title="labels.switchLanguage"
          @click="toggleLanguage"
        >
          {{ labels.languageTarget }}
        </v-btn>
      </div>
    </div>
  </v-app-bar>
</template>
