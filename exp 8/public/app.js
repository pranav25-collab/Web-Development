const API = "https://YOUR-EXPERIMENT-8-BACKEND.onrender.com/api/books";
// For local testing use: http://localhost:5008/api/books
const form = document.querySelector("#bookForm");
const list = document.querySelector("#books");
const statusBox = document.querySelector("#status");
const cancel = document.querySelector("#cancel");
let editingId = null;

async function request(url, options={}) {
  const response = await fetch(url, { ...options, headers: { "Content-Type":"application/json", ...(options.headers||{}) } });
  const data = await response.json().catch(()=>({message:"Unexpected server response"}));
  if (!response.ok) throw new Error(data.message || "Request failed");
  return data;
}
async function loadBooks() {
  try {
    const books = await request(API);
    list.innerHTML = books.map(book => `
      <article class="book"><h3>${escapeHtml(book.title)}</h3>
      <p>By ${escapeHtml(book.author)}</p><p>Year: ${book.year}</p>
      <button onclick="editBook(${book.id})">Edit</button>
      <button class="delete" onclick="deleteBook(${book.id})">Delete</button></article>`).join("") || "<p>No books added yet.</p>";
  } catch(e) { statusBox.textContent = "Could not load books: " + e.message; }
}
function escapeHtml(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
form.addEventListener("submit", async e => {
  e.preventDefault();
  const payload = {title:title.value, author:author.value, year:year.value};
  try {
    await request(editingId ? `${API}/${editingId}` : API, {
      method: editingId ? "PUT":"POST", body:JSON.stringify(payload)
    });
    statusBox.textContent = editingId ? "Book updated!" : "Book added!";
    form.reset(); editingId=null; cancel.hidden=true; document.querySelector("#formTitle").textContent="Add a Book";
    loadBooks();
  } catch(err){statusBox.textContent=err.message;}
});
window.editBook = async id => {
  try { const b=await request(`${API}/${id}`); title.value=b.title; author.value=b.author; year.value=b.year;
    editingId=id; cancel.hidden=false; document.querySelector("#formTitle").textContent="Edit Book"; }
  catch(e){statusBox.textContent=e.message;}
};
window.deleteBook = async id => {
  if(!confirm("Delete this book?")) return;
  try {await request(`${API}/${id}`,{method:"DELETE"});statusBox.textContent="Book deleted.";loadBooks();}
  catch(e){statusBox.textContent=e.message;}
};
cancel.addEventListener("click",()=>{form.reset();editingId=null;cancel.hidden=true;document.querySelector("#formTitle").textContent="Add a Book";});
loadBooks();
