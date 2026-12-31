// Christmas vocabulary: original vector illustrations, one clear subject per round.
const christmasNames=['Santa Claus','Christmas tree','angel','sleigh','reindeer','snowman','present','stocking','candy cane'];
function showChristmas(a){
 const ink='#5d4947',red='#cb414b',darkRed='#a73843',cream='#fff9ee',gold='#efbc49',green='#327d58';
 const E=(x,y,rx,ry,c,stroke='none',w=3)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${stroke}" stroke-width="${w}"/>`;
 const C=(x,y,r,c,s='none',w=3)=>E(x,y,r,r,c,s,w);
 const P=(d,c,s='none',w=3)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const L=(d,c=ink,w=3)=>P(d,'none',c,w);
 const R=(x,y,w,h,r,c,s='none',sw=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}" stroke-width="${sw}"/>`;
 const G=(cls,s)=>`<g class="${cls}">${s}</g>`;
 const star=(x,y,r,c)=>P(Array.from({length:10},(_,i)=>{let t=-Math.PI/2+i*Math.PI/5,v=i%2?r*.45:r;return (i?'L':'M')+(x+Math.cos(t)*v).toFixed(1)+' '+(y+Math.sin(t)*v).toFixed(1)}).join('')+'Z',c,'#c99735',2);
 const face=(x,y)=>C(x-17,y,3.8,ink)+C(x+17,y,3.8,ink)+E(x-25,y+11,8,5,'#ee9a90')+E(x+25,y+11,8,5,'#ee9a90')+L(`M${x-7} ${y+13}q7 8 14 0`,ink,2.4);
 const snow=E(180,281,132,15,'#c5deeb');
 let s='';
 switch(a){
 case 'Santa Claus':
 s=R(115,236,48,31,9,'#51464a')+R(197,236,48,31,9,'#51464a')+
 P('M111 158Q180 123 249 158L265 237Q238 252 180 250Q122 252 95 237Z',red,darkRed,3)+
 G('xmas-wave',P('M112 160Q80 171 61 206Q56 219 71 225Q90 225 133 188Z',red,darkRed,3)+E(69,216,17,12,cream)+C(56,217,14,'#754a45'))+
 G('xmas-wave',P('M247 162Q276 171 296 205Q304 222 287 227Q265 223 229 190Z',red,darkRed,3)+E(291,217,16,11,cream)+C(305,216,14,'#754a45'))+
 R(99,213,162,20,5,'#58434b')+R(166,210,29,25,5,gold)+R(173,216,15,13,2,'#58434b')+R(99,234,162,16,7,cream)+
 C(180,117,51,'#f4cba7',ink,2.5)+P('M130 112Q129 159 150 179Q180 203 209 179Q231 160 231 112Q218 141 180 137Q144 140 130 112Z',cream,'#dfd2c7',2)+
 face(180,113)+E(180,128,12,8,'#e99888')+P('M135 82Q161 29 212 43Q245 54 254 81Q221 62 209 86Z',red,darkRed,3)+C(256,82,15,cream)+R(128,78,101,21,10,cream,'#e1d3c8',2);
 break;
 case 'Christmas tree':
 s=R(161,226,38,47,5,'#a16d47')+P('M180 44Q158 84 127 119H146Q110 159 89 179H119Q87 217 61 239Q180 266 299 239Q269 218 241 179H270Q235 153 214 119H233Q200 84 180 44Z',green,'#286344',4)+
 P('M180 44Q162 91 127 119H146Q118 154 89 179H119Q96 209 61 239Q129 253 180 246Z','#469667')+
 L('M143 119Q172 144 215 127M110 176Q181 210 250 178M88 225Q180 247 273 225',gold,6)+
 [[153,103],[194,140],[133,162],[224,179],[107,218],[180,224],[252,223]].map(([x,y],i)=>G('xmas-light',C(x,y,10,[red,'#eab943','#df7766','#70bbe0'][i%4],cream,2)+C(x-3,y-3,2.5,cream))).join('')+
 G('xmas-star',star(180,37,29,gold));
 break;
 case 'angel':
 s=G('xmas-wing',P('M150 154Q109 78 53 89Q29 107 51 149Q74 195 136 202Z','#fffaf0','#c5bacc',3)+L('M60 112Q81 151 130 166M61 140Q84 175 130 185','#dbd6df',4))+
 G('xmas-wing',P('M210 154Q251 78 307 89Q331 107 309 149Q286 195 224 202Z','#fffaf0','#c5bacc',3)+L('M300 112Q279 151 230 166M299 140Q276 175 230 185','#dbd6df',4))+
 P('M152 154Q180 141 208 154L248 258Q180 279 112 258Z','#fff4d8','#c7b5a0',3)+P('M152 154Q155 206 138 259Q162 266 180 266Z','#f2dcbc')+
 L('M147 173L114 201M213 173L246 201','#edc5a5',15)+C(114,201,10,'#edc5a5')+C(246,201,10,'#edc5a5')+
 C(180,111,44,'#e8b950')+C(180,119,37,'#f4d0b1')+P('M140 112Q143 69 190 77Q225 80 222 120Q194 92 174 95Q160 109 140 112Z','#d4a044')+face(180,117)+
 G('xmas-light',E(180,53,43,9,'none',gold,6))+star(180,202,18,'#e8b64c');
 break;
 case 'sleigh':
 // Empty sleigh, no other answer objects competing for attention.
 s=L('M65 252H257Q305 252 304 225Q304 206 282 209', '#80636a',11)+L('M67 252L93 225M242 252L220 222','#a9877c',9)+
 P('M63 139Q75 122 90 140L115 172H237Q273 169 288 138Q296 169 277 199Q261 226 227 231H107Q80 223 63 139Z',red,darkRed,4)+
 P('M91 141L111 132Q123 134 125 149V176H239Q259 176 271 159L283 140Q291 161 279 182H114Q91 180 91 141Z','#8d3847')+
 L('M85 184Q111 219 226 216Q260 214 278 186',gold,7)+P('M119 153L125 108Q141 97 155 108L160 173H119Z','#ad3b48',darkRed,3)+R(116,102,45,17,6,'#efc85e')+L('M75 261H261','#d7ecf6',4);
 break;
 case 'reindeer':
 s=G('xmas-tail',P('M103 182Q66 163 66 185Q74 205 105 205Z','#a07a57',ink,3))+
 E(157,202,82,45,'#ad805b',ink,3)+
 [[103,229],[144,229],[201,229],[230,226]].map(([x,y],i)=>G('xmas-leg',R(x,y,17,43,6,i%2?'#9c7453':'#b78a65',ink,2)+R(x-1,y+34,20,14,4,'#56464a'))).join('')+
 P('M189 175L205 124L245 132L240 207Q218 235 194 213Z','#b78a65',ink,3)+
 P('M223 99Q199 58 207 31M212 65L191 50M217 81L234 54M250 100Q271 59 262 35M266 70L286 53M260 79L246 50','none','#79553d',9)+
 E(202,110,24,12,'#b78a65',ink,2)+E(270,110,24,12,'#b78a65',ink,2)+
 E(236,137,46,49,'#b78a65',ink,3)+E(240,157,31,23,'#e6c6a0')+C(222,132,4,ink)+C(251,132,4,ink)+G('xmas-light',C(240,150,13,'#d74850','#a83642',2)+C(236,146,3.2,'#ffb2b1'))+L('M227 166Q240 177 253 166',ink,3)+L('M204 188Q221 205 242 187',red,9)+C(224,205,8,gold);
 break;
 case 'snowman':
 s=G('xmas-wave',L('M106 204L64 162M65 162L48 146M65 162L57 139','#89674d',7))+G('xmas-wave',L('M254 204L296 162M296 162L315 146M296 162L304 139','#89674d',7))+
 C(180,222,62,'#fffdf9','#b4d2e2',3)+C(180,160,50,'#fffdf9','#b4d2e2',3)+C(180,103,43,'#fffdf9','#b4d2e2',3)+
 R(137,53,86,17,6,'#4c5868')+R(151,21,58,43,5,'#4c5868')+R(151,47,58,12,2,red)+
 C(166,97,4,ink)+C(194,97,4,ink)+P('M180 105L222 114L180 117Z','#ed9443','#d17b36',2)+L('M165 126Q180 136 195 126',ink,3)+R(129,137,102,20,9,red)+G('xmas-wave',R(207,144,20,45,6,red)+L('M212 181V188M220 181V188','#f2a0a0',3))+
 [172,214,239].map(y=>C(180,y,6,'#596a75')).join('');
 break;
 case 'present':
 s=R(89,136,182,132,9,'#c74654',darkRed,3)+R(79,106,202,39,7,'#e35e68',darkRed,3)+R(161,106,38,162,2,gold)+R(89,189,182,20,2,gold)+
 G('xmas-bow',P('M179 106Q117 91 110 64Q112 39 144 49Q163 53 180 95Q197 53 216 49Q248 39 250 64Q243 91 181 106Z',gold,'#c78d33',3)+L('M132 64Q163 66 180 96M228 64Q197 66 180 96','#e4a941',4)+C(180,99,15,'#ffd56a','#c78d33',2)+P('M171 104L140 137L157 142L180 118L203 142L220 137L189 104Z','#e7ad42','#c78d33',2));
 break;
 case 'stocking':
 s=P('M122 59H236V169Q239 202 201 231Q152 269 94 259Q52 250 61 213Q69 186 112 194L126 179Z',red,darkRed,4)+
 P('M62 213Q77 188 113 194L121 203Q107 227 108 260Q52 259 62 213Z','#ac3447')+P('M203 230Q238 202 236 169L221 165Q189 168 183 197Z','#a93747')+
 R(111,47,137,42,12,cream,'#d9cac0',3)+L('M130 48V32Q144 12 156 32V47','#b8414d',7)+
 L('M149 133H214M181 103V166M158 112L204 157M204 112L158 157',cream,5)+C(181,134,8,cream);
 break;
 case 'candy cane':{
 const d='M158 253V99C158 22 266 22 266 91Q266 116 242 132';
 s=L(d,'#d6b8bf',50)+L(d,cream,44)+`<defs><mask id="xmasCandyClip" maskUnits="userSpaceOnUse" x="0" y="0" width="360" height="320">${L(d,'#fff',43)}</mask></defs><g mask="url(#xmasCandyClip)">`+
 Array.from({length:10},(_,i)=>L(`M92 ${42+i*34}L295 ${-58+i*34}`,red,17)).join('')+'</g>'+L('M146 245V101Q146 42 204 40','#fff',4);
 break;}
 }
 pet.innerHTML=snow+G('xmas-art xmas-'+a.toLowerCase().replaceAll(' ','-'),s);
 document.body.dataset.scene=a;
}
