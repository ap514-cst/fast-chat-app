import React from 'react'
import img from "./chat-img.png"
import axios from "axios"
import { useState } from 'react'

import { Link } from 'react-router-dom'

const LoginPage = () => {
    
    const [email, setEmail] = useState();
    const [password, setPassword] = useState()
   
    const handlerSubmit=()=>{
        console.log({email,password});
        
    }
    


    return (
        <div className='login-container'>
            <div className="login-img">
                <img src={img} alt="" />
            </div>
            <div className="login-input">
                <div>
                    <h1 style={{textAlign:"center",color:"skyblue"}}>Login</h1>
                    <Link to={'/app/welcome'}>Show Template without login</Link>
                    <form onSubmit={handlerSubmit}>
                        
                        <input type="text" placeholder='Enter your email'
                            onChange={(e) => { setEmail(e.target.value) }}
                            value={email}
                        />
                        <input type="password" placeholder='Enter your password'
                            onChange={(e) => {
                                setPassword(e.target.value)
                            }}
                            value={password}
                        />
                        <Link to={'register'}>Register</Link>
                        
                    </form>
                    
                    <button style={{margin:"10px 0px"}} type='submit'>submit</button>
                </div>
                

        
            </div>
        </div>
    )
}

export default LoginPage
