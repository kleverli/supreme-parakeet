export interface StorageStats {
  total: string;
  used: string;
  remaining: string;
  usagePercent: number;
}

export interface TrafficStats {
  upload: string;
  download: string;
}

export interface ChartDataPoint {
  date: string;
  requests: number;
  storage: number; // in TB
  traffic: number; // in TB
}

export interface Notification {
  id: number;
  type: 'warning' | 'info' | 'error';
  message: string;
  date: string;
}

export interface DashboardData {
  storage: StorageStats;
  traffic: TrafficStats;
  chartData: ChartDataPoint[];
  notifications: Notification[];
}

export interface Bucket {
  id: string;
  name: string;
  storageUsed: string;
  fileCount: number;
  creationDate: string;
  permission: 'Public' | 'Private';
  region: string;
}

export type FileType = 'folder' | 'image' | 'document' | 'video' | 'unknown';

export interface FileItem {
  id: string;
  name: string;
  type: FileType;
  size: string; // "-" for folder
  lastModified: string;
  path: string;
}

// --- MOCK DATA ---

export const dashboardMock: DashboardData = {
  storage: {
    total: '50 TB',
    used: '35.5 TB',
    remaining: '14.5 TB',
    usagePercent: 71
  },
  traffic: {
    upload: '1.2 PB',
    download: '2.5 PB'
  },
  chartData: [
    { date: '2023-10-20', requests: 12000, storage: 32.1, traffic: 400 },
    { date: '2023-10-21', requests: 15500, storage: 32.5, traffic: 450 },
    { date: '2023-10-22', requests: 11000, storage: 33.0, traffic: 380 },
    { date: '2023-10-23', requests: 18000, storage: 33.8, traffic: 600 },
    { date: '2023-10-24', requests: 22000, storage: 34.2, traffic: 800 },
    { date: '2023-10-25', requests: 25000, storage: 35.0, traffic: 950 },
    { date: '2023-10-26', requests: 21000, storage: 35.5, traffic: 700 },
  ],
  notifications: [
    { id: 1, type: 'warning', message: 'Storage usage approaching 75% limit on "media-assets" bucket.', date: '2 mins ago' },
    { id: 2, type: 'info', message: 'Scheduled maintenance completed successfully.', date: '1 hour ago' },
    { id: 3, type: 'error', message: 'Failed to process upload for "backup_2023.zip".', date: '4 hours ago' },
    { id: 4, type: 'info', message: 'New region "Asia-Pacific (Tokyo)" is now available.', date: '1 day ago' },
  ]
};

export const bucketsMock: Bucket[] = [
  { id: 'b1', name: 'static-assets-prod', storageUsed: '12.5 TB', fileCount: 15420, creationDate: '2023-01-15', permission: 'Public', region: 'us-east-1' },
  { id: 'b2', name: 'user-uploads-pvt', storageUsed: '8.2 TB', fileCount: 5430, creationDate: '2023-02-20', permission: 'Private', region: 'us-west-2' },
  { id: 'b3', name: 'log-archives-2023', storageUsed: '14.1 TB', fileCount: 89000, creationDate: '2023-03-10', permission: 'Private', region: 'eu-central-1' },
  { id: 'b4', name: 'temp-processing', storageUsed: '500 GB', fileCount: 120, creationDate: '2023-09-01', permission: 'Private', region: 'us-east-1' },
  { id: 'b5', name: 'marketing-campaigns', storageUsed: '200 GB', fileCount: 450, creationDate: '2023-09-15', permission: 'Public', region: 'ap-southeast-1' },
];

export const filesMock: FileItem[] = [
  { id: 'f1', name: 'images', type: 'folder', size: '-', lastModified: '2023-10-25 10:00', path: '/images' },
  { id: 'f2', name: 'documents', type: 'folder', size: '-', lastModified: '2023-10-24 14:30', path: '/documents' },
  { id: 'f3', name: 'logo-brand.png', type: 'image', size: '2.5 MB', lastModified: '2023-10-20 09:15', path: '/logo-brand.png' },
  { id: 'f4', name: 'quarterly_report.pdf', type: 'document', size: '15.4 MB', lastModified: '2023-10-22 11:45', path: '/quarterly_report.pdf' },
  { id: 'f5', name: 'intro_video.mp4', type: 'video', size: '145.2 MB', lastModified: '2023-10-26 16:20', path: '/intro_video.mp4' },
  { id: 'f6', name: 'unknown_config.json', type: 'unknown', size: '4 KB', lastModified: '2023-10-26 16:20', path: '/unknown_config.json' },
  { id: 'f7', name: 'backup.zip', type: 'unknown', size: '1.2 GB', lastModified: '2023-10-18 08:00', path: '/backup.zip' },
];
