<template>
  <div class="space-y-6">
    <!-- Top Stats Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

      <!-- Storage Card -->
      <div class="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm hover:border-gray-300 dark:hover:border-gray-600 transition-colors">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-sm font-medium text-gray-500 dark:text-gray-400">{{ $t('dashboard.totalStorage') }}</h3>
          <div class="p-2 bg-brand-50 dark:bg-brand-900/30 rounded-lg">
            <svg class="w-6 h-6 text-brand-600 dark:text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" /></svg>
          </div>
        </div>
        <div class="flex items-baseline space-x-2">
          <span class="text-2xl font-bold text-gray-900 dark:text-white">{{ dashboardData.storage.used }}</span>
          <span class="text-sm text-gray-500 dark:text-gray-400">/ {{ dashboardData.storage.total }}</span>
        </div>
        <div class="mt-4">
          <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
            <div class="bg-brand-500 h-1.5 rounded-full" :style="{ width: dashboardData.storage.usagePercent + '%' }"></div>
          </div>
          <p class="mt-2 text-xs text-gray-500 text-right">{{ dashboardData.storage.remaining }} {{ $t('dashboard.remaining') }}</p>
        </div>
      </div>

      <!-- Upload Traffic Card -->
      <div class="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm hover:border-gray-300 dark:hover:border-gray-600 transition-colors">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-sm font-medium text-gray-500 dark:text-gray-400">{{ $t('dashboard.uploadTraffic') }}</h3>
          <div class="p-2 bg-emerald-50 dark:bg-emerald-900/30 rounded-lg">
            <svg class="w-6 h-6 text-emerald-600 dark:text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" /></svg>
          </div>
        </div>
        <div class="flex items-baseline space-x-2">
          <span class="text-2xl font-bold text-gray-900 dark:text-white">{{ dashboardData.traffic.upload }}</span>
        </div>
        <p class="mt-2 text-xs text-emerald-600 dark:text-emerald-400 flex items-center">
            <svg class="w-3 h-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
            +12.5% {{ $t('dashboard.fromLastMonth') }}
        </p>
      </div>

      <!-- Download Traffic Card -->
      <div class="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm hover:border-gray-300 dark:hover:border-gray-600 transition-colors">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-sm font-medium text-gray-500 dark:text-gray-400">{{ $t('dashboard.downloadTraffic') }}</h3>
          <div class="p-2 bg-purple-50 dark:bg-purple-900/30 rounded-lg">
            <svg class="w-6 h-6 text-purple-600 dark:text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
          </div>
        </div>
        <div class="flex items-baseline space-x-2">
          <span class="text-2xl font-bold text-gray-900 dark:text-white">{{ dashboardData.traffic.download }}</span>
        </div>
        <p class="mt-2 text-xs text-purple-600 dark:text-purple-400 flex items-center">
            <svg class="w-3 h-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
            +8.2% {{ $t('dashboard.fromLastMonth') }}
        </p>
      </div>

       <!-- Request Count Card -->
       <div class="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm hover:border-gray-300 dark:hover:border-gray-600 transition-colors">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-sm font-medium text-gray-500 dark:text-gray-400">{{ $t('dashboard.totalRequests') }}</h3>
          <div class="p-2 bg-orange-50 dark:bg-orange-900/30 rounded-lg">
            <svg class="w-6 h-6 text-orange-600 dark:text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
          </div>
        </div>
        <div class="flex items-baseline space-x-2">
            <!-- Summing up requests from mock data for display -->
          <span class="text-2xl font-bold text-gray-900 dark:text-white">124.5K</span>
        </div>
        <p class="mt-2 text-xs text-gray-500">{{ $t('dashboard.avgPerDay', { count: '17.8K' }) }}</p>
      </div>
    </div>

    <!-- Charts & Notifications Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Main Chart -->
        <div class="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
            <div class="flex items-center justify-between mb-6">
                <h3 class="text-lg font-semibold text-gray-900 dark:text-white">{{ $t('dashboard.trafficTrend') }}</h3>
                <div class="flex space-x-2">
                    <button class="px-3 py-1 text-xs font-medium rounded-md bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600">{{ $t('dashboard.days7') }}</button>
                    <button class="px-3 py-1 text-xs font-medium rounded-md bg-transparent text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700">{{ $t('dashboard.days30') }}</button>
                </div>
            </div>

            <!-- Simple SVG Chart Implementation -->
            <div class="relative h-64 w-full">
                <!-- Grid Lines -->
                <div class="absolute inset-0 flex flex-col justify-between text-xs text-gray-400 dark:text-gray-600 pointer-events-none">
                    <div v-for="i in 5" :key="i" class="border-b border-gray-200 dark:border-gray-700 w-full h-full last:border-0"></div>
                </div>

                <!-- Chart Area -->
                <svg class="absolute inset-0 w-full h-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <!-- Request Line (Orange) -->
                     <defs>
                        <linearGradient id="gradientRequests" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stop-color="#f97316" stop-opacity="0.2"/>
                            <stop offset="100%" stop-color="#f97316" stop-opacity="0"/>
                        </linearGradient>
                    </defs>
                    <path :d="requestsPath" fill="url(#gradientRequests)" stroke="none" />
                    <path :d="requestsLine" fill="none" stroke="#f97316" stroke-width="2" vector-effect="non-scaling-stroke" />

                    <!-- Traffic Line (Brand Blue) -->
                    <defs>
                        <linearGradient id="gradientTraffic" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stop-color="#0ea5e9" stop-opacity="0.2"/>
                            <stop offset="100%" stop-color="#0ea5e9" stop-opacity="0"/>
                        </linearGradient>
                    </defs>
                    <path :d="trafficPath" fill="url(#gradientTraffic)" stroke="none" />
                    <path :d="trafficLine" fill="none" stroke="#0ea5e9" stroke-width="2" vector-effect="non-scaling-stroke" />
                </svg>

                <!-- Tooltip Overlay (Simple interaction mock) -->
                <div class="absolute inset-0 flex items-end justify-between px-2 opacity-0 hover:opacity-100 transition-opacity duration-200">
                     <div v-for="(point, idx) in dashboardData.chartData" :key="idx" class="relative group h-full flex flex-col justify-end items-center w-full">
                        <div class="h-full border-l border-white/10 absolute top-0"></div>
                        <div class="mb-2 bg-white dark:bg-gray-900 text-xs text-gray-900 dark:text-white p-2 rounded shadow-lg border border-gray-200 dark:border-gray-700 whitespace-nowrap hidden group-hover:block absolute bottom-1/2 z-10">
                            <p class="font-bold">{{ point.date }}</p>
                            <p class="text-brand-600 dark:text-brand-400">Traffic: {{ point.traffic }} GB</p>
                            <p class="text-orange-600 dark:text-orange-400">Req: {{ point.requests }}</p>
                        </div>
                        <div class="w-2 h-2 bg-brand-500 rounded-full mb-[var(--y-pos)]"></div>
                     </div>
                </div>
            </div>
             <div class="flex justify-between mt-4 text-xs text-gray-500 dark:text-gray-400 px-2">
                <span v-for="point in dashboardData.chartData" :key="point.date">{{ point.date.slice(5) }}</span>
            </div>
        </div>

        <!-- Notifications -->
        <div class="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 flex flex-col">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">{{ $t('dashboard.notifications') }}</h3>
            <div class="flex-1 overflow-y-auto pr-2 space-y-4 max-h-[300px] scrollbar-thin scrollbar-thumb-gray-200 dark:scrollbar-thumb-gray-600">
                <div v-for="note in dashboardData.notifications" :key="note.id" class="flex items-start space-x-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-700/50">
                    <div class="flex-shrink-0 mt-0.5">
                        <svg v-if="note.type === 'warning'" class="w-5 h-5 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                        <svg v-else-if="note.type === 'error'" class="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        <svg v-else class="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </div>
                    <div>
                        <p class="text-sm text-gray-800 dark:text-gray-200">{{ note.message }}</p>
                        <p class="text-xs text-gray-500 mt-1">{{ note.date }}</p>
                    </div>
                </div>
            </div>
            <button class="mt-4 w-full py-2 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                {{ $t('common.viewAll') }}
            </button>
        </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { dashboardMock } from '@/mocks/data';

const dashboardData = dashboardMock;

// Simple Helper to generate SVG Path from data
const createPath = (data: number[], max: number, filled = false) => {
    const width = 100; // using percentages for width in viewbox technically
    // Actually for SVG path 'd', we need absolute units usually or viewbox relative.
    // Let's assume viewbox 0 0 100 100 for simplicity of calculation, then scale via CSS.

    // Normalize data
    const points = data.map((val, idx) => {
        const x = (idx / (data.length - 1)) * 100; // 0 to 100
        const y = 100 - (val / max) * 100; // Invert Y because SVG 0 is top
        return `${x},${y}`;
    });

    let path = `M ${points[0]}`;
    for (let i = 1; i < points.length; i++) {
        // Simple straight lines
        path += ` L ${points[i]}`;

        // For curves (bezier), it's more complex math, keeping it grand but simple straight lines is okay for this or smooth curve manually.
        // Let's stick to L for robustness without math libs.
    }

    if (filled) {
        path += ` L 100,100 L 0,100 Z`;
    }

    return path;
};

// Calculate max values for scaling
const maxRequests = Math.max(...dashboardData.chartData.map(d => d.requests)) * 1.2;
const maxTraffic = Math.max(...dashboardData.chartData.map(d => d.traffic)) * 1.2;

const requestData = dashboardData.chartData.map(d => d.requests);
const trafficData = dashboardData.chartData.map(d => d.traffic);

// ViewBox is implicitly 0 0 100 100 in the calculation logic, but rendered in a responsive container.
// We need to make sure the SVG `viewBox="0 0 100 100"` is set if we use these coords.
// However, the SVG above doesn't have viewbox set. Let's rely on percentage coordinates? No, path d expects unitless numbers.
// I need to set viewBox on the svg element in the template.

// Let's change the svg in template to: <svg viewBox="0 0 100 100" preserveAspectRatio="none" ...>

const requestsLine = computed(() => createPath(requestData, maxRequests));
const requestsPath = computed(() => createPath(requestData, maxRequests, true));

const trafficLine = computed(() => createPath(trafficData, maxTraffic));
const trafficPath = computed(() => createPath(trafficData, maxTraffic, true));

</script>
