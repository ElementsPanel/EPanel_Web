<script setup lang="ts">
const route = useRoute()
const { language, toggleLanguage } = useSiteLanguage()
const isScrolled = ref(false)
const isMenuOpen = ref(false)
const isTransparent = computed(() => route.path === '/' && !isScrolled.value)
let mobileViewport: MediaQueryList | undefined

function updateScrollState(): void {
  isScrolled.value = window.scrollY > 0
}

function closeMenu(): void {
  isMenuOpen.value = false
}

function closeMenuOnDesktop(event: MediaQueryListEvent): void {
  if (!event.matches) closeMenu()
}

function switchMenuLanguage(): void {
  toggleLanguage()
  closeMenu()
}

onMounted(() => {
  updateScrollState()
  window.addEventListener('scroll', updateScrollState, { passive: true })
  mobileViewport = window.matchMedia('(max-width: 700px)')
  mobileViewport.addEventListener('change', closeMenuOnDesktop)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateScrollState)
  mobileViewport?.removeEventListener('change', closeMenuOnDesktop)
})

watch(() => route.path, async () => {
  closeMenu()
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
      openMenu: '打开导航菜单',
      closeMenu: '关闭导航菜单',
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
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      homeAria: 'ElementsPanel home',
      switchLanguage: '切换为中文',
      languageTarget: '中文',
    })

const navigationItems = computed(() => [
  { label: labels.value.home, icon: 'mdi-home-outline', link: { to: '/' } },
  { label: labels.value.docs, icon: 'mdi-file-document-outline', link: { to: '/docs' } },
  {
    label: labels.value.market,
    icon: 'mdi-storefront-outline',
    link: {
      href: 'https://market.elementspanel.top/',
      target: '_blank',
      rel: 'noopener noreferrer',
      'aria-label': labels.value.marketAria,
    },
  },
])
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
          <v-btn
            v-for="item in navigationItems"
            :key="item.link.to ?? item.link.href"
            v-bind="item.link"
            variant="text"
          >
            {{ item.label }}
            <v-icon v-if="item.link.target" icon="mdi-open-in-new" size="small" class="ml-1" />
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

      <v-dialog
        id="header-drawer"
        v-model="isMenuOpen"
        content-class="header-drawer"
        width="288"
        max-width="85vw"
        height="100%"
        max-height="100%"
        transition="header-drawer-transition"
        aria-labelledby="header-drawer-title"
      >
        <template #activator="{ props }">
          <v-btn
            v-bind="props"
            class="header-menu-toggle"
            icon="mdi-menu"
            variant="text"
            :aria-label="labels.openMenu"
            :aria-expanded="isMenuOpen"
            :aria-controls="isMenuOpen ? 'header-drawer' : undefined"
          />
        </template>

        <div class="header-drawer-heading">
          <span id="header-drawer-title" class="text-title-medium">{{ labels.navigation }}</span>
          <v-btn
            icon="mdi-close"
            variant="text"
            size="large"
            :aria-label="labels.closeMenu"
            @click="closeMenu"
          />
        </div>

        <nav class="header-drawer-nav" :aria-label="labels.navigation">
          <v-btn
            v-for="item in navigationItems"
            :key="item.link.to ?? item.link.href"
            v-bind="item.link"
            :prepend-icon="item.icon"
            :append-icon="item.link.target ? 'mdi-open-in-new' : undefined"
            variant="text"
            size="large"
            height="48"
            block
            @click="closeMenu"
          >
            {{ item.label }}
          </v-btn>
        </nav>

        <div class="mt-auto pt-3">
          <v-btn
            prepend-icon="mdi-translate"
            variant="text"
            size="small"
            :aria-label="labels.switchLanguage"
            @click="switchMenuLanguage"
          >
            {{ labels.languageTarget }}
          </v-btn>
        </div>
      </v-dialog>
    </div>
  </v-app-bar>
</template>
