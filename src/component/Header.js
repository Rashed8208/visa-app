import * as React from 'react';
import {Link,uselocation} from'react-router';
import { useCart } from "react-use-cart";

function Header(){

    const { totalUniqueItems } = useCart();
    return(
    <>
 <div class="container-fluid bg-primary px-5 d-none d-lg-block">
            <div class="row gx-0 align-items-center">
                <div class="col-lg-5 text-center text-lg-start mb-lg-0">
                    <div class="d-flex">
                        <a href="#" class="text-muted me-4"><i class="fas fa-envelope text-secondary me-2"></i>rashedul.book@gmail.com</a>
                        <a href="#" class="text-muted me-0"><i class="fas fa-phone-alt text-secondary me-2"></i>+8801642357503
                        </a>
                    </div>
                </div>
                 <div class="col-lg-3 row-cols-1 text-center mb-2 mb-lg-0">
                    <div class="d-inline-flex align-items-center" style={{height: "45px"}}>
                        <a class="btn btn-sm btn-outline-light btn-square rounded-circle me-2" href="https://x.com/"><i class="fab fa-twitter fw-normal text-secondary"></i></a>
                        <a class="btn btn-sm btn-outline-light btn-square rounded-circle me-2" href="https://www.facebook.com/"><i class="fab fa-facebook-f fw-normal text-secondary"></i></a>
                        <a class="btn btn-sm btn-outline-light btn-square rounded-circle me-2" href="https://www.linkedin.com/"><i class="fab fa-linkedin-in fw-normal text-secondary"></i></a>
                        <a class="btn btn-sm btn-outline-light btn-square rounded-circle me-2" href="https://www.instagram.com/"><i class="fab fa-instagram fw-normal text-secondary"></i></a>
                        <a class="btn btn-sm btn-outline-light btn-square rounded-circle" href="https://www.youtube.com/"><i class="fab fa-youtube fw-normal text-secondary"></i></a>
                    </div>
                </div>
            
                <div class="col-lg-4 text-center text-lg-end">
                    <div class="d-inline-flex align-items-center" style={{height: "45px"}}>
                        <a href="#" class="text-muted me-2"> Help</a><small> / </small>
                        <a href="#" class="text-muted mx-2"> Support</a><small> / </small>
                        <a href="#" class="text-muted ms-2"> Contact</a>
                    </div>
                </div>
            </div>
        </div>
       
       
        <div class="container-fluid nav-bar p-0">
            <nav class="navbar navbar-expand-lg navbar-light bg-white px-4 px-lg-5 py-3 py-lg-0">
                <a href="" class="navbar-brand p-0">
                    <h1 class="display-5 text-secondary m-0"><img src="assets/img/brand-logo.png" class="img-fluid" alt=""/>Travisa</h1>
                   
                </a>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarCollapse">
                    <span class="fa fa-bars"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarCollapse">
                    <div class="navbar-nav ms-auto py-0">
                        <Link to={"/"} className="nav-iten nav-link">Home</Link>
                       <Link to={"/about"} className="nav-iten nav-link">About</Link>
                       <Link to={"/service"} className="nav-iten nav-link">Service</Link>
                        <Link to={"/feature"} className="nav-iten nav-link">Feature</Link>
                         <Link to={"/blog"} className="nav-iten nav-link">Blog</Link>
                         <Link to={"/courses_page"} className="nav-iten nav-link">Courses_page</Link>
                          <Link to={"/visaApply"} className="nav-iten nav-link">VisaApply</Link>
                        <Link to={"/contact"} className="nav-iten nav-link">Contact</Link>
                         <Link to={'/cart'} className="nav-item nav-link">
                            {totalUniqueItems} 
                            <i className="fa fa-cart-plus text-primary"></i>
                        </Link>
                    </div>
                    <Link to={"/visaApply"} className='btn btn-primary rounded-pill  text-white py-2 px-4' >Apply</Link>
                </div>
            </nav>
        </div>

   </>


   );
}


export default Header;     