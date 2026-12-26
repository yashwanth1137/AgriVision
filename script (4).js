const LANGS=["English","ಕನ್ನಡ","हिन्दी","తెలుగు","தமிழ்","മലയാളം","ગુજરાતી"];
const KEYS="hello start next back home grow sell prices mandis buyers profile settings analyse crop qty soil water land SELL WAIT NEGOTIATE".split(" ");
const WORDS=[
"Namaskara, farmer|Get started|Continue|Back|Home|What to Grow|Sell My Crop|Price Trends|Nearby Mandis|Buyers|Profile|Settings|Analyse My Crop|Crop|Quantity (kg)|Soil type|Water availability|Land (acres)|SELL|WAIT|NEGOTIATE",
"ನಮಸ್ಕಾರ ರೈತರೇ|ಪ್ರಾರಂಭಿಸಿ|ಮುಂದೆ|ಹಿಂದೆ|ಮುಖಪುಟ|ಏನು ಬೆಳೆಯಬೇಕು|ನನ್ನ ಬೆಳೆ ಮಾರಿ|ಬೆಲೆ ಪ್ರವೃತ್ತಿ|ಹತ್ತಿರದ ಮಂಡಿಗಳು|ಖರೀದಿದಾರರು|ಪ್ರೊಫೈಲ್|ಸೆಟ್ಟಿಂಗ್ಸ್|ನನ್ನ ಬೆಳೆ ವಿಶ್ಲೇಷಿಸಿ|ಬೆಳೆ|ಪ್ರಮಾಣ (ಕೆಜಿ)|ಮಣ್ಣಿನ ವಿಧ|ನೀರಿನ ಲಭ್ಯತೆ|ಭೂಮಿ (ಎಕರೆ)|ಮಾರಿ|ಕಾಯಿರಿ|ಚೌಕಾಸಿ ಮಾಡಿ",
"नमस्ते किसान|शुरू करें|आगे|पीछे|होम|क्या उगाएँ|मेरी फसल बेचें|भाव का रुझान|नज़दीकी मंडियाँ|खरीदार|प्रोफ़ाइल|सेटिंग्स|फसल का विश्लेषण करें|फसल|मात्रा (किलो)|मिट्टी का प्रकार|पानी की उपलब्धता|ज़मीन (एकड़)|बेचें|रुकें|मोलभाव करें",
"నమస్కారం రైతు|ప్రారంభించండి|కొనసాగించు|వెనుకకు|హోమ్|ఏం పండించాలి|నా పంట అమ్మండి|ధరల ధోరణి|సమీప మండీలు|కొనుగోలుదారులు|ప్రొఫైల్|సెట్టింగ్స్|పంటను విశ్లేషించండి|పంట|పరిమాణం (కిలో)|నేల రకం|నీటి లభ్యత|భూమి (ఎకరాలు)|అమ్మండి|వేచి ఉండండి|బేరం ఆడండి",
"வணக்கம் விவசாயி|தொடங்கு|தொடர்|பின்|முகப்பு|என்ன பயிரிடலாம்|என் பயிரை விற்க|விலைப் போக்கு|அருகிலுள்ள சந்தைகள்|வாங்குபவர்கள்|சுயவிவரம்|அமைப்புகள்|பயிரை ஆய்வு செய்|பயிர்|அளவு (கிலோ)|மண் வகை|நீர் வசதி|நிலம் (ஏக்கர்)|விற்கவும்|காத்திருக்கவும்|பேரம் பேசவும்",
"നമസ്കാരം കർഷകാ|തുടങ്ങുക|തുടരുക|പിന്നോട്ട്|ഹോം|എന്ത് കൃഷി ചെയ്യണം|എന്റെ വിള വിൽക്കുക|വില പ്രവണത|അടുത്തുള്ള ചന്തകൾ|വാങ്ങുന്നവർ|പ്രൊഫൈൽ|ക്രമീകരണങ്ങൾ|വിള വിശകലനം ചെയ്യുക|വിള|അളവ് (കിലോ)|മണ്ണിന്റെ തരം|ജലലഭ്യത|ഭൂമി (ഏക്കർ)|വിൽക്കുക|കാത്തിരിക്കുക|വിലപേശുക",
"નમસ્તે ખેડૂત|શરૂ કરો|આગળ|પાછળ|હોમ|શું ઉગાડવું|મારો પાક વેચો|ભાવનું વલણ|નજીકની મંડીઓ|ખરીદદારો|પ્રોફાઇલ|સેટિંગ્સ|પાકનું વિશ્લેષણ કરો|પાક|જથ્થો (કિલો)|જમીનનો પ્રકાર|પાણીની ઉપલબ્ધતા|જમીન (એકર)|વેચો|રાહ જુઓ|ભાવતાલ કરો"].map(x=>x.split("|"));
const PLACES={Karnataka:["Mysuru","Mandya","Belagavi","Kolar","Hassan","Chikkamagaluru","Kodagu"],"Andhra Pradesh":["Guntur","Chittoor"],Telangana:["Warangal","Nizamabad"],"Tamil Nadu":["Coimbatore","Salem"],Kerala:["Wayanad","Palakkad"],Gujarat:["Rajkot","Surat"],Maharashtra:["Nashik","Pune"]};
// price: predicted ₹/kg at Market B, local ₹/kg, daily trend, daily spoilage
const SELL={Tomato:{i:"🍅",p:20,l:15,t:.003,s:.02},Onion:{i:"🧅",p:16.5,l:12,t:.022,s:.002},Potato:{i:"🥔",p:22,l:18,t:.004,s:.003},Chilli:{i:"🌶️",p:45,l:38,t:-.01,s:.015}};
// sample per-acre figures
const GROW={Tomato:{i:"🍅",soil:["Red","Loamy"],w:2,season:["Kharif","Rabi","Summer"],time:"3–4 months",cost:60000,y:10000,p:12,d:"High",buy:"Mandis, retailers, sauce makers"},
Onion:{i:"🧅",soil:["Red","Loamy","Black"],w:2,season:["Kharif","Rabi"],time:"4–5 months",cost:45000,y:7000,p:14,d:"Medium",buy:"Wholesalers, exporters"},
Ragi:{i:"🌾",soil:["Red","Loamy","Laterite"],w:1,season:["Kharif"],time:"3–4 months",cost:15000,y:800,p:42,d:"Steady",buy:"Millet processors, procurement centres"},
Sugarcane:{i:"🎋",soil:["Black","Loamy"],w:3,season:["Kharif","Rabi"],time:"10–12 months",cost:70000,y:35000,p:3.5,d:"Sugar mill and ethanol blending demand",buy:"Sugar mills, ethanol units",only:["Mysuru","Mandya","Belagavi","Coimbatore","Pune"]},
"Coffee":{i:"☕",soil:["Laterite","Loamy"],w:2,season:["Kharif"],time:"3–4 years to first harvest",cost:60000,y:500,p:250,d:"High for quality beans",buy:"Specialty roasters, commercial processors",only:["Hassan","Chikkamagaluru","Kodagu","Wayanad"],note:"Premium beans go to specialty buyers, medium grade to commercial processing, lower grade to coffee powder where quality allows."}};
const S={lang:0,state:"Karnataka",dist:"Mysuru",taluk:"",village:"",crop:"Tomato",qty:100,grade:1,shelf:5,store:"Yes",date:"",land:2,soil:"Red",water:2,season:"Rabi",budget:150000,mkt:1,pick:"Tomato",hist:[],name:"",alert:"",page:"language"};
try{Object.assign(S,JSON.parse(localStorage.agri||"{}"),{page:"language"})}catch(e){}
const $=q=>document.querySelector(q), t=k=>WORDS[S.lang][KEYS.indexOf(k)], rs=n=>"₹"+Math.round(n).toLocaleString("en-IN");
const save=()=>{try{localStorage.agri=JSON.stringify(S)}catch(e){}};
const btn=(page,label,cls="")=>`<button class="${cls}" onclick="go('${page}')">${label}</button>`;
const opts=(a,v)=>a.map(x=>`<option ${x==v?"selected":""}>${x}</option>`).join("");
const sel=(k,label,a)=>`<label>${label}<select onchange="set('${k}',this.value)">${opts(a,S[k])}</select></label>`;
const inp=(k,label,type="number")=>`<label>${label}<input type="${type}" min="0" value="${String(S[k]).replace(/[<>"&]/g,"")}" oninput="S['${k}']=this.value;save()"></label>`;
const card=(h,b,page,cls="")=>`<div class="card ${page?"tap":""} ${cls}" ${page?`tabindex="0" onclick="go('${page}')" onkeydown="if(event.key=='Enter')go('${page}')"`:""}><h3>${h}</h3><p>${b}</p></div>`;
const factor=()=>S.dist=="Mysuru"?1:.94+([...S.dist].reduce((a,c)=>a+c.charCodeAt(0),0)%13)/100;
function set(k,v){S[k]=v;if(k=="state")S.dist=PLACES[v][0];save();render()}
function go(p){S.page=p;save();render();scrollTo(0,0)}
function markets(){
 const c=SELL[S.crop],q=+S.qty,f=factor()*[1,.9,.78][S.grade-1];
 return [["Local mandi",0,c.l],["Market B",25,c.p],["Market C",18,c.p*.925]].map(([name,km,base])=>{
  const price=base*f,gross=price*q,trans=km?(300+.5*q)*km/25:0,fee=km?1.2*q:0,risk=km?gross*.04:0;
  return{name,km,price,now:price*(km?.97:1),gross,trans,fee,risk,net:gross-trans-fee-risk}});
}
function decide(){
 const m=markets(),c=SELL[S.crop],local=m[0],best=m.slice(1).sort((a,b)=>b.net-a.net)[0];
 const safe=S.store=="Yes"?+S.shelf:Math.min(+S.shelf,3),days=Math.max(0,Math.min(7,Math.floor(safe)));
 const top=Math.max(local.net,best.net),later=top+(top==local.net?local.gross:best.gross)*(c.t*days-c.s*days);
 if(later>top*1.05)return{a:"WAIT",net:later,conf:64,m,why:`Sample forecast shows a rise over ${days} days, within your safe storage period. Expected value ${rs(later)} against ${rs(top)} today, after spoilage.`,risk:"Prices can fall instead, and stored produce can spoil.",next:"Store safely and check the price daily."};
 if(best.net>local.net*1.05)return{a:"SELL",net:best.net,conf:76,m,why:`${best.name} gives ${rs(best.net-local.net)} more than the local mandi after all costs.`,risk:"Price on arrival may differ; transport delay adds spoilage.",next:`Confirm the rate at ${best.name}, then book transport.`};
 return{a:"NEGOTIATE",net:top,conf:72,m,why:`Local value is ${rs(local.net)} and ${best.name} is ${rs(best.net)}. ${top==local.net?"Local is currently better or equal.":"The extra is too small to be a safe gain."}`,risk:"A buyer may not raise the offer.",next:`Ask the local buyer to beat ${rs(Math.max(local.price,best.net/S.qty))} per kg.`};
}
function chart(){
 const p=SELL[S.crop].p*factor(),tr=SELL[S.crop].t;
 const v=[...Array(14)].map((_,i)=>p*(1+tr*(i-6)+(i<7?Math.sin(i*2)*.035:0)));
 const lo=Math.min(...v)*.95,hi=Math.max(...v)*1.03,xy=(n,i)=>`${30+i*42},${190-(n-lo)/(hi-lo)*160}`;
 const pts=(a,b)=>v.slice(a,b).map((n,i)=>xy(n,i+a)).join(" ");
 return `<div class="card"><svg viewBox="0 0 610 240" role="img" aria-label="Sample price trend">
 ${[40,52,47,61,55,66,58].map((a,i)=>`<rect x="${20+i*42}" y="${220-a/2}" width="20" height="${a/2}" fill="#cfe3bd"/>`).join("")}
 <polyline class="line" points="${pts(0,7)}" fill="none" stroke="#2f7d4a" stroke-width="5"/>
 <polyline points="${pts(6,14)}" fill="none" stroke="#f29f38" stroke-width="5" stroke-dasharray="9 7"/>
 <text x="30" y="18">${rs(v[0])}/kg, 6 days ago</text><text x="270" y="18">Today ${rs(v[6])}</text><text x="470" y="18">Day 7: ${rs(v[13])}</text></svg>
 <p>Green: past prices. Orange: forecast. Bars: market arrivals. <span class="tag">Simulated data</span></p>
 <p>Seasonal demand (sample): higher around festivals and wedding months.</p></div>`;
}
const score=(n,c)=>(c.soil.includes(S.soil)?35:5)+(S.water>=c.w?30:0)+(c.season.includes(S.season)?20:0)+(S.budget>=c.cost*S.land?15:0);
const V={
language:()=>`<div class="hero"><h2>Choose your language</h2><p>ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ / भाषा चुनें</p></div><div class="grid">${LANGS.map((l,i)=>`<button class="alt" onclick="S.lang=${i};go('location')">${l}</button>`).join("")}</div>`,
location:()=>`<h2>📍 ${S.state}, ${S.dist}</h2><div class="card grid">${sel("state","State",Object.keys(PLACES))}${sel("dist","District",PLACES[S.state])}${inp("taluk","Taluk","text")}${inp("village","Village","text")}</div>
 <button class="alt" onclick="navigator.geolocation?navigator.geolocation.getCurrentPosition(p=>this.textContent='GPS: '+p.coords.latitude.toFixed(3)+', '+p.coords.longitude.toFixed(3),()=>this.textContent='GPS unavailable. Choose manually.'):0">Use my GPS</button> ${btn("home",t("next"))}`,
home:()=>`<div class="hero"><h2>${t("hello")}</h2><p>${S.dist}, ${S.state} | ${LANGS[S.lang]}</p><p>⛅ 27°C, light breeze, 20% rain <span class="tag">Sample weather</span></p></div>
 <div class="grid">${card("🌱 "+t("grow"),"Crops suited to your land and budget","grow","main")}${card("🧺 "+t("sell"),"Sell, wait or negotiate","sell","main or")}</div>
 <div class="grid">${[[4,"Crops priced"],[3,"Markets compared"],[7,"Forecast days"]].map(([n,l])=>`<div class="card"><div class="big" data-n="${n}">0</div>${l}</div>`).join("")}</div>
 <div class="grid">${card("📈 "+t("prices"),"7-day sample outlook","trends")}${card("🏪 "+t("mandis"),"Distance and net value","mandis")}${card("🤝 "+t("buyers"),"Send an enquiry","buyers")}${card("🤖 AI recommendation",t(decide().a)+" for "+S.qty+" kg "+S.crop,"result")}</div>`,
grow:()=>`<h2>🌱 ${t("grow")}</h2><div class="card grid">${inp("land",t("land"))}${sel("soil",t("soil"),["Red","Black","Loamy","Laterite"])}<label>${t("water")}<select onchange="set('water',+this.value)">${["Low","Medium","High"].map((x,i)=>`<option value="${i+1}" ${S.water==i+1?"selected":""}>${x}</option>`).join("")}</select></label>${sel("season","Season",["Kharif","Rabi","Summer"])}${inp("budget","Investment (₹)")}</div>${btn("crops",t("next"))}`,
crops:()=>`<h2>Recommended for ${S.dist}</h2><div class="grid">${Object.entries(GROW).filter(([n,c])=>+S.land>0&&(!c.only||c.only.includes(S.dist))).sort((a,b)=>score(...b)-score(...a)).slice(0,3).map(([n,c])=>`<div class="card tap" tabindex="0" onclick="S.pick='${n}';go('detail')"><div class="ico">${c.i}</div><h3>${n}</h3><span class="tag">${score(n,c)}% match</span><p>Estimated profit ${rs((c.y*c.p-c.cost)*S.land)}</p><button>View details</button></div>`).join("")||"<p>Enter a land area above zero.</p>"}</div>${btn("grow",t("back"),"alt")}`,
detail:()=>{const c=GROW[S.pick];return `<div class="hero"><div class="ico">${c.i}</div><h2>${S.pick}</h2><p>${score(S.pick,c)}% match for ${S.soil} soil, ${S.season} season in ${S.dist}</p></div><div class="card scroll"><table>${[["Soil",c.soil.join(", ")+(c.soil.includes(S.soil)?" (suits yours)":" (yours is less suited)")],["Water and climate",["Low","Medium","High"][c.w-1]+" water; "+c.season.join(", ")],["Duration",c.time],["Investment",rs(c.cost*S.land)],["Expected yield",(c.y*S.land).toLocaleString("en-IN")+" kg"],["Demand",c.d],["Selling price",rs(c.p)+"/kg"],["Estimated profit",rs((c.y*c.p-c.cost)*S.land)],["Buyers",c.buy]].map(r=>`<tr><th>${r[0]}</th><td>${r[1]}</td></tr>`).join("")}</table></div><p>${c.note||""} <span class="tag">Sample estimates, confirm locally</span></p>${btn("crops",t("back"),"alt")}`},
sell:()=>`<h2>🧺 ${t("sell")}</h2><div class="grid">${Object.entries(SELL).map(([n,c])=>`<button class="${S.crop==n?"":"alt"}" onclick="set('crop','${n}')">${c.i} ${n}</button>`).join("")}</div><div class="card grid">${inp("qty",t("qty"))}<label>Grade<select onchange="set('grade',+this.value)">${["A","B","C"].map((x,i)=>`<option value="${i+1}" ${S.grade==i+1?"selected":""}>${x}</option>`).join("")}</select></label>${inp("date","Harvest date","date")}${inp("shelf","Shelf life left (days)")}${sel("store","Storage available",["Yes","No"])}</div>
 <p>Location: ${S.dist} ${btn("location","Change","alt")}</p><br><button onclick="analyse()">${t("analyse")}</button>`,
scan:()=>`<div class="scan"><h2>Scanning markets…</h2><p>Comparing price, transport, fees and spoilage</p></div>`,
compare:()=>{const m=markets(),x=m[S.mkt];return `<h2>Market comparison</h2><p>Tap a market. <span class="tag">Simulated prices, not live</span></p><div class="card scroll"><table><tr><th>Market</th><th>Distance</th><th>Now/kg</th><th>Predicted</th><th>Transport</th><th>Fees</th><th>Net value</th><th>Trend</th></tr>${m.map((r,i)=>`<tr class="pick ${i==S.mkt?"on":""}" onclick="set('mkt',${i})"><td>${r.name}</td><td>${r.km} km</td><td>${rs(r.now)}</td><td>₹${r.price.toFixed(1)}</td><td>${rs(r.trans)}</td><td>${rs(r.fee)}</td><td><b>${rs(r.net)}</b></td><td>${SELL[S.crop].t>0?"↗ rising":"↘ falling"}</td></tr>`).join("")}</table></div><div class="card"><h3>${x.name}: net realizable value</h3><p>${rs(x.gross)} sale − ${rs(x.trans)} transport − ${rs(x.fee)} fees and handling − ${rs(x.risk)} spoilage risk</p><div class="big">${rs(x.net)}</div></div>${btn("result","See AI advice")} ${btn("trends",t("prices"),"alt")}`},
result:()=>{const d=decide();return `<div class="verdict"><p>${S.qty} kg ${S.crop}</p><div class="big">${t(d.a)}</div><h3>Estimated value ${rs(d.net)}</h3></div><div class="grid">${card("Why",d.why)}${card("Market prices",d.m.map(r=>r.name+" ₹"+r.price.toFixed(1)).join("<br>"))}${card("Risk",d.risk)}${card("Next step",d.next)}${card("Confidence",d.conf+"% (illustrative, no trained model yet). Value is sales money, before growing costs.")}</div>
 <button onclick="speechSynthesis.cancel();speechSynthesis.speak(new SpeechSynthesisUtterance('${d.a}. '+this.dataset.w))" data-w="${d.why}">🔊 Listen</button> <button class="alt" onclick="share(this)">Share with family</button> ${btn("compare","Compare markets","alt")}`},
trends:()=>`<h2>📈 ${t("prices")}: ${S.crop}</h2>${sel("crop",t("crop"),Object.keys(SELL))}${chart()}${btn("compare","Compare markets")}`,
mandis:()=>`<h2>🏪 ${t("mandis")}</h2><div class="grid">${markets().map((r,i)=>`<div class="card tap" onclick="S.mkt=${i};go('compare')"><h3>${r.name}</h3><p>${r.km} km from you | ${rs(r.net)} net</p><button>View</button></div>`).join("")}</div>`,
buyers:()=>`<h2>🤝 ${t("buyers")}</h2><p>Demo listings. Buyer verification is a planned feature.</p><div class="grid">${[["Wholesale trader","Bulk produce, grade A or B"],["Retail chain","Grade A, sorted"],["Food processor","Grade B or C accepted"],["Sugar mill","Cane within 24 hours of cutting"],["Coffee company","Dried, graded beans"],["Agri business","Mixed lots"]].map(([n,r])=>`<div class="card"><h3>${n}</h3><p>${r}</p><button onclick="this.textContent='Demo enquiry saved ✓';this.disabled=true">Send enquiry</button></div>`).join("")}</div>`,
profile:()=>`<h2>👨‍🌾 ${t("profile")}</h2><div class="card grid">${inp("name","Name","text")}${inp("alert","Alert me when price reaches (₹/kg)")}</div><div class="card"><h3>Selling history</h3><p>${S.hist.join("<br>")||"No analyses yet. Use Sell My Crop."}</p><p>${+S.alert&&SELL[S.crop].p*factor()>=+S.alert?"🔔 "+S.crop+" has reached your alert price (sample).":""}</p></div>${btn("settings",t("settings"))}`,
settings:()=>`<h2>⚙️ ${t("settings")}</h2><div class="grid"><label>Language<select onchange="set('lang',+this.value)">${LANGS.map((l,i)=>`<option value="${i}" ${S.lang==i?"selected":""}>${l}</option>`).join("")}</select></label></div>${btn("location","Change location")}<div class="grid">${card("Storage guidance","Keep produce shaded, dry and ventilated. Remove damaged pieces.")}${card("Transport","Sharing a vehicle with neighbours cuts cost per kg.")}</div>`
};
function analyse(){
 if(!(+S.qty>0)||!(+S.shelf>0)){alert("Enter quantity and shelf life above zero.");return}
 const d=decide();S.hist=[`${S.qty} kg ${S.crop}: ${d.a}, ${rs(d.net)}`,...S.hist].slice(0,5);go("scan");
 setTimeout(()=>{if(S.page=="scan")go("result")},1800);
}
function share(b){const x=`AgriVision: ${decide().a} for ${S.qty} kg ${S.crop}`;navigator.share?navigator.share({text:x}).catch(()=>{}):navigator.clipboard.writeText(x).then(()=>b.textContent="Copied ✓")}
function render(){
 $("#app").innerHTML=`<section class="screen">${V[S.page]()}</section>`;
 $("#top").innerHTML=`<span>🌿 AgriVision</span><span>${S.page!="language"?`<button onclick="go('${{crops:"grow",detail:"crops",result:"sell",compare:"result",location:"language"}[S.page]||"home"}')">${t("back")}</button> <button onclick="go('settings')">⚙️</button>`:""}</span>`;
 $("#nav").innerHTML=[["home","🏠"],["grow","🌱"],["sell","🧺"],["trends","📈"],["profile","👨‍🌾"]].map(([p,i])=>`<button class="${S.page==p?"on":""}" onclick="go('${p}')">${i}<br>${t(p=="trends"?"prices":p)}</button>`).join("");
 document.querySelectorAll("[data-n]").forEach(e=>{let i=0;const x=setInterval(()=>{e.textContent=++i;if(i>=e.dataset.n)clearInterval(x)},150)});
}
$("#enter").onclick=()=>$("#intro").classList.add("gone");
$("#leaves").innerHTML=[5,25,48,70,90].map((x,i)=>`<span style="left:${x}%;animation-delay:${i*2.7}s">🍃</span>`).join("");
render();
