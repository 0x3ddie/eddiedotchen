// Six original square-dot dishes in one standalone web component.
;(() => {
'use strict'
if(customElements.get('small-plate')) return

// All six dishes are drawn in the same 120 × 76 coordinate system.
function pen(ctx, Path){
  const path = d => typeof d === 'string' ? new Path(d) : d
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  function seed(value){
    return () => {
      value ^= value << 13
      value ^= value >>> 17
      value ^= value << 5
      return (value >>> 0) / 4294967296
    }
  }
  function fill(d,c){ctx.fillStyle=c; ctx.fill(path(d))}
  function stroke(d,c,w=1){ctx.lineWidth=w;ctx.strokeStyle=c;ctx.stroke(path(d))}
  function oval(x,y,a,b,c,r=0) {
    ctx.beginPath()
    ctx.ellipse(x,y,a,b,r,0,Math.PI*2)
    ctx.fillStyle=c
    ctx.fill()
  }
  function box(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
  function clip(d,fn){
    ctx.save()
    ctx.clip(path(d))
    fn()
    ctx.restore()
  }
  return {ctx,seed,fill,stroke,oval,box,clip}
}
function porcelain(p) {
  const {fill,stroke,box,oval,clip}=p
  const dark='#435e76', blue='#6c8796', silver='#9eb4bb', rim='#d4dedc', glaze='#f0efe2', white='#fffcf1'
  oval(62,69.7,37,2.9,'#b9bfb386')
  oval(60,68.5,22,2.4,'#868c80')
  fill('M38 64h44v4.5Q60 72.5 38 68Z',dark)
  fill('M39 64h38v4Q62 71 39 67Z',silver)
  fill('M43 64h21v4.5Q48 69 43 67Z',glaze)
  const bowl='M8 50C11 59 34 68 60 68C86 68 109 59 112 50Z'
  fill(bowl,dark)
  clip(bowl,()=>{
    fill('M9 50Q17 65 57 66Q99 67 111 50Z',blue)
    fill('M10 50Q22 65 53 66Q90 67 102 51Z',rim)
    oval(47,54,28,11,glaze)
    stroke('M10 51C18 68 100 69 110 51',dark,1.55)
  })
  oval(60,50,52.3,13,dark)
  oval(59.6,49.5,51.8,12.25,silver)
  oval(59,49.8,50.3,11.7,white)
  oval(60,50,48.8,11,blue)
  oval(60,50,47.8,9.95,glaze)
  oval(60,50,43,8.3,rim)
  oval(61,50,41,7.6,'#f6f5e9')
  oval(59,51.3,39.5,5.8,'#c1c8ba')
  oval(60,52.7,33,4.7,'#909e94')
  // A hand-painted pattern beneath the lip.
  for(let i=0;i<=32;i++){
    const a=Math.PI*(i+.5)/33,dx=Math.cos(a),dy=Math.sin(a)
    const x=60+45*dx,y=49.5+9.4*dy
    if(i%2)oval(x,y,.9,.85,dark)
    else stroke('M'+(x-dx*1.3)+' '+(y-dy*.65)+' l'+(2.7*dx)+' '+(1.5*dy),blue,1.3)
  }
  stroke('M11 52Q19 58 39 60',white,1)
}
function dots(ctx,source,size) {
  const d=source.data
  const r=pen(ctx,null).seed(921037)
  const matrix=[0,11,3,9,14,6,12,5,2,8,1,10,13,4,15,7]
  const step=source.width/120
  for(let y=0;y<76;y++) for(let x=0;x<120;x++) {
    let red=0,green=0,blue=0,total=0
    for(let b=0;b<step;b++)for(let a=0;a<step;a++){
      let n=((y*step+b)*source.width+x*step+a)*4,weight=d[n+3]*((a===2 && b===2) ? 22 : 1)
      total+=weight;red+=d[n]*weight;green+=d[n+1]*weight;blue+=d[n+2]*weight
    }
    const test=(matrix[(y%4)*4+x%4]+.5)/16
    const cover=total/((step*step+21)*255)
    const noise=r()
    if(!total || cover < test*.5+noise*.3+.03)continue
    const L=(red*.25+green*.65+blue*.1)/total
    const k=L>235?.50:L<135?.76:.67
    const pattern = test*.8+noise*.2
    const w=pattern<.24?.94:pattern<k?.81:.62
    const tone=24+noise*21
    const ink=c=>Math.max(0,Math.min(255,Math.round((c/total*.84+L*.16)*1.12-tone)))
    ctx.fillStyle='rgb('+ink(red)+','+ink(green)+','+ink(blue)+')'
    ctx.fillRect(x*size,y*size,w*size,w*size)
  }
}

function spaghetti(p){
  const {seed,fill,stroke,oval,clip}=p
  const rnd=seed(7753)
  const amber='#af5723', ochre='#d27b26', gold='#f6ad35', egg='#ffdc79', sun='#ffedaa'
  const vermilion='#ca3921', red='#a62c1b', scarlet='#e65021', tomato='#ff8152'
  const shade='#374c34', herb='#527737', lime='#95ab4c'
  oval(61,51,39,6.2,'#867450')
  oval(59,50,38,6.6,amber)
  const nest='M21 51Q20 45 27 43Q29 35 38 35Q47 25 61 28Q85 25 89 39Q95 39 98 50Q88 57 60 57Q31 57 21 51'
  fill(nest,'#bf5b1e')
  function noodle(d,w=2.55,col=egg) {
    stroke(d,'#78341c',w+2.1)
    stroke(d,ochre,w+.32)
    stroke(d,col,w)
  }
  // Long strands crossing the mound in and out of the sauce.
  noodle('M22 49 C23 38 47 45 67 36 Q80 30 91 46',3)
  noodle('M27 48 C26 38 36 32 58 35 S89 30 92 48',2.25)
  noodle('M19 51 C21 40 33 43 47 38 S74 31 79 42',2.35,gold)
  noodle('M26 51 Q36 46 54 47 Q65 47 78 42 Q96 32 98 51',2.9)
  noodle('M73 35 Q94 38 93 52',2.8,gold)
  noodle('M61 33 Q88 32 90 47 Q90 52 77 54')
  noodle('M36 53 C16 49 45 43 59 42 Q86 41 85 49 Q85 53 60 55')
  noodle('M29 46 C24 35 41 35 58 38 C79 41 82 45 82 49',2.7,gold)
  noodle('M34 50 Q42 44 66 50 Q81 53 97 48',2.6)
  noodle('M90 51 Q87 56 65 54 Q52 52 40 52 Q24 53 20 51',2.4,gold)
  noodle('M45 53 C41 43 57 49 70 45 Q80 42 79 36',2.2)
  noodle('M52 55 Q48 45 62 45 Q71 45 77 40',2.3)
  noodle('M60 54 C56 47 73 52 79 45',2.4,gold)
  noodle('M27 50 Q40 58 70 55 Q95 51 97 52',2.3)
  noodle('M34 53 C28 41 42 47 53 40 Q62 35 71 37',2.6)
  noodle('M38 54 Q32 51 48 47 Q58 46 61 40',2.15,gold)
  // Chunky tomato sauce and a few highlights.
  const sauce='M29 39Q27 36 34 34Q36 27 44 28Q46 21 58 23Q65 20 70 24Q79 23 82 29Q88 29 90 35C94 41 86 41 85 38Q81 33 78 39C76 44 71 44 69 39Q65 36 61 41C58 49 53 48 53 43Q53 38 47 40Q40 44 37 39Q35 37 29 39Z'
  fill(sauce,red)
  clip(sauce,()=>{
    oval(56,29,35,9,vermilion)
    for(let i=0;i<52;i++)oval(30+rnd()*58,22+rnd()*17,1+rnd()*4,1+rnd()*3,[red,scarlet,vermilion,tomato][floorIndex(i)],rnd()-.5)
    function floorIndex(i){return i%9===0?3:i%4===0?0:i%2?1:2}
  })
  oval(55.5,42.5,1.7,2.8,scarlet)
  for(const [x,y] of [[24,46],[88,46],[69,51]]){
    oval(x,y,5,4.6,red)
    oval(x-.6,y-1,4.4,3.6,vermilion)
    oval(x-1.3,y-2.4,2.5,1.6,tomato,-.5)
    oval(x-2,y-2.7,1.4,.65,sun,-.5)
  }
  for(let i=0;i<18;i++){
    const x=34+rnd()*49,y=28+rnd()*23
    oval(x,y,1.65,.83,i%3===0?shade:i%3===1?herb:sun,rnd()*Math.PI)
  }
  // Two bright basil leaves.
  fill('M59 28Q48 30 42 14Q57 12 59 28',shade)
  fill('M59 27Q48 27 43 14Q55 19 59 27',herb)
  fill('M59 26Q55 13 42 14Q56 19 59 26',lime)
  fill('M57 27C56 18 65 12 77 13Q75 27 57 27',shade)
  fill('M58 26Q58 13 76 13Q66 18 58 26',herb)
  stroke('M56 28Q63 20 71 17',lime,1.4)
  fill('M60 28Q67 20 75 25Q70 32 60 28',herb)
  stroke('M59 28Q63 25 72 25',lime,1.5)
}

// Shakshuka in a two-handled black iron skillet.
function shakshuka(p) {
  const {fill,stroke,clip,oval,seed,ctx}=p
  const random=seed(565823)
  const iron='#20282c',coal='#363c42',slate='#536063',edge='#7e8988'
  const parsley='#46712e',green='#71923a',light='#99ac47'
  const rust='#982910',wine='#762415',scarlet='#ce371d',red='#ed5225',coral='#fe7a3a'
  oval(62,69.4,40,3.7,'#a9ada18c')
  oval(60,67,33,3.4,iron)
  const pan='M12 38L108 38Q105 59 97 62C80 71 42 71 24 62Q17 58 12 38Z'
  fill(pan,iron)
  clip(pan,()=>{
    fill('M13 39L105 40Q96 70 31 62L21 58Z',coal)
    fill('M14 46Q23 51 41 54L43 64Q30 63 21 57Z',slate)
    fill('M20 52L25 54L29 60L24 58Z',edge)
    stroke('M20 54Q55 73 99 55',slate,1.3)
    for(let i=0;i<76;i++)oval(random()*90+15,49+13*random(),1.2,.8,i%2?'#858d8d56':'#2321275e')
  })
  for(const d of ['M17 36Q1 29 4 38Q7 44 17 45','M103 36Q120 29 116 38Q114 43 103 45']){
    stroke(d,iron,4.1)
    stroke(d,slate,1.6)
  }
  oval(60,38,48.4,21.2,iron)
  oval(60,37.4,47.2,19.8,edge)
  oval(60,37,46,18.8,iron)
  oval(60,38.2,44,16.8,wine)
  // A pair of blistered flatbread triangles for dipping.
  function pita(x,y,a) {
    ctx.save()
    ctx.translate(x,y);ctx.rotate(a)
    const wedge='M-20 10Q-20 -3 -13 -14Q-9 -16 -7 -14L19 9Q18 13 10 13L-17 15Q-21 15 -20 10Z'
    fill(wedge,'#a36131')
    clip(wedge,()=>{
      fill('M-18 13Q-17 -4 -12 -13L-6 -15L19 8Q9 11 -18 13','#e3ab57')
      fill('M-15 9Q-17 1 -11 -13L12 7Z','#ffda87')
      stroke('M-17 3L-14 -9L-10 -13L6 1','#ffe7ae',2)
      for(let i=0;i<20;i++)oval(-17+27*random(),-11+20*random(),random()*2.7+.8,random()*1.4+.6,i%3?'#c48136':'#965028',-.35)
    })
    ctx.restore()
  }
  pita(46,19,.11)
  pita(32,25,-.26)
  const stew='M16 40Q16 29 39 28C53 25 59 21 81 24Q103 28 104 40C102 60 19 61 16 40Z'
  fill(stew,scarlet)
  clip(stew,()=>{
    const colors=[rust,scarlet,red,coral,wine,scarlet,rust,red]
    for(let i=0;i<240;i++){
      const x=16+random()*88,y=23+random()*33
      const a=random()-.5
      oval(x,y,random()*4.2+1.2,random()*2+.7,colors[i%8],a)
      if(i%4===0)oval(x-1,y-1,2,.8,coral,a)
    }
    for(let i=0;i<14;i++){
      let x=random()*75+22,y=random()*24+26
      stroke('M'+x+' '+y+'q3 4 8 -1',i%4?'#9b2918':'#ff941d',2.3)
    }
  })
  function egg(x,y,a,z){
    ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(z,z)
    const white='M-14 -1C-14 -9 -6 -8 -3 -9Q5 -11 9 -7C18 -4 14 2 13 4C10 9 6 6 1 9C-5 11 -7 6 -12 6Q-17 4 -14 -1Z'
    stroke(white,rust,2.7)
    fill(white,'#dea86d')
    clip(white,()=>{
      oval(-1,-2,14.6,10.4,'#ffecd0')
      oval(0,-2.1,12.6,9.5,'#fffcdf')
      oval(7,2,5.4,3,'#fffef6')
      oval(-8,1,6,5,'#fffef7')
      for(let i=0;i<11;i++){
        const t=i*.59
        oval(11.6*Math.cos(t),Math.sin(t)*6.2,1.3,1,i%3?'#ffc682':'#ffe9ab',t)
      }
    })
    oval(.2,-.6,6.85,5.85,'#e47116')
    oval(-.15,-1.2,6.35,5.3,'#ffa519')
    oval(-1.2,-2.3,5.1,3.6,'#ffc920')
    oval(-2.8,-3.2,2.6,1.3,'#fff1a1',-.53)
    ctx.restore()
  }
  egg(35,38,.16,.9)
  egg(78,32,.09,1.05)
  egg(59,45,-.12,1)
  // Roughly chopped flat-leaf parsley and a twist of black pepper.
  for(let [x,y] of [[22,33],[42,29],[52,32],[91,30],[87,43],[95,40],[80,48],[40,48],[26,45],[60,26],[74,41],[49,43]]){
    oval(x,y,3.3,1.6,parsley,.48)
    oval(x+2,y-.5,2.1,1.3,green,-.73)
    oval(x-.9,y-1.4,1.9,1.2,light,-.18)
  }
  for(let i=0;i<43;i++){
    const a=random()*2*Math.PI,k=random()*.99
    oval(60+39*Math.cos(a)*k,39+14*Math.sin(a)*k,.6+random()*.44,.63,i%3?'#46311d':parsley,a)
  }
  stroke('M22 50Q37 57 58 57',edge,1.2)
}

// Sashimi moriawase on a long indigo platter.
function mori(p){
  const {fill,stroke,clip,oval,ctx,seed}=p
  const r=seed(1403)
  const leaf='#2c563f',jade='#558247',lime='#9cbf4c',lemon='#eaa91e',cream='#fff2cf'
  oval(61,69,47,3.1,'#b4bcb286')
  fill('M17 60H103L99 69H20Z','#232833')
  fill('M4 55L116 55Q115 63 108 65Q61 70 12 65Q7 64 4 55','#39414b')
  fill('M7 57L111 57L105 62Q60 67 11 63Z','#686869')
  const slab='M4 55L14 38Q59 42 106 38L116 55Q118 59 110 60Q58 65 9 60Q3 59 4 55'
  fill(slab,'#283947')
  stroke(slab,'#5a6f79',1.3)
  stroke('M7 57Q60 64 114 57','#83949b',1.5)
  stroke('M9 59Q60 65 110 59','#303c44',1)
  for(let i=0;i<64;i++)oval(8+r()*103,52+8*r(),1.6,.7,i%4?'#465862':'#928f7c')
  function shiso(x,y,angle,size){
    ctx.save()
    ctx.translate(x,y);ctx.rotate(angle);ctx.scale(size,size)
    const outline='M0 0Q-12 -2 -15 -13L-12 -12L-15 -21L-11 -19L-12 -27L-8 -25L-7 -32L-5 -30L0 -40L5 -30L6 -33L8 -25L11 -27L10 -19L15 -22L12 -13L16 -15Q13 -5 0 0Z'
    fill(outline,leaf)
    clip(outline,()=>{
      fill('M-16 -34L2 -40L-2 -16L1 2L-20 -5Z',jade)
      stroke('M0 -2Q-3 -20 0 -36',lime,1.3)
      for(let y=-26;y<-4;y+=7){
        stroke('M-1 '+y+'l-8 -7m8 7l9 -7','#87a552',1.25)
      }
    })
    ctx.restore()
  }
  shiso(44,46,-.84,.88)
  shiso(38,46,-.24,.96)
  shiso(59,47,.27,1.05)
  shiso(75,50,.69,1)
  shiso(78,51,1.12,.79)
  // Hand cut daikon, loosely rolled.
  function daikon(x,y,w,h){
    oval(x,y,w,h,'#b5bca9')
    for(let i=0;i<29;i++){
      let left=x-4+(r()-.5)*w*1.35, base=y+6*r()
      let points='M'+left+' '+base+'q-3 '+(-h*1.8)+' 9 '+(-h*1.4)+'q6 1 8 '+h
      stroke(points,i%4===0?'#a6ad95':i%2?'#fff9e8':'#e0e4ce',1.45)
    }
  }
  daikon(46,35,12,10)
  daikon(86,40,11,8)
  // Three slices of sea bream with a delicate skin edge.
  for(let i=0;i<3;i++){
    ctx.save()
    ctx.translate(88+i*3,39+i*4)
    ctx.rotate(-.83+i*.28)
    const tai='M-13 4Q-8 -9 -1 -11C7 -12 11 -3 13 2Q0 5 -13 4Z'
    stroke(tai,'#bb8c80',2.4)
    fill(tai,'#efcbb8')
    clip(tai,()=>{
      for(let j=0;j<6;j++)stroke('M'+(-5+j*4)+' -11l-8 14','#fff3d9',2)
      stroke('M-10 -3Q0 -16 8 -5','#bf6767',2.6)
    })
    ctx.restore()
  }
  // Maguro, cut in thick, square-ended slices.
  for(let i=2;i>=0;i--){
    ctx.save()
    ctx.translate(28+i*7,50-i*3.7)
    ctx.rotate(-.14+i*.13)
    const cut='M-12 -3L-7 -18Q-6 -20 2 -19L14 -16L9 1L-10 1Z'
    fill('M-12 -3L12 -9L10 3L-9 3Z','#731f34')
    stroke(cut,'#7d2232',1.7)
    fill(cut,'#be3442')
    clip(cut,()=>{
      fill('M-12 -6L-7 -19L11 -16L7 -4Z','#d9444b')
      for(let j=0;j<5;j++)stroke('M'+(-5+j*5)+' -20q-3 11 -13 21','#ed6c6e',1.28)
      stroke('M-7 -18L11 -16','#ff9691',2.2)
    })
    ctx.restore()
  }
  // Salmon belly, pale ribbons of fat tracing the grain.
  for(let i=2;i>=0;i--){
    ctx.save()
    ctx.translate(53+10*i,54-i*3.7)
    ctx.rotate(-.26+i*.04)
    const cut='M-13 0L-8 -16Q-7 -19 -4 -19L9 -18Q11 -18 13 0Z'
    fill('M-13 -2L13 -4L11 3L-12 3Z','#b74b25')
    stroke(cut,'#ae421e',2.6)
    fill(cut,'#f67b3d')
    clip(cut,()=>{
      stroke('M-11 -16L9 -17','#ffa866',4)
      for(let j=-6;j<19;j+=6)stroke('M'+j+' -21Q'+(j-1)+' -7 '+(j-13)+' 3',cream,1.95)
      stroke('M10 -17L6 -7L8 1','#ffdda1',1.8)
    })
    ctx.restore()
  }
  // Small golden chrysanthemum, sudachi citrus wedge and wasabi.
  ctx.save();ctx.translate(83,49);ctx.rotate(-.42)
  fill('M-9 -6Q-9 9 10 4L12 -3Z','#3a6739')
  fill('M-9 -6Q-8 6 12 -3L12 -5Z','#b9c955')
  stroke('M-9 -6L12 -5M-3 0L1 -5L5 0',cream,1.6)
  ctx.restore()
  oval(95,54,8,3.4,'#567732')
  fill('M88 54L90 48L94 46L97 47L101 53Q98 57 88 54Z',lime)
  stroke('M90 52L94 47M94 53L97 49','#dede7e',1.65)
  for(let i=0;i<13;i++){
    const a=i*2*Math.PI/13
    oval(26+Math.cos(a)*5.2,51+Math.sin(a)*3.6,4.1,1.7,i%3?'#ffc726':'#ffe083',a)
  }
  oval(26,51,4.1,2.8,lemon)
}

function bibimbap(p) {
  const {fill,stroke,oval,clip}=p
  const r=p.seed(419)
  // Dolsot with a thick, burnished lip and flecks of lighter stone.
  oval(63,69.5,41,3.1,'#b9bfb386')
  oval(60,68,32,2.6,'#777a70')
  oval(60,65,30,4.5,'#161921')
  const pot='M9 30C10 56 24 68 59 68 Q108 68 111 30Z'
  fill(pot,'#27282b')
  clip(pot,()=>{
    oval(46,42,44,23,'#444442')
    oval(39,44,33,18,'#525554')
    fill('M12 36Q25 56 58 57 Q38 65 14 49Z','#7b807f')
    stroke('M9 34C16 66 100 64 111 34','#151515',2.5)
    stroke('M19 51Q25 58 42 60','#94958f',1.6)
    for(let i=0;i<180;i++) oval(12+r()*94,40+r()*26,.38+r()*.6,.35+r()*.38,i%3?'#191b2090':'#9097978c')
  })
  oval(60,30,51,24.6,'#1a1c20')
  oval(60,29,50.7,24.2,'#797b79')
  oval(60,29,49,23,'#3d4041')
  stroke('M11 31Q11 15 43 8 M13 36Q22 49 54 52','#868984',1.5)
  oval(60,29,46.5,21.6,'#191b1b')
  // The rim overlaps the food at the front. At the back the vegetables mound up.
  const inside='M14 28Q14 13 40 8 Q60 2 81 8 Q106 15 106 28 C106 57 14 57 14 28Z'
  clip(inside,()=>{
    oval(60,31,45,20,'#e6d8b9')
    for(let i=0;i<35;i++) {
      const a=Math.PI*i/34
      oval(60+43*Math.cos(a),30+18*Math.sin(a),1.5,.9,i%3?'#fffde1':'#bcaf94',a-.85)
    }
    // Spinach namul, with twisted stems and folded leaves.
    fill('M15 29Q16 15 43 10L59 26L35 32Z','#254932')
    for(let i=0;i<22;i++) {
      const x=17+r()*29, y=22+r()*9-(x-17)*.41
      oval(x,y,5,2.3,i%2?'#2b6639':'#52853b',r()-.3)
      stroke('M'+x+' '+y+'q5 -2 11 3',i%2?'#79a93a':'#244930',1.7)
    }
    // Shiitake slices at the back.
    oval(61,15,19,8,'#603c2a')
    for(let i=0;i<4;i++) {
      const d='M'+(43+6.1*i)+' '+(12-2*Math.sin(i))+'q8 -6 13 7'
      stroke(d,'#402519',6)
      stroke(d,'#a5683b',3.9)
      stroke('M'+(43+6.1*i)+' '+(13-2*Math.sin(i))+'q8 -6 13 7','#e6bb83',1.8)
    }
    // Julienne carrots.
    fill('M69 27L74 8Q99 10 104 23L77 30Z','#b04313')
    for(let i=0;i<11;i++){
      const u=76+2.65*i,v=9+1.39*i
      const stick='M'+u+' '+v+'l'+(-11-r()*7)+' '+(11-i*.57+r()*3)
      stroke(stick,'#bb4210',3.6)
      stroke(stick,i%3?'#fa7b19':'#ffac36',2.5)
    }
    // Half-moons of sautéed zucchini.
    for(let i=0;i<5;i++) {
      const x=93-i*2,y=28+3.1*i
      oval(x,y,13,4.7,'#285739',-.24)
      oval(x-1,y-.95,11,3.9,i%2?'#8fb84d':'#b8ca4b',-.24)
      oval(x-2,y-1.3,7,1.9,'#d5d67c',-.24)
    }
    // Bean sprouts.
    fill('M14 30Q25 26 47 25L50 35L27 43Z','#d3ab52')
    for(let i=0;i<12;i++) {
      const x=17+r()*12+i*.8,y=28.3+i*1.25
      const d='M'+x+' '+y+'q4 -4 9 -2t11 -3'
      stroke(d,'#bf8330',2.7)
      stroke(d,i%3?'#fff2bf':'#f7d567',1.8)
      oval(x,y,2,1.6,'#f6b623',-.55)
    }
    // Bulgogi.
    fill('M26 44Q37 36 48 30L64 35L60 52Z','#6b3526')
    for(let i=0;i<30;i++) {
      const x=31+r()*28,y=43+r()*7-(i%2)*6
      oval(x,y,4,2.5,i%3?'#8c482c':'#51291b',r()-.5)
      oval(x-1,y-1,2.5,1.4,i%3?'#c87c49':'#9a593e',r()-.5)
    }
    // Gochujang.
    fill('M58 48 Q53 38 63 35 Q76 29 81 37 Q91 43 75 47 Q69 53 58 48Z','#932011')
    oval(69,41,12,5.2,'#d33419',-.14)
    stroke('M61 43Q62 39 72 38','#f26336',1.8)
    // The egg sits above the toppings.
    const white='M40 24Q41 19 48 19Q55 15 62 16Q68 14 74 18Q84 19 81 26Q85 31 76 34Q74 38 64 37Q54 40 48 35 Q38 35 39 30 Q36 26 40 24Z'
    stroke(white,'#9e7234',2.7)
    fill(white,'#f8eab9')
    oval(60,26,20,10,'#fffef6')
    oval(60.5,26.25,10.4,7.4,'#e06c04')
    oval(60,25,10,7,'#ffad08')
    oval(58,24,7.3,5.5,'#ffca12')
    oval(56,22.5,3.1,1.5,'#ffe68a',-.26)
    // Toasted sesame.
    for(const [x,y] of [[31,19],[34,23],[38,17],[43,42],[47,44],[55,42],[69,43],[75,41],[88,30],[91,33],[96,29]]) {
      oval(x,y,1.5,.76,'#fce3a5',r()*2-.75)
    }
  })
}

// Phở bò with bánh phở, rare beef, Thai basil, lime, and fresh chile.
function pho(p) {
  const {ctx,fill,stroke,oval,clip}=p, random=p.seed(47543)
  const ink='#204573', blue='#436fa1', shadow='#7796af', glaze='#d3e1e5', white='#fffdf1'
  oval(62,69.9,37,2.9,'#b9bfb386')
  oval(60,68.6,25,2.1,'#8f978f')
  // Foot ring, white porcelain, and painted blue lotus border.
  fill('M39 61 H81 V67 Q60 73 39 67Z',ink)
  fill('M40 62 H79 V66 Q60 71 40 66Z',shadow)
  fill('M42 62 H67 V67 Q56 68 42 66Z',glaze)
  const bowl='M8 26 C12 51 29 66 59 66 C90 66 108 51 112 26Z'
  fill(bowl,blue)
  clip(bowl,()=>{
    fill('M9 26 C13 51 33 65 56 65 C86 65 105 48 110 26Z',shadow)
    fill('M10 26 C16 60 44 64 53 64 C82 64 101 44 101 26Z',glaze)
    oval(47,32,33,29,white)
    stroke('M10 32 C18 57 99 57 110 32',ink,2)
    stroke('M11 36 C21 59 98 59 108 36',blue,1)
    for(const [x,y,r,s] of [[21,46,.78,.58],[32,52,.44,.82],[45,56,.2,.92],
      [60,57,0,1],[75,56,-.2,.92],[88,52,-.44,.82],[99,46,-.78,.58]]){
      ctx.save()
      ctx.translate(x,y)
      ctx.rotate(r)
      ctx.scale(s,.83)
      fill('M0 4 Q-5 0 0 -4 Q5 0 0 4 M-1 4 Q-7 3 -7 -2 Q-2 -2 -1 4 M1 4 Q7 3 7 -2 Q2 -2 1 4',ink)
      ctx.restore()
    }
    stroke('M16 46 C35 70 86 70 104 46',blue,1.6)
  })
  oval(60,26,52,20.8,ink)
  oval(60,26,51.3,20,white)
  oval(60,26,49,18.7,blue)
  oval(60,26,48.1,17.8,glaze)
  oval(60,27.5,47.6,16.3,'#906037')
  oval(60,28.4,46.9,15.7,'#cc8740')
  oval(62,27.7,42,13,'#efb85f')
  const broth='M13 28 C13 9 107 8 107 28 C107 49 13 49 13 28'
  clip(broth,()=>{
    // Golden broth, beads of fat, and the folds of the flat rice noodles.
    for(let i=0;i<85;i++){
      oval(14+random()*92,14+random()*30,.5+random()*1.6,.9,i%2?'#a96431':'#ffe495')
    }
    const ribbon=[
      'M37 22 C29 12 62 11 65 18 S48 33 69 32 S88 17 97 29 Q101 37 86 38',
      'M43 21 C62 21 59 44 79 38 S88 20 100 23',
      'M45 24 C60 24 57 45 74 43 S95 38 95 32 Q95 23 84 26 Q75 29 81 38',
      'M46 32 C56 43 73 43 76 32 S65 18 82 17',
      'M51 14 C75 12 58 29 70 28 S87 16 101 27',
      'M49 40 C61 46 67 37 64 30 S68 19 78 21 S101 37 89 41',
      'M41 44 C51 33 77 40 80 29 S93 19 98 24'
    ]
    for(const d of ribbon) {
      stroke(d,'#ae713d',4.1)
      stroke(d,'#fff1c9',2.7)
    }
    // Slices of beef, gently pink in the middle.
    for(const [x,y,r,scale] of [[19,28,-.56,1.1],[23,34,-.52,1.18],[32,38,-.52,1.01],[42,40,-.45,.99]]) {
      ctx.save()
      ctx.translate(x,y)
      ctx.rotate(r)
      ctx.scale(scale,1)
      const slice='M-1 0 Q-1 -6 4 -6 Q9 -10 15 -7 Q22 -6 23 -1 Q20 4 14 3 Q7 2 2 4 Q-2 2 -1 0Z'
      fill(slice,'#693d29')
      fill('M.4 -1 Q0 -5 4 -5 Q9 -9 15 -6 Q21 -6 21 -1 Q18 3 14 2 Q7 1 2 2 Q0 2 .4 -1','#e69c75')
      fill('M2 -1 Q9 -8 14 -5 Q18 -5 19 -2 Q14 2 9 0 Q5 -1 2 1Z','#ae4936')
      stroke('M2 -3 Q6 -6 9 -3 T16 -3','#f5b995',1.3)
      ctx.restore()
    }
    stroke('M17 32 Q22 38 34 39 M70 42 Q86 41 93 37','#ffdf91',1.6)
    stroke('M22 29 C18 23 35 15 42 23 C46 26 35 31 30 30 M45 29 Q57 35 63 24','#f5ebcf',1.9)
  })
  // A cut lime wedge with bright pith.
  fill('M68 13 L95 9 Q97 25 79 24 Q69 22 68 13','#42752f')
  fill('M68 13 L95 9 C93 24 70 25 68 13','#eaf2ac')
  fill('M70 13 L93 9 Q89 18 83 18.5 Q74 20 70 13','#a9c527')
  stroke('M74 17 L81 11 L80 19 M81 11 L87 17 M69 13 L94 9','#fffac6',1.4)
  // A sprig of basil on top.
  for(const [r,hue,hi,s] of [[-1.27,'#356439','#75a236',1],[-.63,'#284e2c','#658f32',1.04],[.36,'#345d23','#8ba735',1.06],[1.3,'#30622e','#72982e',.85]]) {
    ctx.save()
    ctx.translate(54,23)
    ctx.rotate(r)
    ctx.scale(s,s)
    fill('M0 0 Q-10 -10 0 -19 Q11 -10 0 0Z',hue)
    fill('M0 0 Q-10 -10 0 -19Z',hi)
    stroke('M0 1 L0 -13','#aac253',1.2)
    ctx.restore()
  }
  // Chopped scallion and slices of bird's eye chile.
  for(const [x,y,a] of [[26,18,.5],[54,26,-.32],[84,29,-.5],[69,38,.38],[49,37,.67],[95,31,.4],[67,22,-.4],[56,32,-.8],[33,30,.66]]){
    oval(x,y,2.6,1.9,'#346328',a)
    oval(x,y-.15,1.4,1,'#b4d057',a)
    oval(x+3,y-2,1.6,1,'#60872c',-a)
  }
  for(const [x,y,a] of [[35,21,-.3],[61,27,.45],[77,32,-.59]]){
    oval(x,y,5.6,3.6,'#ae2f14',a)
    oval(x,y-.7,5.6,3.6,'#f13618',a)
    oval(x,y-.7,3.2,1.7,'#ffd782',a)
    oval(x,y-.7,2,1,'#ad5017',a)
    oval(x-1.7,y-.6,1,.72,'#fff2b6',a)
  }
}

function tacos(p) {
  const {fill,stroke,oval,clip,ctx,box}=p, rand=p.seed(5156)
  // A shallow Talavera plate, with little saffron blossoms on cobalt enamel.
  const cobalt='#25467b', ivory='#fff3d7', ochre='#f4ad33'
  oval(62,70,40,2.8,'#bbb9a565')
  oval(60,68.5,29,2,'#6b716997')
  fill('M6 48C10 62 42 69 60 69S110 63 114 48Z','#243962')
  fill('M7 48C14 62 44 68 60 68S106 61 111 48Z','#73959b')
  fill('M11 49Q24 65 62 66L79 60Z',ivory)
  oval(60,48,54,16.5,cobalt)
  oval(60,47.5,53.5,15.5,ivory)
  oval(60,47,52,15.2,cobalt)
  oval(60,47,47,11.3,ochre)
  oval(60,47,46,10.3,'#fff6d9')
  oval(61,50,39,7.8,'#f3e2bd')
  oval(59,51,36,5.2,'#ad8550')
  for(let i=0; i<29;i++) {
    const t=(i+.5)*Math.PI/29,x=60+49.3*Math.cos(t), y=47+13*Math.sin(t)
    if(i%2){
      oval(x,y,2.4,1.6,ochre)
      oval(x,y,.8,.8,'#b64e2c')
    }else {
      oval(x-1.2,y,1.7,.88,ivory,.5)
      oval(x+1.2,y,1.7,.88,ivory,-.5)
    }
  }

  function tortilla(x,y,angle) {
    ctx.save()
    ctx.translate(x,y)
    ctx.rotate(angle)
    // The rear fold and its warm, shadowed inside.
    fill('M-11 -1C-18 -3 -19 -13 -18 -22C-16 -36 1 -41 9 -31L13 -19L-3 -1Z','#c37a36')
    fill('M-14 -5Q-19 -21 -11 -30Q-3 -39 7 -32L-3 -5Z','#f5c36d')
    fill('M-11 -2Q-18 -9 -14 -24Q-5 -33 11 -28L4 -6Z','#823e23')

    // Thin, charred shavings of adobo pork.
    function shaving(x,y,r) {
      ctx.save()
      ctx.translate(x,y)
      ctx.rotate((rand()-.5)*2.4)
      ctx.scale(r,r)
      fill('M-5 -1L-2 -4L2 -3L5 0L4 3L-3 3L-6 1Z','#9d2e18')
      fill('M-5 -1L-2 -4L2 -3L5 0Q0 -1 -3 2Z',rand()<.5?'#ef4b18':'#c83e21')
      stroke('M-3 -2L-1 -3L2 -2','#f87d3a',1.4)
      ctx.restore()
    }
    for(let j=0;j<4;j++)for(let i=0;i<3;i++) {
      shaving(1.8-3.2*j+6*(i-1)+rand()*2,-30+6.7*j+rand()*2,.83+rand()*.41)
    }
    // Fresh cilantro, white onion and pineapple cut straight from the spit.
    for(let i=0;i<5;i++) {
      const x=-4+rand()*8-i*3,y=-32+i*5+rand()*3
      oval(x,y,3.4,2.4,'#306b34')
      for(let j=0;j<5;j++)oval(x+rand()*6-3,y-2+rand()*3,1.6,1.8,j%2?'#69a438':'#498429')
      ctx.save()
      ctx.translate(x+(rand()-.5)*9,y+2)
      ctx.rotate(rand())
      box(-1.6,-1,3.2,2.9,'#dacfab')
      box(-1.6,-2,2.9,2.7,'#fffbe5')
      ctx.restore()
    }
    for(let j=0;j<2;j++){
      ctx.save()
      ctx.translate(-3-7*j+rand()*4,-28+11*j+rand()*3)
      ctx.rotate(rand()-.45)
      fill('M-3 -2L1 -4L4 -1L3 2H-3Z','#e58516')
      fill('M-3 -2L1 -4L4 -1L-1 2L-3 0Z','#ffdb47')
      ctx.restore()
    }
    // Soft near fold, lightly freckled from the comal.
    const fold='M-13 -3C-8 -3 -9 -15 0 -22Q7 -30 13 -28C19 -28 20 -21 17 -13C13 -3 2 1 -7 0Q-12 0 -13 -3Z'
    fill(fold,'#bd7034')
    clip(fold,()=>{
      fill('M-14 -2Q8 1 15 -16Q18 -26 11 -30L-9 -27Z','#e6a345')
      fill('M-14 -2C-1 -4 16 -18 14 -27L6 -32L-17 -11Z','#f6c96d')
      fill('M-14 -3C-7 -1 -1 -22 13 -27L7 -33L-16 -18Z','#ffdf87')
      for(let j=0;j<23;j++){
        const u=rand()*23-7,v=-rand()*23-3
        oval(u,v,rand()*1.5+.5,rand()*.6+.6,rand()>.45?'#b8702c':'#ffdd93',rand()-.95)
      }
    })
    stroke('M-12 -3C-8 -4 -8 -15 1 -22Q7 -29 13 -28','#ffe398',1.55)
    ctx.restore()
  }
  tortilla(85,51,.065)
  tortilla(59.5,54.9,-.03)
  tortilla(34.5,51.6,-.08)
  // A fresh lime wedge on the right.
  fill('M80 49L101 43C105 56 90 64 80 49','#367446')
  fill('M80 49L101 43C100 53 90 60 80 49','#94b82d')
  fill('M80 49L101 43Q95 58 80 49','#ebef88')
  stroke('M90 46L87 51M90 46L94 51','#b7ce44',1.5)
}

// Build the artwork only when a dish is first requested. Every mark is a
// square, including the shadows, and the gaps between squares are transparent.
const menu = [
  {id:'spaghetti', name:'Spaghetti al pomodoro', draw:spaghetti, heat:[[39,28],[63,17],[81,29]]},
  {id:'shakshuka', name:'Shakshuka', draw:shakshuka, heat:[[58,22],[78,21],[95,27]]},
  {id:'sashimi', name:'Sashimi moriawase', draw:mori},
  {id:'bibimbap', name:'Dolsot bibimbap', draw:bibimbap, heat:[[31,13],[53,7],[83,10]]},
  {id:'pho', name:'Phở bò', draw:pho, heat:[[28,14],[49,6],[69,9]]},
  {id:'tacos', name:'Tacos al pastor', draw:tacos}
]
const printSize=5
function artwork(dish) {
  if(dish.art) return dish.art
  const paper=document.createElement('canvas')
  paper.width=480
  paper.height=304
  const brush=paper.getContext('2d')
  brush.scale(4,4)
  const p=pen(brush,Path2D)
  if(dish.id==='spaghetti') porcelain(p)
  dish.draw(p)
  const canvas=document.createElement('canvas')
  canvas.width=120*printSize
  canvas.height=76*printSize
  dots(canvas.getContext('2d'),brush.getImageData(0,0,paper.width,paper.height),printSize)
  dish.art=canvas
  return canvas
}
function steam(ctx,dish,t){
  if(!dish.heat)return
  ctx.fillStyle='#829790'
  for(let i=0;i<dish.heat.length;i++){
    const [x,bottom]=dish.heat[i]
    const phase=t*1.65+i*2.9
    // Light, porous spirals. The flecks travel upward from the food.
    for(let j=0;j<22;j++){
      const age=(j+t*6+6*i)%22
      const v=age/22
      const a=phase-v*8
      const drift=Math.sin(a)*1.8+Math.sin(i+v*6.1-(t*.88))*(1+2*v)
      const power=(.56+.44*Math.cos(v*9-t*2.4+i))*Math.sin(v*Math.PI)**.65
      const w=2+(j%4===0?1.8:1)
      ctx.globalAlpha=power*.62
      const u=Math.round(x+drift)
      const y=Math.round(bottom+24-age)
      ctx.fillRect(u*5,y*5,w,w)
      if((j+i)%3!==1){
        ctx.globalAlpha=power*.33
        ctx.fillRect((u+1)*5,y*5,3,3)
        if(j%2===0)ctx.fillRect((u-1)*5,y*5,2.5,2.5)
      }
    }
  }
  ctx.globalAlpha=1
}
// Ordered dots replace one dish with the next over a short sweep.
function dissolve(ctx,oldDish,dish,phase){
  const seed=pen(ctx,null).seed(926271)
  const a=artwork(oldDish),b=artwork(dish)
  for(let y=0;y<76;y++){
    let start=0, last
    for(let x=0;x<=120;x++){
      const from=x/120*.62+seed()*.38>phase?a:b
      if(x===120 || (last && from!==last)){
        ctx.drawImage(last,start*5,y*5,(x-start)*5,5,start*5,(24+y)*5,(x-start)*5,5)
        start=x
      }
      last=from
    }
  }
}
class SmallPlate extends HTMLElement {
  static get observedAttributes(){return ['dish','fixed']}
  constructor(){
    super()
    const root=this.attachShadow({mode:'open'})
    root.innerHTML=`<style>
      :host{display:block;width:var(--plate-width,240px);max-width:100%;isolation:isolate}
      button{appearance:none;display:block;position:relative;width:100%;background:none;border:none;padding:0;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
      button:disabled{opacity:1;cursor:inherit}
      button:focus-visible{outline:1px dashed #778a81;outline-offset:3px}
      canvas{display:block;position:relative;width:100%;height:auto;pointer-events:none}
    </style><button type="button"><canvas width="600" height="500"></canvas></button>`
    this.button=root.querySelector('button')
    this.view=root.querySelector('canvas')
    this.canvas=document.createElement('canvas')
    this.canvas.width=600
    this.canvas.height=500
    this.ctx=this.canvas.getContext('2d')
    this.time=0
    this.tick=ms=>{
      if(ms-this.last>=1000/18){
        const dt=Math.min(110,ms-this.last)
        this.last=ms
        this.time+=dt/1000
        if(this.oldDish) this.progress+=dt/410
        this.draw()
      }
      this.schedule()
    }
    this.restart=()=>{
      cancelAnimationFrame(this.request)
      this.last=performance.now()
      if(this.motion.matches) this.oldDish=null
      this.draw()
      this.schedule()
    }
    this.button.addEventListener('click',()=>{
      if(this.hasAttribute('fixed'))return
      const next=menu[(menu.indexOf(this.current)+1)%menu.length].id
      this.setAttribute('dish',next)
      this.dispatchEvent(new CustomEvent('platechange',{detail:next,bubbles:true}))
    })
  }
  connectedCallback(){
    this.motion=matchMedia('(prefers-reduced-motion:reduce)')
    this.motion.addEventListener('change',this.restart)
    document.addEventListener('visibilitychange',this.restart)
    this.observer=new IntersectionObserver(([entry])=>{
      this.inView=entry.isIntersecting
      this.restart()
    })
    this.observer.observe(this)
    this.sync()
  }
  disconnectedCallback(){
    cancelAnimationFrame(this.request)
    this.observer.disconnect()
    this.motion.removeEventListener('change',this.restart)
    document.removeEventListener('visibilitychange',this.restart)
  }
  attributeChangedCallback(){if(this.observer && this.isConnected)this.sync()}
  sync(){
    const dish=menu.find(d=>d.id===this.getAttribute('dish')) || menu[0]
    if(dish!==this.current){
      this.oldDish=this.current
      this.current=dish
      this.progress=0
    }
    const fixed=this.hasAttribute('fixed')
    this.button.disabled=fixed
    this.button.setAttribute('aria-label',dish.name+(fixed?'':'. Show next dish'))
    this.restart()
  }
  schedule(){
    if(this.inView && !document.hidden && !this.motion.matches && (this.current.heat || this.oldDish)){
      this.request=requestAnimationFrame(this.tick)
    }
  }
  draw(){
    this.paint()
    this.show()
  }
  // On sharp screens the browser shrinks the art well by itself. With fewer than
  // 1.5 screen pixels to a dot, the gaps between dots would turn into a plaid
  // pattern, so there the gaps are closed and the art is shrunk in steps.
  show(){
    const pixels=Math.round((this.clientWidth||240)*devicePixelRatio)
    const small=pixels<180
    const width=small?pixels:600,height=Math.round(width*5/6)
    if(this.view.width!==width || this.view.height!==height){
      this.view.width=width
      this.view.height=height
    }
    const ctx=this.view.getContext('2d')
    ctx.clearRect(0,0,width,height)
    let from=this.canvas
    if(small){
      this.ctx.globalCompositeOperation='destination-over'
      for(const [x,y] of [[1,0],[0,1]])this.ctx.drawImage(from,x,y)
      this.ctx.globalCompositeOperation='source-over'
      this.steps=this.steps||[]
      for(let i=0;from.width>=width*2;i++){
        const half=this.steps[i]||(this.steps[i]=document.createElement('canvas'))
        half.width=from.width/2
        half.height=from.height/2
        half.getContext('2d').drawImage(from,0,0,half.width,half.height)
        from=half
      }
      ctx.imageSmoothingQuality='high'
    }
    ctx.drawImage(from,0,0,width,height)
  }
  paint(){
    const ctx=this.ctx
    ctx.clearRect(0,0,600,500)
    if(this.oldDish && this.progress<1){
      dissolve(ctx,this.oldDish,this.current,this.progress)
      return
    }
    this.oldDish=null
    ctx.drawImage(artwork(this.current),0,120)
    steam(ctx,this.current,this.time)
  }
}
customElements.define('small-plate',SmallPlate)
})()
