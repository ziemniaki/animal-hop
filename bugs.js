// Original garden illustrations with distinct silhouettes and reward movements.
// "Bugs" is the everyday category, including a spider (an arachnid).
const bugNames=['ladybug','butterfly','bee','ant','caterpillar','grasshopper','dragonfly','spider'];
function showBug(a){
 const I='#333044',W='#fff9e8',Y='#ffd463',G='#70b943';
 const E=(x,y,rx,ry,c,r=0)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" transform="rotate(${r} ${x} ${y})"/>`;
 const C=(x,y,r,c)=>E(x,y,r,r,c);
 const P=(d,c)=>`<path d="${d}" fill="${c}"/>`;
 const L=(d,c,w=5)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const group=(cls,content)=>`<g class="${cls}">${content}</g>`;
 const mirror=(s)=>s+'<g transform="translate(360 0) scale(-1 1)">'+s+'</g>';
 const eye=(x,y,r=13)=>C(x,y,r,W)+C(x+2,y,r*.54,I)+C(x,y-r*.29,r*.17,'white');
 const smile=(x,y)=>L(`M${x-10} ${y}q10 10 20 0`,I,3.8);
 const antenna=(d,x,y)=>L(d,I,5)+C(x,y,6,I);
 const leaf=(x,y,scale=1,angle=0)=>`<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})">`+P('M0 0Q-39 -30 -80 -12Q-52 28 0 0','#75b959')+L('M-65 -9Q-36 -7 0 0','#4f984a',3)+'</g>';
 const flower=(x,y,c,s)=>`<g transform="translate(${x} ${y}) scale(${s})">`+L('M0 0V58M0 33L-20 21','#74a84f',5)+[0,60,120,180,240,300].map(i=>'<g transform="rotate('+i+')">'+E(0,-14,8,15,c)+'</g>').join('')+C(0,0,9,'#ffcb52')+'</g>';
 const backdrop=E(180,275,151,35,'#c7e595')+E(180,269,118,22,'#adc978')+leaf(45,268,.65,80)+leaf(317,267,.66,110)+flower(30,227,'#ef94bc',.75)+flower(330,214,'#ffac72',.85)+flower(56,251,'#fff5b4',.45);
 let art='';
 switch(a){
 case 'ladybug':{
  const leg=group('bug-leg',L('M113 144L79 132L61 148M104 178L70 182L54 199M122 207L89 226L81 245',I,8));
  art=mirror(leg)+antenna('M158 104Q145 72 123 67',123,67)+antenna('M202 104Q215 72 237 67',237,67)+E(180,168,88,82,I)+E(180,111,46,38,I)+
   group('bug-shell-left',P('M177 98C122 88 83 126 86 180Q90 237 177 251Z','#e84440')+P('M101 134Q116 108 151 105Q121 121 115 148Z','#ff8a75')+C(135,148,15,I)+C(115,188,11,I)+C(154,214,13,I))+
   group('bug-shell-right',P('M183 98C238 88 277 126 274 180Q270 237 183 251Z','#e84440')+C(225,148,15,I)+C(245,188,11,I)+C(206,214,13,I))+
   E(180,101,43,33,I)+eye(163,95,13)+eye(197,95,13)+L('M170 115q10 9 20 0',W,3.5);
  break;}
 case 'butterfly':{
  const wing=group('bug-wing',P('M177 149C125 68 56 34 31 70C10 101 49 151 110 169C42 165 38 216 75 235C111 252 157 211 177 183Z', '#9258be')+
    P('M166 151C120 96 66 64 48 89Q41 124 105 153Z','#ff9bd0')+P('M164 178Q106 171 76 189Q53 219 84 225Q126 219 164 178Z','#f3b354')+E(78,108,11,15,'#fff0c9',-25)+E(105,203,12,10,'#fff0c9')+L('M166 153L103 122M163 181L110 202','#72418c',3));
  art=mirror(wing)+E(180,176,15,66,I)+E(180,115,26,27,'#634473')+antenna('M173 94Q159 63 143 62',143,62)+antenna('M187 94Q201 63 217 62',217,62)+eye(170,112,10)+eye(190,112,10)+L('M174 127q6 5 12 0',W,3);
  break;}
 case 'bee':{
  art=group('bug-wing',E(142,111,35,64,'#bdeaf4',-36)+E(142,111,19,45,'#eafaff',-36))+group('bug-wing',E(218,111,35,64,'#bdeaf4',36)+E(218,111,19,45,'#eafaff',36))+
  group('bug-leg',L('M129 186l-28 15M139 196l-23 22M158 211l-13 25M190 211l8 24M213 196l24 23M228 184l28 15',I,7))+
  P('M245 187L285 194L251 206Z',I)+E(185,177,76,51,Y)+P('M148 136Q165 126 177 127Q163 174 180 228Q163 230 148 219Q134 178 148 136Z',I)+P('M200 128Q218 132 230 139Q212 177 232 212Q219 225 201 227Q184 179 200 128Z',I)+E(119,168,44,43,'#ffcc4c')+antenna('M104 133Q90 107 77 110',77,110)+antenna('M136 132Q150 103 162 108',162,108)+eye(106,161)+eye(135,161)+smile(121,185)+E(95,180,7,5,'#f59672');
  break;}
 case 'ant':{
  const legs=group('bug-leg',L('M161 145L124 117L98 111M164 162L113 158L89 179M160 180L123 208L97 218', '#733b2c',9));
  art=mirror(legs)+E(180,229,48,59,'#a75238')+E(180,172,26,34,'#c97a49')+E(180,113,42,38,'#b5673d')+antenna('M157 92Q137 55 113 72',113,72)+antenna('M203 92Q223 55 247 72',247,72)+E(167,213,15,27,'#c97a49',15)+eye(164,112)+eye(196,112)+smile(180,134);
  break;}
 case 'caterpillar':{
  const segments=[{x:70,y:206,r:30},{x:112,y:187,r:36},{x:158,y:211,r:37},{x:206,y:186,r:40}];
  art=segments.map((p,i)=>group('bug-segment bug-segment-'+i,E(p.x,p.y+26,15,16,'#477b37')+C(p.x,p.y,p.r,i%2?'#9acf50':'#6db745')+E(p.x-8,p.y-11,p.r*.48,p.r*.25,'#b9df73'))).join('')+
   group('bug-segment bug-segment-4',E(254,218,16,16,'#477b37')+C(264,169,48,'#83c751')+E(249,152,16,10,'#bfe98b')+antenna('M248 130Q238 107 226 112',226,112)+antenna('M277 125Q288 99 301 108',301,108)+eye(251,164,14)+eye(283,164,14)+smile(267,189)+E(239,185,8,5,'#f7b19c'));
  break;}
 case 'grasshopper':{
  const rear=group('bug-leg bug-hind',P('M202 175Q221 160 246 176L281 226L270 247L226 213Z','#418e43')+L('M270 236L233 258L197 258','#376d37',9));
  art=rear+group('bug-leg',L('M150 185L134 220L105 239M173 191L161 232L133 246', '#46863a',9))+
   P('M98 150Q157 122 267 170L304 211Q226 243 145 203Z','#77b947')+P('M132 148Q214 129 292 198L191 187Z','#b7d962')+L('M152 151L273 193M179 155L229 182','#488c44',3)+
   group('bug-leg bug-hind',P('M196 169Q225 153 240 173L269 215Q276 235 255 236L205 208Z','#98cc51')+L('M260 230L219 264L173 264','#488841',10))+
   E(112,151,37,43,'#70b844',-20)+antenna('M101 113Q69 62 37 74',37,74)+antenna('M121 111Q113 58 89 46',89,46)+eye(103,143,17)+smile(105,173);
  break;}
 case 'dragonfly':{
  const wing=group('bug-wing',P('M176 145C112 80 37 86 28 107C16 134 99 151 176 156Z','#9edff0')+P('M177 159C99 133 32 156 37 178Q49 204 173 169Z','#b6eced')+L('M167 146L48 109M167 162L55 176','#6ab2c8',3)+L('M70 115L60 100M101 126L90 106M79 172L65 162M112 168L97 157','#82c4d6',2));
  art=mirror(wing)+E(180,207,13,70,'#299c96')+Array.from({length:5},(_,i)=>L(`M169 ${179+i*18}h22`,'#237778',4)).join('')+E(180,150,22,32,'#397e83')+E(180,114,37,29,'#38aaa5')+E(164,109,18,20,'#7b61ac')+E(196,109,18,20,'#7b61ac')+C(159,105,6,W)+C(191,105,6,W)+smile(180,128);
  break;}
 case 'spider':{
  const legs=group('bug-leg',L('M140 123L98 94L65 94L40 123M138 147L91 126L54 146L31 176M137 177L91 170L57 198L47 231M145 203L108 212L92 253L73 269','#594162',9));
  art=mirror(legs)+E(180,201,65,57,'#6c4a78')+E(180,186,45,33,'#8e66a0')+E(180,127,46,45,'#513a5f')+eye(161,120,15)+eye(199,120,15)+C(151,99,5,'#f7e4bf')+C(209,99,5,'#f7e4bf')+L('M169 146q11 10 22 0',W,4)+C(152,140,5,'#eaa0bd')+C(208,140,5,'#eaa0bd');
  break;}
 }
 pet.innerHTML=backdrop+group('bug-art bug-'+a,art);
 document.body.dataset.scene=a;
}
