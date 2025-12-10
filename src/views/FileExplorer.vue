<template>
  <div class="space-y-6 h-[calc(100vh-8rem)] flex flex-col">
    <!-- Breadcrumbs & Actions -->
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
      <nav class="flex" aria-label="Breadcrumb">
        <ol class="flex items-center space-x-2">
          <li>
            <div class="flex items-center">
              <router-link to="/buckets" class="text-gray-400 hover:text-gray-200 dark:hover:text-gray-100">
                <HomeIcon class="flex-shrink-0 h-5 w-5" />
                <span class="sr-only">{{ $t('files.home') }}</span>
              </router-link>
            </div>
          </li>
          <li>
            <div class="flex items-center">
              <ChevronRightIcon class="flex-shrink-0 h-5 w-5 text-gray-500" />
              <a href="#" class="ml-2 text-sm font-medium text-gray-400 hover:text-gray-200 dark:hover:text-gray-100">{{ bucketId || $t('common.files') }}</a>
            </div>
          </li>
           <!-- Mock Subfolder Breadcrumb -->
          <li v-if="currentPath !== '/'">
             <div class="flex items-center">
              <ChevronRightIcon class="flex-shrink-0 h-5 w-5 text-gray-500" />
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
                <ListBulletIcon class="w-5 h-5" />
            </button>
             <button
                @click="viewMode = 'grid'"
                class="p-1.5 rounded-md transition-colors"
                :class="viewMode === 'grid' ? 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm' : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'"
            >
                <Squares2x2Icon class="w-5 h-5" />
            </button>
        </div>

        <button class="inline-flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm text-sm font-medium text-gray-700 dark:text-gray-300 bg-transparent hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
             <CloudArrowDownIcon class="mr-2 h-5 w-5 text-gray-500" />
             {{ $t('common.download') }}
        </button>

        <button @click="uploadFile" class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-brand-600 hover:bg-brand-700 transition-colors">
           <CloudArrowUpIcon class="mr-2 h-5 w-5" />
           {{ $t('common.upload') }}
        </button>
      </div>
    </div>

    <!-- File Area -->
    <div class="flex-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden flex flex-col transition-colors">
        <!-- List Header -->
        <div v-if="viewMode === 'list'" class="bg-gray-50 dark:bg-gray-900/50 px-6 py-3 border-b border-gray-200 dark:border-gray-700 grid grid-cols-12 gap-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
            <div class="col-span-5">{{ $t('files.name') }}</div>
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
                    <div class="col-span-5 flex items-center">
                        <span class="mr-3">
                            <FolderIcon v-if="file.type === 'folder'" class="w-6 h-6 text-brand-600 dark:text-brand-400" />
                            <PhotoIcon v-else-if="file.type === 'image'" class="w-6 h-6 text-purple-600 dark:text-purple-400" />
                            <DocumentIcon v-else class="w-6 h-6 text-gray-400" />
                        </span>
                        <span class="text-sm font-medium text-gray-700 dark:text-gray-200 group-hover:text-gray-900 dark:group-hover:text-white">{{ file.name }}</span>
                    </div>
                    <div class="col-span-2 text-sm text-gray-500 capitalize">{{ file.type }}</div>
                    <div class="col-span-2 text-sm text-gray-500">{{ file.size }}</div>
                    <div class="col-span-2 text-sm text-gray-500 text-right">{{ file.lastModified }}</div>
                    <div class="col-span-1 text-right opacity-0 group-hover:opacity-100 transition-opacity">
                         <button @click.stop="deleteFile(file.id)" class="p-1 hover:text-red-500 text-gray-400">
                             <TrashIcon class="w-5 h-5" />
                         </button>
                    </div>
                </div>
            </div>

            <!-- Grid View -->
            <div v-else class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                 <div
                    v-for="file in files"
                    :key="file.id"
                    class="bg-white dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700 hover:border-brand-500 rounded-xl p-4 flex flex-col items-center justify-center cursor-pointer group transition-all hover:bg-gray-50 dark:hover:bg-gray-800 relative"
                    @click="handleFileClick(file)"
                >
                    <button @click.stop="deleteFile(file.id)" class="absolute top-2 right-2 p-1 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                        <TrashIcon class="w-4 h-4" />
                    </button>
                    <div class="w-16 h-16 mb-3 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 group-hover:bg-gray-200 dark:group-hover:bg-gray-700 transition-colors">
                        <FolderIcon v-if="file.type === 'folder'" class="w-8 h-8 text-brand-600 dark:text-brand-400" />
                        <PhotoIcon v-else-if="file.type === 'image'" class="w-8 h-8 text-purple-600 dark:text-purple-400" />
                        <DocumentIcon v-else class="w-8 h-8 text-gray-400" />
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
import {
  HomeIcon,
  ChevronRightIcon,
  ListBulletIcon,
  Squares2X2Icon,
  CloudArrowDownIcon,
  CloudArrowUpIcon,
  FolderIcon,
  PhotoIcon,
  DocumentIcon,
  TrashIcon
} from '@heroicons/vue/24/outline';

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
    } else {
        alert(`Previewing file: ${file.name}`);
    }
};

const uploadFile = () => {
    // Mock upload
    const mockFile: FileItem = {
        id: Math.random().toString(36).substr(2, 9),
        name: `new_upload_${Math.floor(Math.random() * 1000)}.jpg`,
        type: 'image',
        size: '1.2 MB',
        lastModified: 'Just now',
        path: currentPath.value
    };
    allFiles.value.unshift(mockFile);
    alert('File uploaded successfully!');
}

const deleteFile = (id: string) => {
    if(confirm('Are you sure you want to delete this file?')) {
        allFiles.value = allFiles.value.filter(f => f.id !== id);
    }
}
</script>
