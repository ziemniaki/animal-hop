// Eight original, readable silhouettes. Motion is a reward, not an extra input.
const vehicleNames=['car','bus','truck','train','airplane','helicopter','boat','bicycle'];
const roadVehicle=(a)=>['car','bus','truck','bicycle'].includes(a);
function showVehicle(a){
 const R=(x,y,w,h,fill,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
 const C=(x,y,r,fill)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
 const P=(d,fill)=>`<path d="${d}" fill="${fill}"/>`;
 const L=(d,stroke,w)=>`<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const blue='#bdeaf7', glass='#5baacb', black='#25364d', tire='#293c4b', silver='#cfdfeb', white='#fff7e2', yellow='#ffc648';
 const windowPane=(x,y,w,h)=>R(x,y,w,h,blue,6)+P(`M${x+5} ${y+h-6}l${w*.45} -${h-10}h${w*.22}l-${w*.45} ${h-10}Z`,'#e6faff');
 const wheel=(x,y,r=24,hub=silver)=>`<g class="vehicle-wheel">`+C(x,y,r,tire)+C(x,y,r*.64,'#64798b')+C(x,y,r*.40,hub)+L(`M${x-r*.5} ${y}h${r}M${x} ${y-r*.5}v${r}`,'#eef5f7',2)+C(x,y,r*.12,black)+'</g>';
 let body='', scene='';
 const ground=roadVehicle(a), train=a==='train', boat=a==='boat';
 if(ground){
  scene=R(0,221,360,61,'#697c90',12)+R(0,273,360,9,'#51677a')+
  [4,78,152,226,300].map(x=>R(x,249,42,4,'#fff2c7',2)).join('');
 }else if(train){
  scene=R(0,229,360,54,'#b3a68e',4)+[6,50,94,138,182,226,270,314].map(x=>R(x,231,20,48,'#80684e',3)).join('')+R(0,238,360,7,'#64778b')+R(0,266,360,7,'#64778b');
 }else if(boat){
  scene=R(0,220,360,74,'#56bbdf',12)+[0,1,2].map(j=>L('M-14 '+(237+j*20)+'q24 -12 48 0t48 0t48 0t48 0t48 0t48 0t48 0t48 0','#d3f6ff',3)).join('');
 }else{
  scene='<g opacity=".8">'+P('M13 69Q6 48 29 44Q31 22 55 27Q71 14 92 32Q118 28 123 48Q137 52 132 69Z','white')+P('M223 86Q214 67 238 62Q244 40 270 47Q292 34 308 54Q335 50 346 73L346 86Z','white')+'</g>';
 }
 switch(a){
 case 'car':
  body=P('M35 187Q35 165 56 160L86 152L125 109Q131 101 146 101H215Q227 102 236 114L269 151L312 161Q328 167 328 189V219Q328 227 316 230H45Q32 226 32 213Z','#f16b49')+
  P('M42 201H322V226H42Z','#d74833')+
  P('M102 152L137 116Q141 113 151 113H177V152Z',blue)+P('M188 113H213Q220 114 227 125L249 152H188Z',blue)+L('M146 118L111 148M202 118L192 138','#edffff',5)+L('M183 158V215','#b84239',3)+R(193,170,23,5,'#ffb48c',2)+R(305,177,24,16,yellow,6)+R(33,179,13,16,'#ffcf88',4)+wheel(91,229)+wheel(275,229);
  break;
 case 'bus':
  body=R(33,92,294,137,'#f4b52f',14)+R(38,99,284,12,'#ffda67',7)+R(37,190,290,39,'#e49a24',7)+[49,102,155,208].map(x=>windowPane(x,119,46,54)).join('')+
  windowPane(266,119,49,54)+R(268,178,42,48,'#ecaa2e',4)+L('M289 179V226','#a77628',3)+R(58,180,185,7,'#fcf3c7',3)+R(309,198,19,10,white,3)+R(34,199,13,10,'#ed664d',2)+wheel(83,229)+wheel(278,229);
  break;
 case 'truck':
  body=R(32,99,193,111,'#549aca',9)+R(40,108,177,9,'#8bd2ef',4)+[61,95,129,163,197].map(x=>L(`M${x} 125v66`,'#4184b3',3)).join('')+
  P('M230 135H281Q294 135 300 154L326 176V226H226Z','#ed714a')+P('M242 146H278Q285 149 291 165L301 176H242Z',blue)+R(242,183,16,5,'#ffc397',2)+R(33,209,290,18,'#394e64',5)+R(315,194,13,12,yellow,3)+wheel(75,229)+wheel(127,229)+wheel(287,229);
  break;
 case 'train':
  body=R(36,152,240,74,'#38a889',12)+R(47,114,106,88,'#e76a4a',8)+R(39,105,122,14,'#b94740',6)+windowPane(62,124,71,40)+R(159,133,132,68,'#41b49e',29)+R(227,94,24,49,'#365867',6)+R(219,89,40,13,'#365867',4)+R(171,121,22,17,'#e7c04e',6)+C(283,166,15,'#c7e9ae')+R(37,212,285,15,'#284955',5)+P('M294 211L326 239H283Z','#eb6e4a')+wheel(75,235,25,'#f5c549')+wheel(150,235,25,'#f5c549')+wheel(232,235,25,'#f5c549')+L('M75 235H232','#c9dde4',7)+'<g class="vehicle-smoke">'+C(234,72,9,'#fffef4')+C(218,57,12,'#fffef4')+C(203,41,15,'#fffef4')+'</g>';
  break;
 case 'airplane':
  body=P('M76 171L31 117H58L119 162Z','#ed7358')+P('M154 163L99 72H127L211 158Z','#449cb9')+
  P('M39 163Q44 153 89 153H267Q285 153 313 171Q333 185 306 196H102Q60 196 39 180Z','#fff2d8')+P('M74 185H318Q311 196 291 200H110Q84 197 74 185Z','#68b9d1')+
  P('M251 158Q277 159 293 171L267 176H248Z',glass)+[108,136,164,192,220].map(x=>C(x,174,6,glass)).join('')+
  P('M166 180L108 241H141L235 183Z','#4a9db7')+P('M166 180L151 197H208L235 183Z','#7dc6d8')+R(130,206,35,15,'#e67653',8);
  break;
 case 'helicopter':
  body=P('M58 179L29 149L43 147L116 169L184 161L184 198L97 191Z','#df7851')+
  P('M45 150L27 118H46L72 159Z','#eaa367')+P('M141 146Q171 121 229 125Q277 127 306 169Q321 203 282 215L176 214Q138 210 128 191Q119 170 141 146Z','#f0a94c')+
  P('M232 135Q268 139 288 161Q303 178 280 186H234Z',blue)+windowPane(171,140,51,43)+P('M134 192Q158 202 225 202L304 195Q296 215 272 217H176Q145 214 134 192Z','#db853e')+
  L('M172 219l-12 25M264 215l14 29M139 245H294','#41566c',8)+L('M215 126V99','#41566c',9)+
  '<g class="vehicle-rotor">'+L('M89 99H337','#41566c',8)+C(215,99,9,'#e1e9e9')+'</g>'+C(38,149,11,'#465b6b')+L('M26 137l24 24M26 161l24 -24','#93a8b6',4);
  break;
 case 'boat':
  body=P('M36 203H325L293 243Q285 250 270 250H91Q66 248 57 231Z','#b64f45')+P('M44 210H319L306 226H53Z','#f5d6a5')+
  L('M178 91V205','#3d5e75',7)+P('M172 100L80 193H172Z','#ffeed0')+P('M185 117L254 193H185Z','#efb64f')+P('M178 88L211 94L178 104Z','#ed7157')+L('M69 202H292','#684539',5);
  break;
 case 'bicycle': {
  const bikeWheel=(x)=>`<g class="vehicle-wheel">`+C(x,219,43,tire)+C(x,219,36,'#eff9f3')+C(x,219,32,'#b7d7dc')+[0,1,2,3,4,5].map(i=>L(`M${x} 219l${32*Math.cos(i*Math.PI/3)} ${32*Math.sin(i*Math.PI/3)}`,'#fffdfa',2)).join('')+C(x,219,5,black)+'</g>';
  body=bikeWheel(83)+bikeWheel(282)+L('M83 219L136 148L177 219L83 219M136 148H246L177 219L246 148L282 219','#e76952',9)+L('M136 148l-12 -26M105 121h39M246 148l-11 -28 30 -9','#425773',8)+L('M177 219l15 18h16','#40576b',5)+C(177,219,12,'#d49154')+C(177,219,4,black);
  break;
 }
 }
 pet.innerHTML=scene+`<g class="vehicle-art vehicle-${a}">`+body+'</g>';
 document.body.dataset.scene=a;
}
