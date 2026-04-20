/* ---------- FILTER BUTTONS ---------- */
document.addEventListener('DOMContentLoaded', () => {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');

  // Show category function
  function showCategory(cat){
    productCards.forEach(c => {
      if(!c) return;
      if(cat === 'all' || c.dataset.category === cat) c.style.display = 'block';
      else c.style.display = 'none';
    });
  }

  // If filter buttons exist (on products page)
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      showCategory(btn.dataset.category);
      // smooth scroll to products
      document.getElementById('products').scrollIntoView({behavior:'smooth'});
    });
  });

  // Auto filter via hash (index->products links)
  const hash = window.location.hash.substring(1);
  if(hash){
    // wait small time for DOM
    setTimeout(()=> {
      showCategory(hash);
      const el = document.getElementById('products');
      if(el) el.scrollIntoView({behavior:'smooth'});
    },150);
  } else {
    showCategory('all');
  }

  /* ---------- CART LOGIC (works across pages using localStorage) ---------- */
  const addButtons = document.querySelectorAll('.add-cart');
  const CART_KEY = 'stylehub_cart_v1';

  function getCart(){ return JSON.parse(localStorage.getItem(CART_KEY) || '[]'); }
  function saveCart(c){ localStorage.setItem(CART_KEY, JSON.stringify(c)); updateCartCount(); }

  function updateCartCount(){
    const count = getCart().reduce((s,i)=> s + (i.qty||1), 0);
    const el1 = document.getElementById('cart-count-header');
    const el2 = document.getElementById('cart-count-header-2');
    if(el1) el1.textContent = count;
    if(el2) el2.textContent = count;
  }

  addButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const card = e.target.closest('.product-card');
      if(!card) return;
      const id = card.dataset.id;
      const name = card.dataset.name;
      const price = Number(card.dataset.price);
      const img = card.querySelector('img') ? card.querySelector('img').src : '';

      const cart = getCart();
      const existing = cart.find(i => i.id === id);
      if(existing) existing.qty = (existing.qty || 1) + 1;
      else cart.push({ id, name, price, img, qty:1 });

      saveCart(cart);
      alert(name + ' added to cart');
    });
  });

  // If on cart page, render cart
  if(document.getElementById('cart-items')){
    const cartItemsEl = document.getElementById('cart-items');
    const cart = getCart();
    function renderCart(){
      cartItemsEl.innerHTML = '';
      if(cart.length === 0){
        cartItemsEl.innerHTML = '<p>Your cart is empty.</p>';
        document.getElementById('cart-total').textContent = '₹0';
        return;
      }
      let total = 0;
      cart.forEach(item => {
        total += item.price * (item.qty || 1);
        const row = document.createElement('div');
        row.className = 'cart-row';
        row.innerHTML = `
          <img src="${item.img}" alt="${item.name}" />
          <div class="info">
            <h4>${item.name}</h4>
            <p>Price: ₹${item.price}</p>
            <p>Qty: <button class="dec" data-id="${item.id}">-</button> <span>${item.qty}</span> <button class="inc" data-id="${item.id}">+</button></p>
          </div>
          <div><button class="remove" data-id="${item.id}">Remove</button></div>
        `;
        cartItemsEl.appendChild(row);
      });
      document.getElementById('cart-total').textContent = '₹' + total;
      // add listeners for inc/dec/remove
      document.querySelectorAll('.inc').forEach(b => b.addEventListener('click', e => {
        const id = e.target.dataset.id;
        const found = cart.find(i=>i.id===id); if(found){ found.qty++; saveCart(cart); renderCart(); }
      }));
      document.querySelectorAll('.dec').forEach(b => b.addEventListener('click', e => {
        const id = e.target.dataset.id;
        const found = cart.find(i=>i.id===id); if(found){ found.qty = Math.max(1, (found.qty||1)-1); saveCart(cart); renderCart(); }
      }));
      document.querySelectorAll('.remove').forEach(b => b.addEventListener('click', e => {
        const id = e.target.dataset.id;
        const idx = cart.findIndex(i=>i.id===id); if(idx>-1){ cart.splice(idx,1); saveCart(cart); renderCart(); }
      }));
    }
    renderCart();

    // clear cart & checkout buttons
    const clearBtn = document.getElementById('clear-cart');
    if(clearBtn) clearBtn.addEventListener('click', ()=>{ localStorage.removeItem(CART_KEY); renderCart(); updateCartCount(); });

    const checkout = document.getElementById('checkout-btn');
    if(checkout) checkout.addEventListener('click', ()=>{ alert('Checkout demo — integrate payment in real app'); });
  }

  // update header cart count on load
  updateCartCount();
});




const slides = document.querySelectorAll('.hero-slide');
const dots = document.querySelectorAll('.dot');
let current = 0;

// initially show first slide
slides[0].classList.add('active');
dots[0].classList.add('active');

function updateDots(next) {
  dots.forEach(dot => dot.classList.remove('active'));
  dots[next].classList.add('active');
}

setInterval(() => {
  let next = (current + 1) % slides.length;
  
  slides[current].classList.remove('active');
  slides[current].classList.add('prev');

  slides[next].classList.add('active');

  updateDots(next);

  setTimeout(() => {
    slides[current].classList.remove('prev');
    current = next;
  }, 1000); // same as CSS transition
}, 5000);

// Optional: click on dot to jump to slide
dots.forEach((dot, i) => {
  dot.addEventListener('click', () => {
    slides[current].classList.remove('active');
    slides[current].classList.add('prev');

    slides[i].classList.add('active');
    updateDots(i);

    setTimeout(() => {
      slides[current].classList.remove('prev');
      current = i;
    }, 1000);
  });
});
