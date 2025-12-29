import React from 'react'
import "../App.css";
import Navbar from './Navbar';
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();
  return (
   <div>
    <Navbar/>
      <div className = "text-center"
      style = {{marginTop : '15%',  
      }}>
              
        
        <h1>Welcome to the BookMarking-Site !</h1>
        <div className="buttons">
          <button className= 'sign-btn' onClick={() => navigate("/signup")} >Signup</button>
          <button className='login-btn' onClick={() => navigate("/login")}>Login</button>
        </div>
      </div>
    </div>
  )
}

export default Home
