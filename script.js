const cart=[], cartEl=document.getElementById('cart'), overlay=document.getElementById('overlay'), count=document.getElementById('cartCount'), items=document.getElementById('cartItems'), total=document.getElementById('cartTotal');
function renderCart(){count.textContent=cart.length;if(!cart.length){items.innerHTML='<p class="empty">Your bag is empty.</p>';total.textContent='£0';return}items.innerHTML=cart.map((x,i)=>`<div class="cart-row"><span>${x.name}</span><span>£${x.price} <button class="remove" onclick="removeItem(${i})">×</button></span></div>`).join('');total.textContent='£'+cart.reduce((a,x)=>a+x.price,0)}
function removeItem(i){cart.splice(i,1);renderCart()}
document.querySelectorAll('.add').forEach(btn=>btn.addEventListener('click',()=>{const p=btn.closest('.product');cart.push({name:p.dataset.name,price:Number(p.dataset.price)});renderCart();openCart()}));
function openCart(){cartEl.classList.add('open');overlay.classList.add('show')}function closeCart(){cartEl.classList.remove('open');overlay.classList.remove('show')}
document.getElementById('cartBtn').onclick=openCart;document.getElementById('closeCart').onclick=closeCart;overlay.onclick=closeCart;
document.getElementById('checkout').onclick=()=>alert('Demo checkout. Add a real payment provider before accepting orders.');
document.getElementById('contactForm').onsubmit=e=>{e.preventDefault();alert('Thanks! Your message form is working in this demo.');e.target.reset()};
renderCart();
