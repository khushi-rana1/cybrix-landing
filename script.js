const $=s=>document.querySelector(s),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
// boot loader, then one glitch on the headline
const lines=['CYBRIX OS v1.0','scanning human...','linking machine...','ready.'];
let i=0;const bt=$('#bootText');
(function t(){bt.textContent=lines.slice(0,++i).join('\n');if(i<lines.length&&!reduce)setTimeout(t,260);else setTimeout(()=>{$('#boot').classList.add('off');$('#glitch').classList.add('glitch')},reduce?0:350)})();
// human / machine slider
const sp=$('.split'),rng=$('#rng');
rng.oninput=()=>sp.style.setProperty('--p',rng.value+'%');
// body scanner
const D={eyes:['Eyes','Low-light vision, 8x zoom and a heads-up display drawn straight onto what you see.','8x zoom','45 min'],
neural:['Neural link','Control devices and read your own focus levels with a link that sits under the skin.','Instant sync','2 hrs'],
core:['Core','A bio-powered unit that tracks your heart and keeps your energy steady all day.','+40% stamina','1 hr'],
arm:['Arm','A dexterous arm with a fine grip, feedback you can feel and quick-swap tools.','5x lift','90 min'],
legs:['Legs','Spring-assisted legs that save energy on every step and absorb every landing.','2x endurance','2 hrs']};
function pick(k){const d=D[k];$('#pt').textContent=d[0];$('#pd').textContent=d[1];$('#pb').textContent=d[2];$('#pf').textContent=d[3];
document.querySelectorAll('.hot').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k))}
document.querySelectorAll('.hot').forEach(b=>b.onclick=()=>pick(b.dataset.k));pick('eyes');
// counters
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const n=+e.target.dataset.n,s=performance.now();
(function f(t){const p=reduce?1:Math.min((t-s)/1400,1);e.target.textContent=Math.round(n*p).toLocaleString();if(p<1)requestAnimationFrame(f)})(s)}),{threshold:.6});
document.querySelectorAll('[data-n]').forEach(e=>io.observe(e));
// waitlist form
const fm=$('#f');
fm.onsubmit=e=>{e.preventDefault();const n=$('#n'),m=$('#m');let ok=true;
const chk=(el,bad,msg,out)=>{el.setAttribute('aria-invalid',bad);$(out).textContent=bad?msg:'';if(bad)ok=false};
chk(n,n.value.trim().length<2,'Enter your name (at least 2 letters).','#en');
chk(m,!/^\S+@\S+\.\S+$/.test(m.value.trim()),'Enter a valid email, like name@example.com.','#em');
if(!ok)return;
const out=['> verifying '+n.value.trim()+'...','> reserving upgrade: '+$('#u').value,'> you are number '+(12401+Math.floor(Math.random()*90))+' in line','> welcome to the future.'];
fm.hidden=true;$('#ok').hidden=false;let k=0;const o=$('#okText');
(function s(){o.textContent=out.slice(0,++k).join('\n');if(k<out.length&&!reduce)setTimeout(s,420);else if(k<out.length){k=out.length;s()}})()};
