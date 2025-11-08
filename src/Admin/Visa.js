import React, { useEffect, useState } from 'react';
 import axios from './component/axios';
import Adminlayout from '../layout/Adminlayout';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

function Visa() {
  const [list,setList]=useState([]);// this page main data
  const [visa_type,setvisa_type]=useState([]);// relational category data. It's used in select box of category
  const [show, setShow] = useState(false);
  const [inputs, setInputs] = useState([]);
  const [selectedfile, setSelectedFile] = useState([]);// image file

  const handleClose = () => {
    setShow(false)
  };
  const handleShow = () => {
    setInputs({
            id:'',
            visa_type:'',
            name:'',
            contact_no:'',
            email:'',
            country:'',
            submission_date:'',
            status:'',
            appointment_date:'',
            remarks:'',
        });
        
    setShow(true);
    getVisa_type();// this is call category to add option in category select box
  }

  useEffect(() => {
    getDatas();
  }, []);

  const getDatas = async (e) => {
    let res = await axios.get(`visa/list.php`)
    setList(res.data);
  }

  const getVisa_type = async (e) => {
      let res = await axios.get(`visa_type/list.php`)
      setvisa_type(res.data);
  }

  /* handel image/file */
  const handelFile = (e) => {
    setSelectedFile(e.target.files)
  }

  const handleSubmit = async(e) => {
    e.preventDefault();
    
    let datas={
        visa_type:e.target.visa_type.value,
        name:e.target.name.value,
        contact_no:e.target.contact_no.value,
        email:e.target.email.value,
        country:e.target.country.value,
        submission_date:e.target.submission_date.value,
        status:e.target.status.value,
        appointment_date:e.target.appointment_date.value,
        remarks:e.target.remarks.value
    }
    datas ={...inputs, ...datas} // marge two object
   

    const formData = new FormData();
    /* handel image/file */
    for (let i = 0; i < selectedfile.length; i++) {
      formData.append('files[]', selectedfile[i])
    }

    for (const property in datas) {
      formData.append(property, datas[property])
    }

    try{
      let url='';
      if(datas.id!=''){
        url=`visa/update.php`;
      }else{
        url=`visa/add.php`;
      }
     
      let response= await axios.post(url,formData);
     
      if(response.data.error == 1){
        alert(response.data.message)
      }else{
        getDatas();
        handleClose()
      }
    } 
    catch(e){
      console.log(e);
    }
  }
  /* function for edit */
  const showEdit=(e) => {
    getVisa_type();// this is call category to add option in category select box
    setInputs(e);
    
    setShow(true);
  }

  const deleteUser = async(id) => {
    let res = await axios.get(`visa/delete.php?id=${id}`);
    getDatas();
  }


  return (
    <Adminlayout>
      <div className='container'>
        <h1>Visa</h1>
        
        <Button variant="primary" onClick={handleShow}>
          Add New
        </Button>
        <table className='mt-5 table table-bordered'>
          <thead>
          <tr>
            <th>#SL</th>
            <th>Visa Type</th>
            <th>Id</th>
            <th>Name</th>
            <th>Contact Number</th>
            <th>Email</th>
            <th>Country</th>
            <th>Submission Date</th>
            <th>Status</th>
            <th>Appointment Date</th>
            <th>Remarks</th>
            <th>Action</th>
          </tr>
          </thead>
          <tbody>
          {list.length > 0 && list.map((d, key) =>
            <tr key={d.id}>
              <td className="text-bold-500">{key+1}</td>
             <td>{d.visa_type}</td>
              <td>{d.name}</td>
              <td>{d.contect_no}</td>
              <td>{d.email}</td>
              <td>{d.country}</td>
               <td>{d.submission_date}</td>
              <td>{d.status}</td>
              <td>{d.appointment_date}</td>
              <td>{d.remarks}</td>
              <td>
                  <Button variant="primary" onClick={()=>{showEdit(d)}}>Edit</Button>
                  <Button variant="danger" onClick={()=>{deleteUser(d.id)}}>Delete</Button>
              </td>
            </tr>
          )}
          </tbody>
        </table>


      <Modal show={show} onHide={handleClose}>
        <form onSubmit={handleSubmit}>
          <Modal.Header closeButton>
            <Modal.Title>Add New</Modal.Title>
          </Modal.Header>
          <Modal.Body>
              <div className='form-group'>
                  <label htmlFor='visa_type'>Visa Type </label>
                  {visa_type.length > 0 && (
                  <select defaultValue={inputs.visa_type} className='form-control' name="visa_type" id='visa_type'>
                    <option value="">Select Visa</option>
                      {visa_type.map((d, key) =>
                        <option key={d.id} value={d.id}>{d.name}</option>
                      )}
                  </select>
                  )}
              </div>
              <div className='form-group'>
                  <label htmlFor='name'>Name</label>
                  <input type='text' defaultValue={inputs.name} className='form-control' name="name" id='name'/>
              </div>
              <div className='form-group'>
                  <label htmlFor='contact_no'>Contact Number</label>
                  <textarea defaultValue={inputs.contact_no} className='form-control' name="contact_no" id='contact_no'></textarea>
              </div>
              <div className='form-group'>
                  <label htmlFor='email'>Email</label>
                  <input type='text' defaultValue={inputs.email} className='form-control' name="email" id='email'/>
              </div>
              <div className='form-group'>
                  <label htmlFor='country'>Country</label>
                  <input type='text' defaultValue={inputs.country} className='form-control' name="country" id='country'/>
              </div>
              <div className='form-group'>
                  <label htmlFor='submission_date'>Submission Date</label>
                  <input type='text' defaultValue={inputs.submission_date} className='form-control' name="submission_date" id='submission_date'/>
              </div>
              <div className='form-group'>
                  <label htmlFor='status'>Status</label>
                  <input type='text' defaultValue={inputs.status} className='form-control' name="status" id='status'/>
              </div>
              <div className='form-group'>
                  <label htmlFor='appointment_date'>Appointment Date</label>
                  <input type='text' defaultValue={inputs.appointment_date} className='form-control' name="appointment_date" id='appointment_date'/>
              </div>
              <div className='form-group'>
                  <label htmlFor='remarks'>Remarks</label>
                  <input type='text' defaultValue={inputs.remarks} className='form-control' name="remarks" id='remarks'/>
              </div>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="primary" type='submit'>
              Save
            </Button>
          </Modal.Footer>
        </form>
      </Modal>

      </div>
    </Adminlayout>
    
  );
}


export default Visa;
