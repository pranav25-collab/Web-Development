// Defer loading until the browser has parsed the HTML.
document.addEventListener("DOMContentLoaded",()=>{
  document.querySelectorAll("img[loading='lazy']").forEach(img=>{
    img.addEventListener("load",()=>img.dataset.loaded="true");
  });
  console.log("Optimization demo loaded: lazy images enabled.");
});
