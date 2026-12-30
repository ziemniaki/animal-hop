// One-to-one correspondence: each scene has exactly the displayed number of identical frogs.
// Big numeral + clearly separated picture group + spoken English word.
const numberNames=['one','two','three','four','five','six','seven','eight','nine'];
const numberAnimals=['frog',...Array(8).fill('frogs')];
const numberColors=['#ed8643','#7494c9','#ecb84f','#6aa95a','#db5e65','#c69b59','#b77bbc','#8072cb','#49a6c8'];
function frogArt(){
 const ink='#344253',cream='#fff8e8',white='#fffff6',pink='#f89caa';
 const E=(x,y,rx,ry,c,r=0,stroke='none',w=1.8)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" transform="rotate(${r} ${x} ${y})" stroke="${stroke}" stroke-width="${w}"/>`;
 const C=(x,y,r,c,s='none',w=1.8)=>E(x,y,r,r,c,0,s,w);
 const P=(d,c,s='none',w=2.2)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
 const L=(d,c=ink,w=2.5)=>P(d,'none',c,w);
 const eye=(x,y,r=3.9)=>C(x,y,r,ink)+C(x-1,y-1,r*.28,white);
 const cheeks=(x,y)=>E(x-15,y,4.7,2.7,pink)+E(x+15,y,4.7,2.7,pink);
 const smile=(x,y)=>L(`M${x-4} ${y}q4 5 8 0`,ink,2.2);
 return E(50,73,27,19,'#70b866',0,ink)+E(22,79,16,10,'#68a95c',-18,ink)+E(78,79,16,10,'#68a95c',18,ink)+E(50,78,17,12,'#d4eaa9')+C(28,36,16,'#7fca74',ink)+C(72,36,16,'#7fca74',ink)+E(50,48,32,24,'#8bd17a',0,ink)+C(29,35,10,cream)+C(71,35,10,cream)+eye(29,35,5)+eye(71,35,5)+cheeks(50,53)+L('M36 56Q50 69 64 56',ink,3);
}
function showNumber(word){
 const n=numberNames.indexOf(word)+1,accent=numberColors[n-1];
 const e=(x,y,rx,ry,fill)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}"/>`;
 const card='<rect x="7" y="12" width="147" height="282" rx="27" fill="#ecddbe"/><rect x="7" y="7" width="147" height="282" rx="27" fill="#fffdf5" stroke="'+accent+'" stroke-width="4"/>';
 const numeral='<g class="number-digit"><text x="80.5" y="205" text-anchor="middle" fill="'+accent+'" stroke="'+accent+'" stroke-width="1" paint-order="stroke fill" font-family="Arial Rounded MT Bold, Trebuchet MS, Arial, sans-serif" font-weight="900" font-size="169">'+n+'</text></g>';
 // Dot row intentionally absent: the only counting objects are the pictured animals.
 const right='<rect x="165" y="7" width="308" height="282" rx="27" fill="#fffdf5" stroke="#d7e3d1" stroke-width="3"/>';
 const rows=n<=3?[n]:n===4?[2,2]:n===5?[3,2]:n===6?[3,3]:n===7?[3,2,2]:n===8?[3,3,2]:[3,3,3];
 const maxColumns=Math.max(...rows),cellW=288/maxColumns,cellH=255/rows.length;
 const size=Math.min(cellW-10,cellH-10, n===1?184:n===2?130:n===3?87:104);
 let count=0,items='';
 for(let ri=0;ri<rows.length;ri++)for(let ci=0;ci<rows[ri];ci++){
  const cx=319+(ci-(rows[ri]-1)/2)*cellW,cy=148+(ri-(rows.length-1)/2)*cellH;
  const j=count++;
  items+=`<g transform="translate(${cx} ${cy})"><g class="number-object" data-count="${j+1}" style="--delay:${(j*.12).toFixed(2)}s">`+
   e(0,size*.43,size*.4,size*.07,'#e8ebd9')+`<g transform="translate(${-size/2} ${-size/2}) scale(${size/100})">`+frogArt()+'</g></g></g>';
 }
 pet.setAttribute('viewBox','0 0 480 300');
 pet.innerHTML=card+numeral+right+items;
 document.body.dataset.scene=word;
}
