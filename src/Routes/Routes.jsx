import { createBrowserRouter } from "react-router";
import Root from "../Root/Root";
import ErrorPage from "../Pages/ErrorPage/ErrorPage";
import Home from "../Pages/Home/Home";
import Blogs from "../Pages/Blogs/Blogs";
import MyBooking from "../Pages/MyBooking/MyBooking";
import Contact from "../Pages/Contact/Contact";
import DoctorDetails from "../components/DoctorDetails/DoctorDetails";









export const router = createBrowserRouter([
  {
    path: "/",
    Component:Root,
    errorElement:<ErrorPage></ErrorPage>,
    children:[
        {
            index: true,
            path:'/',
            Component:Home,
            loader:()=>fetch('/doctors.json')
        },
        {
            path:'/doctor/:doctorId',
            Component:DoctorDetails,
            loader:()=>fetch('/doctors.json'),
        },
        {
            path:'blogs',
            Component:Blogs
        },
        {
            path:'myBooking',
            Component:MyBooking,
            loader:()=>fetch('/doctors.json')

        },
        {
            path:'contact',
            Component:Contact
        }
    ]
  }
]);