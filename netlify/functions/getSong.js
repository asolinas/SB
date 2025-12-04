import { blobs } from "@netlify/blobs";
import { createClient } from "@netlify/db";

export const handler = async(event)=>{
  const db = createClient();
  const id = event.queryStringParameters.id;

  const rows = await db.exec("SELECT * FROM songs WHERE id=$id",{id});
  if(!rows.length) return { statusCode:404, body:"Not found" };

  const song = rows[0];
  const content = await blobs.get(song.blobKey).text();

  return {
    statusCode:200,
    body:JSON.stringify({ meta:song, content })
  };
};
