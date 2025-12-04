import { blobs } from "@netlify/blobs";
import { createClient } from "@netlify/db";

export const handler = async (event)=>{
  try{
    const db = createClient();
    const { filename, content } = JSON.parse(event.body);

    const blobKey = `songs/${Date.now()}-${filename}`;
    await blobs.set(blobKey, content);

    const title = extract("title", content);
    const author = extract("subtitle", content);
    const id = crypto.randomUUID();
    const createdAt = new Date().toISOString();

    await db.exec(
      "INSERT INTO songs VALUES ($id,$t,$a,$f,$b,$c)",
      { id, t:title, a:author, f:filename, b:blobKey, c:createdAt }
    );

    return { statusCode:200, body:JSON.stringify({id}) };
  }catch(e){
    return { statusCode:500, body:e.toString() };
  }
};

function extract(tag,text){
  const m = text.match(new RegExp(`\\{${tag}:(.*?)\\}`, "i"));
  return m ? m[1].trim() : "";
}
