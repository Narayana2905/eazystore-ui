import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider, createRoutesFromElements, Route } from 'react-router-dom'
import ErrorPage from './components/ErrorPage.jsx'
import Home, { productsLoader } from './components/Home.jsx'
import Login from './components/Login.jsx'
import About from './components/About.jsx'
import Contact, { contactAction } from './components/Contact.jsx'
import Cart from './components/Cart.jsx'
import App from './App.jsx'
import { ToastContainer, Bounce } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './index.css'
import ProductDetail from './components/ProductDetail.jsx'

const routerDefinitions = createRoutesFromElements(
  <Route path="/" element={<App/>} errorElement={<ErrorPage/>}>
    <Route index element={<Home/>} loader={productsLoader} />
    <Route path="home" element={<Home/>}  loader={productsLoader} />
    <Route path="/login" element={<Login/>} />
    <Route path="/about" element={<About/>} />
    <Route path="/contact" element={<Contact/>} action={contactAction} />
    <Route path="/cart" element={<Cart/>} />
    <Route path="/products/:productId" element={<ProductDetail/>} />
  </Route>
)

const router = createBrowserRouter(routerDefinitions);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
    <ToastContainer
     position = " top-center"
     autoClose = {3000}
     hideProgressBar = {false}
     newestOnTop = {false}
     draggable
      pauseOnHover
      theme = "light"
      transition = {Bounce}
    />
  </StrictMode>,
)
