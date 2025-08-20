import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import Root from './Components/Root/Root.jsx';
import Home from './Components/Home/Home.jsx';
import { HelmetProvider } from 'react-helmet-async';
import Error from './ErrorPage/ErrorPage.jsx';
import Login from './Components/Login/Login.jsx';
import Register from './Components/Register/Register.jsx';
import AuthProvider from './Context/AuthProvider.jsx';
import AddTask from './Pages/AddTask.jsx';
import BrowseTask from './Pages/BrowseTask.jsx';
import SingleTaskDetails from './Pages/SingleTaskDetails.jsx';

import MyPostedTasksTable from './Pages/MyPostedTaskTable.jsx';
import UpdateTasks from './Pages/UpdateTasks.jsx';
import PrivateRoute from './Context/PrivateRoute.jsx';
const  router = createBrowserRouter([
  {
    path: "/",
    errorElement:<Error/>,
    Component: Root,
   children:[
      {
        index: true,
        loader:()=> fetch('https://freelance-task-marketplace-server-one.vercel.app/tasks'),
        Component: Home
      },
      {
        path:'/login',
        Component: Login
      },
      {
        path: '/register',
        Component: Register
      },
      {
        path:'/add-task',
        element: <PrivateRoute>
           <AddTask/>
        </PrivateRoute>
      },
      {
        path:'/browse-task',
        loader:()=>fetch('https://freelance-task-marketplace-server-one.vercel.app/tasks?limit=all'),
        Component: BrowseTask
      },
      {
        path:'/tasks/:id',
        // Component:SingleTaskDetails,
        element: <PrivateRoute>
          <SingleTaskDetails/>
        </PrivateRoute>,
        loader:()=>fetch('https://freelance-task-marketplace-server-one.vercel.app/tasks')
      },
      {
        path:'/my-posted-task/',
        element:<PrivateRoute>
          <MyPostedTasksTable/>
        </PrivateRoute>,
        loader:()=>fetch('https://freelance-task-marketplace-server-one.vercel.app/tasks?limit=all'),
        hydrateFallbackElement:<div>Loading..</div>
      },
      {
        path:'/updateTasks/:id',
        loader:({params})=>fetch(`https://freelance-task-marketplace-server-one.vercel.app/tasks/${params.id}`),
        // Component: UpdateTasks,
        element:<PrivateRoute>
          <UpdateTasks/>
        </PrivateRoute>
      }

    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HelmetProvider>
<AuthProvider>

    <RouterProvider router={router}></RouterProvider>
</AuthProvider>
    </HelmetProvider>
  </StrictMode>,
)
