/* ============================================
   PetPaw — Main Application Logic
   ============================================ */

// ====== DATA ======
const PETS = [
  { id:1, name:"Buddy", type:"dog", breed:"Golden Retriever", age:"2 years", price:25000, location:"Dhaka", emoji:"🐕", featured:true, badge:"Verified" },
  { id:2, name:"Whiskers", type:"cat", breed:"Persian", age:"1 year", price:18000, location:"Chittagong", emoji:"🐈", featured:true, badge:"Popular" },
  { id:3, name:"Mango", type:"bird", breed:"Sun Conure", age:"6 months", price:12000, location:"Sylhet", emoji:"🦜", featured:true },
  { id:4, name:"Goldie", type:"fish", breed:"Goldfish", age:"3 months", price:500, location:"Dhaka", emoji:"🐠" },
  { id:5, name:"Snowball", type:"rabbit", breed:"Holland Lop", age:"4 months", price:3500, location:"Khulna", emoji:"🐰" },
  { id:6, name:"Rocky", type:"dog", breed:"German Shepherd", age:"1 year", price:35000, location:"Dhaka", emoji:"🐕‍🦺", badge:"Premium" },
  { id:7, name:"Luna", type:"cat", breed:"British Shorthair", age:"8 months", price:22000, location:"Rajshahi", emoji:"😺" },
  { id:8, name:"Coco", type:"bird", breed:"Cockatiel", age:"1 year", price:6500, location:"Chittagong", emoji:"🦜" },
  { id:9, name:"Max", type:"dog", breed:"Labrador", age:"6 months", price:28000, location:"Dhaka", emoji:"🐶", badge:"New" },
  { id:10, name:"Mochi", type:"cat", breed:"Ragdoll", age:"3 months", price:30000, location:"Sylhet", emoji:"🐱" },
  { id:11, name:"Bubbles", type:"fish", breed:"Beta Fish", age:"2 months", price:300, location:"Dhaka", emoji:"🐟" },
  { id:12, name:"Thumper", type:"rabbit", breed:"Mini Rex", age:"5 months", price:4000, location:"Khulna", emoji:"🐇" }
];

const FOOD_PRODUCTS = [
  { id:101, name:"Royal Canin Adult", desc:"Premium dry food 4kg", price:3200, rating:4.8, emoji:"🦴" },
  { id:102, name:"Pedigree Chicken", desc:"Wet food cans pack of 12", price:1450, rating:4.5, emoji:"🍖" },
  { id:103, name:"Whiskas Tuna", desc:"Cat food 2kg pouch", price:1800, rating:4.7, emoji:"🐟" },
  { id:104, name:"Bird Seed Mix", desc:"Premium blend 500g", price:280, rating:4.4, emoji:"🌾" },
  { id:105, name:"Goldfish Flakes", desc:"Tropical fish food 100g", price:180, rating:4.6, emoji:"🐠" },
  { id:106, name:"Vitamin Treats", desc:"Dental chews 30 pcs", price:650, rating:4.9, emoji:"💊" }
];

const TOY_PRODUCTS = [
  { id:201, name:"Kong Classic Toy", desc:"Durable rubber chew", price:850, rating:4.9, emoji:"🎾" },
  { id:202, name:"Cat Tower Deluxe", desc:"4-tier scratch post", price:4500, rating:4.7, emoji:"🪜" },
  { id:203, name:"Squeaky Bone", desc:"Plush dog toy", price:320, rating:4.5, emoji:"🦴" },
  { id:204, name:"Feather Wand", desc:"Interactive cat toy", price:250, rating:4.8, emoji:"🪶" },
  { id:205, name:"Aquarium Plant Set", desc:"Decorative 5-piece", price:780, rating:4.6, emoji:"🌿" },
  { id:206, name:"Pet Carrier Bag", desc:"Ventilated travel bag", price:2200, rating:4.7, emoji:"👜" }
];

const VETS = [
  { id:1, name:"Dr. Rashid Ahmed", specialty:"General Practice", location:"Dhanmondi, Dhaka", rating:4.9, patients:1240, emoji:"👨‍⚕️", phone:"+880 1711-234567" },
  { id:2, name:"Dr. Nadia Khan", specialty:"Surgery & Emergency", location:"Gulshan, Dhaka", rating:4.8, patients:980, emoji:"👩‍⚕️", phone:"+880 1722-345678" },
  { id:3, name:"Dr. Karim Hossain", specialty:"Dermatology", location:"Agrabad, Chittagong", rating:4.7, patients:756, emoji:"👨‍⚕️", phone:"+880 1733-456789" },
  { id:4, name:"Dr. Sabrina Akter", specialty:"Exotic Pets", location:"Zindabazar, Sylhet", rating:4.9, patients:412, emoji:"👩‍⚕️", phone:"+880 1744-567890" },
  { id:5, name:"Dr. Tanvir Hassan", specialty:"Cardiology", location:"Sonadanga, Khulna", rating:4.8, patients:623, emoji:"👨‍⚕️", phone:"+880 1755-678901" },
  { id:6, name:"Dr. Fariha Islam", specialty:"Dental Care", location:"Boalia, Rajshahi", rating:4.6, patients:534, emoji:"👩‍⚕️", phone:"+880 1766-789012" },
  { id:7, name:"Dr. Mahmud Ali", specialty:"Orthopedics", location:"Banani, Dhaka", rating:4.9, patients:892, emoji:"👨‍⚕️", phone:"+880 1777-890123" },
  { id:8, name:"Dr. Rumana Begum", specialty:"Reproductive", location:"Mirpur, Dhaka", rating:4.7, patients:445, emoji:"👩‍⚕️", phone:"+880 1788-901234" }
];

const LOST_PETS = [
  { id:1, name:"Buddy", type:"dog", breed:"Golden Retriever", lastSeen:"Dhanmondi 27, Dhaka", date:"May 8, 2026", contact:"+880 1711-111222", reward:"৳5,000", emoji:"🐕", status:"lost" },
  { id:2, name:"Mittens", type:"cat", breed:"Tabby Cat", lastSeen:"Banani Park, Dhaka", date:"May 7, 2026", contact:"+880 1722-333444", reward:"৳3,000", emoji:"🐈", status:"lost" },
  { id:3, name:"Tweety", type:"bird", breed:"Parakeet", lastSeen:"Uttara Sector 4, Dhaka", date:"May 9, 2026", contact:"+880 1733-555666", reward:"৳2,000", emoji:"🦜", status:"lost" }
];

const FOUND_PETS = [
  { id:4, name:"Unknown Pup", type:"dog", breed:"Mixed Breed", lastSeen:"Found near Gulshan 2", date:"May 9, 2026", contact:"+880 1744-777888", emoji:"🐶", status:"found" },
  { id:5, name:"Black Cat", type:"cat", breed:"Domestic Shorthair", lastSeen:"Found in Mohammadpur", date:"May 8, 2026", contact:"+880 1755-999000", emoji:"🐈‍⬛", status:"found" }
];

const COMMUNITY_POSTS = [
  { id:1, author:"Rakib Hassan", time:"2 hours ago", text:"Just adopted this little one! Meet Buddy, my new best friend 🐕❤️", emoji:"🐕", likes:142, comments:23, liked:false },
  { id:2, author:"Nadia Ahmed", time:"5 hours ago", text:"My cat learned a new trick today! She's so smart 🐈✨ Tips for training your kitty?", emoji:"🐈", likes:89, comments:15, liked:false },
  { id:3, author:"Tanvir Khan", time:"1 day ago", text:"Beach day with my labrador. Best therapy ever 🌊🐶", emoji:"🦮", likes:256, comments:42, liked:true }
];

const MATCHMAKER_RESULTS = {
  "small-low-low": { pet:"🐠", name:"Betta Fish", reason:"Low maintenance, perfect for small spaces, very affordable." },
  "small-low-medium": { pet:"🐹", name:"Hamster", reason:"Compact, gentle, great for apartments and budget-friendly." },
  "small-low-high": { pet:"🐈", name:"Indoor Cat", reason:"Independent, loves cozy spaces, fits a comfortable budget." },
  "small-medium-low": { pet:"🐦", name:"Budgie", reason:"Active, sociable, affordable to keep in small spaces." },
  "small-medium-medium": { pet:"🐈", name:"Persian Cat", reason:"Calm yet playful, perfect apartment companion." },
  "small-medium-high": { pet:"🦜", name:"Cockatiel", reason:"Smart, social, thrives with attention in apartments." },
  "small-high-low": { pet:"🐰", name:"Mini Rabbit", reason:"Energetic but compact, fun in small homes." },
  "small-high-medium": { pet:"🐈", name:"Bengal Cat", reason:"Highly active cat that adapts to apartments." },
  "small-high-high": { pet:"🦜", name:"Sun Conure", reason:"Energetic, intelligent companion for active owners." },
  "medium-low-low": { pet:"🐢", name:"Turtle", reason:"Quiet, low-maintenance, easy on the wallet." },
  "medium-low-medium": { pet:"🐈", name:"Ragdoll Cat", reason:"Famously chill cat, loves lounging around." },
  "medium-low-high": { pet:"🐕", name:"Bulldog", reason:"Calm, loyal, perfect for relaxed lifestyles." },
  "medium-medium-low": { pet:"🐶", name:"Beagle", reason:"Playful, friendly, affordable companion." },
  "medium-medium-medium": { pet:"🐕", name:"Cocker Spaniel", reason:"Balanced energy, great family pet." },
  "medium-medium-high": { pet:"🐕", name:"Golden Retriever", reason:"The perfect family dog — loving and active." },
  "medium-high-low": { pet:"🐕", name:"Border Collie Mix", reason:"Energetic and trainable for active families." },
  "medium-high-medium": { pet:"🐕‍🦺", name:"Australian Shepherd", reason:"High-energy, smart working dog." },
  "medium-high-high": { pet:"🐕‍🦺", name:"German Shepherd", reason:"Loyal protector and active companion." },
  "large-low-low": { pet:"🐈", name:"Maine Coon", reason:"Gentle giant cat that loves space." },
  "large-low-medium": { pet:"🐕", name:"Saint Bernard", reason:"Calm, gentle giant — needs space, low energy." },
  "large-low-high": { pet:"🐕", name:"Mastiff", reason:"Massive, mellow, majestic family guardian." },
  "large-medium-low": { pet:"🐕", name:"Labrador", reason:"Friendly, active, fits any family." },
  "large-medium-medium": { pet:"🐕‍🦺", name:"Golden Retriever", reason:"America's favorite — loving, active, smart." },
  "large-medium-high": { pet:"🐕‍🦺", name:"Husky", reason:"Beautiful, energetic, needs lots of space." },
  "large-high-low": { pet:"🐕", name:"Belgian Malinois", reason:"High-drive working dog for active owners." },
  "large-high-medium": { pet:"🐕‍🦺", name:"Doberman", reason:"Athletic, intelligent guardian." },
  "large-high-high": { pet:"🐕‍🦺", name:"Border Collie", reason:"World's smartest dog — needs a job & space." }
};

const AI_RESPONSES = {
  default: "🐾 Great question! For personalized advice, I recommend consulting one of our verified vets. You can book an appointment in the Vet Services section.",
  food: "🍖 For puppies, feed high-quality puppy food 3-4 times a day until 6 months. Brands like Royal Canin Puppy and Pedigree Puppy work great. Always provide fresh water!",
  train: "🎓 Start with basic commands: sit, stay, come. Use positive reinforcement with treats. Keep sessions short (5-10 min) and consistent. Patience is key!",
  illness: "💊 Common dog illnesses include parvovirus, distemper, rabies, and ticks/fleas. Watch for symptoms like vomiting, lethargy, loss of appetite. Annual vaccinations help prevent most.",
  cat: "🐈 Kittens need litter training, gentle handling, and socialization early. Feed kitten formula until 1 year. Provide scratching posts and lots of playtime!",
  bird: "🦜 Birds need spacious cages, fresh fruits/veggies, mental stimulation, and out-of-cage time daily. Clean cage weekly and avoid Teflon fumes!",
  fish: "🐠 Maintain water quality with weekly 25% changes. Test pH (6.5-7.5), don't overfeed (small amounts twice daily), and quarantine new fish before adding.",
  vaccine: "💉 Core vaccines for dogs: Rabies, DHPP, Bordetella. For cats: FVRCP, Rabies. Start at 6-8 weeks, boosters every 3-4 weeks until 16 weeks, then annually."
};

// ====== STATE ======
let currentLang = 'en';
let cart = [];
let currentSection = 'home';
let activeFilters = { type:'all', price:'all', location:'all', sort:'newest' };

// ====== LANGUAGE ======
function applyLang(lang) {
  currentLang = lang;
  document.body.classList.toggle('lang-bn', lang === 'bn');

  document.querySelectorAll('[data-en]').forEach(el => {
    const text = el.getAttribute(`data-${lang}`);
    if (text) {
      // Skip if element has children (only update direct text)
      if (el.children.length === 0) {
        el.textContent = text;
      } else {
        // For elements with mixed content, update child text nodes
        el.childNodes.forEach(node => {
          if (node.nodeType === Node.TEXT_NODE && node.textContent.trim()) {
            // Try to find matching child with data-en
            const child = el.querySelector('[data-en]');
            if (!child) node.textContent = text;
          }
        });
      }
    }
  });

  // Update placeholders too
  document.querySelectorAll('[data-en-placeholder]').forEach(el => {
    el.placeholder = el.getAttribute(`data-${lang}-placeholder`);
  });

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
}

document.addEventListener('click', (e) => {
  if (e.target.classList.contains('lang-btn')) {
    applyLang(e.target.dataset.lang);
  }
});

// ====== LOGIN ======
document.getElementById('loginForm').addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('loginPage').style.transition = 'opacity 0.5s, transform 0.5s';
  document.getElementById('loginPage').style.opacity = '0';
  document.getElementById('loginPage').style.transform = 'scale(1.1)';
  setTimeout(() => {
    document.getElementById('loginPage').classList.add('hidden');
    document.getElementById('mainApp').classList.remove('hidden');
    showToast(currentLang === 'bn' ? '🎉 স্বাগতম PetPaw এ!' : '🎉 Welcome to PetPaw!');
    animateStats();
  }, 500);
});

document.querySelectorAll('.login-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.login-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
  });
});

// ====== NAVIGATION ======
document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', () => {
    const section = item.dataset.section;
    navigate(section);
  });
});

document.querySelectorAll('[data-section-link]').forEach(el => {
  el.addEventListener('click', () => navigate(el.dataset.sectionLink));
});

document.getElementById('cartBtn').addEventListener('click', () => navigate('cart'));

function navigate(section) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById(section).classList.add('active');
  document.querySelector(`.nav-item[data-section="${section}"]`)?.classList.add('active');
  currentSection = section;
  window.scrollTo(0, 0);

  if (section === 'cart') renderCart();
  if (section === 'home') animateStats();
}

// ====== STATS ANIMATION ======
function animateStats() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = +el.dataset.target;
    let current = 0;
    const step = target / 60;
    const interval = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(interval);
      }
      el.textContent = Math.floor(current).toLocaleString();
    }, 20);
  });
}

// ====== RENDER PETS ======
function renderPetCard(pet) {
  const t = currentLang === 'bn' ? {age:pet.age, listed:'তালিকাভুক্ত', view:'বিস্তারিত'} : {age:pet.age, listed:'Listed', view:'View'};
  return `
    <div class="pet-card">
      <div class="card-img">
        ${pet.emoji}
        ${pet.badge ? `<span class="card-badge">${pet.badge}</span>` : ''}
      </div>
      <div class="card-body">
        <h3 class="card-title">${pet.name}</h3>
        <p class="card-meta">${pet.breed} • ${t.age} • 📍 ${pet.location}</p>
        <div class="card-price">
          <span>৳${pet.price.toLocaleString()}</span>
          <button class="btn-card" onclick="event.stopPropagation(); contactSeller('${pet.name}')">${t.view}</button>
        </div>
      </div>
    </div>
  `;
}

function renderProductCard(product) {
  const t = currentLang === 'bn' ? {add:'+ যোগ'} : {add:'+ Add'};
  return `
    <div class="product-card">
      <div class="card-img">${product.emoji}</div>
      <div class="card-body">
        <h3 class="card-title">${product.name}</h3>
        <p class="card-meta">${product.desc}</p>
        <div class="card-rating">
          <span>⭐ ${product.rating}</span>
        </div>
        <div class="card-price">
          <span>৳${product.price.toLocaleString()}</span>
          <button class="btn-card" onclick="addToCart(${product.id})">${t.add}</button>
        </div>
      </div>
    </div>
  `;
}

function renderVetCard(vet) {
  const t = currentLang === 'bn' ? {patients:'রোগী', book:'বুক', call:'ভিডিও কল'} : {patients:'patients', book:'Book', call:'Video Call'};
  return `
    <div class="vet-card">
      <div class="card-img">${vet.emoji}</div>
      <div class="card-body">
        <h3 class="card-title">${vet.name}</h3>
        <p class="card-meta">${vet.specialty} • 📍 ${vet.location}</p>
        <div class="card-rating">
          <span>⭐ ${vet.rating}</span>
          <span style="margin-left:8px">👥 ${vet.patients} ${t.patients}</span>
        </div>
        <div class="vet-actions-row">
          <button class="btn-book" onclick="bookVet(${vet.id})">📅 ${t.book}</button>
          <button class="btn-call" onclick="videoCall('${vet.name}')">📹 ${t.call}</button>
        </div>
      </div>
    </div>
  `;
}

function renderLostCard(p) {
  const t = currentLang === 'bn' ? {seen:'শেষ দেখা', date:'তারিখ', reward:'পুরস্কার', contact:'যোগাযোগ'} : {seen:'Last seen', date:'Date', reward:'Reward', contact:'Contact Owner'};
  return `
    <div class="lost-card ${p.status==='found'?'found':''}">
      <div class="card-img">
        ${p.emoji}
        <span class="card-badge" style="background:${p.status==='lost'?'var(--danger)':'var(--accent)'}">${p.status.toUpperCase()}</span>
      </div>
      <div class="card-body">
        <h3 class="card-title">${p.name}</h3>
        <p class="card-meta">${p.breed}</p>
        <p class="card-meta">📍 ${t.seen}: ${p.lastSeen}</p>
        <p class="card-meta">📅 ${t.date}: ${p.date}</p>
        ${p.reward ? `<p class="card-meta" style="color:var(--primary);font-weight:700">💰 ${t.reward}: ${p.reward}</p>` : ''}
        <button class="btn-contact" onclick="contactOwner('${p.contact}')">📞 ${t.contact}</button>
      </div>
    </div>
  `;
}

function renderPostCard(post) {
  const t = currentLang === 'bn' ? {like:'লাইক', comment:'কমেন্ট', share:'শেয়ার'} : {like:'Like', comment:'Comment', share:'Share'};
  return `
    <div class="post-card" data-post="${post.id}">
      <div class="post-head">
        <div class="post-avatar">👤</div>
        <div>
          <strong>${post.author}</strong>
          <small>${post.time}</small>
        </div>
      </div>
      <p class="post-text">${post.text}</p>
      <div class="post-image">${post.emoji}</div>
      <div class="post-actions">
        <button class="${post.liked?'liked':''}" onclick="toggleLike(${post.id})">❤️ ${post.likes} ${t.like}</button>
        <button onclick="showToast('💬 ${t.comment} feature opening...')">💬 ${post.comments} ${t.comment}</button>
        <button onclick="showToast('🔗 ${t.share}!')">🔗 ${t.share}</button>
      </div>
    </div>
  `;
}

// ====== INITIAL RENDER ======
function renderAll() {
  // Featured (3 first)
  document.getElementById('featuredPets').innerHTML = PETS.filter(p=>p.featured).map(renderPetCard).join('');
  document.getElementById('featuredProducts').innerHTML = [...FOOD_PRODUCTS, ...TOY_PRODUCTS].slice(0,4).map(renderProductCard).join('');

  // Marketplace
  renderMarketplace();

  // Shop
  document.getElementById('shopFood').innerHTML = FOOD_PRODUCTS.map(renderProductCard).join('');
  document.getElementById('shopToys').innerHTML = TOY_PRODUCTS.map(renderProductCard).join('');

  // Vets
  document.getElementById('vetList').innerHTML = VETS.map(renderVetCard).join('');

  // Lost & Found
  document.getElementById('lostList').innerHTML = LOST_PETS.map(renderLostCard).join('');
  document.getElementById('foundList').innerHTML = FOUND_PETS.map(renderLostCard).join('');

  // Community
  document.getElementById('feedList').innerHTML = COMMUNITY_POSTS.map(renderPostCard).join('');
}

function renderMarketplace() {
  let filtered = [...PETS];

  if (activeFilters.type !== 'all') filtered = filtered.filter(p => p.type === activeFilters.type);
  if (activeFilters.location !== 'all') filtered = filtered.filter(p => p.location === activeFilters.location);
  if (activeFilters.price !== 'all') {
    const [min, max] = activeFilters.price.split('-').map(Number);
    filtered = filtered.filter(p => p.price >= min && p.price <= max);
  }
  if (activeFilters.sort === 'low') filtered.sort((a,b) => a.price - b.price);
  if (activeFilters.sort === 'high') filtered.sort((a,b) => b.price - a.price);

  const list = document.getElementById('marketplaceList');
  list.innerHTML = filtered.length ? filtered.map(renderPetCard).join('')
    : `<div style="grid-column:1/-1;text-align:center;padding:40px;color:var(--ink-soft)">${currentLang==='bn'?'😿 কোনো পেট পাওয়া যায়নি':'😿 No pets match your filters'}</div>`;
}

// ====== FILTERS ======
['filterType','filterPrice','filterLocation','filterSort'].forEach(id => {
  document.getElementById(id)?.addEventListener('change', e => {
    const key = id.replace('filter','').toLowerCase();
    activeFilters[key] = e.target.value;
    renderMarketplace();
  });
});

document.querySelectorAll('#categoryChips .chip').forEach(chip => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('#categoryChips .chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
  });
});

document.querySelectorAll('.vet-pill').forEach(p => {
  p.addEventListener('click', () => {
    document.querySelectorAll('.vet-pill').forEach(v => v.classList.remove('active'));
    p.classList.add('active');
  });
});

// ====== CART ======
function addToCart(productId) {
  const product = [...FOOD_PRODUCTS, ...TOY_PRODUCTS].find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(c => c.id === productId);
  if (existing) existing.qty++;
  else cart.push({...product, qty: 1});

  updateCartBadge();
  showToast(`✅ ${product.name} ${currentLang==='bn'?'কার্টে যোগ হয়েছে':'added to cart'}`);
}

function updateCartBadge() {
  const total = cart.reduce((s,c) => s + c.qty, 0);
  document.getElementById('cartBadge').textContent = total;
}

function renderCart() {
  const items = document.getElementById('cartItems');
  const t = currentLang === 'bn' ? {empty:'কার্ট খালি', add:'কিছু পণ্য যোগ করুন!', qty:'পরিমাণ'} : {empty:'Your cart is empty', add:'Add some products to begin!', qty:'Qty'};

  if (cart.length === 0) {
    items.innerHTML = `
      <div class="empty-cart">
        <div class="empty-cart-icon">🛒</div>
        <h3 style="font-family:var(--font-display);margin-bottom:6px">${t.empty}</h3>
        <p>${t.add}</p>
      </div>`;
    document.getElementById('sumSub').textContent = '৳0';
    document.getElementById('sumTax').textContent = '৳0';
    document.getElementById('sumTotal').textContent = '৳60';
    return;
  }

  items.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-img">${item.emoji}</div>
      <div class="cart-item-info">
        <strong>${item.name}</strong>
        <small>${item.desc}</small>
        <span class="price">৳${item.price.toLocaleString()}</span>
      </div>
      <div class="qty-control">
        <button onclick="changeQty(${item.id},-1)">−</button>
        <span>${item.qty}</span>
        <button onclick="changeQty(${item.id},1)">+</button>
      </div>
    </div>
  `).join('');

  const sub = cart.reduce((s,i) => s + (i.price * i.qty), 0);
  const tax = Math.round(sub * 0.05);
  const total = sub + tax + 60;
  document.getElementById('sumSub').textContent = '৳' + sub.toLocaleString();
  document.getElementById('sumTax').textContent = '৳' + tax.toLocaleString();
  document.getElementById('sumTotal').textContent = '৳' + total.toLocaleString();
}

function changeQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(c => c.id !== id);
  updateCartBadge();
  renderCart();
}

window.addToCart = addToCart;
window.changeQty = changeQty;

// ====== DASHBOARD CHECKLIST ======
document.querySelectorAll('#checklist li').forEach(li => {
  li.addEventListener('click', () => {
    li.classList.toggle('done');
    updateProgress();
  });
});

function updateProgress() {
  const items = document.querySelectorAll('#checklist li');
  const done = document.querySelectorAll('#checklist li.done').length;
  const pct = Math.round((done / items.length) * 100);
  document.getElementById('progressFill').style.width = pct + '%';
  document.getElementById('progressText').textContent = pct + '%';

  if (pct === 100) {
    showToast(currentLang==='bn' ? '🎉 অসাধারণ! সব কাজ শেষ!' : '🎉 Awesome! All tasks done!');
  }
}

// ====== MODALS ======
const overlay = document.getElementById('modalOverlay');
const listPetModal = document.getElementById('listPetModal');
const vetModal = document.getElementById('vetModal');
const reportModal = document.getElementById('reportModal');

function openModal(modal) {
  document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
  modal.classList.add('active');
  overlay.classList.add('active');
}

function closeModals() {
  overlay.classList.remove('active');
  document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
}

document.getElementById('listPetBtn')?.addEventListener('click', () => openModal(listPetModal));
document.querySelector('.tab-action')?.addEventListener('click', () => openModal(reportModal));

document.querySelectorAll('.modal-close').forEach(b => b.addEventListener('click', closeModals));
overlay.addEventListener('click', e => { if (e.target === overlay) closeModals(); });

// Modal form submits
document.querySelectorAll('.modal .btn-primary').forEach(btn => {
  btn.addEventListener('click', () => {
    closeModals();
    showToast(currentLang==='bn' ? '✅ সফলভাবে জমা হয়েছে!' : '✅ Submitted successfully!');
  });
});

window.bookVet = function(id) {
  const vet = VETS.find(v => v.id === id);
  document.getElementById('vetModalTitle').textContent = currentLang==='bn' ? `📅 ${vet.name} এর সাথে অ্যাপয়েন্টমেন্ট` : `📅 Appointment with ${vet.name}`;
  document.getElementById('vetModalInfo').innerHTML = `
    <div class="vet-modal-info-icon">${vet.emoji}</div>
    <div>
      <strong>${vet.name}</strong>
      <small>${vet.specialty} • 📍 ${vet.location}</small>
      <small>⭐ ${vet.rating} • 👥 ${vet.patients} patients</small>
      <small>📞 ${vet.phone}</small>
    </div>
  `;
  openModal(vetModal);
};

window.videoCall = function(name) {
  showToast(currentLang==='bn' ? `📹 ${name} এর সাথে ভিডিও কল শুরু হচ্ছে...` : `📹 Starting video call with ${name}...`);
};

window.contactSeller = function(name) {
  showToast(currentLang==='bn' ? `📞 ${name} এর মালিকের সাথে সংযোগ হচ্ছে...` : `📞 Connecting with ${name}'s owner...`);
};

window.contactOwner = function(phone) {
  showToast(currentLang==='bn' ? `📞 ডায়াল করছে ${phone}...` : `📞 Dialing ${phone}...`);
};

// ====== LOST/FOUND TABS ======
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const isLost = btn.dataset.tab === 'lost';
    document.getElementById('lostList').classList.toggle('hidden', !isLost);
    document.getElementById('foundList').classList.toggle('hidden', isLost);
  });
});

// ====== COMMUNITY ======
window.toggleLike = function(postId) {
  const post = COMMUNITY_POSTS.find(p => p.id === postId);
  if (!post) return;
  post.liked = !post.liked;
  post.likes += post.liked ? 1 : -1;
  document.getElementById('feedList').innerHTML = COMMUNITY_POSTS.map(renderPostCard).join('');
};

document.getElementById('postBtn')?.addEventListener('click', () => {
  const input = document.getElementById('composerInput');
  if (!input.value.trim()) return;
  COMMUNITY_POSTS.unshift({
    id: Date.now(),
    author: currentLang==='bn' ? 'আপনি' : 'You',
    time: currentLang==='bn' ? 'এইমাত্র' : 'Just now',
    text: input.value,
    emoji: '🐾',
    likes: 0,
    comments: 0,
    liked: false
  });
  input.value = '';
  document.getElementById('feedList').innerHTML = COMMUNITY_POSTS.map(renderPostCard).join('');
  showToast(currentLang==='bn' ? '✅ পোস্ট প্রকাশিত!' : '✅ Posted!');
});

document.querySelectorAll('.btn-follow').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.classList.toggle('following');
    btn.textContent = btn.classList.contains('following')
      ? (currentLang==='bn' ? 'ফলো করছেন' : 'Following')
      : (currentLang==='bn' ? 'ফলো' : 'Follow');
  });
});

// ====== AI CHAT ======
function getAIResponse(query) {
  const q = query.toLowerCase();
  if (q.includes('food') || q.includes('feed') || q.includes('puppy') || q.includes('খাবার')) return AI_RESPONSES.food;
  if (q.includes('train') || q.includes('teach') || q.includes('প্রশিক্ষণ')) return AI_RESPONSES.train;
  if (q.includes('illness') || q.includes('sick') || q.includes('disease') || q.includes('অসুখ')) return AI_RESPONSES.illness;
  if (q.includes('cat') || q.includes('kitten') || q.includes('বিড়াল')) return AI_RESPONSES.cat;
  if (q.includes('bird') || q.includes('parrot') || q.includes('পাখি')) return AI_RESPONSES.bird;
  if (q.includes('fish') || q.includes('aquarium') || q.includes('মাছ')) return AI_RESPONSES.fish;
  if (q.includes('vaccine') || q.includes('shot') || q.includes('টিকা')) return AI_RESPONSES.vaccine;
  return AI_RESPONSES.default;
}

function sendChat(text) {
  if (!text.trim()) return;
  const win = document.getElementById('chatWindow');

  win.innerHTML += `
    <div class="msg msg-user">
      <div class="bot-avatar">👤</div>
      <div class="msg-bubble">${text}</div>
    </div>`;

  setTimeout(() => {
    win.innerHTML += `
      <div class="msg msg-bot">
        <div class="bot-avatar">🤖</div>
        <div class="msg-bubble">${getAIResponse(text)}</div>
      </div>`;
    win.scrollTop = win.scrollHeight;
  }, 700);

  win.scrollTop = win.scrollHeight;
}

document.getElementById('chatSend')?.addEventListener('click', () => {
  const input = document.getElementById('chatInput');
  sendChat(input.value);
  input.value = '';
});

document.getElementById('chatInput')?.addEventListener('keypress', e => {
  if (e.key === 'Enter') {
    sendChat(e.target.value);
    e.target.value = '';
  }
});

document.querySelectorAll('.preset').forEach(p => {
  p.addEventListener('click', () => sendChat(p.textContent));
});

// ====== MATCHMAKER ======
document.getElementById('mmFind')?.addEventListener('click', () => {
  const space = document.getElementById('mmSpace').value;
  const activity = document.getElementById('mmActivity').value;
  const budget = document.getElementById('mmBudget').value;
  const key = `${space}-${activity}-${budget}`;
  const result = MATCHMAKER_RESULTS[key];
  const div = document.getElementById('mmResult');

  const t = currentLang === 'bn' ? {match:'আপনার সঠিক ম্যাচ', tryNow:'মার্কেটপ্লেসে দেখুন →'} : {match:'Your Perfect Match!', tryNow:'View in Marketplace →'};

  div.innerHTML = `
    <h4>✨ ${t.match}</h4>
    <div class="mm-pet-icon">${result.pet}</div>
    <p style="font-weight:700;font-size:16px;color:var(--ink);margin-bottom:6px">${result.name}</p>
    <p>${result.reason}</p>
    <button class="btn-primary" style="width:100%;margin-top:12px" onclick="navigate('marketplace')">${t.tryNow}</button>
  `;
  div.classList.add('show');
});

window.navigate = navigate;

// ====== TOAST ======
let toastTimer;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

// ====== INITIALIZE ======
renderAll();
applyLang('en');