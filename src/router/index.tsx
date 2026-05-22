import { createBrowserRouter, Navigate } from 'react-router-dom'
import { MasterLayout } from '../components/layout/MasterLayout'
import { DashboardPage } from '../pages/dashboard/DashboardPage'
import { PlatformSetupPage } from '../pages/generate/PlatformSetupPage'
import { ProductFormPage } from '../pages/generate/ProductFormPage'
import { AiRecommendPage } from '../pages/generate/AiRecommendPage'
import { PreviewPage } from '../pages/generate/PreviewPage'
import { DownloadPage } from '../pages/generate/DownloadPage'
import { BatchTemplatePage } from '../pages/generate/batch/BatchTemplatePage'
import { BatchUploadPage } from '../pages/generate/batch/BatchUploadPage'
import { BatchValidatePage } from '../pages/generate/batch/BatchValidatePage'
import { BatchProgressPage } from '../pages/generate/batch/BatchProgressPage'
import { BatchResultsPage } from '../pages/generate/batch/BatchResultsPage'
import { BatchDownloadPage } from '../pages/generate/batch/BatchDownloadPage'
import { HistoryPage } from '../pages/history/HistoryPage'
import { ManufacturersPage } from '../pages/settings/ManufacturersPage'
import { EuRepPage } from '../pages/settings/EuRepPage'
import { PublicDocPage } from '../pages/public/PublicDocPage'
import { TutorialsHubPage } from '../pages/tutorials/TutorialsHubPage'
import { TutorialDetailPage } from '../pages/tutorials/TutorialDetailPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MasterLayout />,
    children: [
      { index: true, element: <Navigate to="/ai-label/dashboard" replace /> },
      { path: 'ai-label/dashboard', element: <DashboardPage /> },
      { path: 'ai-label/history', element: <HistoryPage /> },
      { path: 'ai-label/settings/manufacturers', element: <ManufacturersPage /> },
      { path: 'ai-label/settings/eu-representatives', element: <EuRepPage /> },
      { path: 'ai-label/templates/labels', element: <Navigate to="/ai-label/dashboard" replace /> },
      { path: 'ai-label/tutorials', element: <TutorialsHubPage /> },
      { path: 'ai-label/tutorials/:slug', element: <TutorialDetailPage /> },
      {
        path: 'ai-label/generate',
        children: [
          { index: true, element: <Navigate to="/ai-label/generate/platform" replace /> },
          { path: 'platform', element: <PlatformSetupPage /> },
          { path: 'product', element: <ProductFormPage /> },
          { path: 'ai', element: <AiRecommendPage /> },
          { path: 'preview', element: <PreviewPage /> },
          { path: 'download', element: <DownloadPage /> },
          { path: 'batch', element: <Navigate to="/ai-label/generate/batch/template" replace /> },
          { path: 'batch/template', element: <BatchTemplatePage /> },
          { path: 'batch/upload', element: <BatchUploadPage /> },
          { path: 'batch/validate', element: <BatchValidatePage /> },
          { path: 'batch/progress', element: <BatchProgressPage /> },
          { path: 'batch/results', element: <BatchResultsPage /> },
          { path: 'batch/download', element: <BatchDownloadPage /> },
          /* 旧路由兼容 */
          { path: 'single/platform', element: <Navigate to="/ai-label/generate/platform" replace /> },
          { path: 'single/product', element: <Navigate to="/ai-label/generate/product" replace /> },
          { path: 'single/ai', element: <Navigate to="/ai-label/generate/ai" replace /> },
          { path: 'single/preview', element: <Navigate to="/ai-label/generate/preview" replace /> },
          { path: 'single/download', element: <Navigate to="/ai-label/generate/download" replace /> },
          { path: 'multi/platform', element: <Navigate to="/ai-label/generate/platform" replace /> },
          { path: 'multi/product', element: <Navigate to="/ai-label/generate/product" replace /> },
          { path: 'multi/config', element: <Navigate to="/ai-label/generate/product" replace /> },
          { path: 'multi/preview', element: <Navigate to="/ai-label/generate/preview" replace /> },
          { path: 'multi/download', element: <Navigate to="/ai-label/generate/download" replace /> },
        ],
      },
    ],
  },
  {
    path: '/public/compliance-doc/:docNo',
    element: <PublicDocPage />,
  },
])
