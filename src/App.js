 import React, { useEffect, useState } from 'react';
 import {Route,Routes } from 'react-router';
import { CartProvider, useCart } from "react-use-cart";

 import About from './pages/About';
 import Home from './pages/Home';
 import Service from './pages/Service';
 import Contact from './pages/Contact';
 import Feature from './pages/Feature';
  import Blog from './pages/Blog';
  import Courses_page from './pages/Courses_page';
  import VisaApply from './pages/VisaApply';
  import Checkout_visa from './pages/Checkout_visa';
  import Cart from './pages/Cart';
  import Checkout from './pages/Checkout';

  /*admin route*/
  import Login from './Admin/Login';
  import Register from './Admin/Register';
  import Dashboard from './Admin/Dashboard';
  import Users from './Admin/Users';
  import Categories from './Admin/Categories';
  import Courses from './Admin/Courses';
  import Protected from './Admin/Protected';
  import Visa from './Admin/Visa';
  import Visa_type from './Admin/Visa_type';
  import Orders from './Admin/Orders';
   import Orders_visa from './Admin/Orders_visa';
  
 
 
function App() {
  const [ isSignedIn, setIsSignedIn ] = useState(()=> {
    /* if you want, user will be logged in until they logout*/
    //return localStorage.getItem("access_token") || false;
    /* if you want, user will be logged when they close the browser*/
    return localStorage.getItem("access_token") || false;
   });

  return (
     <CartProvider>
    
    <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
         <Route path="/course" element={<Courses_page />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/service" element={<Service/>}/>
        <Route path="/contact" element={<Contact/>}/>
        <Route path="/feature" element={<Feature/>}/>
        <Route path="/blog" element={<Blog/>}/>
        <Route path="/courses_page" element={<Courses_page/>}/>
        <Route path="/visaApply" element={<VisaApply/>}/>
         <Route path="/cart" element={<Cart/>}/>
         <Route path='/checkout' element={<Checkout/>}/>
         <Route path="/checkout_visa/:id" element={<Checkout_visa/>}/>
       

         {/* Admin route*/}
           <Route path= {"/admin/dashboard"} element={
            <Protected  isSignedIn= {isSignedIn} >
              <Dashboard /> 
           </Protected>
           } />
           <Route path= {"/admin/user"} element={
            <Protected  isSignedIn= {isSignedIn} >
              <Users /> 
           </Protected>
           } />
          <Route path= {"/admin/categories"} element={
            <Protected  isSignedIn= {isSignedIn} >
              <Categories /> 
           </Protected>
           } />
          <Route path= {"/admin/courses"} element={
            <Protected  isSignedIn= {isSignedIn} >
              <Courses /> 
           </Protected>
           } />
            <Route path= {"/admin/visa_type"} element={
            <Protected  isSignedIn= {isSignedIn} >
              <Visa_type /> 
           </Protected>
           } />
            <Route path= {"/admin/visa"} element={
            <Protected  isSignedIn= {isSignedIn} >
              <Visa /> 
           </Protected>
           } />
           <Route path= {"/admin/orders"} element={
            <Protected  isSignedIn= {isSignedIn} >
              <Orders /> 
           </Protected>
           } />
           <Route path= {"/admin/orders_visa"} element={
            <Protected  isSignedIn= {isSignedIn} >
              <Orders_visa /> 
           </Protected>
           } />

    </Routes>
      </CartProvider>  

  );
}

export default App;
