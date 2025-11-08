import * as React from'react';
import{Link,uselocation} from 'react-router';
import Weblayout from '../layout/Weblayout';
function Contact(){
    return(
        <Weblayout>
        
          <div class="col-md-12 d-flex align-items-center justify-content-center">
                        <div class="footer-item d-flex flex-column">
                            <h4 class="text-secondary text-center mb-4">Contact Info</h4>
                            <a href=""><i class="fa fa-map-marker-alt me-4"></i> 123 Street, 2no gate, Bangladesh</a>
                            <a href=""><i class="fas fa-envelope me-2"></i> rashedul.book@gmail.com</a>
                            <a href=""><i class="fas fa-phone me-2"></i> +012 345 67890</a>
                            <a href="" class="mb-3"><i class="fas fa-print me-2"></i> +012 345 67890</a>
                            <div class=" d-flex align-items-center">
                                <i class="fas fa-share fa-2x text-secondary me-2"></i>
                                <a class="btn mx-1" href="https://www.facebook.com/"><i class="fab fa-facebook-f"></i></a>
                                <a class="btn mx-1" href="https://x.com/"><i class="fab fa-twitter"></i></a>
                                <a class="btn mx-1" href="https://www.instagram.com/"><i class="fab fa-instagram"></i></a>
                                <a class="btn mx-1" href="https://www.linkedin.com/"><i class="fab fa-linkedin-in"></i></a>
                                 <a class="btn mx-1" href=""><i class="https://fontawesome.com/v5/icons/whatsapp-square?s="></i></a>
                            </div>
                        </div>
                    </div>
                     <div class="col-12 pt-5 wow zoomIn" data-wow-delay="0.1s">
                             <div className="rounded h-100">
                            <iframe
                                className="rounded w-100"
                                style={{ height: '400px', border: 0 }}
                                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14605.579419697003!2d91.8160382101698!3d22.366570299999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30acd897ff8e7eab%3A0xd9ac0ffcd1a7cb7!2s2%20No%20Gate%2C%20Chattogram!5e0!3m2!1sen!2sbd!4v1724155805012!5m2!1sen!2sbd"

                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Google Map - New York"
                            ></iframe>
                           </div>
                        </div>
           </Weblayout>
                );
            }
            export default Contact;