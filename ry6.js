const el={innerHTML:"",addEventListener(){}};global.document={getElementById:()=>el};global.window={};global.localStorage={getItem:()=>null,setItem(){}};

(function(){
window.onerror=function(m){document.getElementById("app").innerHTML="<div class='card'>خطأ: "+m+"</div>"};
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pk=a=>a[R(0,a.length-1)];
const sh=a=>[...a].sort(()=>Math.random()-.5);
const rd=x=>+(+x).toFixed(3);
const fm=n=>String(rd(n)).replace('.',',');
const fr=(p,q)=>`<span dir="ltr">${p}/${q}</span>`;
const NM=['أمين','سلمى','يوسف','ليلى','ياسين','مريم','هدى','أيوب','نور','سناء'];
function dist(a){
 const int=Number.isInteger(a);
 let c=int?[a+1,a-1,a+2,a-2,a+10,a-10,a*2,Math.round(a/2),a+5,a-5]:[a*10,a/10,a+0.1,a-0.1,a+1,a-1,a*2,a+0.5,a-0.5];
 c=[...new Set(c.map(rd))].filter(x=>x>0&&x!==a);
 c=sh(c).slice(0,3);let k=3;while(c.length<3){const z=rd(a+k++);if(z!==a&&!c.includes(z))c.push(z)}
 return c}
function num(q,a,u,why,svg,wr){u=u||'';const w=(wr||dist(a)).map(x=>fm(x)+u);return {q,a:fm(a)+u,o:w,why,svg}}
function str(q,a,wr,why,svg){return {q,a,o:wr,why,svg}}
const G={};
G.div=m=>{const b=R(12,48),qq=R(12,70),r=R(1,b-1),a=b*qq+r;
 if(qq==b||r==qq)return G.div(m);const t=pk([[0,1],[1,2,0],[3,4]][Math.min(m,2)]);const why=`${a} = ${b} × ${qq} + ${r}`;
 if(t==0)return num(`${a} ÷ ${b} : ما هو الخارج؟`,qq,'',why);
 if(t==1)return num(`ما هو الباقي في قسمة ${a} على ${b}؟`,r,'',why);
 if(t==2)return str(`أي مساواة صحيحة لقسمة ${a} على ${b}؟`,`${a} = ${b} × ${qq} + ${r}`,[`${a} = ${b} × ${r} + ${qq}`,`${a} = ${b} + ${qq} + ${r}`,`${a} = ${qq} × ${r} + ${b}`],why);
 const nm=pk(NM);
 if(t==3)return num(`وزّع ${nm} ${a} كتابا على رفوف، في كل رف ${b} كتابا. كم رفا امتلأ؟`,qq,'',why);
 return num(`وزّع ${nm} ${a} كتابا على رفوف، في كل رف ${b} كتابا. كم كتابا بقي خارج الرفوف؟`,r,'',why)};
G.part_whole=m=>{const q=pk([3,4,5,6,8,10]),p=R(1,q-1),u=R(2,12),N=q*u,part=p*u;const nm=pk(NM);
 const t=R(0,2);
 if(t==0)return num(`في مدرسة ${N} تلميذا، ${fr(p,q)} منهم يمارسون الرياضة. كم عددهم؟`,part,'',`${N} ÷ ${q} = ${u} ثم ${u} × ${p} = ${part}`);
 if(t==1)return num(`${fr(p,q)} مبلغ ادخره ${nm} يساوي ${part} دراهم. ما المبلغ كله؟`,N,' درهما',`${part} ÷ ${p} = ${u} ثم ${u} × ${q} = ${N}`);
 return num(`كتاب فيه ${N} صفحة. قرأ ${nm} ${fr(p,q)} منه. كم صفحة بقيت؟`,N-part,'',`قرأ ${part} صفحة، فبقي ${N} − ${part} = ${N-part}`)};
const QB=[
["أي رباعي له أربع زوايا قائمة وأربعة أضلاع متقايسة؟","المربع",["المستطيل","المعين","شبه المنحرف"]],
["أي رباعي قطراه متعامدان ومتقايسان؟","المربع",["المستطيل","المعين","متوازي الأضلاع"]],
["أضلاع المعين الأربعة ...","متقايسة",["مختلفة","متعامدة كلها","متقايسة مثنى مثنى فقط"]],
["كم زاوية قائمة للمستطيل؟","4",["2","3","0"]],
["في متوازي الأضلاع كل ضلعين متقابلين ...","متوازيان ومتقايسان",["متعامدان فقط","مختلفان","متقايسان فقط"]],
["أي رباعي له ضلعان متوازيان فقط؟","شبه المنحرف",["المربع","المعين","المستطيل"]],
["قطرا المستطيل ...","متقايسان ويتقاطعان في منتصفهما",["متعامدان دائما","مختلفان","متوازيان"]],
["المربع هو في الوقت نفسه ...","مستطيل ومعين",["مستطيل فقط","معين فقط","شبه منحرف فقط"]],
["مجموع قياسات زوايا أي رباعي هو ...","360°",["180°","270°","90°"]],
["قطرا المعين ...","متعامدان ويتقاطعان في منتصفهما",["متقايسان دائما","متوازيان","لا يتقاطعان"]]];
G.quad=m=>{const x=pk(QB);return str(x[0],x[1],x[2],'تذكّر خصائص الرباعيات: '+x[1])};
G.prop=m=>{const t=R(0,3),u=R(2,15),n=R(2,6),k=R(2,5),nm=pk(NM);
 if(t==0)return num(`ثمن ${n} أقلام هو ${u*n} دراهم. ما ثمن ${n*k} قلما؟`,u*n*k,' درهما',`ثمن القلم ${u} دراهم، إذن ${n*k} × ${u} = ${u*n*k}`);
 if(t==1)return num(`اشترت ${nm} ${n} دفاتر بمبلغ ${u*n} دراهم. ما ثمن الدفتر الواحد؟`,u,' دراهم',`${u*n} ÷ ${n} = ${u}`);
 if(t==2){const a=R(2,5),c=R(2,6);return num(`لإعداد ${a} كعكات يلزم ${c} أكواب دقيق. كم كوبا يلزم لإعداد ${a*k} كعكة؟`,c*k,' كوبا',`نضرب في ${k}: ${c} × ${k} = ${c*k}`)}
 return num(`إذا كان ثمن ${n*k} لترات من الحليب هو ${u*n*k} دراهم، فما ثمن ${n} لترات؟`,u*n,' دراهم',`ثمن اللتر ${u} دراهم`)};
G.para_area=m=>{const b=R(5,20),h=R(3,12);
 if(R(0,1))return num(`متوازي أضلاع قاعدته ${b} سم وارتفاعه ${h} سم. ما مساحته؟`,b*h,' سم²',`${b} × ${h} = ${b*h}`);
 return num(`مساحة متوازي أضلاع ${b*h} سم² وقاعدته ${b} سم. ما ارتفاعه؟`,h,' سم',`${b*h} ÷ ${b} = ${h}`)};
G.rhom_tri=m=>{const t=R(0,2);
 if(t==0){const D=2*R(3,10),d=R(3,12);return num(`معين قطراه ${D} سم و ${d} سم. ما مساحته؟`,D*d/2,' سم²',`(${D} × ${d}) ÷ 2 = ${D*d/2}`)}
 if(t==1){const b=R(4,20),h=2*R(2,8);return num(`مثلث قاعدته ${b} سم وارتفاعه ${h} سم. ما مساحته؟`,b*h/2,' سم²',`(${b} × ${h}) ÷ 2 = ${b*h/2}`)}
 const D=2*R(3,10),d=R(3,12);return num(`مساحة معين ${D*d/2} سم² وأحد قطريه ${D} سم. ما طول القطر الآخر؟`,d,' سم',`المساحة × 2 ÷ القطر = ${D*d} ÷ ${D} = ${d}`)};
G.two_step=m=>{const t=R(0,2),nm=pk(NM);
 if(t==0){const n=R(2,6),p=R(3,12),X=Math.ceil((n*p+5)/10)*10;return num(`اشترى ${nm} ${n} كراسات ثمن الواحدة ${p} دراهم ودفع ${X} درهما. كم درهما سيُرجَع إليه؟`,X-n*p,' درهما',`الخطوة 1: ${n} × ${p} = ${n*p}. الخطوة 2: ${X} − ${n*p} = ${X-n*p}`)}
 if(t==1){const p=R(8,25),d=R(3,7),e=R(10,40);return num(`يقرأ ${nm} ${p} صفحة كل يوم لمدة ${d} أيام، ثم قرأ ${e} صفحة أخرى. كم صفحة قرأ في المجموع؟`,p*d+e,' صفحة',`${p} × ${d} = ${p*d} ثم ${p*d} + ${e} = ${p*d+e}`)}
 const a=R(2,8),d=R(1,5),n=R(2,5),k=R(2,5);return num(`ثمن قلم ${a} دراهم وثمن دفتر ${a+d} دراهم. ما ثمن ${n} أقلام و ${k} دفاتر؟`,n*a+k*(a+d),' درهما',`${n} × ${a} = ${n*a} و ${k} × ${a+d} = ${k*(a+d)}`)};
const COL=['#e74c3c','#3498db','#f1c40f','#2ecc71','#9b59b6','#e67e22'];
function barSVG(cats,vals,max){const W=320,H=210,L=34,B=30,T=10,h=H-B-T;let s=`<svg viewBox="0 0 ${W} ${H}" class="svg">`;
 for(let v=0;v<=max;v+=5){const y=T+h-v/max*h;s+=`<line x1="${L}" x2="${W-5}" y1="${y}" y2="${y}" stroke="#ccc"/><text x="${L-5}" y="${y+4}" font-size="11" text-anchor="end">${v}</text>`}
 const bw=(W-L-10)/cats.length;
 cats.forEach((c,i)=>{const x=L+i*bw+bw*.15,hh=vals[i]/max*h;s+=`<rect x="${x}" y="${T+h-hh}" width="${bw*.7}" height="${hh}" fill="${COL[i%6]}"/><text x="${x+bw*.35}" y="${H-12}" font-size="11" text-anchor="middle">${c}</text>`});
 return s+'</svg>'}
function lineSVG(cats,vals,max){const W=320,H=210,L=34,B=30,T=10,h=H-B-T;let s=`<svg viewBox="0 0 ${W} ${H}" class="svg">`;
 for(let v=0;v<=max;v+=2){const y=T+h-v/max*h;s+=`<line x1="${L}" x2="${W-5}" y1="${y}" y2="${y}" stroke="#ddd"/><text x="${L-5}" y="${y+4}" font-size="10" text-anchor="end">${v}</text>`}
 const bw=(W-L-10)/cats.length;let pts=cats.map((c,i)=>[L+i*bw+bw/2,T+h-vals[i]/max*h]);
 s+=`<polyline points="${pts.map(p=>p.join(',')).join(' ')}" fill="none" stroke="#e74c3c" stroke-width="3"/>`;
 pts.forEach((p,i)=>{s+=`<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#c0392b"/><text x="${p[0]}" y="${H-12}" font-size="11" text-anchor="middle">${cats[i]}</text>`});
 return s+'</svg>'}
G.hist=m=>{const cats=pk([['كرة','سباحة','جري','شطرنج'],['تفاح','موز','برتقال','عنب']]),vals=cats.map(()=>5*R(1,8));const max=Math.max(...vals)+5-(Math.max(...vals)%5);
 const svg=barSVG(cats,vals,max),t=R(0,2),i=R(0,3);let j=(i+R(1,3))%4;
 if(t==0)return num(`كم تلميذا اختار «${cats[i]}»؟ (اقرأ المبيان)`,vals[i],'',`ارتفاع العمود يساوي ${vals[i]}`,svg);
 if(t==1)return num(`ما مجموع التلاميذ في المبيان كله؟`,vals.reduce((a,b)=>a+b,0),'',`${vals.join(' + ')} = ${vals.reduce((a,b)=>a+b,0)}`,svg);
 if(vals[i]==vals[j]){vals[j]+=5;return G.hist(m)}
 return num(`كم يزيد عدد «${cats[Math.max(i,j)==i?i:j]}» على عدد «${cats[Math.min(i,j)==i?i:j]}» أو العكس؟ (الفرق)`,Math.abs(vals[i]-vals[j])||5,'',`الفرق بين ${vals[i]} و ${vals[j]}`,svg)};
G.line=m=>{const days=['س','ح','ن','ث','ر','خ'],vals=days.map(()=>2*R(2,9));const max=20,svg=lineSVG(days,vals,max),t=R(0,2);
 const i=R(0,5);
 if(t==0)return num(`ما قيمة النقطة في اليوم «${days[i]}»؟ (درجة الحرارة)`,vals[i],'°',`نقرأ ارتفاع النقطة على المحور`,svg);
 if(t==1){const mx=Math.max(...vals);if(vals.filter(v=>v==mx).length>1)return G.line(m);return str(`في أي يوم كانت الحرارة أعلى؟`,days[vals.indexOf(mx)],days.filter(d=>d!=days[vals.indexOf(mx)]).slice(0,3),`أعلى نقطة هي ${mx}°`,svg)}
 let j=(i+R(1,5))%6;const d=Math.abs(vals[i]-vals[j]);if(!d)return G.line(m);return num(`ما الفرق بين الحرارة في اليوم «${days[i]}» واليوم «${days[j]}»؟`,d,'°',`${Math.max(vals[i],vals[j])} − ${Math.min(vals[i],vals[j])} = ${d}`,svg)};
G.geo_prob=m=>{const L=R(6,25),w=R(3,L-1),t=R(0,3);
 if(t==0)return num(`مستطيل طوله ${L} سم وعرضه ${w} سم. ما محيطه؟`,2*(L+w),' سم',`2 × (${L} + ${w}) = ${2*(L+w)}`);
 if(t==1)return num(`ما مساحة مستطيل طوله ${L} سم وعرضه ${w} سم؟`,L*w,' سم²',`${L} × ${w} = ${L*w}`);
 if(t==2){const s=R(3,12);return num(`محيط مربع ${4*s} سم. ما مساحته؟`,s*s,' سم²',`الضلع = ${4*s} ÷ 4 = ${s}، المساحة = ${s} × ${s}`)}
 return num(`محيط مستطيل ${2*(L+w)} سم وطوله ${L} سم. ما عرضه؟`,w,' سم',`نصف المحيط = ${L+w}، العرض = ${L+w} − ${L}`)};
G.dec_mul=m=>{const A=R(12,59),B=R(12,59);
 if(R(0,1))return num(`${fm(A/10)} × ${fm(B/10)} = ؟`,A*B/100,'',`${A} × ${B} = ${A*B} ثم نضع الفاصلة بعد رقمين: ${fm(A*B/100)}`,null,[A*B/10,A*B/1000,A*B].map(rd));
 const k=R(2,9);return num(`${fm(A/10)} × ${k} = ؟`,A*k/10,'',`${A} × ${k} = ${A*k} ثم الفاصلة بعد رقم واحد`)};
G.dec_div=m=>{const d=R(2,9),q=R(11,49)/10,x=rd(d*q);return num(`${fm(x)} ÷ ${d} = ؟`,q,'',`${d} × ${fm(q)} = ${fm(x)}`)};
G.quo_dec=m=>{const d=pk([2,4,5,8]);let n=R(d+1,60);while(n%d==0)n++;const a=rd(n/d);return num(`${n} ÷ ${d} = ؟ (خارج عشري)`,a,'',`${n} ÷ ${d} = ${fm(a)}`)};
G.compare=m=>{let u1=R(2,9),u2=u1+R(1,3),n1=R(2,6),n2=R(2,6);const s=R(0,1);if(s){[u1,u2]=[u2,u1]}
 return str(`العرض الأول: ${n1} أقلام بـ ${n1*u1} دراهم. العرض الثاني: ${n2} أقلام بـ ${n2*u2} دراهم. أي عرض أرخص للقلم الواحد؟`,u1<u2?'العرض الأول':'العرض الثاني',['متساويان',u1<u2?'العرض الثاني':'العرض الأول','لا يمكن المعرفة'].slice(0,3).filter((x,i)=>true),`ثمن القلم: ${u1} دراهم في الأول و ${u2} في الثاني`)};
G.mean=m=>{const n=R(3,5),mm=R(8,20);let v=[];for(let i=0;i<n-1;i++)v.push(Math.max(0,mm+R(-5,5)));v.push(mm*n-v.reduce((a,b)=>a+b,0));if(v[n-1]<0)return G.mean(m);
 const t=R(0,2);
 if(t==0)return num(`ما المتوسط الحسابي للأعداد: ${v.join(' ، ')} ؟`,mm,'',`المجموع ${mm*n} ÷ ${n} = ${mm}`);
 if(t==1)return num(`المتوسط الحسابي لـ ${n} أعداد هو ${mm}. ما مجموعها؟`,mm*n,'',`${mm} × ${n} = ${mm*n}`);
 return num(`نقط ${n} فروض هي: ${v.slice(0,n-1).join(' ، ')} والأخير مجهول، والمتوسط ${mm}. ما النقطة المجهولة؟`,v[n-1],'',`${mm} × ${n} = ${mm*n}، ثم نطرح مجموع المعلوم`)};
G.frac_prob=m=>{const d=R(5,12),p1=R(1,3),p2=R(1,3);if(p1+p2>=d-1)return G.frac_prob(m);const k=d-p1-p2;
 const kk=[k,p1+p2,k+1,k-1>0?k-1:k+2];if(new Set(kk).size<4)return G.frac_prob(m);let w=[fr(p1+p2,d),fr(k+1,d),fr(kk[3],d)];
 return str(`قرأ ${pk(NM)} ${fr(p1,d)} من كتاب في الصباح و ${fr(p2,d)} في المساء. ما الكسر المتبقي من الكتاب؟`,fr(k,d),w,`قرأ ${fr(p1+p2,d)} إذن بقي ${fr(d,d)} − ${fr(p1+p2,d)} = ${fr(k,d)}`)};
G.speed=m=>{const v=5*R(6,18),t=R(2,6),d=v*t,k=R(0,2);
 if(k==0)return num(`قطعت سيارة ${d} كلم في ${t} ساعات. ما سرعتها المتوسطة؟`,v,' كلم/س',`${d} ÷ ${t} = ${v}`);
 if(k==1)return num(`سرعة سيارة ${v} كلم/س. كم كلم تقطع في ${t} ساعات؟`,d,' كلم',`${v} × ${t} = ${d}`);
 return num(`سيارة سرعتها ${v} كلم/س. كم ساعة تحتاج لقطع ${d} كلم؟`,t,' ساعات',`${d} ÷ ${v} = ${t}`)};
G.percent=m=>{const k=R(0,2);
 if(k==0){const p=pk([10,20,25,50,75,5,40]),N=20*R(2,30);return num(`احسب ${p}% من ${N}.`,N*p/100,'',`${N} × ${p} ÷ 100 = ${N*p/100}`)}
 if(k==1){const b=pk([20,25,40,50,200]),pc=pk([10,20,30,40,50,60,80]),a=b*pc/100;return num(`حصل تلميذ على ${a} من ${b}. ما النسبة المئوية؟`,pc,'%',`${a} ÷ ${b} × 100 = ${pc}`)}
 const z=pk([[1,2,50],[1,4,25],[3,4,75],[1,5,20],[3,5,60],[1,10,10],[7,10,70],[2,5,40]]);return num(`حوّل الكسر ${fr(z[0],z[1])} إلى نسبة مئوية.`,z[2],'%',`${z[0]} ÷ ${z[1]} = ${z[2]/100}`)};
G.disc=m=>{const P=20*R(3,20),p=pk([10,20,25,50]),k=R(0,2),dd=P*p/100;
 if(k==0)return num(`ثمن قميص ${P} درهما وتخفيضه ${p}%. ما مقدار التخفيض؟`,dd,' درهما',`${P} × ${p} ÷ 100 = ${dd}`);
 if(k==1)return num(`ثمن قميص ${P} درهما وتخفيضه ${p}%. ما الثمن الجديد؟`,P-dd,' درهما',`${P} − ${dd} = ${P-dd}`);
 return num(`ثمن دراجة ${P} درهما وارتفع بنسبة ${p}%. ما الثمن الجديد؟`,P+dd,' درهما',`${P} + ${dd} = ${P+dd}`)};
function pieSVG(parts,showPct){let s=`<svg viewBox="0 0 220 240" class="svg"><g transform="translate(110,100)">`;let a0=-Math.PI/2;
 parts.forEach((p,i)=>{const a1=a0+p.p/100*2*Math.PI,x0=90*Math.cos(a0),y0=90*Math.sin(a0),x1=90*Math.cos(a1),y1=90*Math.sin(a1);
 s+=`<path d="M0,0 L${x0},${y0} A90,90 0 ${p.p>50?1:0} 1 ${x1},${y1} Z" fill="${COL[i]}" stroke="#fff" stroke-width="2"/>`;a0=a1});
 s+='</g>';parts.forEach((p,i)=>{s+=`<rect x="${i%2?115:15}" y="${205+Math.floor(i/2)*18-0}" width="12" height="12" fill="${COL[i]}"/><text x="${i%2?131:31}" y="${215+Math.floor(i/2)*18-0}" font-size="12">${p.n}${showPct?' '+p.p+'%':''}</text>`});
 return s+'</svg>'}
G.pie=m=>{const sets=[[40,30,20,10],[50,25,15,10],[35,30,20,15],[45,25,20,10],[40,25,20,15]];const ps=sh(pk(sets));const ns=sh(['كرة القدم','السباحة','الجري','الشطرنج']);
 const parts=ps.map((p,i)=>({n:ns[i],p}));const i=R(0,3),k=R(0,3);
 if(k==0)return num(`قطاع «${parts[i].n}» يمثل ${parts[i].p}% . ما قياس زاويته؟ (المجموع 360°)`,parts[i].p*3.6,'°',`${parts[i].p} × 3,6 = ${fm(parts[i].p*3.6)}`,pieSVG(parts,true));
 if(k==1)return num(`زاوية قطاع «${parts[i].n}» قياسها ${fm(parts[i].p*3.6)}°. ما نسبته المئوية؟`,parts[i].p,'%',`${fm(parts[i].p*3.6)} ÷ 3,6 = ${parts[i].p}`,pieSVG(parts,false));
 if(k==2){const T=20*R(3,10);return num(`شمل الاستطلاع ${T} تلميذا. كم تلميذا اختاروا «${parts[i].n}»؟ (${parts[i].p}%)`,T*parts[i].p/100,'',`${T} × ${parts[i].p} ÷ 100`,pieSVG(parts,true))}
 const mx=parts.reduce((a,b)=>b.p>a.p?b:a);return str('أي نشاط له القطاع الأكبر؟',mx.n,parts.filter(x=>x!==mx).map(x=>x.n),'القطاع الأكبر = النسبة الأكبر',pieSVG(parts,false))};
const PB=[
["كم وجها للمنشور القائم الذي قاعدته مثلث؟","5",["3","4","6"]],
["كم رأسا للمنشور القائم الذي قاعدته مثلث؟","6",["3","5","9"]],
["كم حرفا للمنشور القائم الذي قاعدته مثلث؟","9",["6","3","12"]],
["كم وجها للمتوازي المستطيلات؟","6",["4","8","12"]],
["كم رأسا للمتوازي المستطيلات؟","8",["6","12","4"]],
["كم حرفا للمتوازي المستطيلات؟","12",["8","6","10"]],
["كم قاعدة للأسطوانة القائمة؟","2",["1","3","0"]],
["قاعدتا الأسطوانة القائمة هما ...","قرصان متقايسان",["مربعان","مثلثان","مستطيلان"]],
["كم وجها للمنشور القائم الذي قاعدته خماسي؟","7",["5","6","10"]],
["الأوجه الجانبية للمنشور القائم هي ...","مستطيلات",["مثلثات","أقراص","معينات دائما"]]];
G.prism=m=>{const x=pk(PB);return str(x[0],x[1],x[2],'المنشور القاعدته n ضلعا: n+2 وجها، 2n رأسا، 3n حرفا')};
G.base_area=m=>{if(R(0,1)){const l=R(3,15),w=R(2,10);return num(`قاعدة منشور قائم مستطيل بعداها ${l} سم و ${w} سم. ما مساحة القاعدة؟`,l*w,' سم²',`${l} × ${w}`)}
 const b=R(4,16),h=2*R(2,8);return num(`قاعدة منشور قائم مثلث قاعدته ${b} سم وارتفاعه ${h} سم. ما مساحة القاعدة؟`,b*h/2,' سم²',`(${b} × ${h}) ÷ 2`)};
G.total_area=m=>{const L=R(3,9),l=R(2,L),h=R(2,10),Pm=2*(L+l),lat=Pm*h,ba=L*l;
 if(R(0,1))return num(`منشور قائم قاعدته مستطيل ${L}×${l} سم وارتفاعه ${h} سم. ما مساحته الجانبية؟`,lat,' سم²',`المحيط ${Pm} × الارتفاع ${h} = ${lat}`);
 return num(`منشور قائم قاعدته مستطيل ${L}×${l} سم وارتفاعه ${h} سم. ما مساحته الكلية؟`,lat+2*ba,' سم²',`الجانبية ${lat} + 2 × ${ba} = ${lat+2*ba}`)};
G.bisect=m=>{const x=2*R(10,40),k=R(0,2);
 if(k==0)return num(`منصّف زاوية قياسها ${2*x}° . ما قياس كل زاوية ناتجة؟`,x,'°',`${2*x} ÷ 2`);
 if(k==1)return num(`النقطة M منتصف القطعة [AB] وطولها ${2*x} سم. ما طول [AM]؟`,x,' سم',`${2*x} ÷ 2`);
 return str('ماذا يفعل منصّف الزاوية؟','يقسمها إلى زاويتين متقايستين',['يضاعفها','يجعلها قائمة دائما','يقسمها إلى ثلاث زوايا'],'المنصف يقسم الزاوية إلى نصفين')};
function discSvg(r){return `<svg viewBox="0 0 200 120" class="svg"><circle cx="100" cy="60" r="50" fill="#aed6f1" stroke="#2874a6" stroke-width="3"/><line x1="100" y1="60" x2="150" y2="60" stroke="#c0392b" stroke-width="3"/><circle cx="100" cy="60" r="3"/><text x="118" y="54" font-size="14" fill="#c0392b">r = ${r}</text></svg>`}
G.circ=m=>{const r=R(1,15),k=R(0,2),C=rd(6.28*r);
 if(k==0)return num(`ما محيط دائرة شعاعها ${r} سم؟ (π = 3,14)`,C,' سم',`2 × 3,14 × ${r} = ${fm(C)}`,discSvg(r));
 if(k==1)return num(`ما محيط دائرة قطرها ${2*r} سم؟ (π = 3,14)`,rd(3.14*2*r),' سم',`3,14 × ${2*r}`);
 return num(`محيط دائرة ${fm(C)} سم. ما شعاعها؟ (π = 3,14)`,r,' سم',`${fm(C)} ÷ 6,28 = ${r}`)};
G.disc_area=m=>{const r=R(2,12);if(R(0,1))return num(`ما مساحة قرص شعاعه ${r} سم؟ (π = 3,14)`,rd(3.14*r*r),' سم²',`3,14 × ${r} × ${r}`,discSvg(r));
 return num(`ما مساحة قرص قطره ${2*r} سم؟ (π = 3,14)`,rd(3.14*r*r),' سم²',`الشعاع ${r} ← 3,14 × ${r} × ${r}`)};
const hm=t=>`${Math.floor(t/60)} س ${t%60} د`;
G.time=m=>{const k=R(0,4);
 const wrongT=(t)=>[...new Set([t+10,t-10,t+60,t-60,t+5,t-5].filter(x=>x>0&&x!==t))].slice(0,3).map(hm);
 if(k==0){const h=R(1,5),mi=5*R(1,11),t=60*h+mi;return num(`كم دقيقة في ${h} س و ${mi} د؟`,t,' د',`${h} × 60 + ${mi}`)}
 if(k==1){const t=R(70,300);return str(`حوّل ${t} دقيقة إلى ساعات ودقائق.`,hm(t),wrongT(t),`${t} ÷ 60 = ${Math.floor(t/60)} والباقي ${t%60}`)}
 if(k==2){const s=R(7*60,14*60)/5|0,st=5*s%1440,d=5*R(8,40),e=st+d;const f=x=>`${Math.floor(x/60)}:${String(x%60).padStart(2,'0')}`;return str(`بدأت الحصة على الساعة ${f(st)} وانتهت على ${f(e)}. كم دامت؟`,hm(d),wrongT(d),`${f(e)} − ${f(st)} = ${hm(d)}`)}
 if(k==3){const a=5*R(6,30),b=5*R(6,30);return str(`جمع المدتين: ${hm(a)} + ${hm(b)}`,hm(a+b),wrongT(a+b),`نجمع الدقائق ثم نحوّل كل 60 دقيقة إلى ساعة`)}
 const mi=R(1,9),s=5*R(1,11);return num(`كم ثانية في ${mi} د و ${s} ث؟`,mi*60+s,' ث',`${mi} × 60 + ${s}`)};
function protSVG(th,withP){const cx=150,cy=150,Rr=120;let s=`<svg viewBox="0 0 300 175" class="svg">`;
 if(withP){s+=`<path d="M${cx-Rr},${cy} A${Rr},${Rr} 0 0 1 ${cx+Rr},${cy} Z" fill="#fef9e7" stroke="#7d6608" stroke-width="2"/>`;
 for(let a=0;a<=180;a+=10){const c=Math.cos(a*Math.PI/180),sn=Math.sin(a*Math.PI/180),r2=a%30==0?Rr-14:Rr-8;s+=`<line x1="${cx+Rr*c}" y1="${cy-Rr*sn}" x2="${cx+r2*c}" y2="${cy-r2*sn}" stroke="#7d6608"/>`;if(a%30==0)s+=`<text x="${cx+(Rr-26)*c}" y="${cy-(Rr-26)*sn+4}" font-size="11" text-anchor="middle">${a}</text>`}}
 const c=Math.cos(th*Math.PI/180),sn=Math.sin(th*Math.PI/180);
 s+=`<line x1="${cx-Rr-10}" y1="${cy}" x2="${cx+Rr+10}" y2="${cy}" stroke="#222" stroke-width="3"/><line x1="${cx}" y1="${cy}" x2="${cx+(Rr+10)*c}" y2="${cy-(Rr+10)*sn}" stroke="#c0392b" stroke-width="3"/><circle cx="${cx}" cy="${cy}" r="4"/>`;
 return s+'</svg>'}
function angSVG(th){const cx=60,cy=120,Rr=130;const c=Math.cos(th*Math.PI/180),sn=Math.sin(th*Math.PI/180);
 return `<svg viewBox="0 0 220 140" class="svg"><line x1="${cx}" y1="${cy}" x2="${cx+Rr}" y2="${cy}" stroke="#222" stroke-width="3"/><line x1="${cx}" y1="${cy}" x2="${cx+Rr*c}" y2="${cy-Rr*sn}" stroke="#c0392b" stroke-width="3"/><path d="M${cx+25},${cy} A25,25 0 0 0 ${cx+25*c},${cy-25*sn}" fill="none" stroke="#2874a6" stroke-width="2" transform="scale(1,1)"/></svg>`}
G.angle_read=m=>{const k=R(0,1);
 if(k==0){const th=10*R(2,16),w=[...new Set([180-th,th+10,th-10,th+20].filter(x=>x>0&&x<180&&x!==th))].slice(0,3);return num(`ما قياس الزاوية الحمراء؟ (المنقلة)`,th,'°',`نقرأ من الصفر على الضلع الأفقي: ${th}°`,protSVG(th,true),w.map(x=>x))}
 const th=pk([30,45,60,90,120,150,170]);const typ=th<90?'حادة':th==90?'قائمة':'منفرجة';return str(`ما نوع هذه الزاوية؟`,typ,['حادة','قائمة','منفرجة','مستقيمة'].filter(x=>x!=typ).slice(0,3),`الحادة < 90° والقائمة = 90° والمنفرجة > 90°`,angSVG(th))};
G.angle_calc=m=>{const k=R(0,2);
 if(k==0){const a=R(10,80);return num(`زاويتان متتامتان إحداهما ${a}°. ما الأخرى؟`,90-a,'°',`90 − ${a}`)}
 if(k==1){const a=R(20,160);return num(`زاويتان متكاملتان إحداهما ${a}°. ما الأخرى؟`,180-a,'°',`180 − ${a}`)}
 const a=R(30,80),b=R(30,80);return num(`في مثلث زاويتان ${a}° و ${b}°. ما الزاوية الثالثة؟`,180-a-b,'°',`180 − ${a} − ${b}`)};
G.angle_est=m=>{const th=15*R(2,10),w=sh([th+30,th-30,th+60,th-60,th+15,th-15].filter(x=>x>0&&x<180)).slice(0,3);return num(`قدّر قياس الزاوية الحمراء (بدون منقلة).`,th,'°',`قارن مع 90° و 45°`,angSVG(th+R(-3,3)),w)};
const KEYS=Object.keys(G);
G.combo=function(m,ks){return G[pk(ks||['div','prop','percent','mean','geo_prob'])](0)};
const E={
div:["<b>القسمة</b> تعطينا <b>الخارج</b> و<b>الباقي</b>. الباقي دائما أصغر من المقسوم عليه.<br>القاعدة: <b>المقسوم = المقسوم عليه × الخارج + الباقي</b><br>مثال: 53 ÷ 8 ← الخارج 6 والباقي 5 لأن 53 = 8 × 6 + 5","للتحقق من قسمتك: اضرب الخارج في المقسوم عليه ثم أضف الباقي، يجب أن تجد المقسوم.<br>إذا كان الباقي 0 فالقسمة <b>تامة</b>.","في مسائل القسمة: <b>الخارج</b> = عدد المجموعات الكاملة، و<b>الباقي</b> = ما زاد ولم يكفِ لمجموعة."],
part_whole:["<b>البحث عن الجزء</b>: اقسم الكل على المقام ثم اضرب في البسط.<br>مثال: 3/5 من 40 ← 40 ÷ 5 = 8 ثم 8 × 3 = 24.<br><b>البحث عن الكل</b>: اقسم الجزء على البسط ثم اضرب في المقام.<br>مثال: 3/5 من عدد يساوي 24 ← 24 ÷ 3 = 8 ثم 8 × 5 = 40."],
quad:["للرباعيات خصائص: المربع (4 أضلاع متقايسة و4 زوايا قائمة)، المستطيل (4 زوايا قائمة)، المعين (4 أضلاع متقايسة)، متوازي الأضلاع (أضلاع متقابلة متوازية)، شبه المنحرف (ضلعان متوازيان). ومجموع زوايا أي رباعي 360°."],
prop:["<b>التناسبية</b>: إذا ضربنا أحد المقدارين في عدد ضربنا الآخر في العدد نفسه. نستعمل <b>الرجوع إلى الوحدة</b>.<br>مثال: 4 أقلام بـ 12 درهما ← القلم 3 دراهم ← 7 أقلام = 21 درهما."],
para_area:["<b>مساحة متوازي الأضلاع = القاعدة × الارتفاع</b>.<br>الارتفاع خط عمودي على القاعدة. مثال: قاعدة 8 وارتفاع 5 ← المساحة 40 سم²."],
rhom_tri:["<b>مساحة المعين = (القطر الكبير × القطر الصغير) ÷ 2</b><br><b>مساحة المثلث = (القاعدة × الارتفاع) ÷ 2</b><br>مثال: معين قطراه 10 و6 ← (10 × 6) ÷ 2 = 30 سم²."],
two_step:["<b>مسألة من خطوتين</b>: 1) اقرأ المسألة وحدّد المطلوب. 2) أوجد الشيء الوسيط (مثلا ثمن الأشياء). 3) أوجد الجواب النهائي بالجمع أو الطرح."],
hist:["<b>المبيان التكراري (الأعمدة)</b>: ارتفاع العمود يدل على العدد. اقرأ القيمة على المحور العمودي عند أعلى العمود.","ولمقارنة عمودين نحسب الفرق بين قيمتيهما."],
line:["<b>المبيان الخطي</b> يبين كيف يتغير مقدار مع الزمن. اقرأ قيمة كل نقطة على المحور العمودي. الخط الصاعد = ارتفاع والنازل = انخفاض."],
geo_prob:["<b>محيط المستطيل = 2 × (الطول + العرض)</b>، <b>مساحته = الطول × العرض</b>.<br><b>محيط المربع = 4 × الضلع</b>، <b>مساحته = الضلع × الضلع</b>."],
dec_mul:["<b>ضرب عددين عشريين</b>: نضرب كأنهما صحيحان ثم نضع الفاصلة بعد عدد من الأرقام يساوي مجموع أرقامهما العشرية.<br>مثال: 1,2 × 0,3 ← 12 × 3 = 36 ← 0,36."],
dec_div:["<b>قسمة عدد عشري على عدد صحيح</b>: نقسم الجزء الصحيح، ثم نضع الفاصلة في الخارج ونتابع القسمة.<br>مثال: 8,4 ÷ 4 = 2,1."],
quo_dec:["<b>الخارج العشري</b>: عندما ينتهي الجزء الصحيح نضع فاصلة في الخارج ونضيف أصفارا للباقي.<br>مثال: 7 ÷ 4 = 1,75."],
compare:["<b>للمقارنة بين عرضين</b> نحسب ثمن الوحدة الواحدة (الثمن ÷ العدد) في كل عرض، ثم نقارن."],
mean:["<b>المتوسط الحسابي = مجموع القيم ÷ عددها</b>.<br>ومنه: مجموع القيم = المتوسط × عددها.<br>مثال: 4 و 6 و 8 ← 18 ÷ 3 = 6."],
frac_prob:["<b>الكسور بالمقام نفسه</b>: نجمع البسطين ونبقي المقام. المتبقي = الكل (1) − ما استعمل.<br>مثال: 1/6 + 2/6 = 3/6 فيبقى 3/6."],
speed:["<b>السرعة المتوسطة = المسافة ÷ المدة</b><br>المسافة = السرعة × المدة ، المدة = المسافة ÷ السرعة.<br>مثال: 120 كلم في 2 س ← 60 كلم/س."],
percent:["<b>النسبة المئوية</b> p% تعني p من كل 100.<br><b>p% من عدد = العدد × p ÷ 100</b>.<br>مثال: 25% من 80 = 80 × 25 ÷ 100 = 20."],
disc:["<b>التخفيض</b> = الثمن × النسبة ÷ 100. الثمن بعد التخفيض = الثمن − التخفيض. وعند الزيادة نجمع بدل أن نطرح."],
pie:["<b>المبيان الدائري</b> يمثل المجموع كله: 100% = 360°. كل قطاع جزء منه.<br>الزاوية = النسبة × 3,6 ، والنسبة = الزاوية ÷ 3,6.","<b>عدد العناصر</b> في قطاع = المجموع × النسبة ÷ 100.","القطاع الأكبر يمثل أكبر نسبة."],
prism:["<b>المنشور القائم</b>: قاعدتان متقايستان ومتوازيتان وأوجه جانبية مستطيلة. <b>الأسطوانة القائمة</b>: قاعدتان قرصان ووجه جانبي منحنٍ.<br>إذا كانت القاعدة ذات n ضلعا: n+2 وجها، 2n رأسا، 3n حرفا."],
base_area:["<b>مساحة قاعدة المنشور</b>: حسب شكلها. مستطيل: الطول × العرض. مثلث: (القاعدة × الارتفاع) ÷ 2."],
total_area:["<b>المساحة الجانبية = محيط القاعدة × الارتفاع</b>.<br><b>المساحة الكلية = الجانبية + 2 × مساحة القاعدة</b>."],
bisect:["<b>المنصّف</b> يقسم زاوية إلى زاويتين متقايستين، ومنصّف قطعة يمر من منتصفها فيقسمها إلى قطعتين متقايستين."],
circ:["<b>محيط الدائرة = 2 × π × الشعاع = π × القطر</b> مع π ≈ 3,14."],
disc_area:["<b>مساحة القرص = π × الشعاع × الشعاع</b> مع π ≈ 3,14. تذكّر: الشعاع = القطر ÷ 2."],
time:["1 ساعة = 60 دقيقة ، 1 دقيقة = 60 ثانية.<br>عند الجمع: إذا تجاوزت الدقائق 60 حوّل كل 60 دقيقة إلى ساعة. ولحساب المدة اطرح وقت البداية من النهاية."],
angle_read:["<b>المنقلة</b>: ضع مركزها على رأس الزاوية والصفر على أحد الضلعين واقرأ الدرجة. حادة &lt; 90° ، قائمة = 90° ، منفرجة بين 90° و180°."],
angle_calc:["زاويتان <b>متتامتان</b>: مجموعهما 90°. <b>متكاملتان</b>: مجموعهما 180°. وفي المثلث: مجموع الزوايا 180°."],
angle_est:["<b>التقدير</b>: قارن الزاوية بالزاوية القائمة (90°) ونصفها (45°) ومستقيمة (180°) ثم اختر القيمة الأقرب."],
combo:["تمرين <b>توليفي</b> يجمع أفكارا مختلفة من الوحدة. خذ وقتك وتذكّر القواعد."]};
function L(t,p,k,m){return {t,p,k,m:m||0}}
const UN=[
{t:'الوحدة الثانية',tag:'المرحلة الأولى',p:63,c:'#27ae60',W:[
[L('الدرس 1 : الأعداد الصحيحة الطبيعية: القسمة (1)',64,'div',0),L('الدرس 2 : القسمة (2)',66,'div',1),L('الدرس 3 : القسمة (3)',68,'div',2),L('الدرس 4 : حل المسائل (البحث عن الكل أو الجزء) (2)',70,'part_whole')],
[L('الدرس 5 : المضلعات الرباعية (1)',74,'quad'),L('الدرس 6 : المضلعات الرباعية (2)',76,'quad'),L('الدرس 7 : المضلعات الرباعية (3)',78,'quad'),L('الدرس 8 : حل المسائل (البحث عن الكل أو الجزء) (3)',80,'part_whole')],
[L('الدرس 9 : التناسبية (1)',84,'prop'),L('الدرس 10 : التناسبية (2)',86,'prop'),L('الدرس 11 : التناسبية (3)',88,'prop'),L('الدرس 12 : حل المسائل (البحث عن الكل أو الجزء) (4)',90,'part_whole')],
[L('الدرس 13 : مساحة متوازي الأضلاع',94,'para_area'),L('الدرس 14 : مساحة المعين والمثلث',96,'rhom_tri'),L('الدرس 15 : مساحة المعين',98,'rhom_tri'),L('الدرس 16 : حل مسائل من خطوتين',100,'two_step')],
[L('الدرس 17 : تنظيم ومعالجة البيانات - المبيان التكراري',104,'hist'),L('الدرس 18 : المبيان الخطي (1)',106,'line'),L('الدرس 19 : المبيان الخطي (2)',108,'line'),L('الدرس 20 : حل المسائل (أنشطة توليفية)',110,'combo',['div','prop','para_area','hist'])]]},
{t:'الوحدة الثالثة',tag:'المرحلة الثانية',p:9,c:'#2980b9',W:[
[L('الدرس 1 : التناسبية (4)',10,'prop'),L('الدرس 2 : التناسبية (5)',12,'prop'),L('الدرس 3 : التناسبية: مراجعة وتوليف',14,'prop'),L('الدرس 4 : حل مسائل هندسية',16,'geo_prob')],
[L('الدرس 5 : جداء عدد عشري في عدد عشري',20,'dec_mul'),L('الدرس 6 : قسمة عدد عشري على عدد صحيح',22,'dec_div'),L('الدرس 7 : قسمة عدد صحيح على عدد صحيح: الخارج العشري',24,'quo_dec'),L('الدرس 8 : حل مسائل (وضعيات مقارنة خزينة)',26,'compare')],
[L('الدرس 9 : المتوسط الحسابي (1)',30,'mean'),L('الدرس 10 : المتوسط الحسابي (2) - تطبيقات',32,'mean'),L('الدرس 11 : المتوسط الحسابي (3)',34,'mean'),L('الدرس 12 : حل مسائل من خطوتين باستعمال الكسور',36,'frac_prob')],
[L('الدرس 13 : السرعة المتوسطة (1)',40,'speed'),L('الدرس 14 : السرعة المتوسطة (2) - تطبيقات',42,'speed'),L('الدرس 15 : السرعة المتوسطة (3) - المبيان القطعي',44,'speed'),L('الدرس 16 : حل مسائل من خطوتين (نموذج الأشرطة)',46,'two_step')],
[L('الدرس 17 : النسبة المئوية (1)',50,'percent'),L('الدرس 18 : النسبة المئوية (2)',52,'percent'),L('الدرس 19 : النسبة المئوية (3)',54,'percent'),L('الدرس 20 : حل مسائل (توليف)',56,'combo',['prop','mean','speed','percent'])]]},
{t:'الوحدة الرابعة',tag:'المرحلة الثانية',p:67,c:'#8e44ad',W:[
[L('الدرس 1 : المبيان الدائري (1)',68,'pie',0),L('الدرس 2 : المبيان الدائري (2)',70,'pie',1),L('الدرس 3 : المبيان الدائري',72,'pie',2),L('الدرس 4 : حل مسائل باستعمال النسب المئوية (1)',74,'disc')],
[L('الدرس 5 : المنشور القائم والأسطوانة القائمة',78,'prism'),L('الدرس 6 : حساب مساحة قاعدة المنشور القائم',80,'base_area'),L('الدرس 7 : المنشور القائم: المساحة الكلية',82,'total_area'),L('الدرس 8 : حل مسائل باستعمال النسب المئوية (2)',84,'disc')],
[L('الدرس 9 : المنصفات المتطابقة',88,'bisect'),L('الدرس 10 : حساب محيط الدائرة',90,'circ'),L('الدرس 11 : مساحة القرص',92,'disc_area'),L('الدرس 12 : حل مسائل بتوظيف خاصيات التناسبية',94,'prop')],
[L('الدرس 13 : قياس الزمن (1)',98,'time'),L('الدرس 14 : قياس الزمن (2)',100,'time'),L('الدرس 15 : قياس الزمن (3)',102,'time'),L('الدرس 16 : حل مسائل من خطوتين',104,'two_step')],
[L('الدرس 17 : قياس الزوايا',108,'angle_read'),L('الدرس 18 : رسم الزوايا',110,'angle_calc'),L('الدرس 19 : تقدير قياس الزوايا',112,'angle_est'),L('الدرس 20 : حل مسائل (توليف)',114,'combo',['pie','circ','time','angle_calc'])]]}];
UN.forEach((u,ui)=>{u.items=[];u.W.forEach((w,wi)=>{w.forEach((l,li)=>{l.id=`${ui}-${wi}-${li}`;l.wk=wi});
 const ks=[...new Set(w.map(l=>l.k).filter(k=>k!='combo'))].concat(w.filter(l=>l.k=='combo').flatMap(l=>l.m));
 w.push({t:`مراجعة دروس الأسبوع (${wi+1})`,p:'',k:'rev',ks:[...new Set(ks)],id:`${ui}-${wi}-r`,m:0})});
 const all=[...new Set(u.W.flatMap(w=>w.flatMap(l=>l.k=='rev'?l.ks:[])))];
 u.W.push([{t:'أراجع ما تعلمته في الوحدة',p:'',k:'rev',ks:all,id:`${ui}-5-a`,m:0,n:10},{t:'التقويم الذاتي',p:'',k:'rev',ks:all,id:`${ui}-5-b`,m:0,n:10}])});
let stars={};try{stars=JSON.parse(localStorage.getItem('m5')||'{}')}catch(e){}
const svs=()=>{try{localStorage.setItem('m5',JSON.stringify(stars))}catch(e){}};
const A=document.getElementById('app');
function total(){return Object.values(stars).reduce((a,b)=>a+b,0)}
let cur=null,S={};
function home(){
A.innerHTML=`<div class="hero">🦉<h1>أصدقاء الرياضيات</h1><div>المستوى الخامس · المدرسة الرائدة</div><div class="pill">⭐ ${total()}</div></div>`+
UN.map((u,i)=>`<div class="card" style="border-color:${u.c}"><h2 style="color:${u.c}">${u.t}</h2><div class="small">${u.tag} · ص ${u.p}</div><button data-a="unit" data-i="${i}" style="background:${u.c}">افتح الوحدة 📂</button></div>`).join('')}
function unit(i){const u=UN[i];
A.innerHTML=`<button class="back" data-a="home">⬅️ الرئيسية</button><div class="hero" style="background:${u.c}"><h1>${u.t}</h1></div>`+
u.W.map((w,wi)=>`<div class="card"><h3>الأسبوع ${wi+1}${wi==5?' (مراجعة الوحدة)':''}</h3>${w.map(l=>{const s=stars[l.id]||0;return `<button class="les" data-a="lesson" data-i="${i}" data-w="${wi}" data-l="${w.indexOf(l)}">${l.k=='rev'?'🔁':'📘'} ${l.t}<span class="st">${'⭐'.repeat(s)}${'☆'.repeat(3-s)}</span></button>`}).join('')}</div>`).join('')}
function lesson(i,wi,li){const l=UN[i].W[wi][li];cur={i,wi,li,l,c:UN[i].c};
let ex;
if(l.k=='rev')ex=`<p>🔁 مراجعة: ${l.ks.length} أنواع من التمارين. أنت قادر!</p>`;
else{const e=E[l.k];ex=e[Math.min(l.m,e.length-1)]}
A.innerHTML=`<button class="back" data-a="unit" data-i="${i}">⬅️ ${UN[i].t}</button><div class="card" style="border-color:${cur.c}"><h2>${l.t}</h2>${l.p?`<div class="small">الكتاب ص ${l.p}</div>`:''}
<div class="bubble"><span class="owl">🦉</span><div>${l.k=='rev'?'':'<b>لنفهم الدرس معا!</b><br>'}${ex}</div></div><button class="go" data-a="start">🎯 ابدأ التمارين</button></div>`}
function start(){const l=cur.l,n=l.n||(l.k=='rev'?8:6);S={n:0,ok:0,tot:n};nextQ()}
function mk(){const l=cur.l;
 if(l.k=='rev')return G[pk(l.ks)](0);
 if(l.k=='combo')return G.combo(0,l.m);
 return G[l.k](l.m)}
function nextQ(){
if(S.n>=S.tot)return done();
let q=mk();S.q=q;S.opts=sh([q.a,...q.o]);S.ans=false;
A.innerHTML=`<div class="top"><span>سؤال ${S.n+1}/${S.tot}</span><span>✅ ${S.ok}</span></div><div class="card"><div class="qt">${q.q}</div>${q.svg||''}
<div id="o">${S.opts.map((o,k)=>`<button class="opt" data-a="ans" data-k="${k}">${o}</button>`).join('')}</div><div id="fb" class="msg"></div><div id="nx"></div></div>`}
function ans(k){if(S.ans)return;S.ans=true;const q=S.q,ok=S.opts[k]==q.a;const bs=document.querySelectorAll('.opt');
 bs.forEach((b,j)=>{if(S.opts[j]==q.a)b.classList.add('ok');else if(j==k)b.classList.add('bad')});
 if(ok)S.ok++;
 document.getElementById('fb').innerHTML=ok?pk(['🎉 أحسنت!','🌟 رائع!','👏 ممتاز!','🚀 صحيح!']):`😅 لا بأس! الحل: ${q.why||''}`;
 document.getElementById('nx').innerHTML=`<button class="go" data-a="next">التالي ➡️</button>`;S.n++}
function done(){const r=S.ok/S.tot;const s=r>=.85?3:r>=.6?2:r>=.34?1:0;
 if(s>(stars[cur.l.id]||0)){stars[cur.l.id]=s;svs()}
 A.innerHTML=`<div class="card" style="text-align:center"><h1>${s==3?'🏆':s>=1?'👍':'💪'}</h1><h2>${S.ok} من ${S.tot}</h2><div style="font-size:40px">${'⭐'.repeat(s)}${'☆'.repeat(3-s)}</div><p>${s==3?'مذهل! أنت بطل الرياضيات!':s>=1?'جيد! أعد المحاولة لتحصل على 3 نجوم.':'لا تيأس! اقرأ الشرح وحاول مرة أخرى.'}</p>
<button class="go" data-a="start">🔁 مرة أخرى</button><button data-a="lesson" data-i="${cur.i}" data-w="${cur.wi}" data-l="${cur.li}">📘 اقرأ الشرح</button><button data-a="unit" data-i="${cur.i}">📂 الدروس</button></div>`}
A.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const d=b.dataset;
 ({home,unit:()=>unit(+d.i),lesson:()=>lesson(+d.i,+d.w,+d.l),start,ans:()=>ans(+d.k),next:nextQ})[d.a]();});
window.__t={G,UN,E};
home();
})();

const {G,UN,E}=window.__t;let bad=0;
for(const k of Object.keys(G)){ if(k=='combo')continue;
 for(let i=0;i<600;i++){let q;try{q=G[k](i%3)}catch(e){console.log('ERR',k,e.message);bad++;break}
  const all=[q.a,...q.o];const s=new Set(all);
  if(s.size!=4||all.some(x=>/undefined|NaN|Infinity/.test(String(x)))||/undefined|NaN/.test(q.q)){console.log('BAD',k,JSON.stringify(q).slice(0,300));bad++;break}}}
for(const u of UN)for(const w of u.W)for(const l of w){if(l.k!='rev'&&!E[l.k])console.log('noE',l.k)}
console.log('bad',bad)
