const cakes=[
 {id:'choco',name:'Шоколадный этюд',price:3200,desc:'Насыщенный шоколадный бисквит, ганаш и хрустящий слой.',pos:'0% 0%'},
 {id:'rasp',name:'Малина & фисташка',price:3900,desc:'Фисташковый крем, малиновое конфи и нежный бисквит.',pos:'50% 0%'},
 {id:'velvet',name:'Красный бархат',price:3500,desc:'Классический бархатный бисквит и сливочный крем-чиз.',pos:'100% 0%'},
 {id:'med',name:'Медовый сад',price:2900,desc:'Тонкие медовые коржи и воздушный сметанный крем.',pos:'0% 100%'},
 {id:'cloud',name:'Ягодное облако',price:4300,desc:'Ваниль, свежие ягоды, крем и тонкий миндальный бисквит.',pos:'50% 100%'},
 {id:'flowers',name:'Цветочное утро',price:5200,desc:'Праздничный торт с декором из кремовых цветов вручную.',pos:'100% 100%'}
];
let cart=JSON.parse(localStorage.getItem('muka-med-cart')||'{}');
const money=n=>new Intl.NumberFormat('ru-RU').format(n)+' ₽';
const products=document.querySelector('#products');
products.innerHTML=cakes.map(c=>`<article class="product"><div class="product-img" style="--pos:${c.pos}"></div><div class="product-info"><div class="product-title"><h3>${c.name}</h3><strong>${money(c.price)}</strong></div><p>${c.desc}</p><button class="add" data-add="${c.id}">В КОРЗИНУ <span>→</span></button></div></article>`).join('');
function total(){return cakes.reduce((sum,c)=>sum+(cart[c.id]||0)*c.price,0)}
function render(){const itemEl=document.querySelector('.cart-items');const chosen=cakes.filter(c=>cart[c.id]);itemEl.innerHTML=chosen.length?chosen.map(c=>`<div class="cart-item"><div><b>${c.name}</b><div class="qty"><button data-change="${c.id}" data-delta="-1">−</button><span>${cart[c.id]} шт.</span><button data-change="${c.id}" data-delta="1">+</button></div></div><strong>${money(c.price*(cart[c.id]||0))}</strong></div>`).join(''):'<p class="empty">Корзина пока пуста.<br>Выберите торт из витрины.</p>';document.querySelectorAll('.cart-count').forEach(el=>el.textContent=Object.values(cart).reduce((a,b)=>a+b,0));document.querySelector('.cart-total strong').textContent=money(total());document.querySelector('#form-total').textContent=money(total());localStorage.setItem('muka-med-cart',JSON.stringify(cart))}
function openCart(){document.querySelector('.cart-panel').classList.add('open');document.querySelector('.overlay').classList.add('open')}function closeCart(){document.querySelector('.cart-panel').classList.remove('open');document.querySelector('.overlay').classList.remove('open')}
document.addEventListener('click',e=>{const id=e.target.closest('[data-add]')?.dataset.add;if(id){cart[id]=(cart[id]||0)+1;render();openCart()}const btn=e.target.closest('[data-change]');if(btn){const k=btn.dataset.change;cart[k]=Math.max(0,(cart[k]||0)+Number(btn.dataset.delta));if(!cart[k])delete cart[k];render()}if(e.target.closest('[data-open-cart]'))openCart();if(e.target.closest('[data-close-cart]')||e.target.classList.contains('overlay'))closeCart();if(e.target.closest('.checkout'))closeCart()});
document.querySelector('#order-form').addEventListener('submit',e=>{e.preventDefault();const msg=e.currentTarget.querySelector('.form-message');msg.textContent=total()?`Спасибо! Заявка на ${money(total())} отправлена — скоро свяжемся.`:'Выберите хотя бы один торт в витрине.';if(total()) {e.currentTarget.reset();cart={};render()}});render();
