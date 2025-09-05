import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from '../App'
import Home from "../home/Home"
import Shop from "../shop/Shop"
import About from '../components/About'
import Blog from '../components/Blog'
import SingleBook from "../shop/SingleBook";
import DashboardLayoute from "../dashboard/DashboardLayoute";
import Dashboard from "../dashboard/Dashboard";
import UploadBooks from "../dashboard/UploadBooks";
import ManageBooks from "../dashboard/ManageBooks";
import EditBooks from "../dashboard/EditBooks";



const router = createBrowserRouter([
  {
    path: "/",
    element: <App/>,
    children:[
        {
            path:'/',
            element:<Home/>
        },
        {
            path:"/shop",
            element:<Shop/>
        },
        {
            path:"/about",
            element:<About/>
        },
        {
            path:"/blog",
            element:<Blog/>
        },
        {
            path: "/book/:id",
            element: <SingleBook />,
            loader: async ({ params }) => {
              const response = await fetch(`http://localhost:5000/book/${params.id}`);
              if (!response.ok) {
                throw new Error('Failed to fetch book');
              }
              const data = await response.json();
            //   console.log(data); // Log fetched data to verify
              return data;
            }
        }
    ]
  },

  {
    path:"/admin/dashboard",
    element: <DashboardLayoute/>,
    children:[
      {
        path:"/admin/dashboard",
        element:<Dashboard/>
      },
      {
        path:"/admin/dashboard/upload",
        element: <UploadBooks/>
      },
      {
        path:"/admin/dashboard/manage",
        element: <ManageBooks/>
      },
      {
        path:"/admin/dashboard/edit-books/:id",
        element: <EditBooks/>,
        loader: async ({ params }) => {
          const response = await fetch(`http://localhost:5000/book/${params.id}`);
          if (!response.ok) {
            throw new Error('Failed to fetch book');
          }
          const data = await response.json();
        //   console.log(data); // Log fetched data to verify
          return data;
        }
      }
    ]
  }
]);

export default router