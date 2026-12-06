// MOTORA starter. Add Supabase project URL and anon/public key below to enable live features.
const SUPABASE_URL ="https://kyzklfzelawvwjitcohx.supabase.co/rest/v1/";
const SUPABASE_ANON_KEY = "sb_publishable_vmUE20zg7rOAxLDtx0mVog_4wwiuXjJ";
const db = SUPABASE_URL && SUPABASE_ANON_KEY ? window.supabase.createClient(SUPABASE_URL,SUPABASE_ANON_KEY) : null;
const $ = id => document.getElementById(id);
const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
letters.forEach(letter => { const o=document.createElement("option"); o.value=letter; o.textContent=letter; $("letter").append(o); });
$("year").textContent = new Date().getFullYear();
let user=null, admin=false;
let listings=[
 {id:1,plate_letter:"B",plate_number:"44444",title:"Premium five-digit plate",price:18500,location:"Beirut",description:"Distinctive number pattern."},
 {id:2,plate_letter:"Y",plate_number:"777",title:"Triple seven plate",price:9200,location:"Mount Lebanon",description:"Three matching digits."},
 {id:3,plate_letter:"M",plate_number:"1234",title:"Sequential number plate",price:6400,location:"Keserwan",description:"Sequential number."}
];
const safe=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function render(rows=listings){$("results").innerHTML=rows.map(x=>`<article class="card"><div class="plate">${safe(x.plate_letter)} &nbsp; ${safe(x.plate_number)}</div><div class="cardbody"><b>${safe(x.title)}</b><p>${safe(x.location)} · ${safe(x.description)}</p><span class="price">$${Number(x.price).toLocaleString("en-US")}</span></div></article>`).join("");$("empty").hidden=rows.length>0}
function search(){let l=$("letter").value,n=$("number").value.trim(),min=Number($("min").value)||0,max=$("max").value===""?Infinity:Number($("max").value);render(listings.filter(x=>(!l||x.plate_letter===l)&&(!n||(n==="3 digits"?String(x.plate_number).length===3:String(x.plate_number).includes(n)))&&x.price>=min&&x.price<=max))}
$("search").onclick=search;
document.querySelectorAll("[data-pattern]").forEach(b=>b.onclick=()=>{$("number").value=b.dataset.pattern;search()});
function modal(id,show=true){$(id).hidden=!show}
document.querySelectorAll(".close").forEach(b=>b.onclick=()=>document.querySelectorAll(".modal").forEach(m=>m.hidden=true));
$("loginOpen").onclick=()=>modal("authModal");$("sellOpen").onclick=()=>modal("sellModal");$("adminOpen").onclick=()=>modal("adminModal");
$("authForm").onsubmit=async e=>{e.preventDefault();if(!db){$("authMsg").textContent="Connect Supabase first. See README.md.";return}let {data,error}=await db.auth.signInWithPassword({email:$("email").value,password:$("password").value});$("authMsg").textContent=error?.message||"Signed in.";user=data?.user};
$("signup").onclick=async()=>{if(!db){$("authMsg").textContent="Connect Supabase first. See README.md.";return}let {error}=await db.auth.signUp({email:$("email").value,password:$("password").value});$("authMsg").textContent=error?.message||"Check your email to confirm your account."};
$("listingForm").onsubmit=async e=>{e.preventDefault();if(!db){$("listingMsg").textContent="Connect Supabase and sign in to submit listings.";return}let {data:{user:u}}=await db.auth.getUser();if(!u){$("listingMsg").textContent="Please sign in first.";return}let row={user_id:u.id,kind:$("kind").value,title:$("title").value,plate_letter:$("pLetter").value.toUpperCase(),plate_number:$("pNumber").value,price:Number($("price").value),location:$("location").value,description:$("description").value,seller_contact:$("contact").value,status:"pending"};let {error}=await db.from("listings").insert(row);$("listingMsg").textContent=error?.message||"Submitted for admin review.";if(!error)e.target.reset()};
$("adminForm").onsubmit=async e=>{e.preventDefault();if(!db){$("adminMsg").textContent="Connect Supabase first. Admin access is not simulated.";return}let {data,error}=await db.auth.signInWithPassword({email:$("adminEmail").value,password:$("adminPassword").value});if(error){$("adminMsg").textContent=error.message;return}let {data:p}=await db.from("profiles").select("role").eq("id",data.user.id).maybeSingle();if(p?.role!=="admin"){await db.auth.signOut();$("adminMsg").textContent="This account is not an administrator.";return}user=data.user;admin=true;$("adminArea").hidden=false;$("adminForm").hidden=true};
$("logout").onclick=async()=>{await db?.auth.signOut();admin=false;user=null;$("adminArea").hidden=true;$("adminForm").hidden=false};
$("recordForm").onsubmit=async e=>{e.preventDefault();if(!db||!admin){$("adminMsg").textContent="Admin sign-in required.";return}let row={plate_letter:$("rLetter").value.toUpperCase(),plate_number:$("rNumber").value,vehicle:$("rVehicle").value,owner_name:$("rOwner").value,phone:$("rPhone").value,chassis_vin:$("rVin").value,notes:$("rNotes").value,created_by:user.id};let {error}=await db.from("private_plate_records").insert(row);$("adminMsg").textContent=error?.message||"Private record saved.";if(!error)e.target.reset()};
$("privateSearch").onclick=async()=>{if(!db||!admin){$("privateResults").textContent="Admin sign-in required.";return}let q=db.from("private_plate_records").select("*").limit(50);if($("sLetter").value)q=q.eq("plate_letter",$("sLetter").value.toUpperCase());if($("sNumber").value)q=q.eq("plate_number",$("sNumber").value);let {data,error}=await q;if(error){$("privateResults").textContent=error.message;return}$("privateResults").innerHTML=(data||[]).map(r=>`<p class="cardbody">${safe(r.plate_letter)} ${safe(r.plate_number)}<br>Vehicle: ${safe(r.vehicle)}<br>Owner: ${safe(r.owner_name)}<br>Phone: ${safe(r.phone)}<br>VIN: ${safe(r.chassis_vin)}</p>`).join("")||"No records found."};
const words={
 ar:{plates:"اللوحات",cars:"السيارات",parts:"القطع", "Find your next":"اكتشف مشوارك القادم"},
 fr:{plates:"Plaques",cars:"Voitures",parts:"Pièces"}
};
$("language").onchange=()=>{let lang=$("language").value;document.documentElement.lang=lang;document.body.dir=lang==="ar"?"rtl":"ltr";document.querySelectorAll("nav a").forEach(a=>{let k=a.getAttribute("href").slice(1);a.textContent=words[lang]?.[k]||({plates:"Plates",cars:"Cars",parts:"Parts"}[k])})};
render();
if(db){db.from("listings").select("*").eq("status","published").then(({data})=>{if(data){listings=data.filter(x=>x.kind==="plate");render()}})}
