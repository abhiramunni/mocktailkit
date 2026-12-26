const fs=require('fs');const {JSDOM}=require('../sundown/node_modules/jsdom');
const html=fs.readFileSync(__dirname+'/index.html','utf8');let pass=0,fail=0;
const ok=(c,m)=>{c?pass++:(fail++,console.log('FAIL',m))};
const errors=[];
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://abhiramunni.github.io/mocktailkit/',pretendToBeVisual:true,
  beforeParse(w){w.addEventListener('error',e=>errors.push(e.message));w.HTMLElement.prototype.scrollIntoView=function(){}}});
const d=dom.window.document,$=id=>d.getElementById(id);
const fire=el=>el.dispatchEvent(new dom.window.Event('input',{bubbles:true}));
// DEFAULT hand-check: Pomegranate, 12 servings, 100%, cubes
ok($('rPerGlass').textContent==='240 ml','perGlass '+$('rPerGlass').textContent);
ok($('rJuiceTotal').textContent==='1.44 L','juice '+$('rJuiceTotal').textContent);
ok($('rSyrupTotal').textContent==='180 ml','syrup '+$('rSyrupTotal').textContent);
ok($('rCitrusTotal').textContent==='180 ml','citrus '+$('rCitrusTotal').textContent);
ok($('rSodaTotal').textContent==='1.08 L','soda '+$('rSodaTotal').textContent);
ok($('rTotalVol').textContent==='2.88 L','total '+$('rTotalVol').textContent);
ok($('rSodaBottles').textContent==='2','bottles '+$('rSodaBottles').textContent);
ok($('rLemons').textContent==='6','lemons '+$('rLemons').textContent);
ok($('rIce').textContent==='1.4 kg','ice '+$('rIce').textContent);
ok($('rSugar').textContent==='216 g','sugar '+$('rSugar').textContent);
ok($('rCostTotal').textContent==='₹660','cost '+$('rCostTotal').textContent);
ok($('rCostPer').textContent==='₹55','per glass cost');
ok($('rRatio').textContent==='1.00','ratio '+$('rRatio').textContent);
ok($('rVerdict').textContent==='Balanced','verdict');
ok($('rMelt').textContent.includes('276 ml'),'melt '+$('rMelt').textContent);
ok($('statTotal').textContent==='2.88 L','stat total');
ok($('statCost').textContent==='₹660','stat cost');
ok($('layerJuice').getAttribute('fill')==='#9e1b32','juice layer ruby');
// structure counts
ok(d.querySelectorAll('.recipe-card').length===8,'recipes 8');
ok(d.querySelectorAll('#presetChips .chip').length===4,'presets 4');
ok(d.querySelectorAll('#checkList .check').length===8,'checklist 8');
ok(d.querySelectorAll('#guideGrid .guide').length===6,'guides 6');
ok(d.querySelectorAll('#savedList .proj').length===2,'sample batches 2');
// intro skip + coach dismiss
$('intro').click();
ok($('intro').classList.contains('gone'),'intro skipped');
ok($('coach').style.display==='block','coach shown first visit');
$('coachNext').click();
ok($('coachStep').textContent==='Tip 2 of 3','coach step 2');
$('coachDismiss').click();
ok($('coach').style.display==='none','coach dismissed');
// recipe switch: Mint Lemonade (index 2): perGlass 240, cost 35*12=420, sugar 168
d.querySelector('[data-recipe="2"]').click();
ok($('rRecipeName').textContent==='Mint Lemonade','switch mint');
ok($('rPerGlass').textContent==='240 ml','mint perGlass');
ok($('rCostTotal').textContent==='₹420','mint cost '+$('rCostTotal').textContent);
ok($('rSugar').textContent==='168 g','mint sugar');
ok($('rJuiceTotal').textContent==='1.80 L','mint juice '+$('rJuiceTotal').textContent);
// servings change to 20 (mint): soda 60*20=1200=1.20L bottles 2, lemons ceil(300/30)=10, ice 2.4kg
$('inServings').value='20';fire($('inServings'));
ok($('inServingsNum').value==='20','servings synced');
ok($('rSodaTotal').textContent==='1.20 L','soda 20 '+$('rSodaTotal').textContent);
ok($('rLemons').textContent==='10','lemons 20');
ok($('rIce').textContent==='2.4 kg','ice 20 '+$('rIce').textContent);
ok($('rTotalVol').textContent==='4.80 L','total 20');
// number input back to 12
$('inServingsNum').value='12';fire($('inServingsNum'));
ok($('inServings').value==='12','number syncs slider');
// back to pomegranate, sweetness 150: syrupPer 22.5 ratio 1.50 Sweet & soft sugar 324 perGlass 247.5
d.querySelector('[data-recipe="0"]').click();
$('inSweet').value='150';fire($('inSweet'));
ok($('rRatio').textContent==='1.50','ratio 150 '+$('rRatio').textContent);
ok($('rVerdict').textContent==='Sweet & soft','verdict sweet');
ok($('rSugar').textContent==='324 g','sugar 150 '+$('rSugar').textContent);
ok($('rPerGlass').textContent==='247.5 ml','perGlass 150 '+$('rPerGlass').textContent);
// sweetness 50: ratio 0.50 Bright & tart
$('inSweet').value='50';fire($('inSweet'));
ok($('rRatio').textContent==='0.50','ratio 50');
ok($('rVerdict').textContent==='Bright & tart','verdict tart');
$('inSweet').value='100';fire($('inSweet'));
ok($('rVerdict').textContent==='Balanced','verdict back balanced');
// ice styles: crushed 12*150=1.8kg, block 12*90=1.1kg
$('inIce').value='crushed';fire($('inIce'));
ok($('rIce').textContent==='1.8 kg','crushed ice '+$('rIce').textContent);
$('inIce').value='block';fire($('inIce'));
ok($('rIce').textContent==='1.1 kg','block ice '+$('rIce').textContent);
$('inIce').value='cubes';fire($('inIce'));
// presets
d.querySelector('[data-preset="family"]').click(); // mint 6 @90: syrupPer13.5 perGlass238.5 sugar round(75.6)=76 cost210 ratio0.90
ok($('rRecipeName').textContent==='Mint Lemonade','family recipe');
ok($('inServings').value==='6'&&$('inSweet').value==='90','family controls');
ok($('rPerGlass').textContent==='238.5 ml','family perGlass '+$('rPerGlass').textContent);
ok($('rSugar').textContent==='76 g','family sugar '+$('rSugar').textContent);
ok($('rCostTotal').textContent==='₹210','family cost');
d.querySelector('[data-preset="kids"]').click(); // watermelon 10 @120: syrup12 perGlass232 sugar156 cost380 ratio1.20
ok($('rRecipeName').textContent==='Watermelon Cooler','kids recipe');
ok($('rPerGlass').textContent==='232 ml','kids perGlass '+$('rPerGlass').textContent);
ok($('rSugar').textContent==='156 g','kids sugar');
ok($('rRatio').textContent==='1.20','kids ratio');
d.querySelector('[data-preset="sunset"]').click(); // citrus 8 @85: syrup8.5 perGlass238.5 sugar round(108.8)=109 ratio0.57 tart
ok($('rRecipeName').textContent==='Citrus Sunset','sunset recipe');
ok($('rSugar').textContent==='109 g','sunset sugar '+$('rSugar').textContent);
ok($('rVerdict').textContent==='Bright & tart','sunset tart');
d.querySelector('[data-preset="nye"]').click();
ok($('rCostTotal').textContent==='₹660'&&$('rTotalVol').textContent==='2.88 L','nye back to default');
// syrup maker default + rich + amount
ok($('rSyrupWater').textContent==='200 ml','syrup water classic');
ok($('rSyrupYield').textContent==='≈ 300 ml','syrup yield classic '+$('rSyrupYield').textContent);
ok($('rSyrupKeeps').textContent==='2 weeks','syrup keeps classic');
$('inSyrupStyle').value='rich';fire($('inSyrupStyle'));
ok($('rSyrupWater').textContent==='100 ml','syrup water rich');
ok($('rSyrupYield').textContent==='≈ 230 ml','syrup yield rich '+$('rSyrupYield').textContent);
ok($('rSyrupKeeps').textContent==='4 weeks','syrup keeps rich');
$('inSugar').value='400';fire($('inSugar'));
ok($('rSyrupWater').textContent==='200 ml'&&$('rSyrupYield').textContent==='≈ 460 ml','syrup 400g rich');
$('inSugar').value='200';fire($('inSugar'));
$('inSyrupStyle').value='classic';fire($('inSyrupStyle'));
// checklist tick + persist
const box0=d.querySelector('[data-check="0"]');box0.checked=true;box0.dispatchEvent(new dom.window.Event('change',{bubbles:true}));
ok($('checkCount').textContent==='1 of 8 done','check count '+$('checkCount').textContent);
const savedState=JSON.parse(dom.window.localStorage.getItem('mocktailkit_v1'));
ok(savedState.checklist['0']===true,'persist checklist');
ok(savedState.seenIntro===true,'persist seenIntro');
ok(savedState.coachDone===true,'persist coachDone');
// quiz: Q1 correct idx1, Q2 wrong, finish for best score
ok($('quizPanel').textContent.includes('Question 1'),'quiz q1');
d.querySelector('[data-opt="1"]').click();
ok($('quizWhy').textContent.includes('Correct'),'quiz correct');
ok($('quizScore').textContent==='Score 1','quiz score 1');
$('quizNext').click();
ok($('quizPanel').textContent.includes('Question 2'),'quiz q2');
d.querySelector('[data-opt="0"]').click();
ok($('quizWhy').textContent.includes('Not quite'),'quiz wrong');
// answer rest correctly: Q3 idx0, Q4 idx1, Q5 idx1, Q6 idx1 => total 5
[['quizNext',null],['opt','0'],['quizNext',null],['opt','1'],['quizNext',null],['opt','1'],['quizNext',null],['opt','1']].forEach(([t,v])=>{
  if(t==='quizNext')$('quizNext').click();else d.querySelector('[data-opt="'+v+'"]').click();
});
ok($('quizScore').textContent==='Score 5','quiz final 5 '+$('quizScore').textContent);
ok($('quizBest').textContent.includes('5 of 6'),'quiz best '+$('quizBest').textContent);
ok(JSON.parse(dom.window.localStorage.getItem('mocktailkit_v1')).quizBest===5,'persist quizBest');
// save / load / delete batch
$('saveBtn').click();
ok(d.querySelectorAll('#savedList .proj').length===3,'saved batch');
ok($('savedList').textContent.includes('Pomegranate Spritz × 12'),'saved name');
// load sample mint (index 2: saved, sample1, sample2)
d.querySelector('[data-load="2"]').click();
ok($('rRecipeName').textContent==='Mint Lemonade'&&$('inServings').value==='6','load sample');
d.querySelector('[data-del="0"]').click();
ok(d.querySelectorAll('#savedList .proj').length===2,'deleted saved');
$('removeSamples').click();
ok($('savedList').textContent.includes('shelf is empty'),'samples removed');
// copy fallback (no clipboard in jsdom)
$('copyBtn').click();
ok($('copyMsg').textContent.includes('Shopping list copied'),'copy fallback '+$('copyMsg').textContent);
// erase two-tap
$('eraseBtn').click();ok($('eraseBtn').textContent.includes('again'),'erase armed');
$('eraseBtn').click();
ok($('checkCount').textContent==='0 of 8 done','erased checklist');
ok($('savedList').textContent.includes('shelf is empty'),'erased shelf');
ok($('quizBest').textContent.includes('none'),'erased quiz best');
ok($('rCostTotal').textContent==='₹660','erased back to default');
// static checks
ok(!/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(html.replace(/₹/g,'')),'no pictographic emoji');
ok(html.includes('mocktailkit-hero.webp')&&html.includes('mocktailkit-flatlay.webp'),'images referenced');
ok(html.includes('onerror'),'image fallbacks');
ok(html.includes('mocktailkit_v1'),'localStorage key');
ok(html.includes('prefers-reduced-motion'),'reduced motion respected');
ok(errors.length===0,'uncaught errors: '+errors.join(';'));
console.log(pass+'/'+(pass+fail)+' assertions passed');
process.exit(fail?1:0);
