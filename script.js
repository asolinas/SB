async function uploadSong(){
  const file = document.getElementById("fileInput").files[0];
  if(!file) return alert("Seleziona un file");

  const text = await file.text();

  await fetch("/.netlify/functions/upload", {
    method:"POST",
    body: JSON.stringify({ filename:file.name, content:text })
  });

  alert("Caricato!");
  loadSongs();
}

async function loadSongs(){
  const ul = document.getElementById("songList");
  ul.innerHTML = "";
  const list = await fetch("/.netlify/functions/listSongs").then(r=>r.json());
  list.forEach(s=>{
    const li = document.createElement("li");
    li.innerHTML = `<a href="view.html?id=${s.id}">${s.title || "Senza titolo"} - ${s.author || ""}</a>`;
    ul.appendChild(li);
  });
}

loadSongs();
