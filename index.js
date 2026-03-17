import { useState } from "react";
import Head from "next/head";

const PROTEINS = ["🐟 Laks","🍗 Kylling","🥩 Biff","🦐 Reker","🐷 Svin","🫘 Tofu","🦑 Blekksprut","🐑 Lam"];
const KITCHENS = [
  { id:"norsk", label:"🇳🇴 Norsk" },
  { id:"asiatisk", label:"🥢 Asiatisk" },
  { id:"italiensk", label:"🍝 Italiensk" },
  { id:"meksikansk", label:"🌮 Meksikansk" },
  { id:"fransk", label:"🥖 Fransk" },
  { id:"midtøsten", label:"🧆 Midtøsten" },
];
const DIETS = [
  { id:"glutenfri", label:"🌾 Glutenfri" },
  { id:"laktosefri", label:"🥛 Laktosefri" },
  { id:"vegetarisk", label:"🥦 Vegetarisk" },
  { id:"vegansk", label:"🌱 Vegansk" },
  { id:"lavkarbo", label:"📉 Lavkarbo" },
  { id:"noettfri", label:"🚫 Nøttefri" },
];

function Section({ label, children }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <p style={{ color:"var(--muted)", fontSize:11, letterSpacing:3, margin:"0 0 10px" }}>{label}</p>
      {children}
    </div>
  );
}

function RecipeCard({ recipe, onSave, savedMsg, onNew }) {
  return (
    <div className="recipe-card" style={{ background:"var(--card)", border:"1px solid var(--border)", borderRadius:16, overflow:"hidden" }}>
      <div style={{ background:"linear-gradient(135deg,rgba(212,168,67,0.08),rgba(122,158,114,0.08))", padding:"32px 28px", borderBottom:"1px solid var(--border)", textAlign:"center" }}>
        <div style={{ fontSize:52, marginBottom:10 }}>{recipe.emoji}</div>
        <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(20px,4vw,30px)", color:"var(--gold)", fontWeight:400, margin:"0 0 10px" }}>{recipe.tittel}</h2>
        <p style={{ color:"#bdc9b4", fontSize:14, lineHeight:1.7, margin:"0 0 20px", maxWidth:480, marginLeft:"auto", marginRight:"auto" }}>{recipe.beskrivelse}</p>
        <div style={{ display:"flex", justifyContent:"center", gap:10, flexWrap:"wrap", marginBottom: recipe.allergener?.length ? 16 : 0 }}>
          {[`⏱ ${recipe.tid}`,`👥 ${recipe.porsjoner}`,`📊 ${recipe.vanskelighetsgrad}`,`🌍 ${recipe.kjokken}`].map(m=>(
            <span key={m} style={{ background:"rgba(255,255,255,0.05)", border:"1px solid var(--border)", borderRadius:20, padding:"5px 14px", fontSize:12, color:"#c8b87a" }}>{m}</span>
          ))}
        </div>
        {recipe.allergener?.length > 0 && (
          <div style={{ display:"flex", justifyContent:"center", gap:6, flexWrap:"wrap", alignItems:"center" }}>
            <span style={{ fontSize:11, color:"var(--muted)", letterSpacing:2 }}>ALLERGENER:</span>
            {recipe.allergener.map(a=>(
              <span key={a} style={{ background:"rgba(200,120,60,0.12)", border:"1px solid rgba(200,120,60,0.3)", borderRadius:12, padding:"2px 10px", fontSize:11, color:"#d4956a" }}>{a}</span>
            ))}
          </div>
        )}
      </div>
      <div style={{ padding:28 }}>
        <p style={{ color:"var(--muted)", fontSize:11, letterSpacing:3, margin:"0 0 12px" }}>INGREDIENSER</p>
        <ul style={{ listStyle:"none", padding:0, margin:"0 0 28px", display:"grid", gap:8 }}>
          {recipe.ingredienser.map((ing,i)=>(
            <li key={i} style={{ display:"flex", gap:10, color:"#cdc5b0", fontSize:14, lineHeight:1.5 }}>
              <span style={{ color:"var(--gold)", flexShrink:0, marginTop:2 }}>◆</span>{ing}
            </li>
          ))}
        </ul>
        <p style={{ color:"var(--muted)", fontSize:11, letterSpacing:3, margin:"0 0 12px" }}>FREMGANGSMÅTE</p>
        <ol style={{ listStyle:"none", padding:0, margin:"0 0 28px", display:"grid", gap:14 }}>
          {recipe.fremgangsmåte.map((step,i)=>(
            <li key={i} style={{ display:"flex", gap:14, alignItems:"flex-start" }}>
              <span style={{ background:"var(--gold-dim)", border:"1px solid rgba(212,168,67,0.3)", color:"var(--gold)", borderRadius:"50%", width:28, height:28, display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, flexShrink:0 }}>{i+1}</span>
              <p style={{ color:"#cdc5b0", fontSize:14, lineHeight:1.7, margin:0 }}>{step}</p>
            </li>
          ))}
        </ol>
        {recipe.tips && (
          <div style={{ background:"var(--green-dim)", border:"1px solid rgba(122,158,114,0.25)", borderRadius:10, padding:"18px 20px", display:"flex", gap:12, marginBottom:24 }}>
            <span style={{ fontSize:20 }}>👨‍🍳</span>
            <div>
              <p style={{ color:"var(--green)", fontSize:10, letterSpacing:3, margin:"0 0 5px" }}>KOKKENS TIPS</p>
              <p style={{ color:"#b0c4a8", fontSize:13, lineHeight:1.7, margin:0 }}>{recipe.tips}</p>
            </div>
          </div>
        )}
        <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
          {onSave && (
            <button onClick={onSave} style={{ flex:1, background:savedMsg?"rgba(122,158,114,0.2)":"var(--gold-dim)", border:`1px solid ${savedMsg?"var(--green)":"var(--gold)"}`, color:savedMsg?"var(--green)":"var(--gold)", padding:13, borderRadius:8, cursor:"pointer", fontSize:13, letterSpacing:2, fontFamily:"'Lato',sans-serif", transition:"all 0.2s" }}>
              {savedMsg ? "✓ LAGRET!" : "❤️ LAGRE FAVORITT"}
            </button>
          )}
          {onNew && (
            <button onClick={onNew} style={{ flex:1, background:"transparent", border:"1px solid var(--border)", color:"var(--muted)", padding:13, borderRadius:8, cursor:"pointer", fontSize:13, letterSpacing:2, fontFamily:"'Lato',sans-serif" }}>
              ↻ NY MED {recipe._protein?.toUpperCase()}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [tab, setTab] = useState("generate");
  const [protein, setProtein] = useState("");
  const [kitchen, setKitchen] = useState(null);
  const [diets, setDiets] = useState([]);
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [savedMsg, setSavedMsg] = useState(false);
  const [viewingFav, setViewingFav] = useState(null);

  const toggleDiet = id => setDiets(d => d.includes(id) ? d.filter(x=>x!==id) : [...d,id]);

  const buildPrompt = p => {
    const kLabel = kitchen ? KITCHENS.find(k=>k.id===kitchen)?.label.replace(/^\S+ /,"") : null;
    const dLabels = diets.map(d=>DIETS.find(x=>x.id===d)?.label.replace(/^\S+ /,"")).filter(Boolean);
    let extra = "";
    if (kLabel) extra += ` Kjøkkentype: ${kLabel}.`;
    if (dLabels.length) extra += ` Kosten skal være: ${dLabels.join(", ")}.`;
    return `Lag en kreativ og detaljert oppskrift med "${p}" som hovedprotein.${extra}
Svar KUN med et JSON-objekt (ingen forklaring, ingen markdown-blokk):
{"tittel":"...","emoji":"...","kjokken":"...","tid":"...","porsjoner":"...","vanskelighetsgrad":"...","beskrivelse":"...","allergener":["..."],"ingredienser":["..."],"fremgangsmåte":["..."],"tips":"..."}`;
  };

  const generateRecipe = async (override) => {
    const p = override || protein;
    if (!p.trim()) return;
    setLoading(true); setRecipe(null); setError(null); setSavedMsg(false);
    setTab("generate"); setViewingFav(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: buildPrompt(p) })
      });
      const data = await res.json();
      setRecipe({ ...data, _protein: p });
    } catch {
      setError("Kunne ikke generere oppskrift. Prøv igjen.");
    } finally {
      setLoading(false);
    }
  };

  const saveFavorite = () => {
    if (!recipe) return;
    setFavorites(f => [{ ...recipe, _id: Date.now() }, ...f]);
    setSavedMsg(true);
    setTimeout(() => setSavedMsg(false), 2500);
  };

  return (
    <div style={{ minHeight:"100vh", background:"var(--bg)", color:"var(--text)", fontFamily:"'Lato',sans-serif" }}>
      <Head>
        <title>Kokk på havet – AI Oppskriftsgenerator</title>
        <meta name="description" content="Skriv inn et protein og få en fullstendig oppskrift på sekunder. Drevet av kunstig intelligens." />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Header */}
      <div style={{ background:"rgba(0,0,0,0.3)", borderBottom:"1px solid var(--border)", padding:"36px 24px 0", textAlign:"center" }}>
        <div style={{ fontSize:38, marginBottom:6 }}>⚓</div>
        <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(26px,5vw,44px)", fontWeight:400, color:"var(--gold)", letterSpacing:3, margin:"0 0 4px" }}>Kokk på havet</h1>
        <p style={{ color:"var(--muted)", fontSize:12, letterSpacing:3, margin:"0 0 24px" }}>KUNSTIG INTELLIGENS · UENDELIGE RETTER</p>
        <div style={{ display:"flex", justifyContent:"center", borderTop:"1px solid var(--border)" }}>
          {["generate","favorites"].map(t=>(
            <button key={t} className={`tab-btn ${tab===t?"active":""}`} onClick={()=>{setTab(t);setViewingFav(null);}}>
              {t==="generate" ? "🔥 Generer" : `❤️ Favoritter${favorites.length?` (${favorites.length})`:""}`}
            </button>
          ))}
        </div>
      </div>

      <div style={{ maxWidth:720, margin:"0 auto", padding:"32px 20px 60px" }}>

        {tab==="generate" && !viewingFav && <>
          <Section label="KJØKKENTYPE">
            <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
              {KITCHENS.map(k=>(
                <button key={k.id} className={`chip ${kitchen===k.id?"active":""}`} onClick={()=>setKitchen(kitchen===k.id?null:k.id)}>{k.label}</button>
              ))}
            </div>
          </Section>
          <Section label="KOSTHOLD & ALLERGENER">
            <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
              {DIETS.map(d=>(
                <button key={d.id} className={`chip diet-chip ${diets.includes(d.id)?"active":""}`} onClick={()=>toggleDiet(d.id)}>{d.label}</button>
              ))}
            </div>
          </Section>
          <Section label="HURTIGVALG PROTEIN">
            <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
              {PROTEINS.map(p=>{
                const clean = p.replace(/^\S+ /,"");
                return <button key={p} className="chip" onClick={()=>{setProtein(clean);generateRecipe(clean);}}>{p}</button>;
              })}
            </div>
          </Section>
          <div style={{ display:"flex", gap:10, marginBottom:32 }}>
            <input
              value={protein}
              onChange={e=>setProtein(e.target.value)}
              onKeyDown={e=>e.key==="Enter"&&generateRecipe()}
              placeholder="Skriv et protein, f.eks. ørret, reinsdyr, tempeh..."
              style={{ flex:1, background:"rgba(255,255,255,0.05)", border:"1px solid var(--border)", borderRadius:8, padding:"14px 18px", color:"var(--text)", fontSize:15, fontFamily:"'Lato',sans-serif", transition:"border-color 0.2s" }}
            />
            <button onClick={()=>generateRecipe()} disabled={loading||!protein.trim()}
              style={{ background:loading?"rgba(212,168,67,0.2)":"var(--gold)", color:"#111", border:"none", borderRadius:8, padding:"14px 24px", fontSize:14, fontWeight:700, cursor:loading?"not-allowed":"pointer", fontFamily:"'Lato',sans-serif", letterSpacing:1, whiteSpace:"nowrap" }}>
              {loading ? "⏳ Lager..." : "GENERER"}
            </button>
          </div>
          {loading && (
            <div style={{ textAlign:"center", padding:"50px 0" }}>
              <div style={{ display:"inline-block", width:36, height:36, border:"3px solid rgba(212,168,67,0.2)", borderTopColor:"var(--gold)", borderRadius:"50%", animation:"spin 0.7s linear infinite" }} />
              <p style={{ color:"var(--muted)", marginTop:16, letterSpacing:3, fontSize:12, animation:"pulse 1.5s infinite" }}>KOKKEN TENKER...</p>
            </div>
          )}
          {error && <div style={{ background:"rgba(200,80,80,0.12)", border:"1px solid rgba(200,80,80,0.3)", borderRadius:8, padding:"14px 18px", color:"#f0a0a0", textAlign:"center" }}>{error}</div>}
          {recipe && !loading && <RecipeCard recipe={recipe} onSave={saveFavorite} savedMsg={savedMsg} onNew={()=>generateRecipe()} />}
        </>}

        {tab==="favorites" && !viewingFav && (
          favorites.length===0 ? (
            <div style={{ textAlign:"center", padding:"60px 0", color:"var(--muted)" }}>
              <div style={{ fontSize:48, marginBottom:16 }}>📋</div>
              <p style={{ letterSpacing:2, fontSize:13 }}>INGEN FAVORITTER ENNÅ</p>
              <p style={{ fontSize:14, opacity:0.7, marginBottom:16 }}>Generer en oppskrift og lagre den her</p>
              <button onClick={()=>setTab("generate")} style={{ background:"var(--gold-dim)", border:"1px solid var(--gold)", color:"var(--gold)", padding:"10px 24px", borderRadius:20, cursor:"pointer", fontFamily:"'Lato',sans-serif", fontSize:13, letterSpacing:2 }}>GÅ TIL GENERATOR</button>
            </div>
          ) : (
            <div style={{ display:"grid", gap:12 }}>
              {favorites.map(fav=>(
                <div key={fav._id} className="fav-card" onClick={()=>setViewingFav(fav)}>
                  <span style={{ fontSize:32 }}>{fav.emoji}</span>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontFamily:"'Playfair Display',serif", fontSize:17, color:"var(--gold)", marginBottom:3, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{fav.tittel}</div>
                    <div style={{ fontSize:12, color:"var(--muted)", letterSpacing:1 }}>{fav.kjokken} · {fav.tid} · {fav.vanskelighetsgrad}</div>
                  </div>
                  <button onClick={e=>{e.stopPropagation();setFavorites(f=>f.filter(r=>r._id!==fav._id));}} style={{ background:"transparent", border:"none", color:"rgba(200,80,80,0.5)", cursor:"pointer", fontSize:18, padding:"4px 8px" }}>✕</button>
                </div>
              ))}
            </div>
          )
        )}

        {viewingFav && <>
          <button onClick={()=>setViewingFav(null)} style={{ background:"transparent", border:"none", color:"var(--muted)", cursor:"pointer", fontFamily:"'Lato',sans-serif", fontSize:12, letterSpacing:3, marginBottom:20, padding:0 }}>← TILBAKE TIL FAVORITTER</button>
          <RecipeCard recipe={viewingFav} onSave={null} savedMsg={false} onNew={null} />
        </>}
      </div>
    </div>
  );
}
