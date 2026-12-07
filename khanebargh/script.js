const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
let activeCategory = 'all';
const searchInput = $('#searchInput');
const cards = $$('.product-card');
function filterProducts(){
  const term = (searchInput?.value || '').trim().toLocaleLowerCase('fa'); let visible=0;
  cards.forEach(card=>{const categoryOK=activeCategory==='all'||card.dataset.category===activeCategory;const text=(card.dataset.name+' '+card.innerText).toLocaleLowerCase('fa');const searchOK=!term||text.includes(term);card.hidden=!(categoryOK&&searchOK);if(!card.hidden)visible++;});
  $('#emptyState').hidden=visible!==0;
}
function setCategory(category){activeCategory=category;$$('.filter-btn').forEach(b=>b.classList.toggle('selected',b.dataset.filter===category));filterProducts();$('#products').scrollIntoView({behavior:'smooth'});}
$$('.filter-btn').forEach(btn=>btn.addEventListener('click',()=>setCategory(btn.dataset.filter)));
$$('.category-card').forEach(btn=>btn.addEventListener('click',()=>setCategory(btn.dataset.filter)));
searchInput?.addEventListener('input',filterProducts);
$('#searchFocus')?.addEventListener('click',()=>{document.querySelector('#products').scrollIntoView({behavior:'smooth'});setTimeout(()=>searchInput?.focus(),450)});
$('#mobileMenu')?.addEventListener('click',()=>$('#mainNav').classList.toggle('open'));
$$('#mainNav a').forEach(a=>a.addEventListener('click',()=>$('#mainNav').classList.remove('open')));
$$('.heart').forEach(btn=>btn.addEventListener('click',()=>{btn.classList.toggle('liked');btn.textContent=btn.classList.contains('liked')?'♥':'♡';toast(btn.classList.contains('liked')?'به علاقه‌مندی‌ها اضافه شد':'از علاقه‌مندی‌ها حذف شد')}));
let cart={};
function formatPrice(n){return new Intl.NumberFormat('fa-IR').format(n)+' تومان'}
function toast(message){const el=$('#toast');el.textContent=message;el.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove('show'),2300)}
function addToCart(card){const name=card.dataset.name,price=Number(card.dataset.price);if(!cart[name])cart[name]={name,price,qty:0};cart[name].qty++;renderCart();toast('محصول به سبد خرید اضافه شد')}
$$('.add-cart').forEach(btn=>btn.addEventListener('click',()=>addToCart(btn.closest('.product-card'))));
function renderCart(){const entries=Object.values(cart).filter(x=>x.qty>0);const count=entries.reduce((s,x)=>s+x.qty,0);const total=entries.reduce((s,x)=>s+x.price*x.qty,0);$('#cartCount').textContent=new Intl.NumberFormat('fa-IR').format(count);$('#cartTotal').textContent=formatPrice(total);$('#cartItems').innerHTML=entries.length?entries.map((x,i)=>`<div class="cart-line"><div><b>${x.name}</b><small>${formatPrice(x.price)}</small></div><div class="qty-controls"><button data-action="minus" data-name="${x.name}" aria-label="کم کردن">−</button><span>${new Intl.NumberFormat('fa-IR').format(x.qty)}</span><button data-action="plus" data-name="${x.name}" aria-label="زیاد کردن">+</button></div></div>`).join(''):'<p class="cart-empty">سبد خریدت هنوز خالیه.</p>';}
$('#cartItems').addEventListener('click',e=>{const btn=e.target.closest('button[data-action]');if(!btn)return;const item=cart[btn.dataset.name];if(btn.dataset.action==='plus')item.qty++;else item.qty--;if(item.qty<=0)delete cart[btn.dataset.name];renderCart()});
function openCart(){ $('#cartDrawer').classList.add('open');$('#overlay').classList.add('show') }
function closeCart(){ $('#cartDrawer').classList.remove('open');$('#overlay').classList.remove('show') }
$('#openCart').addEventListener('click',openCart);$('#closeCart').addEventListener('click',closeCart);$('#overlay').addEventListener('click',closeCart);
$('#checkoutBtn').addEventListener('click',()=>{if(!Object.keys(cart).length){toast('سبد خرید خالی است');return}toast('این فروشگاه نسخه نمایشی است؛ پرداخت واقعی فعال نیست')});
$('#newsletterForm').addEventListener('submit',e=>{e.preventDefault();toast('عضویت آزمایشی با موفقیت ثبت شد');e.target.reset()});
