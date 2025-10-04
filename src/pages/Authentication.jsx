import React,{useState} from 'react'
import { Link } from 'react-router-dom'
import SignIn from './SignIn'

function Authentication() {
    
  return (
   <>
   <div className='container-fluid d-flex align-items-center justify-content-center' style={{height:'100vh'}}>
    <div className='w-50 border shadow p-4 row'>
        
        <nav class="navbar bg-body-black">
  <div class="container-fluid">
    <a class="navbar-brand"><button>signup</button><Link to="/SignIn"><button>signin</button></Link></a>
    <form class="d-flex" role="search">
      
      <button class="btn" type="submit"><i class="fa-regular fa-circle-xmark fa-2xl"></i></button>
    </form>
  </div>
</nav>
<h4 className='p-3'>Create an account</h4>

    
        <div className='row'>
            <div className='col-md-6'><input type="text" class="form-control shadow mb-3 text-secondary" id="floatingInput" placeholder="FirstName" style={{backgroundColor:'ash'}} /></div>
            <div className='col-md-6'><input type="text" class="form-control shadow mb-3" id="floatingInput" placeholder="LastName" /></div>
        </div>
        
    
    
         <div className='col-12 position-relative'> <i
                className="fa-regular fa-envelope fa-lg position-absolute mb-3"
                style={{ top: "12px", left: "12px", color: "black" }}
              ></i><input type="email" class="form-control shadow mb-3" id="floatingInput" 
         placeholder="       Enter your Email" /></div>
    
    
   
     
    {/* <div className='col-md-12'>
        <input type="tele" class="form-control shadow mb-3" id="floatingInput" placeholder="(775) 351-6501"/>
        </div> */}
        <div className="col-md-12 mb-3 d-flex">
  <select className="form-select w-25 me-2 shadow">
    <option value="+1">🇺🇸 +1 (US)</option>
    <option value="+91">🇮🇳 +91 (India)</option>
    <option value="+44">🇬🇧 +44 (UK)</option>
    <option value="+61">🇦🇺 +61 (Australia)</option>
    <option value="+81">🇯🇵 +81 (Japan)</option>
  </select>

  <input
    type="tel"
    className="form-control shadow"
    placeholder="Enter your phone number"
  />
</div>


    <div>
        <div className='d-grid'><button className='btn btn-primary mb-3'>create an account</button></div>
    </div>
    <div className='d-flex'>
        <hr className='flex-grow-1' /><span>OR SIGN IN WITH</span><hr className='flex-grow-1' />
    </div>
    
   <div className='d-flex justify-content-center gap-3'>
        <div className='d-grid'><td><button className='btn btn-secondary'><img src="https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/ac/89/52/ac895263-3709-3d45-d134-a757f90d801f/logo_gsa_gradient_ios_color-0-1x_U007epad-0-0-0-1-0-0-sRGB-0-0-85-220-0.png/434x0w.webp" height={20} width={20} alt="" /></button></td></div>
        <div className='d-grid'><td><button className='btn btn-secondary'><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxVCW6QmTjmsPV5DiYYC0brSiffHgtOJxcOA&s" height={20} width={20} alt="" /></button></td></div>
   </div>

<h6 className='m-3 text-secondary text-center'>By creating an account, you agree to our terms and conditions</h6>

        

    </div>

   </div>
   </>
  )
}

export default Authentication
