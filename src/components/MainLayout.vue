<template>
  <div class="flex h-screen bg-gray-900 text-gray-100 font-sans">
    <!-- Sidebar -->
    <aside class="w-64 bg-gray-950 border-r border-gray-800 flex flex-col transition-all duration-300">
      <!-- Logo -->
      <div class="h-16 flex items-center px-6 border-b border-gray-800">
        <div class="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-400 to-brand-600 mr-3 flex items-center justify-center">
          <span class="font-bold text-white">OS</span>
        </div>
        <span class="text-xl font-bold tracking-tight text-white">Cloud OSS</span>
      </div>

      <!-- Nav -->
      <nav class="flex-1 px-3 py-6 space-y-1">
        <router-link
          v-for="item in navItems"
          :key="item.name"
          :to="item.to"
          class="group flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-colors"
          :class="[
            $route.path === item.to || ($route.path.startsWith(item.to) && item.to !== '/')
              ? 'bg-brand-900/50 text-brand-400'
              : 'text-gray-400 hover:bg-gray-900 hover:text-gray-200'
          ]"
        >
          <component :is="item.icon" class="mr-3 h-5 w-5 flex-shrink-0" :class="$route.path === item.to ? 'text-brand-400' : 'text-gray-500 group-hover:text-gray-400'" />
          {{ item.name }}
        </router-link>
      </nav>

      <!-- User Profile (Bottom) -->
      <div class="p-4 border-t border-gray-800">
        <div class="flex items-center">
          <div class="h-9 w-9 rounded-full bg-gray-700 flex items-center justify-center text-xs font-bold text-gray-300">
            JD
          </div>
          <div class="ml-3">
            <p class="text-sm font-medium text-white">John Doe</p>
            <p class="text-xs text-gray-500">Admin</p>
          </div>
        </div>
      </div>
    </aside>

    <!-- Main Content -->
    <div class="flex-1 flex flex-col overflow-hidden">
      <!-- Topbar -->
      <header class="h-16 bg-gray-900 border-b border-gray-800 flex items-center justify-between px-6">
        <div class="flex items-center">
          <h1 class="text-xl font-semibold text-gray-100 capitalize">{{ currentRouteName }}</h1>
        </div>
        <div class="flex items-center space-x-4">
            <button class="p-2 rounded-full text-gray-400 hover:text-white hover:bg-gray-800 transition-colors">
                <span class="sr-only">Notifications</span>
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>
            </button>
            <button class="p-2 rounded-full text-gray-400 hover:text-white hover:bg-gray-800 transition-colors">
                <span class="sr-only">Help</span>
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            </button>
        </div>
      </header>

      <!-- Scrollable Content -->
      <main class="flex-1 overflow-auto bg-gray-900 p-6 relative">
          <router-view v-slot="{ Component }">
            <transition name="fade" mode="out-in">
              <component :is="Component" />
            </transition>
          </router-view>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();

const currentRouteName = computed(() => {
    return route.name?.toString() || 'Dashboard';
});

// Defining simple icon components inline or importing if available.
// Since I haven't installed heroicons, I will create simple functional components for icons or use SVGs.
// Actually, let's just use SVGs for the nav items to keep it dependency-free as requested (only Tailwind utils).

const DashboardIcon = {
  template: `<svg fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" /></svg>`
}

const BucketIcon = {
  template: `<svg fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125" /></svg>`
}

const FilesIcon = {
  template: `<svg fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75m-8.69-6.44l-2.12-2.12a1.5 1.5 0 00-1.061-.44H4.5A2.25 2.25 0 002.25 6v12a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9a2.25 2.25 0 00-2.25-2.25h-5.379a1.5 1.5 0 01-1.06-.44z" /></svg>`
}

const navItems = [
  { name: 'Dashboard', to: '/', icon: DashboardIcon },
  { name: 'Buckets', to: '/buckets', icon: BucketIcon },
  { name: 'Files', to: '/files', icon: FilesIcon },
];
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
