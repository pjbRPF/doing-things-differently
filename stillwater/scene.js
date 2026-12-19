{
  const topSection = document.querySelector('.top');
  const photo = document.querySelector('.lake img');
  const button = document.querySelector('.ripple');
  const water = document.querySelector('.lake canvas');
  const ctx = water.getContext('2d');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  // Cache just the part of the photograph around the drop. Displace the
  // reflected light along elliptical wave fronts until the lake settles.
  let frame;
  function drop(x, y) {
    if (!ctx || !photo.naturalWidth || reduced.matches) return;
    cancelAnimationFrame(frame);
    const {width:w,height:h} = photo.getBoundingClientRect();
    const ratio = Math.min(1.6, window.devicePixelRatio || 1);
    const scale = Math.max(w / photo.naturalWidth,h / photo.naturalHeight);
    const iw = photo.naturalWidth * scale, ih = photo.naturalHeight * scale;
    const offset = parseFloat(getComputedStyle(photo).objectPosition) / 100;
    const r = Math.min(w * .46,310);
    const sw = Math.ceil(r * 2 * ratio), sh = Math.ceil(r * .62 * ratio);
    water.width = sw;
    water.height = sh;
    Object.assign(water.style,{inset:'auto',left:(x-r)+'px',top:(y-r*.31)+'px',width:r*2+'px',height:r*.62+'px'});
    ctx.drawImage(photo,((w-iw)*offset-x+r)*ratio,((h-ih)/2-y+r*.31)*ratio,iw*ratio,ih*ratio);
    const base = ctx.getImageData(0,0,sw,sh).data;
    const out = ctx.createImageData(sw,sh);
    const start=performance.now();
    function animate(now) {
      const time=(now-start)/2500;
      if (time >= 1 || reduced.matches) {ctx.clearRect(0,0,sw,sh);return}
      const radius = 1 - (1-time)**1.75;
      const fade=(1-time)**1.7;
      out.data.fill(0);
      for (let row=1;row<sh-1;row++) {
        const v=row*2/sh-1;
        if (Math.abs(v)>radius+.08) continue;
        for (let col=0;col<sw;col++) {
          const u=col*2/sw-1;
          const distance=Math.sqrt(u*u+v*v), delta=radius-distance;
          if (delta < -.06 || delta>.37 || distance>1) continue;
          const factor=Math.min(1,(1-distance)*10,distance*25);
          const strength=fade*factor*Math.exp(-42*(delta-.09)**2);
          const wave=Math.cos(delta*55);
          const shifted=Math.max(0,Math.min(sh-1,Math.round(row+strength*wave*11*ratio)));
          const dest=(row*sw+col)*4, source=(shifted*sw+col)*4;
          const light=strength*(Math.sin(delta*55)*80+25);
          for (let c=0;c<3;c++) out.data[dest+c]=base[source+c]+light;
          out.data[dest+3]=base[source+3];
        }
      }
      ctx.putImageData(out,0,0);
      frame=requestAnimationFrame(animate);
    }
    frame=requestAnimationFrame(animate);
  }
  function updateMotion(){button.hidden = !ctx || reduced.matches}
  updateMotion();
  reduced.addEventListener('change',updateMotion);
  button.addEventListener('click',()=>drop(topSection.clientWidth*.43, topSection.clientHeight*.84));
  topSection.addEventListener('click',event=>{
    if(event.target.closest('a,button,p,h1,header')) return;
    const bounds = topSection.getBoundingClientRect();
    if (event.clientY - bounds.top > bounds.height * .55) drop(event.clientX-bounds.x,event.clientY-bounds.y);
  });
  window.addEventListener('resize',()=>{cancelAnimationFrame(frame);ctx?.clearRect(0,0,water.width,water.height)});
}
