<template>
  <div class="space-y-6 h-[calc(100vh-8rem)] flex flex-col">
    <!-- Breadcrumbs & Actions -->
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
      <nav class="flex" aria-label="Breadcrumb">
        <ol class="flex items-center space-x-2">
          <li>
            <div class="flex items-center">
              <router-link to="/buckets" class="text-gray-400 hover:text-gray-200 dark:hover:text-gray-100">
                <svg class="flex-shrink-0 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
                <span class="sr-only">{{ $t('files.home') }}</span>
              </router-link>
            </div>
          </li>
          <li>
            <div class="flex items-center">
              <svg class="flex-shrink-0 h-5 w-5 text-gray-500" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path d="M5.555 17.776l8-16 .894.448-8 16-.894-.448z" /></svg>
              <a href="#" class="ml-2 text-sm font-medium text-gray-400 hover:text-gray-200 dark:hover:text-gray-100">{{ bucketId || $t('common.files') }}</a>
            </div>
          </li>
           <!-- Mock Subfolder Breadcrumb -->
          <li v-if="currentPath !== '/'">
             <div class="flex items-center">
              <svg class="flex-shrink-0 h-5 w-5 text-gray-500" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path d="M5.555 17.776l8-16 .894.448-8 16-.894-.448z" /></svg>
              <span class="ml-2 text-sm font-medium text-gray-900 dark:text-white" aria-current="page">{{ currentPathName }}</span>
            </div>
          </li>
        </ol>
      </nav>

      <div class="flex items-center space-x-3">
        <!-- View Toggle -->
        <div class="bg-white dark:bg-gray-800 rounded-lg p-1 flex border border-gray-200 dark:border-gray-700">
            <button
                @click="viewMode = 'list'"
                class="p-1.5 rounded-md transition-colors"
                :class="viewMode === 'list' ? 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm' : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'"
            >
                <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
             <button
                @click="viewMode = 'grid'"
                class="p-1.5 rounded-md transition-colors"
                :class="viewMode === 'grid' ? 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm' : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'"
            >
                <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
            </button>
        </div>

        <button class="inline-flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm text-sm font-medium text-gray-700 dark:text-gray-300 bg-transparent hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
             <svg class="mr-2 h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
             {{ $t('common.download') }}
        </button>

        <button class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-brand-600 hover:bg-brand-700 transition-colors">
           <svg class="mr-2 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m-4-4v12" /></svg>
           {{ $t('common.upload') }}
        </button>
      </div>
    </div>

    <!-- File Area -->
    <div class="flex-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden flex flex-col transition-colors">
        <!-- List Header -->
        <div v-if="viewMode === 'list'" class="bg-gray-50 dark:bg-gray-900/50 px-6 py-3 border-b border-gray-200 dark:border-gray-700 grid grid-cols-12 gap-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
            <div class="col-span-6">{{ $t('files.name') }}</div>
            <div class="col-span-2">{{ $t('files.type') }}</div>
            <div class="col-span-2">{{ $t('files.size') }}</div>
            <div class="col-span-2 text-right">{{ $t('files.modified') }}</div>
        </div>

        <!-- File Content -->
        <div class="flex-1 overflow-y-auto p-4">
             <!-- List View -->
            <div v-if="viewMode === 'list'" class="space-y-1">
                <div
                    v-for="file in files"
                    :key="file.id"
                    class="grid grid-cols-12 gap-4 px-4 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700/50 cursor-pointer group transition-colors items-center"
                    @click="handleFileClick(file)"
                >
                    <div class="col-span-6 flex items-center">
                        <span class="mr-3">
                            <svg v-if="file.type === 'folder'" class="w-6 h-6 text-brand-600 dark:text-brand-400" fill="currentColor" viewBox="0 0 20 20"><path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" /></svg>
                            <svg v-else-if="file.type === 'image'" class="w-6 h-6 text-purple-600 dark:text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                            <svg v-else class="w-6 h-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                        </span>
                        <span class="text-sm font-medium text-gray-700 dark:text-gray-200 group-hover:text-gray-900 dark:group-hover:text-white">{{ file.name }}</span>
                    </div>
                    <div class="col-span-2 text-sm text-gray-500 capitalize">{{ file.type }}</div>
                    <div class="col-span-2 text-sm text-gray-500">{{ file.size }}</div>
                    <div class="col-span-2 text-sm text-gray-500 text-right">{{ file.lastModified }}</div>
                </div>
            </div>

            <!-- Grid View -->
            <div v-else class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                 <div
                    v-for="file in files"
                    :key="file.id"
                    class="bg-white dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700 hover:border-brand-500 rounded-xl p-4 flex flex-col items-center justify-center cursor-pointer group transition-all hover:bg-gray-50 dark:hover:bg-gray-800"
                    @click="handleFileClick(file)"
                >
                    <div class="w-16 h-16 mb-3 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 group-hover:bg-gray-200 dark:group-hover:bg-gray-700 transition-colors">
                         <svg v-if="file.type === 'folder'" class="w-8 h-8 text-brand-600 dark:text-brand-400" fill="currentColor" viewBox="0 0 20 20"><path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" /></svg>
                        <svg v-else-if="file.type === 'image'" class="w-8 h-8 text-purple-600 dark:text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                        <svg v-else class="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                    </div>
                    <span class="text-sm font-medium text-gray-700 dark:text-gray-300 text-center truncate w-full px-2">{{ file.name }}</span>
                    <span class="text-xs text-gray-500 dark:text-gray-600 mt-1">{{ file.size }}</span>
                </div>
            </div>
        </div>

        <!-- Footer Info -->
        <div class="bg-gray-50 dark:bg-gray-900/50 border-t border-gray-200 dark:border-gray-700 px-6 py-2 flex justify-between items-center text-xs text-gray-500">
            <span>{{ files.length }} {{ $t('files.items') }}</span>
            <span>{{ $t('files.totalSize') }}: 1.4 GB</span>
        </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRoute } from 'vue-router';
import { filesMock, type FileItem } from '@/mocks/data';

const route = useRoute();
const bucketId = computed(() => route.params.bucketId);
const viewMode = ref<'list' | 'grid'>('list');

// Mock navigation logic
const currentPath = ref('/');
const currentPathName = ref('root');

// In a real app, this would filter by bucketId and path
// For mock, we just show the flat list or pretend to navigate folders
const allFiles = ref(filesMock);

const files = computed(() => {
    // If we are in a subfolder (mocked logic), show nothing or different files
    // But since we only have one set of mock data, let's just show it all time
    // or toggle visibility based on clicks.

    // Simple filter: if path is root, show folders + files.
    // If path is inside folder, we could show empty or duplicates.
    // Let's just return all mock files for visual demonstration.
    return allFiles.value;
});

const handleFileClick = (file: FileItem) => {
    if (file.type === 'folder') {
        currentPath.value = file.path;
        currentPathName.value = file.name;
        // In real app, fetch files for this path
        console.log(`Navigating to ${file.path}`);
    } else {
        console.log(`Previewing ${file.name}`);
        // Trigger preview modal
    }
};
</script>
