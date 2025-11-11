// main.js — interactions for advanced demo

document.addEventListener('DOMContentLoaded', ()=>{
  // Smooth nav scroll
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', (e)=>{
      const href = a.getAttribute('href');
      if(href.length>1 && document.querySelector(href)){
        e.preventDefault();
        document.querySelector(href).scrollIntoView({behavior:'smooth', block:'start'});
      }
    })
  })

  // IntersectionObserver for reveal
  const reveals = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add('active');
        // optionally unobserve for performance
        io.unobserve(e.target);
      }
    })
  },{threshold:0.12});
  reveals.forEach(r=>io.observe(r));

  // Gallery modal
  const modal = document.getElementById('modal');
  const modalBody = modal.querySelector('.modal-body');
  const modalCaption = modal.querySelector('.modal-caption');
  const modalClose = modal.querySelector('.modal-close');
  function openModal(bg, caption){
    modalBody.style.backgroundImage = bg;
    modalCaption.textContent = caption || '';
    modal.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
  }
  function closeModal(){
    modal.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
  }
  document.querySelectorAll('.tile').forEach(tile=>{
    tile.addEventListener('click', ()=>{
      const bg = tile.style.backgroundImage || window.getComputedStyle(tile).backgroundImage;
      const title = tile.dataset.title || '';
      openModal(bg, title);
    })
  })
  modalClose.addEventListener('click', closeModal);
  modal.querySelector('.modal-backdrop').addEventListener('click', closeModal);
  document.addEventListener('keydown', (e)=>{ if(e.key==='Escape') closeModal(); });

  // Custom cursor
  const cursor = document.querySelector('.cursor');
  if(cursor){
    document.addEventListener('mousemove', (e)=>{
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
    });
    // enlarge on interactive
    const interactive = 'button, a, .tile, .btn';
    document.querySelectorAll(interactive).forEach(el=>{
      el.addEventListener('mouseenter', ()=>cursor.classList.add('enlarge'));
      el.addEventListener('mouseleave', ()=>cursor.classList.remove('enlarge'));
    })
  }

  // Hero blob parallax on mousemove (subtle)
  const hero = document.querySelector('.hero');
  const blob1 = document.querySelector('.blob.b1');
  const blob2 = document.querySelector('.blob.b2');
  if(hero && (blob1 || blob2)){
    hero.addEventListener('mousemove', (ev)=>{
      const r = hero.getBoundingClientRect();
      const x = (ev.clientX - r.left) / r.width - 0.5; // -0.5..0.5
      const y = (ev.clientY - r.top) / r.height - 0.5;
      if(blob1) blob1.style.transform = `translate(${x*-8}px, ${y*-6}px) rotate(${x*6}deg)`;
      if(blob2) blob2.style.transform = `translate(${x*12}px, ${y*10}px) rotate(${x*-8}deg)`;
    });
    // reset on leave
    hero.addEventListener('mouseleave', ()=>{
      if(blob1) blob1.style.transform='none';
      if(blob2) blob2.style.transform='none';
    })
  }

  // Mobile menu toggle (simple)
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if(menuToggle && nav){
    menuToggle.addEventListener('click', ()=>{
      nav.classList.toggle('open');
      if(nav.classList.contains('open')) nav.style.display='flex'; else nav.style.display='none';
    })
  }

  // Prevent contact form real submission in demo
  const form = document.querySelector('.contact-form');
  if(form){
    form.addEventListener('submit', (e)=>{ e.preventDefault();
      const btn = form.querySelector('button[type=submit]');
      btn.textContent = 'Sent ✓';
      btn.disabled = true; setTimeout(()=>{btn.textContent='Send';btn.disabled=false},2500);
    })
  }
});
