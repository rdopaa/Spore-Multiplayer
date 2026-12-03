(() => {
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: .08 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    document.documentElement.classList.add('js-reveal');
  }
  const canvas = document.getElementById('galaxy');
  const ctx = canvas && canvas.getContext('2d');
  if (!ctx) return;
  function render() {
    const w = innerWidth, h = innerHeight, d = Math.min(devicePixelRatio || 1, 2);
    canvas.width = w*d; canvas.height = h*d; ctx.scale(d,d);
    let seed=1908; const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
    const cx=w*.69,cy=h*.38,scale=Math.min(w,h)*.75;
    const glow=ctx.createRadialGradient(cx,cy,0,cx,cy,scale);glow.addColorStop(0,'rgba(103,139,255,.17)');glow.addColorStop(1,'transparent');ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
    for(let i=0;i<6500;i++){const t=rand(),a=t*8+Math.floor(rand()*4)*Math.PI/2+(rand()-.5)*(.3+t*.5),x=Math.cos(a)*t*scale,y=Math.sin(a)*t*scale*.4;ctx.fillStyle='rgba(166,196,255,'+(.035+rand()*.3*(1-t))+')';ctx.fillRect(cx+x*.87-y*.5,cy+x*.5+y*.87,.6+rand()*1.7,.6+rand()*1.7);}
    for(let i=0;i<420;i++){ctx.fillStyle='rgba(224,240,255,'+(.2+rand()*.7)+')';ctx.beginPath();ctx.arc(rand()*w,rand()*h,.3+rand()*.95,0,Math.PI*2);ctx.fill();}
  }
  render();let pending;addEventListener('resize',()=>{clearTimeout(pending);pending=setTimeout(render,120);},{passive:true});
})();
