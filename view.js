function renderChordPro(text){
  const lines = text.split(/\r?\n/);
  let out = "";

  for (let line of lines){
    if(line.trim()===""){ out+="<br/>"; continue; }

    let chords="", lyrics="", i=0;

    while(i < line.length){
      if(line[i]=='['){
        let end = line.indexOf(']', i);
        if(end!=-1){
          chords += line.substring(i+1,end);
          i = end+1;
          continue;
        }
      }
      chords += " ";
      lyrics += line[i];
      i++;
    }
    out += `<div class='row'><pre class='chords'>${chords}</pre><pre>${lyrics}</pre></div>`;
  }
  return out;
}

async function loadSong(){
  const params = new URLSearchParams(location.search);
  const id = params.get("id");

  const data = await fetch(`/.netlify/functions/getSong?id=${id}`).then(r=>r.json());

  document.getElementById("viewer").innerHTML = renderChordPro(data.content);
}

loadSong();
