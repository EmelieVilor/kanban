import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import TodoPage from './Components/Column-pages/TodoPage.jsx';
import DoingPage from './Components/Column-pages/DoingPage.jsx';
import DonePage from './Components/Column-pages/DonePage.jsx';
import { TaskProvider } from './Contexts/TaskContext.jsx';

const router = createBrowserRouter([
  { path: '/', element: <App /> },
  { path: '/todo', element: <TodoPage /> },
  { path: '/doing', element: <DoingPage /> },
  { path: '/done', element: <DonePage /> },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <TaskProvider>
    <RouterProvider router={router} />
    </TaskProvider>
  </StrictMode>,
);