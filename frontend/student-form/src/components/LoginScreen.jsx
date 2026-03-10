import React, { useState } from "react";
import "./Login.css";

function LoginScreen({ onLoginSuccess }) {

const [mobile,setMobile] = useState("");
const [otp,setOtp] = useState(["","","",""]);
const [generatedOtp,setGeneratedOtp] = useState("");
const [step,setStep] = useState("mobile");

const [showOtpPopup,setShowOtpPopup] = useState(false);
const [showVerifiedPopup,setShowVerifiedPopup] = useState(false);

function generateOtp(){
return Math.floor(1000 + Math.random()*9000).toString();
}

function sendOtp(){

if(mobile.length !== 10){
alert("Enter valid mobile number");
return;
}

const newOtp = generateOtp();

setGeneratedOtp(newOtp);

setShowOtpPopup(true);

setStep("otp");

setTimeout(()=>{
setShowOtpPopup(false);
},3000);

}

function handleOtpChange(index,value){

if(!/^\d?$/.test(value)) return;

const newOtp=[...otp];

newOtp[index]=value;

setOtp(newOtp);

if(value && index<3){
document.getElementById(`otp-${index+1}`).focus();
}

}

function verifyOtp(){

if(otp.join("") !== generatedOtp){

alert("Invalid OTP");
return;

}

setShowVerifiedPopup(true);

setTimeout(()=>{

setShowVerifiedPopup(false);

if(onLoginSuccess){
onLoginSuccess();
}

},2000);

}

return(

<div className="login-page">

{/* LOGO */}

<div className="logo-container">

<img
src="/logobg1.png"
alt="logo"
className="logo-img"
/>

</div>

{/* LOGIN CARD */}

<div className="login-card">

<h1 className="welcome-text">Welcome</h1>

<p className="sub-text">
Login with your mobile number to continue
</p>

{/* MOBILE STEP */}

{step === "mobile" && (

<div className="mobile-box">

<label>Mobile Number</label>

<div className="mobile-input">

<span>+91</span>

<input
type="tel"
value={mobile}
placeholder="Enter 10-digit mobile number"
onChange={(e)=>setMobile(e.target.value.replace(/\D/g,""))}
/>

</div>

<button
className="send-btn"
onClick={sendOtp}
>

Send OTP

</button>


</div>

)}

{/* OTP STEP */}

{step === "otp" && (

<div className="otp-box">

<p className="otp-text">
Enter OTP sent to +91 {mobile}
</p>

<div className="otp-container">

{otp.map((digit,index)=>(

<input
key={index}
id={`otp-${index}`}
maxLength="1"
value={digit}
onChange={(e)=>handleOtpChange(index,e.target.value)}
/>

))}

</div>

<button
className="verify-btn"
onClick={verifyOtp}
>

Verify OTP

</button>

</div>

)}

</div>

{/* OTP SENT POPUP */}

{showOtpPopup && (

<div className="toast">

📩 OTP Sent : <b>{generatedOtp}</b>

</div>

)}

{/* OTP VERIFIED POPUP */}

{showVerifiedPopup && (

<div className="toast success">

✔ OTP Verified

</div>

)}

<div className="footer">
© 2026 Student Details Form
</div>

</div>

);

}

export default LoginScreen;
