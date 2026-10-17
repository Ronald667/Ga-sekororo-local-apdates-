tsx
"use client"
import { useState, useEffect } from "react"
import { createClient } from "@supabase/supabase-js"

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export default function Home() {
  const [stories, setStories] = useState<any[]>([])
  useEffect(() => {
    supabase.from("stories").select("*").eq("status","approved").order("created_at",{ascending:false}).then(({data})=>{ if(data) setStories(data) })
  }, [])
  return (
    <div style={{padding:20, fontFamily:'sans-serif'}}>
      <h1>Ga-Sekororo Local Updates</h1>
      <p>Community news from Limpopo</p>
      <hr/>
      {stories.map(s=>(
        <div key={s.id} style={{border:'1px solid #ddd', padding:15, marginBottom:15, borderRadius:10}}>
          <h3>{s.title}</h3>
          <small>{s.category} | {new Date(s.created_at).toLocaleDateString()}</small>
          <p>{s.body?.slice(0,200)}...</p>
        </div>
      ))}
    </div>
  )
  }
