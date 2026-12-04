/* OMM CHANDI BHANDAR - behaviour for all pages: product filters, enquiry form, price estimator, small motion effects */
/* EDIT: shop WhatsApp number (country code + number, no + or spaces) */
var SHOP_WHATSAPP = "919778511220";
var IMG={
  p:["images/product-1.jpg","images/product-2.jpg","images/product-3.jpg","images/product-4.jpg","images/product-5.jpg","images/product-6.jpg","images/product-7.jpg","images/product-8.jpg","images/product-9.jpg","images/product-10.jpg","images/product-11.jpg","images/product-12.jpg"],
  neck:"images/necklace.jpg"
};
var CATS = ["All","Idols","Pooja","Utensils","Rings","Necklace sets"];
var PRODUCTS = [
  {n:"Assorted silver idols",c:"Idols",d:"A range of small silver idols, including Ganesh, Radha Krishna and Devi, for the home mandir.",t:"Home mandir",img:IMG.p[0],land:1},
  {n:"Laddu Gopal idol",c:"Idols",d:"Small silver Laddu Gopal, made for daily pooja and gifting.",t:"Daily pooja",img:IMG.p[1]},
  {n:"Plates and bowls",c:"Utensils",d:"Engraved silver plates with flower and paisley patterns, with matching beaded-rim bowls.",t:"Gifting",img:IMG.p[3],land:1},
  {n:"Radha Krishna idol",c:"Idols",d:"Radha and Krishna standing together on a round, ridged base.",t:"Wedding gift",img:IMG.p[7]},
  {n:"Embossed kalash",c:"Pooja",d:"Round silver pot with embossed deity figures and a scalloped neck.",t:"Festive",img:IMG.p[2]},
  {n:"Deity pair idol",c:"Idols",d:"Standing and seated figures together on one silver base.",t:"Home mandir",img:IMG.p[5]},
  {n:"Devi idol",c:"Idols",d:"Goddess idol on a patterned base, with detailed hand-finished work.",t:"Home mandir",img:IMG.p[6]},
  {n:"Singhasan with chhatri",c:"Pooja",d:"Silver seat for idols with a hanging umbrella and hand-painted enamel work.",t:"Pooja",img:IMG.p[4],land:1},
  {n:"Engraved pooja plate",c:"Pooja",d:"Large plate with an engraved flower design and a patterned rim.",t:"Pooja",img:IMG.p[8]},
  {n:"Gemstone rings",c:"Rings",d:"A tray of silver rings set with coloured and white stones in oval and square cuts.",t:"Daily wear",img:IMG.p[9]},
  {n:"Silver glasses",c:"Utensils",d:"Plain silver tumblers with fine ring lines near the rim.",t:"Daily use",img:IMG.p[10]},
  {n:"Plain thali, bowl and diyas",c:"Pooja",d:"Smooth silver thali and bowl, shown with tall diya stands.",t:"Pooja",img:IMG.p[11]},
  {n:"Stone-set necklace with earrings",c:"Necklace sets",d:"Long pendant necklace with matching earrings, as shown on our counter.",t:"Festive and bridal",img:IMG.neck}
];
function $(id){return document.getElementById(id);}
var reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---- Products page: category filters and product cards ---- */
var grid=$("grid"), filters=$("filters"), cat="All";
function renderFilters(){
  filters.innerHTML="";
  CATS.forEach(function(c){
    var b=document.createElement("button"); b.className="chip"; b.textContent=c; b.setAttribute("aria-pressed",c===cat);
    b.onclick=function(){cat=c;renderFilters();renderGrid();}; filters.appendChild(b);
  });
}
function renderGrid(){
  grid.innerHTML="";
  PRODUCTS.filter(function(p){return cat==="All"||p.c===cat;}).forEach(function(p,i){
    var el=document.createElement("article"); el.className="pc "+(p.land?"big":"small"); el.style.setProperty("--a",(120+i*37)+"deg");
    el.innerHTML='<div class="tile"><img loading="lazy" alt="'+p.n+'" src="'+p.img+'"></div><div class="cap"><span class="tag"></span><h3></h3><p></p><button type="button">Enquire about this</button></div>';
    el.querySelector(".tag").textContent=p.t; el.querySelector("h3").textContent=p.n; el.querySelector("p").textContent=p.d;
    el.querySelector("button").onclick=function(){
      window.location.href="contact.html?item="+encodeURIComponent(p.n)+"#enquire";
    };
    grid.appendChild(el);
  });
}
if(grid&&filters){
  renderFilters(); renderGrid();
  /* ghost word drifts slower than the page as you scroll */
  if(!reduceMotion){
    var ticking=false;
    window.addEventListener("scroll",function(){
      if(ticking)return; ticking=true;
      requestAnimationFrame(function(){
        var top=grid.getBoundingClientRect().top;
        grid.style.setProperty("--gy",Math.max(-120,Math.min(120,top*-0.14))+"px");
        ticking=false;
      });
    },{passive:true});
  }
}

/* ---- Products page: price estimator ---- */
var ew=$("ew"), er=$("er"), em=$("em");
function inr(n){return "\u20b9"+Math.round(n).toLocaleString("en-IN");}
function calc(){
  var w=parseFloat(ew.value)||0, r=parseFloat(er.value)||0, m=parseFloat(em.value)||0;
  var ok=w>0&&r>0, v=w*r, mk=v*m/100, g=(v+mk)*0.03;
  $("ov").textContent=ok?inr(v):"\u2013";
  $("om").textContent=ok?inr(mk):"\u2013";
  $("og").textContent=ok?inr(g):"\u2013";
  $("ot").textContent=ok?inr(v+mk+g):"Enter the rate";
}
if(ew&&er&&em){[ew,er,em].forEach(function(el){el.addEventListener("input",calc);}); calc();}

/* ---- Contact page: enquiry form (opens WhatsApp with the message ready) ---- */
var form=$("form"), item=$("item");
if(form&&item){
  ["General enquiry","Custom design","Repair or polishing","Purity testing","Exchange old silver"].concat(PRODUCTS.map(function(p){return p.n;}))
    .forEach(function(o){var op=document.createElement("option");op.textContent=o;item.appendChild(op);});
  var wanted=new URLSearchParams(window.location.search).get("item");
  if(wanted&&Array.prototype.some.call(item.options,function(o){return o.textContent===wanted;})) item.value=wanted;
  form.addEventListener("submit",function(e){
    e.preventDefault();
    var name=$("name").value.trim(), phone=$("phone").value.trim(), note=$("note").value.trim(), msg=$("msg");
    if(!name){msg.className="msg err";msg.textContent="Enter your name so we know who to reply to.";return;}
    if(phone.replace(/\D/g,"").length<10){msg.className="msg err";msg.textContent="Enter a phone number with at least 10 digits.";return;}
    var text="Hello, I am "+name+" ("+phone+"). I am interested in: "+item.value+"."+(note?" "+note:"");
    var a=document.createElement("a"); a.href="https://wa.me/"+SHOP_WHATSAPP+"?text="+encodeURIComponent(text);
    a.target="_blank"; a.rel="noopener"; document.body.appendChild(a); a.click(); a.remove();
    msg.className="msg"; msg.textContent="Thank you, "+name+". WhatsApp is opening with your enquiry. Press send there to finish.";
  });
}

/* ---- Home page: photo cards tilt toward the pointer ---- */
if(!reduceMotion){
  document.querySelectorAll(".pcard").forEach(function(card){
    card.addEventListener("pointermove",function(e){
      var r=card.getBoundingClientRect(), x=(e.clientX-r.left)/r.width, y=(e.clientY-r.top)/r.height;
      card.style.setProperty("--mx",(x*100)+"%");
      card.style.setProperty("--my",(y*100)+"%");
      card.style.transform="rotateY("+((x-0.5)*12)+"deg) rotateX("+((0.5-y)*12)+"deg) translateY(-6px)";
    });
    card.addEventListener("pointerleave",function(){card.style.transform="";});
  });
}
