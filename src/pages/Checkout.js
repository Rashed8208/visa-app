import * as React from 'react';
import Weblayout from '../layout/Weblayout';
import { useCart } from "react-use-cart";
import axios from '../Admin/component/axios';


function Checkout () {
    const {
      isEmpty,
      items,
      emptyCart,
      cartTotal,
      metadata 
    } = useCart();

    
    const saveCheckout=async (e) => {
      e.preventDefault();

      let datas={
        student_name:e.target.student_name.value,
        student_contact:e.target.student_contact.value,
        student_email:e.target.student_email.value,
        sub_total:cartTotal,
        discount:metadata.discount ?? 0,
        grand_total:metadata.discount ? (cartTotal - metadata.discount ?? 0) : cartTotal,
        cart_details:JSON.stringify(items)
      }
      const formData = new FormData();
      for (const property in datas) {
        formData.append(property, datas[property])
      }

      try{
          let url=`front_api/checkout.php`
          
          let res= await axios.post(url,formData);
          // console.log(res);
          // return false;
          if(res.data.error == 1){
            alert(res.data.message)
          }else{
            emptyCart();
            window.location.href='/';
          }
        } 
        catch(e){
          console.log(e);
        }
    }

    
    return(
        <Weblayout>
    <section className="banner_area">
      <div className="banner_inner d-flex align-items-center">
        <div className="container">
          <div
            className="banner_content d-md-flex justify-content-between align-items-center"
          >
            <div className="mb-3 mb-md-0">
              <h2>Course Checkout</h2>
              <p>Very us move be blessed multiply night</p>
            </div>
            
          </div>
        </div>
      </div>
    </section>
    
    <section className="checkout_area section_gap pb-5">
      <div className="container">
        
        <div className="billing_details">
          <div className="row">
            <div className="col-lg-8">
              <h3>Billing Details</h3>
              <form
                className="row contact_form"
                onSubmit={saveCheckout}
              >
                
                <div className="col-md-12 form-group p-2">
                  <input
                    type="text"
                    className="form-control"
                    id="student_name"
                    name="student_name"
                    placeholder="Your name"
                  />
                </div>
                <div className="col-md-6 form-group p_star p-2">
                  <input
                    type="text"
                    className="form-control"
                    id="student_contact"
                    name="student_contact"
                     placeholder="contact"
                  />
                  <span
                    className="placeholder"
                    data-placeholder="Phone number"
                  ></span>
                </div>
                <div className="col-md-6 form-group p_star p-2">
                  <input
                    type="text"
                    className="form-control"
                    id="student_email"
                    name="student_email"
                     placeholder="Email"
                  />
                  <span
                    className="placeholder"
                    data-placeholder="Email Address"
                  ></span>
                </div>
                 <button type='submit' className="btn btn-primary" >Submit</button>
              </form>
            </div>
            <div className="col-lg-4">
              <div className="order_box">
                <h2>Your Order</h2>
                <ul className="list">
                  <li>
                    <a href="#"
                      >Student
                      <span>Total</span>
                    </a>
                  </li>
                  {!isEmpty && items.map((d, key) =>
                    <li key={d.id}>
                      <a href="#"
                        >{d.name}
                        <span className="middle">x {d.quantity}</span>
                        <span className="last">{d.itemTotal}</span>
                      </a>
                    </li>
                  )}
                  
                </ul>
                <ul className="list list_2">
                  <li>
                    <a href="#"
                      >Total
                      <span>{cartTotal}</span>
                    </a>
                  </li>
                </ul>
                
                 </div>
              </div>
          </div>
        </div>
      </div>
    </section>

        </Weblayout>
    )
}
export default Checkout;