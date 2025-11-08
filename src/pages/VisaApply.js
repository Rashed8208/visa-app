import React, { useEffect, useState } from 'react';
import Weblayout from '../layout/Weblayout';
import axios from '../Admin/component/axios';
import {Link,useLocation}from 'react-router'
function VisaApply() {
          
                  const [visa_type,setVisa_type]=useState([]);
                  useEffect(() => {
                      getVisa_type();
                      }, []);
                  
                      const getVisa_type = async (e) => {
                      let res = await axios.get(`front_api/visa_type.php`)
                      setVisa_type(res.data);
                      }
      
        return (
            <Weblayout>
               <div class="container-fluid bg-breadcrumb">
                <div class="container text-center py-5" style={{maxWidth: "900px"}}>
                    <h3 class="text-white display-3 mb-4 wow fadeInDown" data-wow-delay="0.1s">Our Visa</h3>
                    <div class="breadcrumb justify-content-center text-white mb-0 wow fadeInDown" data-wow-delay="0.3s">
                        <li class="breadcrumb-item"><a href="index.html" class="text-white">Home</a></li>
                        <li class="breadcrumb-item"><a href="#" class="text-white">Pages</a></li>
                        <li class="breadcrumb-item active text-secondary">Our Visa</li>
                    </div>    
                </div>
            </div>



           <div class="container-fluid service overflow-hidden pt-5">
            <div class="container py-5">
                <div class="section-title text-center mb-5 wow fadeInUp" data-wow-delay="0.1s">
                    <div class="sub-style">
                        <h5 class="sub-title text-primary px-3">Visa Categories</h5>
                    </div>
                    <h1 class="display-5 mb-4">Enabling Your Immigration Successfully</h1>
                    <p class="mb-0">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat deleniti amet at atque sequi quibusdam cumque itaque repudiandae temporibus, eius nam mollitia voluptas maxime veniam necessitatibus saepe in ab? Repellat!</p>
                   </div>
                   <div class="row g-4">
                        {visa_type.length > 0 && visa_type.map((d, key) =>
                            <div class="col-lg-6 col-xl-4 wow fadeInUp" data-wow-delay="0.1s">
                        <div class="service-item">
                            <div class="service-inner">
                                <div class="service-img">
                                    <img src="assets/img/service-1.jpg" class="img-fluid w-100 rounded" alt="Image"/>
                                </div>
                                <div class="service-title">
                                    <div class="service-title-name">
                                        <div class="bg-primary text-center rounded p-3 mx-5 mb-4">
                                            <a href="#" class="h4 text-white mb-0">{d.name}</a>
                                        </div>
                                        <a class="btn bg-light text-secondary rounded-pill py-3 px-5 mb-4" href="#">Apply</a>
                                    </div>
                                    <div class="service-content pb-4">
                                        <a href="#"><h4 class="text-white mb-4 py-3">Job Visa</h4></a>
                                        <div class="px-4">
                                            <p class="mb-4">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Mollitia fugit dolores nesciunt adipisci obcaecati veritatis cum, ratione aspernatur autem velit.</p>
                                            <div className="col-6 text-end px-0">
                                           <Link to={`/checkout_visa/${d.id}`} className='btn btn-primary border-secondary rounded-pill py-3 px-5' >Apply</Link>
                                           </div>
                                            
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                        )}
                    </div>

                   
             </div>       
             </div>

            </Weblayout>
             );
           }
         

        export default VisaApply;