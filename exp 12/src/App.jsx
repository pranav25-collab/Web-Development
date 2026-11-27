import {useEffect,useState} from "react";
const API="https://YOUR-EXPERIMENT-12-BACKEND.onrender.com/api";
// Local: http://localhost:5012/api
export default function App(){
 const [tasks,setTasks]=useState([]),[title,setTitle]=useState(""),[error,setError]=useState("");
 async function load(){try{const r=await fetch(`${API}/tasks`);if(!r.ok)throw new Error("Could not load tasks");setTasks(await r.json());}
 catch(e){setError(e.message+" — check backend URL and MongoDB connection.");}}
 useEffect(()=>{load();},[]);
 async function add(e){e.preventDefault();if(!title.trim())return;
 try{const r=await fetch(`${API}/tasks`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({title})});
 const d=await r.json();if(!r.ok)throw new Error(d.message);setTitle("");setError("");load();}
 catch(e){setError(e.message);}}
 async function toggle(task){await fetch(`${API}/tasks/${task._id}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({completed:!task.completed})});load();}
 async function remove(id){await fetch(`${API}/tasks/${id}`,{method:"DELETE"});load();}
 return <main className="app"><div className="tag">PRODUCTIVITY / MERN</div><h1>TaskFlow<span>.</span></h1><p className="sub">A simple full-stack task manager</p>
 <form onSubmit={add}><input value={title} onChange={e=>setTitle(e.target.value)} placeholder="What needs to get done?" aria-label="Task title"/><button>Add task</button></form>
 {error&&<p className="error">{error}</p>}<section>{tasks.map(t=><article key={t._id} className={t.completed?"done":""}><button className="check" onClick={()=>toggle(t)}>{t.completed?"✓":"○"}</button><span>{t.title}</span><button className="remove" onClick={()=>remove(t._id)}>Remove</button></article>)}</section>
 <small>{tasks.length} tasks in your workspace</small></main>;
}
