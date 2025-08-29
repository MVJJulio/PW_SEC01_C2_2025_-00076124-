document.getElementById("btnOrden").addEventListener("click", () => {
    const grid = document.getElementById("grid-contenido");
    const isStack = grid.classList.toggle("stack");
    if (isStack) {
      grid.style.display = "block";
    } else {
      grid.style.display = "grid";
    }
  });
  
  document.getElementById("btnTitulo").addEventListener("click", () => {
    const t = document.getElementById("titulo");
    t.textContent = "HTML & CSS: Curso práctico avanzado — by Julio Morales";
  });
  
 
  document.getElementById("btnColores").addEventListener("click", () => {
    const sub = document.getElementById("subtitulo");
    const desc = document.querySelectorAll(".descripcion");
    sub.style.color = "#b22222";     
    desc.forEach(p=>{p.style.color="#1b5e20"})   
  });
  
  document.getElementById("btnImagen").addEventListener("click", () => {
    const zona = document.getElementById("zona-imagen");
    if (!document.getElementById("img-libro")) {
      const img = document.createElement("img");
      img.id = "img-libro";
      img.alt = "Portada del libro";
      img.src = "./libreria.png";
      img.style.display = "block";
      img.style.width = "100%";
      img.style.maxWidth = "260px";
      img.style.marginTop = "10px";
      img.style.border = "1px solid #d6d6d6";
      img.style.borderRadius = "6px";
      zona.appendChild(img);
    }
  });
  