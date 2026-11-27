const API="https://YOUR-EXPERIMENT-9-BACKEND.onrender.com/api";
// Local: http://localhost:5009/api
let mode="login";
const form=document.querySelector("#authForm"), nameLabel=document.querySelector("#nameLabel");
const message=document.querySelector("#message"), profile=document.querySelector("#profile");
function setMode(next){mode=next;nameLabel.hidden=mode==="login";document.querySelector("#submitBtn").textContent=mode==="login"?"Sign in":"Create account";
document.querySelector("#showLogin").classList.toggle("active",mode==="login");document.querySelector("#showRegister").classList.toggle("active",mode==="register");message.textContent="";profile.hidden=true;form.hidden=false;}
document.querySelector("#showLogin").onclick=()=>setMode("login");
document.querySelector("#showRegister").onclick=()=>setMode("register");
form.onsubmit=async e=>{e.preventDefault();message.textContent="Please wait...";
try{const res=await fetch(`${API}/${mode}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:document.querySelector("#name").value,email:document.querySelector("#email").value,password:document.querySelector("#password").value})});
const data=await res.json();if(!res.ok)throw new Error(data.message);
if(mode==="login"){sessionStorage.setItem("authToken",data.token);await showProfile();}
else{message.textContent=data.message+" You can now log in.";setMode("login");}
}catch(err){message.textContent=err.message||"Unable to connect to server.";}}
async function showProfile(){const token=sessionStorage.getItem("authToken");if(!token)return;
try{const r=await fetch(`${API}/profile`,{headers:{Authorization:`Bearer ${token}`}});const data=await r.json();if(!r.ok)throw new Error(data.message);
form.hidden=true;profile.hidden=false;profile.innerHTML=`<h2>Hello, ${safe(data.name)}</h2><p>${safe(data.email)}</p><button id="logout">Log out</button>`;
document.querySelector("#logout").onclick=()=>{sessionStorage.removeItem("authToken");profile.hidden=true;form.hidden=false;message.textContent="You have logged out.";};
}catch(e){sessionStorage.removeItem("authToken");message.textContent=e.message;}}
function safe(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
showProfile();
