import {useState} from "react"
import axios from "axios"
import {useNavigate} from "react-router-dom"

function Login(){

const [email,setEmail]=useState("")
const [password,setPassword]=useState("")

const navigate=useNavigate()

const loginUser=async()=>{

try{

const res=await axios.post(
"http://localhost:5000/login",
{email,password}
)

localStorage.setItem("user",JSON.stringify(res.data))

navigate("/dashboard")

}catch{

alert("Invalid login")

}

}

return(

<div>

<h2>Login</h2>

<input placeholder="Email"
onChange={(e)=>setEmail(e.target.value)}/>

<input type="password"
placeholder="Password"
onChange={(e)=>setPassword(e.target.value)}/>

<button onClick={loginUser}>Login</button>

<p>
New user? <a href="/register">Register</a>
</p>

</div>

)

}

export default Login