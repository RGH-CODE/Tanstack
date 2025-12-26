import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { MainLayout } from './components/Layout/MainLayout';
import { Home } from './Pages/Home';
import { FetchOld } from './Pages/FetchOld';
import { FetchNew } from './Pages/FetchNew';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { FetchInd } from './components/Ui/FetchInd';
const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        path: '/',
        element: <Home />,
      },
      {
        path: '/fold',
        element: <FetchOld />,
      },
      {
        path: '/fnew',
        element: <FetchNew />,
      },
      {
        path: '/fnew/:id',
        element: <FetchInd />,
      },
    ],
  },
]);

const App = () => {
  const queryClient = new QueryClient();
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />;
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
};

export default App;
