// Configuración personalizable
const STORE = {
  nombre: "Cocina Económica",
  whatsapp: "5215555555555", // incluye código de país. México: 52 + número (agrega 1 si es WhatsApp link internacional)
  costoEnvio: 0, // puedes cambiar a 20, 30, etc.
  horario: "9:00–16:00",
  direccion: "Tu dirección aquí",
};

// Menú de ejemplo
const MENU = [
  {id:1, nombre:"Comida corrida", desc:"Sopa + guiso + arroz + agua", precio:75, categoria:"Comida corrida", popular:true},
  {id:2, nombre:"Milanesa de pollo", desc:"Con ensalada y arroz", precio:80, categoria:"Guisos", popular:true},
  {id:3, nombre:"Enchiladas verdes", desc:"Con queso y crema (4 pzs)", precio:85, categoria:"Guisos"},
  {id:4, nombre:"Tacos dorados", desc:"Papa o pollo (5 pzs)", precio:60, categoria:"Antojitos"},
  {id:5, nombre:"Agua de jamaica 1L", desc:"Hecha en casa", precio:25, categoria:"Bebidas"},
  {id:6, nombre:"Flan casero", desc:"Rebanada", precio:25, categoria:"Postres"},
];

// Estado
let carrito = JSON.parse(localStorage.getItem("carrito_v1") || "[]");

// Utilidades
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);
const money = (n) => n.toLocaleString("es-MX",{style:"currency",currency:"MXN"});

// Inicializar
document.addEventListener("DOMContentLoaded", () => {
  $("#year").textContent = new Date().getFullYear();
  $("#brandName").textContent = STORE.nombre;
  $("#footerBrand").textContent = STORE.nombre;
  $("#goToCart").addEventListener("click", (e)=>{e.preventDefault(); openTab("carrito");});

  // Tabs
  $$(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => openTab(btn.dataset.target));
  });
  $$("a.btn.primary, a.btn.primary-outline, .actions a.btn").forEach(a => {
    a.addEventListener("click", (e)=>{
      const target = e.currentTarget.dataset.target;
      if(target){ e.preventDefault(); openTab(target); }
    });
  });

  // Filtros
  const categories = ["todas", ...new Set(MENU.map(x=>x.categoria))];
  const catSelect = $("#categorySelect");
  categories.forEach(c=>{
    const opt = document.createElement("option");
    opt.value = c; opt.textContent = c;
    catSelect.appendChild(opt);
  });
  $("#searchInput").addEventListener("input", renderMenu);
  $("#categorySelect").addEventListener("change", renderMenu);
  $("#sortSelect").addEventListener("change", renderMenu);

  // Carrito
  $("#emptyCart").addEventListener("click", ()=>{
    carrito = [];
    persist();
    renderCart();
  });

  // Pedido (WhatsApp)
  $("#orderForm").addEventListener("submit", (e)=>{
    e.preventDefault();
    if(carrito.length===0){ alert("Tu carrito está vacío."); return; }
    const data = Object.fromEntries(new FormData(e.target).entries());
    const resumen = carrito.map(i=>`• ${i.nombre} x${i.cantidad} — ${money(i.precio*i.cantidad)}`).join("%0A");
    const subtotal = carrito.reduce((a,b)=>a+b.precio*b.cantidad,0);
    const total = subtotal + STORE.costoEnvio;
    const texto = `Hola, quiero hacer este pedido:%0A%0A${resumen}%0A%0ASubtotal: ${money(subtotal)}%0AEnvío: ${money(STORE.costoEnvio)}%0ATotal: ${money(total)}%0A%0ADatos:%0ANombre: ${data.nombre}%0ATeléfono: ${data.telefono}%0ADirección: ${data.direccion}%0APago: ${data.pago}%0ANotas: ${data.notas||"-"}`;
    const url = `https://wa.me/${STORE.whatsapp}?text=${texto}`;
    window.open(url, "_blank");
  });

  $("#saveDraft").addEventListener("click", (e)=>{
    e.preventDefault();
    localStorage.setItem("pedido_borrador", JSON.stringify(Object.fromEntries(new FormData($("#orderForm")).entries())));
    alert("Borrador guardado.");
  });

  renderMenu();
  renderCart();
});

function openTab(id){
  $$(".tab").forEach(t=>t.classList.remove("active"));
  $$(".tab-btn").forEach(b=>b.classList.remove("active"));
  $("#"+id).classList.add("active");
  $$(`.tab-btn[data-target='${id}']`).forEach(b=>b.classList.add("active"));
  if(id==="carrito") window.scrollTo({top:0,behavior:"smooth"});
}

function renderMenu(){
  const q = $("#searchInput").value.toLowerCase().trim();
  const cat = $("#categorySelect").value;
  const sort = $("#sortSelect").value;

  let list = MENU
    .filter(x => (cat==="todas" || x.categoria===cat))
    .filter(x => x.nombre.toLowerCase().includes(q) || x.desc.toLowerCase().includes(q));

  if(sort==="popular"){ list = list.sort((a,b)=>(b.popular?1:0)-(a.popular?1:0)); }
  if(sort==="precio_asc"){ list = list.sort((a,b)=>a.precio-b.precio); }
  if(sort==="precio_desc"){ list = list.sort((a,b)=>b.precio-a.precio); }

  const grid = $("#menuGrid");
  grid.innerHTML = "";
  list.forEach(item=>{
    const card = document.createElement("div");
    card.className = "card item";
    card.innerHTML = `
      <div>
        <div class="title">${item.nombre}</div>
        <div class="chip">${item.categoria}</div>
        <p class="muted">${item.desc}</p>
      </div>
      <div class="row" style="display:flex; align-items:center; justify-content:space-between;">
        <span class="price">${money(item.precio)}</span>
        <div class="controls">
          <button aria-label="decrementar" data-id="${item.id}" class="dec">-</button>
          <span class="qty" id="qty-${item.id}">${getQty(item.id)}</span>
          <button aria-label="incrementar" data-id="${item.id}" class="inc">+</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  grid.addEventListener("click", (e)=>{
    if(e.target.classList.contains("inc")){
      const id = +e.target.dataset.id;
      addToCart(id, 1);
    }
    if(e.target.classList.contains("dec")){
      const id = +e.target.dataset.id;
      addToCart(id, -1);
    }
  }, {once:true});
}

function getQty(id){
  const found = carrito.find(i=>i.id===id);
  return found ? found.cantidad : 0;
}

function addToCart(id, delta){
  const item = MENU.find(x=>x.id===id);
  let c = carrito.find(i=>i.id===id);
  if(!c){ if(delta>0){ c = {...item, cantidad: delta}; carrito.push(c); } }
  else { c.cantidad += delta; if(c.cantidad<=0){ carrito = carrito.filter(i=>i.id!==id); } }
  persist();
  // Actualizar qty en grid si existe
  const qEl = document.getElementById(`qty-${id}`);
  if(qEl) qEl.textContent = getQty(id);
  renderCart();
}

function persist(){
  localStorage.setItem("carrito_v1", JSON.stringify(carrito));
}

function renderCart(){
  const list = $("#cartList");
  const empty = $("#cartEmpty");
  list.innerHTML = "";
  if(carrito.length===0){
    empty.style.display = "block";
    $("#cartTotals").style.display = "none";
  } else {
    empty.style.display = "none";
    $("#cartTotals").style.display = "block";
    carrito.forEach(i=>{
      const row = document.createElement("div");
      row.className = "card cart-row";
      row.innerHTML = `
        <div><strong>${i.nombre}</strong><div class="muted small">${i.desc||""}</div></div>
        <div>${money(i.precio)}</div>
        <div class="controls">
          <button class="dec" data-id="${i.id}">-</button>
          <span>${i.cantidad}</span>
          <button class="inc" data-id="${i.id}">+</button>
        </div>
        <div><strong>${money(i.precio*i.cantidad)}</strong></div>
      `;
      list.appendChild(row);
    });
    list.addEventListener("click", (e)=>{
      if(e.target.classList.contains("inc")) addToCart(+e.target.dataset.id, 1);
      if(e.target.classList.contains("dec")) addToCart(+e.target.dataset.id, -1);
    }, {once:true});
  }

  const subtotal = carrito.reduce((a,b)=>a+b.precio*b.cantidad,0);
  const total = subtotal + STORE.costoEnvio;
  $("#subtotal").textContent = money(subtotal);
  $("#envio").textContent = money(STORE.costoEnvio);
  $("#total").textContent = money(total);
  $("#heroTotal").textContent = money(total);
  $("#cartCount").textContent = carrito.reduce((a,b)=>a+b.cantidad,0);
}
