import React,{useState} from "react";

function AdminLogin({onAdminLogin,onBack}){

const [username,setUsername] = useState("");
const [password,setPassword] = useState("");

function handleLogin(){

if(username === "admin" && password === "admin123"){
onAdminLogin();
}
else{
alert("Invalid Admin Credentials");
}

}

return(

<div>

<h2>Admin Login</h2>

<input
type="text"
placeholder="Username"
value={username}
onChange={(e)=>setUsername(e.target.value)}
/>

<br/><br/>

<input
type="password"
placeholder="Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
/>

<br/><br/>

<button onClick={handleLogin}>
Login
</button>

<br/><br/>

<button onClick={onBack}>
Back to Student Login
</button>

</div>

)

}

export default AdminLogin;
