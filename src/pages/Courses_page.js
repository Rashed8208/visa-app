import React, { useEffect, useState } from 'react';
import Weblayout from '../layout/Weblayout';
import axios from '../Admin/component/axios';
import { useCart } from "react-use-cart";


        function Courses_page() {
         const { addItem } = useCart();

        const [courses,setCourses]=useState([]);
        useEffect(() => {
            getCourses();
            }, []);
        
            const getCourses = async (e) => {
            let res = await axios.get(`front_api/courses.php`)
            setCourses(res.data);
            }
        return (
            <Weblayout>
               <div class="container-fluid bg-breadcrumb">
            <div class="container text-center py-5" style={{maxWidth: "900px"}}>
                <h3 class="text-white display-3 mb-4 wow fadeInDown" data-wow-delay="0.1s">Our Courses</h3>
                <div class="breadcrumb justify-content-center text-white mb-0 wow fadeInDown" data-wow-delay="0.3s">
                    <li class="breadcrumb-item"><a href="index.html" class="text-white">Home</a></li>
                    <li class="breadcrumb-item"><a href="#" class="text-white">Pages</a></li>
                    <li class="breadcrumb-item active text-secondary">Our Courses</li>
                </div>    
            </div>
        </div>



            <div class="container-fluid training overflow-hidden bg-light py-5">
                    <div class="container py-5">
                        <div class="section-title text-center mb-5 wow fadeInUp" data-wow-delay="0.1s">
                            <div class="sub-style">
                                <h5 class="sub-title text-primary px-3">CHECK OUR TRAINING</h5>
                            </div>
                            <h1 class="display-5 mb-4">Get the Best Coacing Service Training with Our Travisa</h1>
                            <p class="mb-0">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat deleniti amet at atque sequi quibusdam cumque itaque repudiandae temporibus, eius nam mollitia voluptas maxime veniam necessitatibus saepe in ab? Repellat!</p>
                        </div>
                        <div class="row g-4">
                            {courses.length > 0 && courses.map((d, key) =>

                        <div className="col-lg-4 col-md-6 d-flex align-items-stretch">
                            <div className="course-item">
                            <img src={`${process.env.REACT_APP_API_URL}${d.image}`} className="img-fluid" alt="..."/>
                            <div className="course-content">
                                <div className="d-flex justify-content-between align-items-center mb-3">
                                <p className="category">{d.cat_name}</p>
                                <p className="price">{d.price}</p>
                                <button type="button" onClick={()=>addItem(d)} className="main_btn">Add to cart</button>
                                </div>

                                <h3><a href="course-details.html">{d.title}</a></h3>
                                <p className="description">{d.description}</p>
                                <div className="trainer d-flex justify-content-between align-items-center">
                                
                                <div className="trainer-rank d-flex align-items-center">
                                    
                                </div>
                                </div>
                            </div>
                        </div>
                    </div>

                   )
                      
               }
             </div>       
             </div>
             </div>

            </Weblayout>
             );
           }
         

        export default Courses_page;