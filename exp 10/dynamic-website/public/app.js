const API="https://YOUR-EXPERIMENT-10-BACKEND.onrender.com";
// Local API: http://localhost:5010
async function load(){const box=document.querySelector("#products");
try{const [p,t]=await Promise.all([fetch(`${API}/api/products`),fetch(`${API}/api/time`)]);
if(!p.ok||!t.ok)throw new Error("Server response error");
const products=await p.json(),time=await t.json();document.querySelector("#serverTime").textContent="Server time: "+time.serverTime;
box.innerHTML=products.map(x=>`<article class="product"><small>${x.category}</small><h3>${x.name}</h3><p class="price">₹${x.price}</p></article>`).join("");
}catch(e){box.textContent="Unable to connect. Check the backend URL.";}}
load();
