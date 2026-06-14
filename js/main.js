/* Event Hive - Shared JS */

// ===== Shared Data =====
const EVENTS = [
  {id:1,title:"Atif Aslam Live Concert",cat:"Music",city:"Lahore",date:"2025-08-15",time:"7:00 PM",price:999,img:"https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=800",desc:"An unforgettable evening with the legendary Atif Aslam performing his greatest hits live.",featured:true},
  {id:2,title:"PSL 2025: MI vs CSK",cat:"Sports",city:"Karachi",date:"2025-06-22",time:"7:30 PM",price:1999,img:"https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800",desc:"The biggest rivalry in PSL history returns to Gaddafi Stadium.",featured:true},
  {id:3,title:"Tech Summit 2025",cat:"Tech",city:"Islamabad",date:"2025-09-10",time:"9:00 AM",price:499,img:"https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800",desc:"Connect with Pakistan's top tech leaders and innovators.",featured:true},
  {id:4,title:"Stand-up Comedy Night",cat:"Comedy",city:"Karachi",date:"2025-07-05",time:"8:30 PM",price:399,img:"https://images.unsplash.com/photo-1527224857830-43a7acc85260?w=800",desc:"Laugh out loud with Pakistan's top stand-up comedians.",featured:true},
  {id:5,title:"Food Festival 2025",cat:"Food",city:"Faisalabad",date:"2025-08-02",time:"11:00 AM",price:199,img:"https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800",desc:"Taste cuisines from across Pakistan in one place.",featured:true},
  {id:6,title:"Modern Art Exhibition",cat:"Art",city:"Peshawar",date:"2025-09-20",time:"10:00 AM",price:299,img:"https://images.unsplash.com/photo-1531913764164-f85c52e6e654?w=800",desc:"Explore stunning artworks from contemporary Pakistann artists.",featured:true},
  {id:7,title:"Sunburn Music Festival",cat:"Music",city:"Multan",date:"2025-12-28",time:"4:00 PM",price:799,img:"https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800",desc:"Pakistan's biggest electronic dance music festival."},
  {id:8,title:"Startup Conference 2025",cat:"Tech",city:"Rawalpindi",date:"2025-10-15",time:"9:30 AM",price:1299,img:"https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800",desc:"Meet investors, founders, and game-changing startups."},
  {id:9,title:"Drama Night: Hamlet",cat:"Theatre",city:"Lahore",date:"2025-07-18",time:"7:00 PM",price:249,img:"https://images.unsplash.com/photo-1503095396549-807759245b35?w=800",desc:"Shakespeare's masterpiece performed live on stage."},
  {id:10,title:"Jazz Night at Blue Note",cat:"Music",city:"Islamabad",date:"2025-08-25",time:"9:00 PM",price:599,img:"https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=800",desc:"An intimate evening of soulful jazz music."},
  {id:11,title:"Karachi Marathon 2025",cat:"Sports",city:"Faisalabad",date:"2025-11-09",time:"5:30 AM",price:499,img:"https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?w=800",desc:"Run for a cause in Pakistan's biggest marathon event."},
  {id:12,title:"Digital Marketing Workshop",cat:"Workshop",city:"Online",date:"2025-07-22",time:"6:00 PM",price:199,img:"https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800",desc:"Master SEO, social media, and growth marketing."}
];

const TESTIMONIALS=[
  {name:"Ahmed Khan",city:"Karachi",rating:5,text:"Event Hive made booking PSL tickets so easy! Best platform in Pakistan."},
  {name:"Ayesha Malik",city:"Lahore",rating:5,text:"Loved the seamless experience. Got premium seats at a great price."},
  {name:"Bilal Ahmed",city:"Islamabad",rating:4.9,text:"Fast booking, instant confirmation. Highly recommended for music lovers."},
  {name:"Sana Javed",city:"Faisalabad",rating:5,text:"Amazing variety of events. Found something for the entire family."},
  {name:"Ali Hassan",city:"Peshawar",rating:4.8,text:"Customer support is top-notch. Helped me with a refund quickly."},
  {name:"Fatima Noor",city:"Multan",rating:5,text:"The app interface is so smooth. Booking concerts has never been easier!"},
  {name:"Omar Farooq",city:"Rawalpindi",rating:4.9,text:"Great deals and discounts. Saved a lot on my tech conference tickets."},
  {name:"Zara Sheikh",city:"Karachi",rating:5,text:"Highly trustworthy platform. I've booked over 20 events this year!"}
];

const BLOGS=[
  {id:1,title:"Top 10 Events to Attend in 2025",tag:"Trending",img:"https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800",date:"May 15, 2025",author:"Hina Tariq",excerpt:"Discover the most anticipated events of 2025 that you absolutely shouldn't miss."},
  {id:2,title:"How to Plan the Perfect Corporate Event",tag:"Tips",img:"https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800",date:"May 12, 2025",author:"Usman Ali",excerpt:"A complete guide to organizing a corporate event that everyone will remember."},
  {id:3,title:"The Rise of Virtual Events in Pakistan",tag:"Industry",img:"https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=800",date:"May 8, 2025",author:"Maria Khan",excerpt:"How virtual and hybrid events are transforming the entertainment landscape."},
  {id:4,title:"Tips for First-Time Event Attendees",tag:"Guide",img:"https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800",date:"May 5, 2025",author:"Fahad Rehman",excerpt:"Everything you need to know before attending your first big event."},
  {id:5,title:"Best Music Concerts in Pakistan 2025",tag:"Music",img:"https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=800",date:"April 28, 2025",author:"Sadia Hussain",excerpt:"From classical to EDM, here are the concerts setting Pakistan on fire this year."},
  {id:6,title:"Why You Should Attend Tech Conferences",tag:"Tech",img:"https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800",date:"April 22, 2025",author:"Imran Shah",excerpt:"Networking, learning, and career growth – the value of tech conferences."},
  {id:7,title:"Food Festivals You Can't Miss",tag:"Food",img:"https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800",date:"April 18, 2025",author:"Nadia Ali",excerpt:"A foodie's bucket list of Pakistan's top food festivals in 2025."},
  {id:8,title:"How to Get Cheap Event Tickets",tag:"Money",img:"https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800",date:"April 10, 2025",author:"Hassan Raza",excerpt:"Smart strategies to score deals on your favorite event tickets."}
];

const FAQS=[
  {q:"What is Event Hive?",a:"Event Hive is Pakistan's leading event ticketing platform, offering tickets to concerts, sports, theatre, and more across the country.",cat:"General"},
  {q:"How do I book tickets?",a:"Simply browse events, select your seats, fill in your details, and complete payment. You'll get your tickets via email instantly.",cat:"Booking"},
  {q:"Can I get a refund?",a:"Refunds are available up to 48 hours before the event, subject to the event organizer's policy. Visit our refunds page for details.",cat:"Refunds"},
  {q:"How do I create an event?",a:"Register as an organizer, click 'Create Event', fill in event details, set ticket pricing, and publish. It's that simple!",cat:"Events"},
  {q:"What payment methods are accepted?",a:"We accept all major credit/debit cards, JazzCash, EasyPaisa, bank transfer, and all major debit/credit cards.",cat:"Payments"},
  {q:"Is my payment information safe?",a:"Yes! We use bank-grade encryption and PCI-DSS compliant payment gateways. Your data is never stored on our servers.",cat:"Payments"},
  {q:"How do I contact customer support?",a:"Reach us 24/7 via the contact form, email at support@eventhive.com, or call +92 42-111-456-789.",cat:"Account"},
  {q:"Are there any hidden charges?",a:"No hidden charges! All applicable taxes and convenience fees are clearly shown before payment confirmation.",cat:"Payments"}
];

const CATEGORIES=[
  {name:"Music",icon:"🎵",count:"120+ Events"},
  {name:"Sports",icon:"⚽",count:"85+ Events"},
  {name:"Tech",icon:"💻",count:"45+ Events"},
  {name:"Comedy",icon:"🎭",count:"60+ Events"},
  {name:"Food",icon:"🍽️",count:"30+ Events"},
  {name:"Art",icon:"🎨",count:"40+ Events"}
];

// ===== Helpers =====
const $=(s,c=document)=>c.querySelector(s);
const $$=(s,c=document)=>[...c.querySelectorAll(s)];
const toast=(m)=>{let t=$(".toast");if(!t){t=document.createElement("div");t.className="toast";document.body.appendChild(t)}t.textContent=m;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2600)};
const stars=(r)=>{const f=Math.floor(r),h=r%1>=.5;return "★".repeat(f)+(h?"½":"")+"☆".repeat(5-f-(h?1:0))};
const fmtDate=(d)=>new Date(d).toLocaleDateString("en-PK",{day:"numeric",month:"short",year:"numeric"});
const getFavs=()=>JSON.parse(localStorage.getItem("eh_favs")||"[]");
const setFavs=(f)=>localStorage.setItem("eh_favs",JSON.stringify(f));

function eventCard(e){
  const isFav=getFavs().includes(e.id);
  return `<article class="event-card" data-cat="${e.cat}" data-price="${e.price}" data-city="${e.city}">
    <div class="img" style="background-image:url('${e.img}')">
      <span class="badge">${e.cat}</span>
      <button class="fav ${isFav?'active':''}" data-id="${e.id}" aria-label="Favourite">♥</button>
    </div>
    <div class="body">
      <h3>${e.title}</h3>
      <div class="meta">📅 ${fmtDate(e.date)} · ${e.time}</div>
      <div class="meta">📍 ${e.city}</div>
      <div class="foot">
        <span class="price">₹${e.price}</span>
        <a class="book" href="event-detail.html?id=${e.id}">Book Now</a>
      </div>
    </div>
  </article>`;
}

function blogCard(b){
  return `<article class="blog-card">
    <a href="blog-detail.html?id=${b.id}" class="img" style="background-image:url('${b.img}')"></a>
    <div class="body">
      <span class="tag">${b.tag}</span>
      <h3><a href="blog-detail.html?id=${b.id}">${b.title}</a></h3>
      <p>${b.excerpt}</p>
      <div class="meta"><span>👤 ${b.author}</span><span>📅 ${b.date}</span></div>
    </div>
  </article>`;
}

function testimonialCard(t){
  return `<div class="testimonial">
    <div class="stars">${stars(t.rating)} <span style="color:rgba(255,255,255,.6);font-size:.85rem">${t.rating}</span></div>
    <p>"${t.text}"</p>
    <div class="user">
      <div class="avatar">${t.name.charAt(0)}</div>
      <div><h5>${t.name}</h5><span>${t.city}</span></div>
    </div>
  </div>`;
}

// ===== Init shared UI =====
document.addEventListener("DOMContentLoaded",()=>{
  // Mark active nav
  const page=location.pathname.split("/").pop()||"index.html";
  $$(".nav-links a").forEach(a=>{if(a.getAttribute("href")===page)a.classList.add("active")});

  // Navbar scroll
  const nav=$(".navbar");
  if(nav){window.addEventListener("scroll",()=>nav.classList.toggle("scrolled",window.scrollY>30))}

  // Mobile menu
  const mt=$(".menu-toggle"),nl=$(".nav-links");
  if(mt&&nl){mt.addEventListener("click",()=>nl.classList.toggle("open"))}

  // Smooth scroll for in-page anchors
  $$('a[href^="#"]').forEach(a=>a.addEventListener("click",e=>{
    const t=$(a.getAttribute("href"));if(t){e.preventDefault();t.scrollIntoView({behavior:"smooth"})}
  }));

  // Reveal on scroll
  const io=new IntersectionObserver(es=>es.forEach(en=>en.isIntersecting&&en.target.classList.add("in")),{threshold:.1});
  $$(".reveal").forEach(el=>io.observe(el));

  // Favorites delegation
  document.addEventListener("click",e=>{
    const b=e.target.closest(".fav");if(!b)return;
    e.preventDefault();const id=+b.dataset.id;let f=getFavs();
    if(f.includes(id)){f=f.filter(x=>x!==id);b.classList.remove("active");toast("Removed from favorites")}
    else{f.push(id);b.classList.add("active");toast("Added to favorites ♥")}
    setFavs(f);
  });

  // Render page-specific
  renderHomepage();renderEventsPage();renderEventDetail();renderBlogList();renderBlogDetail();renderFAQ();initContact();initAbout();
});

// ===== HOMEPAGE =====
function renderHomepage(){
  const cats=$("#cats-grid");if(cats)cats.innerHTML=CATEGORIES.map(c=>`<div class="cat-card reveal"><div class="icon">${c.icon}</div><h4>${c.name}</h4><span>${c.count}</span></div>`).join("");
  const feat=$("#featured-events");if(feat)feat.innerHTML=EVENTS.filter(e=>e.featured).slice(0,6).map(eventCard).join("");
  const tt=$("#test-track");if(tt){
    tt.innerHTML=TESTIMONIALS.map(testimonialCard).join("");
    const dots=$("#test-dots");if(dots){
      const total=Math.ceil(TESTIMONIALS.length/3);
      dots.innerHTML=Array.from({length:total},(_,i)=>`<button class="${i===0?'active':''}" data-i="${i}"></button>`).join("");
      let cur=0;const card=tt.querySelector(".testimonial");
      const go=(i)=>{cur=i;const w=(card?.offsetWidth||320)+24;tt.scrollTo({left:i*w*3,behavior:"smooth"});$$(".carousel-dots button").forEach((d,j)=>d.classList.toggle("active",j===i))};
      dots.addEventListener("click",e=>{if(e.target.dataset.i!==undefined)go(+e.target.dataset.i)});
      setInterval(()=>go((cur+1)%total),5000);
    }
  }
  const fqp=$("#faq-preview");if(fqp)fqp.innerHTML=FAQS.slice(0,3).map(faqItem).join("");
  const bp=$("#blog-preview");if(bp)bp.innerHTML=BLOGS.slice(0,3).map(blogCard).join("");
  initFAQ();initNewsletter();initHeroSearch();
}

function initHeroSearch(){
  const f=$("#hero-search");if(!f)return;
  f.addEventListener("submit",e=>{e.preventDefault();const q=$("#hero-q").value.trim();location.href="events.html"+(q?`?q=${encodeURIComponent(q)}`:"")});
}

function initNewsletter(){
  const f=$("#newsletter-form");if(!f)return;
  f.addEventListener("submit",e=>{e.preventDefault();const i=f.querySelector("input");if(!/^\S+@\S+\.\S+$/.test(i.value)){toast("Enter a valid email");return}toast("Subscribed! 🎉");i.value=""});
}

// ===== EVENTS PAGE =====
function renderEventsPage(){
  const grid=$("#events-grid");if(!grid)return;
  const params=new URLSearchParams(location.search);
  const state={q:params.get("q")||"",cats:new Set(),cities:new Set(),max:5000,sort:"date",view:"grid"};
  const search=$("#events-search");if(search&&state.q)search.value=state.q;

  const render=()=>{
    let list=EVENTS.filter(e=>{
      if(state.q&&!`${e.title} ${e.city} ${e.cat}`.toLowerCase().includes(state.q.toLowerCase()))return false;
      if(state.cats.size&&!state.cats.has(e.cat))return false;
      if(state.cities.size&&!state.cities.has(e.city))return false;
      if(e.price>state.max)return false;
      return true;
    });
    if(state.sort==="price-low")list.sort((a,b)=>a.price-b.price);
    else if(state.sort==="price-high")list.sort((a,b)=>b.price-a.price);
    else if(state.sort==="name")list.sort((a,b)=>a.title.localeCompare(b.title));
    else list.sort((a,b)=>new Date(a.date)-new Date(b.date));
    grid.className="grid grid-3 events-grid"+(state.view==="list"?" list-view":"");
    if(state.view==="list")grid.className="grid events-grid list-view";
    grid.innerHTML=list.length?list.map(eventCard).join(""):'<p style="grid-column:1/-1;text-align:center;padding:40px;color:#64748B">No events found.</p>';
    $("#result-count")&&($("#result-count").textContent=`${list.length} events found`);
  };

  search?.addEventListener("input",e=>{state.q=e.target.value;render()});
  $$(".filter-cat").forEach(cb=>cb.addEventListener("change",e=>{e.target.checked?state.cats.add(e.target.value):state.cats.delete(e.target.value);render()}));
  $$(".filter-city").forEach(cb=>cb.addEventListener("change",e=>{e.target.checked?state.cities.add(e.target.value):state.cities.delete(e.target.value);render()}));
  $("#price-range")?.addEventListener("input",e=>{state.max=+e.target.value;$("#price-val").textContent=`₹${e.target.value}`;render()});
  $("#sort-select")?.addEventListener("change",e=>{state.sort=e.target.value;render()});
  $$(".view-toggle button").forEach(b=>b.addEventListener("click",()=>{$$(".view-toggle button").forEach(x=>x.classList.remove("active"));b.classList.add("active");state.view=b.dataset.view;render()}));
  render();
}

// ===== EVENT DETAIL =====
function renderEventDetail(){
  const wrap=$("#event-detail");if(!wrap)return;
  const id=+new URLSearchParams(location.search).get("id")||1;
  const e=EVENTS.find(x=>x.id===id)||EVENTS[0];
  $("#detail-hero").style.backgroundImage=`url('${e.img}')`;
  $("#detail-title").textContent=e.title;
  $("#detail-meta").innerHTML=`<span>📅 ${fmtDate(e.date)}</span><span>🕗 ${e.time}</span><span>📍 ${e.city}</span><span>🏷️ ${e.cat}</span>`;
  $("#detail-desc").innerHTML=`<p>${e.desc}</p><p>Join thousands of fans for this once-in-a-lifetime experience. Doors open one hour before showtime. Food and beverages available on-site.</p><p>This event has been carefully curated to deliver an unforgettable experience. Don't miss out!</p>`;

  // Tiers
  const tiers=[
    {name:"General",desc:"Standard seating",price:e.price},
    {name:"Silver",desc:"Better view, mid-section",price:Math.round(e.price*1.6)},
    {name:"Gold",desc:"Front rows, premium view",price:Math.round(e.price*2.4)},
    {name:"VIP",desc:"Meet & greet + premium seat",price:Math.round(e.price*4)}
  ];
  $("#tiers").innerHTML=tiers.map((t,i)=>`<div class="tier ${i===0?'active':''}" data-price="${t.price}"><div><h5>${t.name}</h5><span>${t.desc}</span></div><span class="price">₹${t.price}</span></div>`).join("");

  // Seats
  const seats=$("#seats");
  const booked=new Set([3,7,12,18,25,33,41,47,55]);
  let total=60,arr=[];
  for(let i=1;i<=total;i++)arr.push(`<button class="seat ${booked.has(i)?'booked':''}" data-n="${i}" ${booked.has(i)?'disabled':''}>${i}</button>`);
  seats.innerHTML=arr.join("");

  let selectedTier=tiers[0],selectedSeats=new Set();
  const updateTotal=()=>{
    const n=selectedSeats.size||1;
    $("#summary-tier").textContent=selectedTier.name;
    $("#summary-seats").textContent=selectedSeats.size?[...selectedSeats].join(", "):"None";
    $("#summary-qty").textContent=n;
    $("#summary-total").textContent="₹"+(selectedTier.price*n);
  };
  $$("#tiers .tier").forEach(t=>t.addEventListener("click",()=>{$$("#tiers .tier").forEach(x=>x.classList.remove("active"));t.classList.add("active");selectedTier=tiers.find(tt=>tt.price==+t.dataset.price);updateTotal()}));
  seats.addEventListener("click",ev=>{const s=ev.target.closest(".seat");if(!s||s.classList.contains("booked"))return;s.classList.toggle("selected");const n=+s.dataset.n;selectedSeats.has(n)?selectedSeats.delete(n):selectedSeats.add(n);updateTotal()});
  updateTotal();

  // Booking form
  $("#booking-form").addEventListener("submit",ev=>{
    ev.preventDefault();
    if(!validateForm(ev.target))return;
    if(!selectedSeats.size){toast("Please select at least one seat");return}
    toast(`Booking confirmed! ${selectedSeats.size} seat(s) for ₹${selectedTier.price*selectedSeats.size}`);
    ev.target.reset();selectedSeats.clear();$$(".seat.selected").forEach(s=>s.classList.remove("selected"));updateTotal();
  });

  // Related
  const rel=EVENTS.filter(x=>x.cat===e.cat&&x.id!==e.id).slice(0,3);
  $("#related-events").innerHTML=rel.length?rel.map(eventCard).join(""):EVENTS.filter(x=>x.id!==e.id).slice(0,3).map(eventCard).join("");
}

// ===== FAQ =====
function faqItem(f,i){return `<div class="faq-item" data-cat="${f.cat||'General'}"><button class="faq-q">${f.q}<span class="ico">+</span></button><div class="faq-a"><p>${f.a}</p></div></div>`}
function initFAQ(){
  document.addEventListener("click",e=>{
    const q=e.target.closest(".faq-q");if(!q)return;
    const it=q.parentElement;const wasOpen=it.classList.contains("open");
    it.parentElement.querySelectorAll(".faq-item").forEach(x=>x.classList.remove("open"));
    if(!wasOpen)it.classList.add("open");
  },{once:false});
}
function renderFAQ(){
  const list=$("#faq-list");if(!list)return;
  list.innerHTML=FAQS.map(faqItem).join("");
  const s=$("#faq-search");
  s?.addEventListener("input",e=>{const q=e.target.value.toLowerCase();$$(".faq-item",list).forEach(it=>{const txt=it.textContent.toLowerCase();it.style.display=txt.includes(q)?"":"none"})});
  initFAQ();
}

// ===== BLOG =====
function renderBlogList(){
  const grid=$("#blog-grid");if(!grid)return;
  const featured=$("#blog-featured");if(featured){
    const b=BLOGS[0];
    featured.innerHTML=`<a href="blog-detail.html?id=${b.id}" class="img" style="background-image:url('${b.img}');border-radius:24px;height:380px;display:block"></a>
    <div style="padding:30px 0"><span class="tag" style="display:inline-block;background:rgba(139,92,246,.1);color:var(--primary);padding:5px 14px;border-radius:999px;font-size:.78rem;font-weight:600;margin-bottom:14px">⭐ Featured · ${b.tag}</span>
    <h2 style="font-size:2rem;margin-bottom:14px"><a href="blog-detail.html?id=${b.id}">${b.title}</a></h2>
    <p style="color:var(--muted);margin-bottom:18px">${b.excerpt}</p>
    <div style="font-size:.9rem;color:var(--muted)">👤 ${b.author} · 📅 ${b.date}</div></div>`;
  }
  let posts=BLOGS.slice(1);
  const render=(l)=>grid.innerHTML=l.length?l.map(blogCard).join(""):'<p style="grid-column:1/-1;text-align:center;padding:40px;color:#64748B">No posts found.</p>';
  render(posts);
  $("#blog-search")?.addEventListener("input",e=>{const q=e.target.value.toLowerCase();render(posts.filter(b=>b.title.toLowerCase().includes(q)||b.excerpt.toLowerCase().includes(q)))});
  $$(".blog-cat").forEach(b=>b.addEventListener("click",()=>{$$(".blog-cat").forEach(x=>x.classList.remove("active"));b.classList.add("active");const c=b.dataset.cat;render(c==="all"?posts:posts.filter(p=>p.tag===c))}));
}

function renderBlogDetail(){
  const art=$("#article");if(!art)return;
  const id=+new URLSearchParams(location.search).get("id")||1;
  const b=BLOGS.find(x=>x.id===id)||BLOGS[0];
  $("#article-hero").style.backgroundImage=`url('${b.img}')`;
  $("#article-title").textContent=b.title;
  $("#article-meta").innerHTML=`<div class="avatar" style="width:46px;height:46px;border-radius:50%;background:var(--grad);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700">${b.author.charAt(0)}</div><div><h5 style="margin:0">${b.author}</h5><span style="color:var(--muted);font-size:.85rem">${b.date} · 5 min read</span></div>`;
  $("#article-body").innerHTML=`<p>${b.excerpt}</p>
    <p>The event industry in Pakistan is booming like never before. With more than 50,000 events organized every year across major cities, the opportunities for attendees and organizers alike are immense.</p>
    <h2>Why It Matters</h2>
    <p>Live events deliver experiences that no online platform can replicate. From the energy of a packed stadium to the intimacy of a small comedy club, each event tells its own story.</p>
    <p>At Event Hive, we connect millions of attendees with events that match their passions — concerts, sports, theater, food, and tech.</p>
    <h3>Looking Ahead</h3>
    <p>2025 promises to be the biggest year yet, with new venues, international acts, and emerging technologies enhancing the live event experience.</p>
    <p>Whether you're a first-time attendee or a seasoned event-goer, Event Hive ensures every step — from discovery to booking — is seamless.</p>`;
  $("#related-posts").innerHTML=BLOGS.filter(x=>x.id!==b.id).slice(0,3).map(blogCard).join("");
  // Comments
  const cf=$("#comment-form");
  cf?.addEventListener("submit",e=>{e.preventDefault();const n=$("#c-name").value.trim(),m=$("#c-msg").value.trim();if(!n||!m){toast("Please fill all fields");return}const list=$("#comments-list");list.insertAdjacentHTML("afterbegin",`<div class="comment"><div class="avatar">${n.charAt(0).toUpperCase()}</div><div><h5>${n}</h5><div class="when">Just now</div><p>${m}</p></div></div>`);cf.reset();toast("Comment posted!")});
  // Share
  $$(".share button").forEach(b=>b.addEventListener("click",()=>{navigator.clipboard?.writeText(location.href);toast("Link copied!")}));
}

// ===== CONTACT =====
function initContact(){
  const f=$("#contact-form");if(!f)return;
  f.addEventListener("submit",e=>{e.preventDefault();if(!validateForm(e.target))return;toast("Message sent! We'll reply within 24 hours.");e.target.reset()});
}

function validateForm(form){
  let ok=true;
  form.querySelectorAll("[required]").forEach(i=>{
    const g=i.closest(".form-group");g?.classList.remove("error");
    if(!i.value.trim()){g?.classList.add("error");ok=false}
    else if(i.type==="email"&&!/^\S+@\S+\.\S+$/.test(i.value)){g?.classList.add("error");ok=false}
  });
  if(!ok)toast("Please fix the errors");
  return ok;
}

// ===== ABOUT (counters) =====
function initAbout(){
  const counters=$$(".counter");if(!counters.length)return;
  const animate=(el)=>{const target=+el.dataset.target;let n=0;const step=target/60;const t=setInterval(()=>{n+=step;if(n>=target){n=target;clearInterval(t)}el.textContent=Math.floor(n).toLocaleString("en-PK")+(el.dataset.suffix||"")},30)};
  const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){animate(en.target);io.unobserve(en.target)}}),{threshold:.5});
  counters.forEach(c=>io.observe(c));
}