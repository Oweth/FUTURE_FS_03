// NAV SCROLL
window.addEventListener('scroll',()=>{
  document.getElementById('navbar').classList.toggle('scrolled',scrollY>40);
});

// MENU DATA
const menuData = {
  starters:[
    {emoji:'🥗',name:'Ember Beet Salad',desc:'Wood-roasted beets, goat cheese, candied walnuts, orange vinaigrette',price:'R 120',tag:'Vegetarian'},
    {emoji:'🦐',name:'Charred Prawn Skewers',desc:'Sustainably caught prawns, salsa verde, smoked paprika aioli',price:'R 165',tag:'Gluten-Free'},
    {emoji:'🍞',name:'Sourdough & Bone Marrow',desc:'House-baked loaf, whipped bone marrow butter, fleur de sel',price:'R 95',tag:'Signature'},
  ],
  mains:[
    {emoji:'🥩',name:'Open-Fire Lamb Shoulder',desc:'18-hour wood-smoked, chimichurri, roasted root vegetables',price:'R 320',tag:'Chef\'s Pick'},
    {emoji:'🐟',name:'Line-Caught Snoek',desc:'Grilled over open flame, apricot glaze, herbed couscous',price:'R 275',tag:'Local'},
    {emoji:'🌽',name:'Corn & Ricotta Ravioli',desc:'House-made pasta, summer corn purée, crispy sage, parmesan',price:'R 210',tag:'Vegetarian'},
  ],
  desserts:[
    {emoji:'🍮',name:'Burnt Cream Brûlée',desc:'Madagascan vanilla, caramelised crust, shortbread biscuits',price:'R 95',tag:'Classic'},
    {emoji:'🍫',name:'Dark Chocolate Tart',desc:'70% Valrhona, salted caramel, candied hazelnut crumb',price:'R 110',tag:'Indulgent'},
    {emoji:'🫐',name:'Summer Berry Pavlova',desc:'Hand-whipped cream, seasonal berries, elderflower syrup',price:'R 90',tag:'Light'},
  ],
  drinks:[
    {emoji:'🍷',name:'Natural Wine Selection',desc:'Rotating biodynamic wines from SA, France & Georgia — ask your server',price:'R 75–180',tag:'Natural'},
    {emoji:'🍹',name:'Ember Negroni',desc:'Small-batch gin, house-infused Campari, sweet vermouth, smoked ice',price:'R 120',tag:'Cocktail'},
    {emoji:'☕',name:'Single-Origin Coffee',desc:'Seasonal espresso from Ethiopia or Colombia, with oat or whole milk',price:'R 45',tag:'Hot'},
  ]
};

function filterMenu(category, btn){
  document.querySelectorAll('.menu-tab').forEach(t=>t.classList.remove('active'));
  btn.classList.add('active');
  const items = menuData[category];
  document.getElementById('menu-grid').innerHTML = items.map(item=>`
    <div class="menu-card">
      <div class="menu-card-emoji">${item.emoji}</div>
      <div class="menu-card-name">${item.name} <span class="menu-card-tag">${item.tag}</span></div>
      <div class="menu-card-desc">${item.desc}</div>
      <div class="menu-card-price">${item.price}</div>
    </div>
  `).join('');
}
filterMenu('starters', document.querySelector('.menu-tab'));

// RESERVATION
function submitReservation(){
  const name = document.getElementById('res-name').value.trim();
  const email = document.getElementById('res-email').value.trim();
  const date = document.getElementById('res-date').value;
  if(!name || !email || !date){ alert('Please fill in your name, email, and date.'); return; }
  document.getElementById('res-confirm-email').textContent = email;
  document.getElementById('res-success').style.display='block';
  document.querySelector('.res-submit').style.display='none';
}

// SCROLL ANIMATIONS
const observer = new IntersectionObserver(entries=>{
  entries.forEach(e=>{ if(e.isIntersecting) e.target.classList.add('visible'); });
},{threshold:0.15});
document.querySelectorAll('.fade-up').forEach(el=>observer.observe(el));
