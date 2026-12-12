(function(){
  // mobile menu
  var burger=document.querySelector('.burger'), drawer=document.querySelector('.drawer');
  function setMenu(open){burger.setAttribute('aria-expanded',open);drawer.hidden=!open;document.body.style.overflow=open?'hidden':'';}
  burger.addEventListener('click',function(){setMenu(burger.getAttribute('aria-expanded')!=='true');});
  drawer.addEventListener('click',function(e){if(e.target.tagName==='A')setMenu(false);});

  // home / studio toggle
  var qty=document.querySelector('[data-studio-only]'), q=document.getElementById('qty');
  function syncFor(){qty.hidden=document.querySelector('input[name=for]:checked').value!=='Studio';}
  document.querySelectorAll('input[name=for]').forEach(function(r){r.addEventListener('change',syncFor);});
  document.querySelectorAll('[data-q]').forEach(function(b){b.addEventListener('click',function(){q.value=Math.max(1,(parseInt(q.value,10)||1)+parseInt(b.dataset.q,10));});});
  document.querySelector('[data-studio]').addEventListener('click',function(){document.querySelector('input[name=for][value=Studio]').checked=true;syncFor();});

  // waitlist (mock: nothing is sent)
  var form=document.querySelector('.list'), email=document.getElementById('email'), msg=document.querySelector('.list__msg');
  form.addEventListener('submit',function(e){
    e.preventDefault();
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())){email.setAttribute('aria-invalid','true');msg.className='list__msg';msg.textContent='Add an email so we can reach you.';email.focus();return;}
    email.removeAttribute('aria-invalid');
    var f=document.querySelector('input[name=for]:checked').value;
    msg.className='list__msg ok';
    msg.textContent=f==='Studio'?"You're on the list for "+q.value+" machines. We'll be in touch about your studio.":"You're on the list. You'll hear first when ordering opens.";
    form.reset();
  });

  // hotspots
  var parts=[
    ['Front platform','A fixed, steady place to step, kneel and plank, so the moving carriage has something to work against.'],
    ['Carriage','The part that slides. Lunges, planks, kneeling work and seated rows all happen here, slow and under control.'],
    ['Springs','The resistance. More springs aren\u2019t always harder; a lighter load often asks more of your core.'],
    ['The rail','Matte black, with the flowhouse wordmark on the side rail.'],
    ['Overhead cable straps','Set up high for long-lever upper-body work, so arms and back work through a full range.'],
    ['Back platform','The second fixed end. Long reaches, split stances and deep lunges travel between the two platforms.']
  ];
  var hs=[].slice.call(document.querySelectorAll('.hs')), panel=document.querySelector('.tour__panel'), dots=panel.querySelector('.tour__dots');
  parts.forEach(function(p,i){var d=document.createElement('button');d.setAttribute('role','tab');d.setAttribute('aria-label',p[0]);d.addEventListener('click',function(){show(i);});dots.appendChild(d);});
  function show(i){
    hs.forEach(function(h,j){h.classList.toggle('is-on',i===j);});
    [].forEach.call(dots.children,function(d,j){d.setAttribute('aria-selected',i===j);});
    panel.querySelector('.tour__n').textContent=('0'+(i+1)).slice(-2);
    panel.querySelector('.tour__t').textContent=parts[i][0];
    panel.querySelector('.tour__d').textContent=parts[i][1];
    panel.classList.remove('swap');void panel.offsetWidth;panel.classList.add('swap');
  }
  hs.forEach(function(h,i){h.addEventListener('click',function(){show(i);});});
  show(0);

  // customize interest
  var vmsg=document.querySelector('.vote__msg');
  document.querySelectorAll('.vote button').forEach(function(b){b.addEventListener('click',function(){
    b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');
    var n=document.querySelectorAll('.vote button[aria-pressed=true]').length;
    vmsg.textContent=n?'Noted, thank you. Join the list above and we\u2019ll tell you when '+(n>1?'these are':'it\u2019s')+' ready.':'Pick as many as you like.';
  });});

  // reveals
  var els=document.querySelectorAll('.world figure,.cust__img,.studios__card,.faq__list,.closer__copy');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12});
    els.forEach(function(el,i){el.setAttribute('data-r','');el.style.transitionDelay=(i%3)*90+'ms';io.observe(el);});
  }
})();
