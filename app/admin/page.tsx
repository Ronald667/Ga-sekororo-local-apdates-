tsx
"use client"
import { useState } from "react"
import { createClient } from "@supabase/supabase-js"

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export default function Admin(){
  const [t,setT]=useState("")
  const [c,setC]=useState("News")
  const [b,setB]=useState("")
  const [f,setF]=useState<any>(null)
  const [loading,setLoading]=useState(false)

  async function pub(){
    setLoading(true)
    let u=""
    if(f){
      const n=Date.now()+"-"+f.name
      await supabase.storage.from("news-images").upload(n,f)
      u=supabase.storage.from("news-images").getPublicUrl(n).data.publicUrl
    }
    const {error} = await supabase.from("news").insert([{title:t,category:c,body:b,image_url:u}])
    setLoading(false)
    if(error) alert(error.message)
    else alert("Published!")
  }

  return(
    <div style={{padding:20,background:"#111",color:"#fff",minHeight:"100vh"}}>
      <h2>Ga-Sekororo Admin</h2>
      <input style={{width:"100%",padding:12,margin:"8px 0",color:"#000"}} placeholder="Title" onChange={e=>setT(e.target.value)}/>
      <select style={{width:"100%",padding:12,margin:"8px 0",color:"#000"}} onChange={e=>setC(e.target.value)}>
        <option>News</option><option>Sport</option><option>Drama</option><option>Community</option>
      </select>
      <input type="file" style={{margin:"8px 0"}} onChange={e=>setF(e.target.files?.[0])}/>
      <textarea style={{width:"100%",padding:12,margin:"8px 0",height:150,color:"#000"}} placeholder="Story..." onChange={e=>setB(e.target.value)}></textarea>
      <button style={{width:"100%",padding:14,background:"#22c55e",fontWeight:"bold"}} onClick={pub}>{loading?"Publishing...":"Publish"}</button>
    </div>
  )
    }
