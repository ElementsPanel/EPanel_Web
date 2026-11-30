<script setup lang="ts">
const { language } = useSiteLanguage()

const copy = computed(() => language.value === 'zh'
  ? {
      heading: '桌面模式',
      introduction: '窗口化操作面板，应该能提高一些效率',
      previewAlt: 'ElementsPanel 桌面模式示意图。屏幕底部是任务栏，实例、文件管理和用户管理窗口越过显示器边框。',
      overview: '数据监控',
      instances: '实例',
      files: '文件管理',
      users: '用户管理',
      date: '11月30日',
      nodes: '节点',
      allStatuses: '全部状态',
      batch: '批量操作',
      searchInstances: '搜索实例…',
      createInstance: '新增实例',
      total: '总计',
      running: '运行中',
      stopped: '已停止',
      indefinite: '无期限',
      searchFiles: '根据文件名搜索',
      download: '远程下载',
      upload: '上传',
      refresh: '刷新列表',
      newFile: '新建',
      filename: '文件名',
      fileType: '类型',
      size: '大小',
      modified: '修改时间',
      permissions: '权限',
      directory: '文件夹',
      searchUsers: '搜索用户…',
      addUser: '添加用户',
      username: '用户名',
      registered: '注册时间',
      lastLogin: '最后登录',
      actions: '操作',
      admin: '管理员',
      regularUser: '普通用户',
    }
  : {
      heading: 'Desktop Mode',
      introduction: 'Working in separate windows should make some tasks a little faster.',
      previewAlt: 'ElementsPanel desktop mode with the taskbar at the bottom and the Instances, File Manager, and Users windows extending past the monitor bezel.',
      overview: 'Overview',
      instances: 'Instances',
      files: 'File Manager',
      users: 'Users',
      date: 'Nov 30',
      nodes: 'Daemons',
      allStatuses: 'All statuses',
      batch: 'Batch Operation',
      searchInstances: 'Search instances…',
      createInstance: 'New instance',
      total: 'Total',
      running: 'Running',
      stopped: 'Stopped',
      indefinite: 'Indefinite',
      searchFiles: 'Search by File Name',
      download: 'Remote Download',
      upload: 'Upload',
      refresh: 'Refresh',
      newFile: 'New',
      filename: 'Name',
      fileType: 'Type',
      size: 'Size',
      modified: 'Last Modify',
      permissions: 'Permission',
      directory: 'Folder',
      searchUsers: 'Search users…',
      addUser: 'Add User',
      username: 'Username',
      registered: 'Registration Time',
      lastLogin: 'Last Login',
      actions: 'Operate',
      admin: 'Admin',
      regularUser: 'User',
    })

// Match the console plugin's Vuetify defaults in the desktop preview.
const fieldDefaults = { flat: true, rounded: 'xl', variant: 'solo-filled' } as const
const panelDefaults = {
  VBtn: { flat: true, rounded: 'xl' },
  VField: { flat: true, rounded: 'xl', color: 'var(--text-color)', baseColor: 'var(--text-color)' },
  VSelect: fieldDefaults,
  VTextField: fieldDefaults,
  VDataTableFooter: { VSelect: fieldDefaults },
}

const apps = [
  { id: 'instances', icon: 'mdi-view-grid-outline' },
  { id: 'files', icon: 'mdi-folder-open-outline' },
  { id: 'users', icon: 'mdi-account-group-outline' },
] as const

const shortcuts = [{ id: 'overview', icon: 'mdi-chart-line' }, apps[0]] as const
const windowControls = ['mdi-minus', 'mdi-fullscreen', 'mdi-close']

const demoNode = 'node-01:24445'
const instances = [
  { name: 'Survival', running: true, players: '12/32' },
  { name: 'Lobby', running: true, players: '4/64' },
  { name: 'Creative', running: false },
]

const runningCount = instances.filter(instance => instance.running).length
const instanceStats = [
  { key: 'total', count: instances.length, color: '#1677ff' },
  { key: 'running', count: runningCount, color: '#52c41a' },
  { key: 'stopped', count: instances.length - runningCount, color: '#8c8c8c' },
] as const

const tagAction = { icon: 'mdi-tag-multiple-outline', color: '#722ed1' }
const runningActions = [
  tagAction,
  { icon: 'mdi-refresh', color: '#1677ff' },
  { icon: 'mdi-stop', color: '#faad14' },
  { icon: 'mdi-close-circle-outline', color: '#ff4d4f' },
]
const stoppedActions = [tagAction, { icon: 'mdi-play', color: '#52c41a' }]

const fileActions = [
  { label: 'download', icon: 'mdi-cloud-download-outline' },
  { label: 'upload', icon: 'mdi-upload-outline' },
  { label: 'refresh', icon: 'mdi-refresh' },
  { label: 'newFile', icon: 'mdi-plus' },
] as const

const fileHeaders = computed(() => [
  { title: copy.value.filename, key: 'name', sortable: false },
  { title: copy.value.fileType, key: 'type', sortable: false },
  { title: copy.value.size, key: 'size', sortable: false },
  { title: copy.value.modified, key: 'time', sortable: false },
  { title: copy.value.permissions, key: 'mode', sortable: false },
])

const folders = ['/', 'servers', 'survival']
const demoFiles = computed(() => [
  { name: 'logs', icon: 'mdi-folder-outline', type: copy.value.directory, size: '--', time: '2026-11-30 10:21:04', mode: '0755' },
  { name: 'world', icon: 'mdi-folder-outline', type: copy.value.directory, size: '--', time: '2026-11-30 10:18:20', mode: '0755' },
  { name: 'server.properties', icon: 'mdi-file-outline', type: 'properties', size: '1.6 KB', time: '2026-11-29 18:40:12', mode: '0644' },
  { name: 'server.jar', icon: 'mdi-file-outline', type: 'jar', size: '49.2 MB', time: '2026-11-29 18:38:05', mode: '0644' },
])

const userHeaders = computed(() => [
  { title: copy.value.username, key: 'userName' },
  { title: copy.value.permissions, key: 'permission' },
  { title: copy.value.registered, key: 'registerTime' },
  { title: copy.value.lastLogin, key: 'loginTime' },
  { title: copy.value.instances, key: 'instances' },
  { title: '2FA', key: 'twoFactor', sortable: false },
  { title: 'SSO', key: 'sso', sortable: false },
  { title: copy.value.actions, key: 'actions', sortable: false },
])

const demoUsers = [
  { userName: 'admin', permission: 10, registerTime: '2026-11-01 09:00', loginTime: '2026-11-30 10:02', instances: 3, twoFactor: true, sso: true },
  { userName: 'builder', permission: 1, registerTime: '2026-11-06 12:30', loginTime: '2026-11-29 18:42', instances: 2, twoFactor: true, sso: false },
  { userName: 'viewer', permission: 1, registerTime: '2026-11-19 14:20', loginTime: '2026-11-28 19:05', instances: 1, twoFactor: false, sso: false },
]
</script>

<template>
  <section class="feature-section" aria-labelledby="desktop-mode-title">
    <div class="site-container desktop-mode-inner">
      <div class="feature-content desktop-mode-heading">
        <h2 id="desktop-mode-title">{{ copy.heading }}</h2>
        <p class="feature-description">{{ copy.introduction }}</p>
      </div>

      <div class="desktop-preview" role="img" :aria-label="copy.previewAlt">
        <div class="desktop-scene" inert>
          <v-theme-provider theme="desktopPreview">
            <v-defaults-provider :defaults="panelDefaults">
              <div class="monitor">
                <div class="monitor-screen">
                  <div class="desktop-shortcuts">
                    <div v-for="shortcut in shortcuts" :key="shortcut.id" class="desktop-shortcut">
                      <v-icon :icon="shortcut.icon" size="42" />
                      <span>{{ copy[shortcut.id] }}</span>
                    </div>
                  </div>

                  <div class="taskbar">
                    <v-btn class="taskbar-start" icon variant="text">
                      <img src="/images/elements-panel-logo.svg" width="20" height="20" alt="" draggable="false">
                    </v-btn>

                    <div class="taskbar-windows">
                      <v-btn
                        v-for="app in apps"
                        :key="app.id"
                        class="taskbar-window"
                        :class="{ 'taskbar-window--active': app.id === 'instances' }"
                        variant="text"
                      >
                        <v-icon :icon="app.icon" size="small" />
                        <span class="taskbar-window-title">{{ copy[app.id] }}</span>
                      </v-btn>
                    </div>

                    <div class="taskbar-tray">
                      <div class="taskbar-actions">
                        <v-btn icon size="x-small" variant="text">
                          <v-icon icon="mdi-progress-clock" size="small" />
                        </v-btn>
                      </div>
                      <div class="taskbar-clock">
                        <div>10:24</div>
                        <div class="taskbar-date">{{ copy.date }}</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="monitor-stand" />
              </div>

              <div v-for="app in apps" :key="app.id" class="desktop-window" :class="'desktop-window--' + app.id">
                <div class="window-titlebar">
                  <div class="window-title">
                    <v-icon :icon="app.icon" size="small" />
                    <span>{{ copy[app.id] }}</span>
                  </div>
                  <div class="window-controls">
                    <v-btn
                      v-for="icon in windowControls"
                      :key="icon"
                      :icon="icon"
                      class="window-control"
                      variant="text"
                      density="compact"
                      size="small"
                    />
                  </div>
                </div>

                <div v-if="app.id === 'instances'" class="instance-manager">
                  <div class="instance-toolbar">
                    <div class="instance-toolbar-group">
                      <v-select
                        :label="copy.nodes"
                        :items="[demoNode]"
                        :model-value="demoNode"
                        density="comfortable"
                        hide-details
                      />
                      <v-select
                        :items="[copy.allStatuses]"
                        :model-value="copy.allStatuses"
                        density="comfortable"
                        hide-details
                      />
                    </div>
                    <div class="instance-toolbar-group">
                      <v-btn class="instance-button instance-batch" variant="text">{{ copy.batch }}</v-btn>
                      <v-text-field
                        class="instance-search"
                        :label="copy.searchInstances"
                        prepend-inner-icon="mdi-magnify"
                        density="comfortable"
                        hide-details
                        clearable
                      />
                      <v-btn class="instance-button instance-refresh" icon variant="text">
                        <v-icon icon="mdi-refresh" />
                      </v-btn>
                      <v-btn class="instance-button instance-create" variant="text">
                        <v-icon icon="mdi-plus" /> {{ copy.createInstance }}
                      </v-btn>
                    </div>
                  </div>

                  <div class="instance-stats">
                    <span v-for="stat in instanceStats" :key="stat.key" class="instance-stat">
                      <span class="instance-stat-dot" :style="{ backgroundColor: stat.color }" />
                      {{ copy[stat.key] }}: {{ stat.count }}
                    </span>
                  </div>

                  <div class="instance-list">
                    <div v-for="instance in instances" :key="instance.name" class="instance-row">
                      <div class="instance-info">
                        <div class="instance-header">
                          <v-icon
                            :icon="instance.running ? 'mdi-play-circle-outline' : 'mdi-minus-circle-outline'"
                            size="small"
                          />
                          <span class="instance-name">{{ instance.name }}</span>
                          <span class="instance-status" :class="{ 'instance-status--running': instance.running }">
                            {{ instance.running ? copy.running : copy.stopped }}
                          </span>
                        </div>
                        <div class="instance-meta">
                          <span>{{ copy.indefinite }}</span>
                          <span class="instance-type">Minecraft Java</span>
                          <span v-if="instance.players" class="instance-players">
                            <v-icon icon="mdi-account-group-outline" /> {{ instance.players }}
                          </span>
                        </div>
                      </div>

                      <div class="instance-actions">
                        <v-btn
                          v-for="action in instance.running ? runningActions : stoppedActions"
                          :key="action.icon"
                          class="instance-action"
                          :color="action.color"
                          icon
                          variant="text"
                        >
                          <v-icon :icon="action.icon" />
                        </v-btn>
                      </div>
                    </div>
                  </div>
                </div>

                <div v-else-if="app.id === 'files'" class="file-manager">
                  <div class="file-toolbar">
                    <v-text-field
                      :label="copy.searchFiles"
                      prepend-inner-icon="mdi-magnify"
                      density="comfortable"
                      hide-details
                      clearable
                    />
                    <v-spacer />
                    <v-btn
                      v-for="action in fileActions"
                      :key="action.label"
                      :color="action.label === 'newFile' ? 'primary' : undefined"
                      variant="text"
                    >
                      <v-icon :icon="action.icon" />{{ copy[action.label] }}
                    </v-btn>
                  </div>

                  <div class="file-body">
                    <div class="file-tabs">
                      <v-tabs model-value="Survival" density="compact" show-arrows>
                        <v-tab value="Survival">Survival</v-tab>
                        <v-tab value="Lobby">Lobby</v-tab>
                      </v-tabs>
                      <v-btn icon="mdi-plus" size="small" variant="text" />
                    </div>

                    <div class="file-breadcrumbs">
                      <template v-for="(folder, index) in folders" :key="folder">
                        <v-icon v-if="index > 0" class="breadcrumb-separator" icon="mdi-chevron-right" size="16" />
                        <v-btn class="breadcrumb-item" variant="text" size="small">{{ folder }}</v-btn>
                      </template>
                    </div>

                    <v-data-table-server
                      class="file-table"
                      :headers="fileHeaders"
                      :items="demoFiles"
                      :items-length="demoFiles.length"
                      :items-per-page="25"
                      :items-per-page-options="[25, 50, 100, 200]"
                      :mobile="false"
                      item-value="name"
                      show-select
                      fixed-header
                      density="compact"
                    >
                      <template #item.name="{ item }">
                        <span class="file-name"><v-icon :icon="item.icon" size="small" />{{ item.name }}</span>
                      </template>
                    </v-data-table-server>
                  </div>
                </div>

                <div v-else class="user-manager">
                  <div class="user-toolbar">
                    <v-text-field
                      class="user-search"
                      :label="copy.searchUsers"
                      prepend-inner-icon="mdi-magnify"
                      density="comfortable"
                      hide-details
                      clearable
                    />
                    <v-btn class="user-add" variant="text">
                      <v-icon icon="mdi-plus" /> {{ copy.addUser }}
                    </v-btn>
                  </div>

                  <v-data-table
                    class="user-table"
                    :headers="userHeaders"
                    :items="demoUsers"
                    :mobile="false"
                    item-value="userName"
                    density="comfortable"
                    hide-default-footer
                  >
                    <template #item.userName="{ item }">
                      <span class="user-name"><v-icon icon="mdi-account-outline" />{{ item.userName }}</span>
                    </template>
                    <template #item.permission="{ item }">
                      <v-chip size="small" variant="tonal" :color="item.permission >= 10 ? 'primary' : undefined">
                        {{ item.permission >= 10 ? copy.admin : copy.regularUser }}
                      </v-chip>
                    </template>
                    <template #item.twoFactor="{ item }">
                      <v-icon
                        :icon="item.twoFactor ? 'mdi-check-circle-outline' : 'mdi-close-circle-outline'"
                        class="user-status"
                        :class="{ 'user-status--enabled': item.twoFactor }"
                      />
                    </template>
                    <template #item.sso="{ item }">
                      <v-icon
                        :icon="item.sso ? 'mdi-check-circle-outline' : 'mdi-close-circle-outline'"
                        class="user-status"
                        :class="{ 'user-status--enabled': item.sso }"
                      />
                    </template>
                    <template #item.actions>
                      <div class="user-actions">
                        <v-btn icon="mdi-link-variant" class="user-action" variant="text" />
                        <v-btn icon="mdi-pencil-outline" class="user-action" variant="text" />
                        <v-btn icon="mdi-delete-outline" class="user-action" variant="text" color="error" />
                      </div>
                    </template>
                  </v-data-table>
                </div>
              </div>
            </v-defaults-provider>
          </v-theme-provider>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.desktop-mode-inner {
  padding-block: clamp(64px, 9vw, 112px) clamp(64px, 10vw, 120px);
}

.desktop-mode-heading {
  margin: 0 auto clamp(16px, 3.2vw, 40px);
  text-align: center;
}

.desktop-mode-heading .feature-description {
  margin-inline: auto;
}

.desktop-preview {
  --scene-width: 1920px;
  aspect-ratio: 1920 / 1120;
  container-type: inline-size;
}

.desktop-scene {
  --text-color: #bfbfbf;
  --desktop-window-bg: #202028;
  --desktop-window-titlebar-bg: rgba(0, 0, 0, 0.2);
  --desktop-window-shadow: rgba(0, 0, 0, 0.3);
  --desktop-window-text: rgba(255, 255, 255, 0.9);
  --desktop-window-text-secondary: rgba(255, 255, 255, 0.55);
  --desktop-window-text-muted: rgba(255, 255, 255, 0.35);
  position: relative;
  isolation: isolate;
  width: var(--scene-width);
  height: 1120px;
  /* Scale the scene while keeping the panel's original layout dimensions. */
  zoom: tan(atan2(100cqw, var(--scene-width)));
  line-height: 1.5;
  pointer-events: none;
  user-select: none;
}

.monitor {
  position: absolute;
  inset: 140px 160px auto;
  display: grid;
  aspect-ratio: 16 / 9;
  padding: 14px 14px 18px;
  border-radius: 20px;
  background: #1a1b1f;
}

.monitor-stand {
  position: absolute;
  inset: 100% 0 auto;
  display: grid;
  justify-items: center;
}

.monitor-stand::before,
.monitor-stand::after {
  background: #2e3035;
  content: '';
}

.monitor-stand::before {
  width: 110px;
  height: 64px;
}

.monitor-stand::after {
  width: 340px;
  height: 12px;
  border-radius: 5px;
}

.monitor-screen {
  position: relative;
  overflow: hidden;
  border-radius: 8px;
  background: #232429;
}

.desktop-shortcuts {
  position: absolute;
  inset: 8px auto auto 8px;
  display: grid;
}

.desktop-shortcut {
  display: flex;
  width: 90px;
  height: 104px;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 13px 4px;
  color: #fff;
  font-size: 11px;
  line-height: 1.3;
}

.taskbar {
  position: absolute;
  inset: auto 0 0;
  display: flex;
  height: 48px;
  align-items: center;
  padding-inline: 4px;
  background: rgba(24, 24, 32, 0.88);
}

.taskbar-start.v-btn {
  width: 36px;
  height: 36px;
  margin-inline: 2px 4px;
  color: #fff;
}

.taskbar-start img {
  display: block;
  filter: invert(1);
}

.taskbar-windows {
  display: flex;
  min-width: 0;
  flex: 1;
  align-items: center;
  gap: 2px;
  padding-inline: 4px;
}

.taskbar-window.v-btn {
  min-width: 0;
  max-width: 180px;
  height: 32px;
  padding: 6px 12px;
  color: rgba(255, 255, 255, 0.7);
  font-size: 12px;
  font-weight: 400;
  letter-spacing: normal;
  text-transform: none;
}

.taskbar-window :deep(.v-btn__content) {
  display: flex;
  min-width: 0;
  gap: 6px;
}

.taskbar-window-title {
  max-width: 140px;
  overflow: hidden;
  text-overflow: ellipsis;
}

.taskbar-window--active.v-btn {
  background: rgba(255, 255, 255, 0.12);
  color: #fff;
}

.taskbar-tray,
.taskbar-actions {
  display: flex;
  align-items: center;
}

.taskbar-tray {
  padding: 4px 12px;
}

.taskbar-actions {
  margin-inline-end: 12px;
  color: var(--text-color);
}

.taskbar-clock {
  color: #fff;
  font-size: 12px;
  font-weight: 500;
  line-height: 1.3;
  text-align: end;
}

.taskbar-date {
  font-size: 10px;
  font-weight: 400;
  opacity: 0.7;
}

.desktop-window {
  position: absolute;
  overflow: hidden;
  border-radius: 10px;
  background: var(--desktop-window-bg);
  box-shadow: 0 8px 32px var(--desktop-window-shadow);
  color: var(--desktop-window-text);
}

.desktop-window--instances {
  z-index: 2;
  inset: 40px 24px auto auto;
  width: 980px;
  height: 460px;
  box-shadow: 0 12px 48px var(--desktop-window-shadow);
}

.desktop-window--files {
  z-index: 1;
  inset: 364px auto auto 24px;
  width: 900px;
}

.desktop-window--users {
  z-index: 1;
  inset: 524px 24px auto auto;
  width: 956px;
  height: 430px;
}

.window-titlebar,
.window-title,
.window-controls {
  display: flex;
  align-items: center;
}

.window-titlebar {
  height: 38px;
  justify-content: space-between;
  padding: 0 8px 0 12px;
  background: var(--desktop-window-titlebar-bg);
  font-size: 12px;
}

.window-title {
  gap: 8px;
}

.window-controls {
  gap: 2px;
  transform: translateX(3px);
}

.window-control.v-btn {
  width: 30px;
  height: 28px;
  color: var(--desktop-window-text-secondary);
  font-size: 12px;
}

.desktop-scene :deep(.v-field) {
  background: rgb(var(--v-theme-surface-variant)) !important;
  box-shadow: none !important;
}

.desktop-scene :deep(.v-field__input),
.desktop-scene :deep(.v-field-label),
.desktop-scene :deep(.v-field__prepend-inner),
.desktop-scene :deep(.v-field__append-inner) {
  color: var(--text-color);
}

.desktop-scene :deep(.v-field)::before,
.desktop-scene :deep(.v-field)::after {
  display: none;
}

.instance-manager,
.file-manager {
  font-size: 13px;
}

.instance-toolbar,
.instance-toolbar-group,
.instance-stats,
.instance-stat {
  display: flex;
  align-items: center;
}

.instance-toolbar {
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 16px;
}

.instance-toolbar-group {
  gap: 8px;
}

.instance-search.v-input {
  width: 180px;
  min-width: 0;
}

.instance-button.v-btn {
  padding: 6px 12px;
  background: var(--desktop-window-titlebar-bg);
  color: var(--desktop-window-text);
  font-size: 12px;
}

.instance-batch.v-btn {
  margin-inline-end: 8px;
}

.instance-refresh.v-btn {
  padding-inline: 8px;
  font-size: 14px;
}

.instance-create.v-btn {
  background: #1677ff;
  color: #fff;
}

.instance-create :deep(.v-btn__content) {
  gap: 4px;
}

.instance-stats {
  gap: 16px;
  padding: 8px 16px;
  color: var(--desktop-window-text-secondary);
  font-size: 12px;
}

.instance-stat {
  gap: 4px;
}

.instance-stat-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.instance-list {
  padding: 8px;
}

.instance-row,
.instance-header,
.instance-meta,
.instance-players,
.instance-actions {
  display: flex;
  align-items: center;
}

.instance-row {
  justify-content: space-between;
  margin-bottom: 4px;
  padding: 11px 15px;
  border-radius: 8px;
  background: var(--desktop-window-titlebar-bg);
}

.instance-header {
  gap: 8px;
  margin-bottom: 4px;
}

.instance-name {
  font-weight: 500;
}

.instance-status {
  padding: 2px 8px;
  border-radius: 10px;
  background: rgba(140, 140, 140, 0.15);
  color: #8c8c8c;
  font-size: 10px;
  font-weight: 500;
}

.instance-status--running {
  background: rgba(82, 196, 26, 0.15);
  color: #52c41a;
}

.instance-meta {
  gap: 12px;
  color: var(--desktop-window-text-secondary);
  font-size: 11px;
}

.instance-type {
  padding: 1px 6px;
  border-radius: 4px;
  background: var(--desktop-window-titlebar-bg);
  font-size: 10px;
}

.instance-players,
.instance-actions {
  gap: 4px;
}

.instance-actions {
  flex-shrink: 0;
  margin-inline-start: 12px;
}

.instance-action.v-btn {
  width: 30px;
  height: 30px;
  background: transparent;
  font-size: 14px;
  line-height: 1;
}

.file-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
}

.file-toolbar > .v-input {
  max-width: 260px;
}

.file-toolbar .v-btn--variant-text:not(.text-primary),
.breadcrumb-item.v-btn {
  color: var(--text-color);
}

.file-body {
  padding: 0 12px 12px;
}

.file-tabs {
  display: flex;
  align-items: center;
  margin-bottom: 12px;
}

.file-tabs :deep(.v-tabs) {
  min-width: 0;
  flex: 1;
}

.file-tabs :deep(.v-tab) {
  padding-inline: 28px;
}

.file-tabs :deep(.v-tab__slider) {
  height: 4px;
  background: transparent;
}

.file-tabs :deep(.v-tab__slider)::after {
  position: absolute;
  inset-inline-start: 50%;
  width: 40%;
  height: 4px;
  transform: translateX(-50%);
  border-radius: 4px 4px 0 0;
  background: currentColor;
  content: '';
}

.file-breadcrumbs {
  display: flex;
  min-height: 32px;
  align-items: center;
  margin-bottom: 8px;
  padding: 2px 8px;
  border-radius: 16px;
  background: #141414;
}

.breadcrumb-item.v-btn {
  min-width: 32px;
  padding-inline: 8px;
  text-transform: none;
}

.breadcrumb-separator {
  color: #8c8c8c;
}

.file-table.v-table {
  background: transparent;
}

.file-table :deep(.v-table__wrapper) {
  margin-inline: 16px;
}

.file-table :deep(.v-data-table__th) {
  padding: 6px 10px;
  border: 0;
  background: var(--desktop-window-bg);
  color: var(--desktop-window-text-secondary);
  font-size: 11px;
  white-space: nowrap;
}

.file-table :deep(.v-data-table__td) {
  padding: 2px 8px;
  border: 0;
  font-size: 12px;
  line-height: 1.4;
}

.file-table :deep(.v-data-table-footer) {
  font-size: 12px;
}

.file-table :deep(.v-btn) {
  font-size: 11px;
}

.file-name {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  white-space: nowrap;
}

.user-manager {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 20px 24px;
}

.user-toolbar,
.user-name,
.user-actions {
  display: flex;
  align-items: center;
}

.user-toolbar {
  gap: 12px;
}

.user-search.v-input {
  min-width: 0;
  max-width: 320px;
  flex: 1;
}

.user-add.v-btn {
  padding: 7px 16px;
  background: #1554ad;
  color: #fff;
  font-size: 13px;
}

.user-add :deep(.v-btn__content) {
  gap: 6px;
}

.user-table.v-table {
  font-size: 13px;
}

.user-table :deep(.v-table__wrapper) {
  margin-inline: 16px;
}

.user-table :deep(.v-data-table__th),
.user-table :deep(.v-data-table__td) {
  padding-inline: 12px;
  border: 0;
  white-space: nowrap;
}

.user-name {
  gap: 6px;
}

.user-name .v-icon {
  color: var(--desktop-window-text-muted);
  font-size: 14px;
}

.user-status.v-icon {
  color: var(--desktop-window-text-muted);
}

.user-status--enabled.v-icon {
  color: #3c8618;
}

.user-actions {
  justify-content: flex-end;
  gap: 4px;
}

.user-action.v-btn {
  width: 28px;
  height: 28px;
  color: var(--desktop-window-text-secondary);
  font-size: 13px;
}
</style>
