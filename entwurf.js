(() => {
 const toggle=document.getElementById('urban-toggle'), gallery=document.getElementById('urban-gallery');
 toggle.addEventListener('click',()=>{
  const open=gallery.hidden;
  if(open) gallery.querySelectorAll('img[data-urban-src]').forEach(img=>{img.src=img.dataset.urbanSrc;delete img.dataset.urbanSrc;});
  gallery.hidden=!open; toggle.setAttribute('aria-expanded',String(open));
  toggle.innerHTML=open?'Weniger <span aria-hidden="true">−</span>':'Mehr <span aria-hidden="true">+</span>';
 });
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const layer=document.createElement('div'); layer.className='draft-splashes'; layer.setAttribute('aria-hidden','true');
 const spots=Array.from({length:6},(_,i)=>{const el=document.createElement('i');el.className='draft-splash'+(i%2?' warm':'');el.innerHTML='<svg viewBox="0 0 100 110"><path d="M44 31 C36 28 30 10 25 14 C19 19 34 31 29 37 C23 44 5 35 6 43 C7 50 25 47 28 55 C31 65 11 77 17 81 C24 86 33 67 42 71 C49 75 43 97 51 96 C59 95 51 76 60 71 C68 66 84 85 88 78 C92 70 73 64 74 55 C76 47 95 45 93 38 C91 31 77 44 69 37 C63 30 76 14 69 11 C61 7 59 29 51 31Z" fill="currentColor"/><g fill="currentColor"><ellipse cx="10" cy="19" rx="3" ry="5" transform="rotate(-30 10 19)"/><circle cx="86" cy="17" r="3"/><ellipse cx="93" cy="93" rx="3" ry="5"/><circle cx="10" cy="100" r="2"/><circle cx="35" cy="105" r="3"/></g></svg>';layer.append(el);return el;});
 const brush=document.createElement('div');brush.className='splash-brush';brush.innerHTML='<svg viewBox="0 0 60 170"><defs><linearGradient id="brush-metal"><stop stop-color="#7a7064"/><stop offset=".25" stop-color="#d9cdb6"/><stop offset=".43" stop-color="#fff5df"/><stop offset=".61" stop-color="#b9aa8a"/><stop offset="1" stop-color="#746855"/></linearGradient><linearGradient id="brush-wood"><stop stop-color="#253d2e"/><stop offset=".4" stop-color="#527252"/><stop offset=".53" stop-color="#8d9f76"/><stop offset=".67" stop-color="#436044"/><stop offset="1" stop-color="#243c2b"/></linearGradient><linearGradient id="brush-hair" x1="0" y1="0" x2=".5" y2="1"><stop stop-color="#816847"/><stop offset=".6" stop-color="#b0906a"/><stop offset="1" stop-color="#9a74b1"/></linearGradient></defs><path d="M25 112 Q25 74 29 15 Q31 4 33 15 Q38 74 38 112Z" fill="url(#brush-wood)" stroke="#354432" stroke-width=".6"/><path d="M30 19 L28 95" stroke="#d7d9b8" stroke-opacity=".45" stroke-width=".8"/><path d="M25 109 L38 109 L40 134 Q32 139 23 134Z" fill="url(#brush-metal)" stroke="#8c7c60" stroke-width=".5"/><path d="M25 113 H38 M24 130 H39" stroke="#8c7c60" stroke-width=".6"/><path d="M23 134 Q24 148 15 165 Q36 163 40 146 L40 134Z" fill="url(#brush-hair)"/><path d="M26 137 Q28 151 19 162 M30 137 Q33 151 23 161 M34 137 Q38 148 28 159 M37 137 Q40 149 33 156" stroke="#ead5b6" stroke-opacity=".6" stroke-width=".7" fill="none"/><path d="M20 154 Q28 160 36 151 Q31 164 15 165Z" fill="#9971b2"/><path d="M17 161 Q24 163 30 159" stroke="#d5b9e2" stroke-width="1" fill="none"/></svg>';layer.append(brush);document.body.append(layer);
 let lastY=scrollY,lastTime=0,index=0;
 addEventListener('scroll',()=>{
  if(innerWidth<1001||reduced.matches||performance.now()-lastTime<2400||Math.abs(scrollY-lastY)<170)return;
  lastTime=performance.now();lastY=scrollY;const left=Math.floor(index/3)%2===0;const top=25+Math.random()*28;brush.classList.remove('flick');brush.style.left=left?'0':'auto';brush.style.right=left?'auto':'0';brush.style.top=(top-13)+'%';brush.style.setProperty('--brush-flip',left?'1':'-1');
  const burst=[spots[index++%6],spots[index++%6],spots[index++%6]];
  burst.forEach((spot,i)=>{spot.classList.remove('pop');spot.style.top=(top+i*12)+'%';spot.style.left=left?'2px':'auto';spot.style.right=left?'auto':'2px';spot.style.animationDelay=(.35+i*.15)+'s';});
  requestAnimationFrame(()=>{brush.classList.add('flick');burst.forEach(spot=>spot.classList.add('pop'));});
 },{passive:true});
})();
