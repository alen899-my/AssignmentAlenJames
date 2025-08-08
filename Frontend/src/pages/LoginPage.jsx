import React from 'react'
import "../styles/LoginPage.css"
import leftimg from "../images/leftimg.jpg"
import axios from 'axios';
import {useNavigate} from 'react-router-dom';
const LoginPage = () => {
    const [username, setUsername] = React.useState('');
    const [password, setPassword] = React.useState('');
    const navigate = useNavigate();
    const formsubmit=async(e)=>{
        e.preventDefault();
        try{
            const response=await axios.post('http://localhost:8000/api/login/', {
                username: username,
                password: password
            });
            localStorage.setItem('access_token', response.data.access);
            localStorage.setItem('refresh_token', response.data.refresh);
            navigate('/UserDashBoard');
            
        }catch(err){
            alert("Error")
        }
    }
  return (
    <div className="login_container">
        <div className="leftside">
            <img src={leftimg} alt=""  />
        </div>
        <div className="right">
            <h1> User Login</h1>
            <form onSubmit={formsubmit}>
                <input type="text" placeholder="Username"  value={username} onChange={(e) => setUsername(e.target.value)}/>
                <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
                <button type="submit">Login</button>
            </form>
        </div>
    </div>
  )
}

export default LoginPage