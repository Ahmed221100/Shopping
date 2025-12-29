import React from 'react'
import imageLogin from '../../assets/fashion-style-logo-design-free-vector.jpg'
import { useFormik } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';
import { Navigate, useNavigate } from 'react-router-dom';
export default function Login() {
  const navigate = useNavigate();
async function sentDataFromLogin(values){

 await axios.post('https://fakestoreapi.com/auth/login',{
    username: values.username,
    password: values.password
  })
  .then(({data})=>{
    if(data && data.token){   // ✅ لو رجع توكن
      localStorage.setItem('token', data.token);
      console.log('Login successful');
      navigate('home');
    }
    else{
      console.log('Login failed');
    }
  })
  .catch((err)=>{
    console.log(err);
  })
  

  console.log(values);
}

  const formik=useFormik({
    initialValues:{
      username:'',
    password:''
    },
    onSubmit:(values)=>{
      sentDataFromLogin(values);

      console.log("values" , values);
    },
    validationSchema:Yup.object({
      username:Yup.string().required('Username is required'),
    password:Yup.string().min(6,'Password must be at least 6 characters').required('Password is required')
   })

   
  })
  return (
    <>
       <div className="container-fluid p-5   "  style={{ background:"#E7E7E7", minHeight:"100vh" }}  >
      <div style={{background:"#E7E7E7"}} className="row justify-content-center align-items-center text-white rounded-3 full-height border-0 shadow-lg mx-2 mx-md-0" >
        <div className="col-md-5">
          <img className='w-100 h-100' src={imageLogin} alt="" />
        </div>
        <div className="col-md-6">
          <div className=" my-5">
              <h3 style={{ 
    color: "#030327", 
    fontWeight: "bold", 
    textTransform: "uppercase", 
   fontFamily: "Poppins",
  fontWeight: 500,
  fontStyle: "normal", 
    letterSpacing: "2px" 
  }} className='mb-4 login-gradient ' >Login</h3>

              <form onSubmit={formik.handleSubmit}>
               <div className="mb-3 input-group">
  <span className="input-group-text bg-transparent border-0 border-bottom">
<i className="fa-solid fa-user" />  </span>
  <input 
    type="text"  
    className="form-control border-0 border-bottom" 
    id="username" 
    placeholder="username" 
    style={{ boxShadow:"none" }}
    onChange={formik.handleChange}
    onBlur={formik.handleBlur}
    value={formik.values.username}
    name='username'

  />
</div>

               <div className="mb-3 input-group">
  <span className="input-group-text bg-transparent border-0 border-bottom">
    <i className="fa-solid fa-lock text-dark"></i>
  </span>
  <input 
    type="password" 
    className="form-control border-0 border-bottom" 
    id="password" 
    placeholder="Password" 
    style={{ boxShadow:"none" }}
    onChange={formik.handleChange}
    onBlur={formik.handleBlur}
    value={formik.values.password}
    name='password'

  />
</div>

                <div className="d-grid  gap-2">
                  <button 
                   type="submit"
                    className="btn btn-gradient my-4"
                    disabled={!(formik.isValid && formik.dirty)}

                    




                    >Login</button>
                </div>
              </form>
          </div>
        </div>
        
      </div>


       </div>


    </>
  )
}
