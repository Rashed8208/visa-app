
import * as React from 'react';
import {Link,uselocation}from'react-router';
import Weblayout from '../layout/Weblayout';


function About(){
    return (
        <Weblayout>
        <div class="container-fluid bg-breadcrumb">
            <div class="container text-center py-5" style={{maxWidth: "900px"}}>
                <h3 class="text-white display-3 mb-4 wow fadeInDown" data-wow-delay="0.1s">About Us</h3>
                 <h1 class="text-white"> About Travisa</h1>
       <h6 class="text-white display-12 mb-4 wow fadeInDown" data-wow-delay="0.1s">At Travisa, we believe travel is more than just a destination—it's an experience, a story, and a memory in the making. Whether you're dreaming of sun-kissed beaches, bustling cityscapes, or peaceful mountain escapes, we’re here to make your journey effortless and unforgettable.

    With a passion for exploration and a commitment to personalized service, Travisa offers carefully crafted travel packages, visa assistance, flight bookings, hotel reservations, and more. Our dedicated team of travel experts ensures every trip is smooth, safe, and tailored to your unique desires.

    Let Travisa be your trusted companion—because your adventure begins the moment you plan it with us.</h6>
    
            </div>
        </div>
        
        <div class="container-fluid overflow-hidden py-5">
            <div class="container py-5">
                <div class="row g-5">
                    <div class="col-xl-5 wow fadeInLeft" data-wow-delay="0.1s">
                        <div class="bg-light rounded">
                            <img src="img/about-2.png" class="img-fluid w-100" style={{marginBottom: "-7px"}} alt="Image"/>
                            <img src="img/about-3.jpg" class="img-fluid w-100 border-bottom border-5 border-primary" style={{borderTopRightRadius: "300px", borderTopLeftRadius: "300px"}} alt="Image"/>
                        </div>
                    </div>
                    <div class="col-xl-7 wow fadeInRight" data-wow-delay="0.3s">
                        <h5 class="sub-title pe-3">About the company</h5>
                        <h1 class="display-5 mb-4">We are Trusted Immigration Consultant Agency.</h1>
                        <p class="mb-4">Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt architecto consectetur iusto perferendis blanditiis assumenda dignissimos, commodi fuga culpa earum explicabo libero sint est mollitia saepe! Sequi asperiores rerum nemo!</p>
                        <div class="row gy-4 align-items-center">
                            <div class="col-12 col-sm-6 d-flex align-items-center">
                                <i class="fas fa-map-marked-alt fa-3x text-secondary"></i>
                                <h5 class="ms-4">Best Immigration Resources</h5>
                            </div>
                            <div class="col-12 col-sm-6 d-flex align-items-center">
                                <i class="fas fa-passport fa-3x text-secondary"></i>
                                <h5 class="ms-4">Return Visas Availabile</h5>
                            </div>
                            <div class="col-4 col-md-3">
                                <div class="bg-light text-center rounded p-3">
                                    <div class="mb-2">
                                        <i class="fas fa-ticket-alt fa-4x text-primary"></i>
                                    </div>
                                    <h1 class="display-5 fw-bold mb-2">34</h1>
                                    <p class="text-muted mb-0">Years of Experience</p>
                                </div>
                            </div>
                            <div class="col-8 col-md-9">
                                <div class="mb-5">
                                    <p class="text-primary h6 mb-3"><i class="fa fa-check-circle text-secondary me-2"></i> Offer 100 % Genuine Assistance</p>
                                    <p class="text-primary h6 mb-3"><i class="fa fa-check-circle text-secondary me-2"></i> It is Faster & Reliable Execution</p>
                                    <p class="text-primary h6 mb-3"><i class="fa fa-check-circle text-secondary me-2"></i> Accurate & Expert Advice</p>
                                </div>
                                <div class="d-flex flex-wrap">
                                    <div id="phone-tada" class="d-flex align-items-center justify-content-center me-4">
                                        <a href="" class="position-relative wow tada" data-wow-delay=".9s">
                                            <i class="fa fa-phone-alt text-primary fa-3x"></i>
                                            <div class="position-absolute" style={{top: "0", left: "25px"}}>
                                                <span><i class="fa fa-comment-dots text-secondary"></i></span>
                                            </div>
                                        </a>
                                    </div>
                                    <div class="d-flex flex-column justify-content-center">
                                        <span class="text-primary">Have any questions?</span>
                                        <span class="text-secondary fw-bold fs-5" style={{letterLpacing: "2px"}}>Free: +0123 456 7890</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>



        {/* <h3>
            <h1>About Travisa</h1>
 <h5>At Travisa, we believe travel is more than just a destination—it's an experience, a story, and a memory in the making. Whether you're dreaming of sun-kissed beaches, bustling cityscapes, or peaceful mountain escapes, we’re here to make your journey effortless and unforgettable.

With a passion for exploration and a commitment to personalized service, Travisa offers carefully crafted travel packages, visa assistance, flight bookings, hotel reservations, and more. Our dedicated team of travel experts ensures every trip is smooth, safe, and tailored to your unique desires.

Let Travisa be your trusted companion—because your adventure begins the moment you plan it with us.</h5>
        </h3> */}
        </Weblayout>
    );
}

export default About;