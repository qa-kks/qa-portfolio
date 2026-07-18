const items=document.querySelectorAll('.reveal');
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});
items.forEach(item=>observer.observe(item));
const topButton=document.querySelector('.to-top');
addEventListener('scroll',()=>topButton.classList.toggle('show',scrollY>700),{passive:true});
topButton.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
