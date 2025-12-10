import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';
import MainLayout from '@/components/MainLayout.vue';

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    component: MainLayout,
    children: [
      {
        path: '',
        name: 'Dashboard',
        component: () => import('@/views/Dashboard.vue'),
      },
      {
        path: 'buckets',
        name: 'Buckets',
        component: () => import('@/views/Buckets.vue'),
      },
      {
        path: 'files',
        name: 'Files',
        component: () => import('@/views/FileExplorer.vue'),
      },
      // Redirect /files to buckets if accessed directly without bucket context?
      // For now, let's assume /files is a generic view or requires a query param.
      // The prompt asks for "File Explorer: View files in a specific bucket".
      // I will make the route /buckets/:id/files ideally.
      // But for simplicity of the "3 main pages" structure:
      {
        path: 'buckets/:bucketId/files',
        name: 'BucketFiles',
        component: () => import('@/views/FileExplorer.vue'),
        props: true
      }
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
