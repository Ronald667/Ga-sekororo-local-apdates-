tsx
"use client"
import { useState } from "react"
import { createClient } from "@supabase/supabase-js"
const supabase = createClient("https://fmsnansclqsrupufalhz.supabase.co","YOUR_ANON_KEY")
export default function Admin(){
const [title,setTitle]=useState("")
const [cat,setCat]=useState("News")
const [body,setBody]=useState("")
const [file,setFile]=useState<any>(null)
async function publish(){
let url=""
if(file){
const name=Date.now()+"-"+file.name
await supabase.storage.from("news-images").upload(name,file)
url=supabase.storage.from("news-images").getPublicUrl(name).data.publicUrl
}
await supabase.from("news").insert([{title,category:cat,body,image_url:url}])
alert("Published!")
}
return(
<div style={{padding:20,background:"#111",color:"#fff",minHeight:"100vh"}}>
<h2>Admin</h2>
<input style={{width:"100%",padding:10,margin:5}} placeholder="Title" onChange={e=>setTitle(e.target.value)}/>
<select style={{width:"100%",padding:10,margin:5}} onChange={e=>setCat(e.target.value)}>
<option>News</option><option>Entertainment</option><option>Drama</option><option>Sport</option>
</select>
<input type="file" onChange={e=>setFile(e.target.files?.[0])}/>
<textarea style={{width:"100%",padding:10,margin:5,height:120}} placeholder="Story" onChange={e=>setBody(e.target.value)}></textarea>
<button style={{width:"100%",padding:12,background:"#22c55e"}} onClick={publish}>Publish</button>
</div>
)
}
