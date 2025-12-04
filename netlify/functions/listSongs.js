import { createClient } from "@netlify/db";

export const handler = async ()=>{
  const db = createClient();
  const rows = await db.exec("SELECT * FROM songs ORDER BY createdAt DESC");
  return { statusCode:200, body:JSON.stringify(rows) };
};
