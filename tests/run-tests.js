"use strict";
const C=require("../js/core.js");
let pass=0,fail=0;
const eq=(n,a,b)=>{const ok=JSON.stringify(a)===JSON.stringify(b);ok?pass++:fail++;console.log(ok?"ok":"FAIL",n,ok?"":JSON.stringify(a)+" != "+JSON.stringify(b));};
const ok=(n,c)=>eq(n,!!c,true);
eq("8 facts",C.FACTS.length,8);eq("12 types",C.TYPES.length,12);eq("5 timeline",C.TIMELINE.length,5);eq("5 problems",C.PROBLEMS.length,5);eq("8 quiz",C.QUIZ.length,8);
for(const f of [...C.FACTS,...C.TIMELINE,...C.PROBLEMS]){ok(f.id+" en",f.en.t&&f.en.b&&f.en.s);ok(f.id+" bn",f.bn.t&&f.bn.b&&f.bn.s);}
for(const t of C.TYPES){ok(t.id+" names",t.en.n&&t.bn.n&&t.en.d&&t.bn.d);ok(t.id+" cat",["early","mid","late","bari"].includes(t.cat));}
eq("early count",C.TYPES.filter(t=>t.cat==="early").length,3);
eq("mid count",C.TYPES.filter(t=>t.cat==="mid").length,3);
eq("late count",C.TYPES.filter(t=>t.cat==="late").length,3);
eq("bari count",C.TYPES.filter(t=>t.cat==="bari").length,3);
for(const q of C.QUIZ){eq("quiz opts",q.en.o.length,4);eq("quiz bn opts",q.bn.o.length,4);ok("quiz answer range",q.answer>=0&&q.answer<4);ok("quiz why",q.en.why&&q.bn.why);}
eq("bnNum",C.bnNum("2026"),"২০২৬");
eq("pop 100dec 60x45",C.populationCalc(100,60,45),{ha:0.4047,plants:14988,perHa:37037,seedLow:121.41,seedHigh:141.64});
eq("pop 100dec 60x50",C.populationCalc(100,60,50).plants,13490);
eq("pop perHa 60x50",C.populationCalc(100,60,50).perHa,33333);
ok("pop bad dec",C.populationCalc(0,60,45).error);ok("pop bad row",C.populationCalc(100,5,45).error);
ok("pop bad plant",C.populationCalc(100,60,201).error);ok("pop nan",C.populationCalc(NaN,60,45).error);
const y=C.yieldCalc(100,"national");eq("yield ha",y.ha,0.4047);
eq("yield national",[y.yieldLow,y.yieldHigh],[9793,9793]);eq("yield per dec",y.perDecimalLow,97.93);
const yb=C.yieldCalc(100,"bari");eq("yield bari",[yb.yieldLow,yb.yieldHigh],[10117,11331]);
const yg=C.yieldCalc(100,"goal");eq("yield goal",[yg.yieldLow,yg.yieldHigh],[21853,26709]);
ok("yield bad dec",C.yieldCalc(0,"bari").error);ok("yield bad band",C.yieldCalc(10,"x").error);
eq("nutrition raw 200g",C.nutritionCalc(200,"raw"),{profile:"raw",kcal:50,protein:3.84,carbs:9.94,fibre:4,vitC:96.4,potassium:598,folate:114,water:184.14});
const nb=C.nutritionCalc(200,"boiled");eq("nutrition boiled kcal",nb.kcal,46);eq("nutrition boiled vitC",nb.vitC,88.6);
eq("nutrition boiled protein null",nb.protein,null);eq("nutrition boiled potassium null",nb.potassium,null);
ok("nutrition bad profile",C.nutritionCalc(100,"x").error);ok("nutrition bad grams",C.nutritionCalc(0,"raw").error);
ok("nutrition too many grams",C.nutritionCalc(5001,"raw").error);
const today="2026-12-23";
eq("log valid",C.validateLog({kind:"harvest",form:"curd",grams:850,heads:1,date:today},today),null);
ok("log future",C.validateLog({kind:"buy",form:"curd",grams:1,heads:0,date:"2027-01-01"},today));
ok("log bad kind",C.validateLog({kind:"eat",form:"curd",grams:1,heads:0,date:today},today));
ok("log bad form",C.validateLog({kind:"buy",form:"juice",grams:1,heads:0,date:today},today));
ok("log bad grams",C.validateLog({kind:"buy",form:"seed",grams:0,heads:0,date:today},today));
ok("log bad heads",C.validateLog({kind:"buy",form:"curd",grams:1,heads:1.5,date:today},today));
ok("log bad date fmt",C.validateLog({kind:"buy",form:"curd",grams:1,heads:0,date:"23-12-2026"},today));
eq("totals",C.totals([{kind:"buy",grams:850,heads:1},{kind:"sell",grams:1700,heads:2},{kind:"harvest",grams:5000,heads:6},{kind:"sighting",grams:900,heads:1}]),
 {count:4,harvest:5000,buy:850,sell:1700,sighting:900,heads:10});
eq("import valid",C.validateImport({app:"cauliflower-bd",version:1,log:[],favs:["bari1"],best:3},today),null);
ok("import wrong app",C.validateImport({app:"pumpkin-bd",version:1,log:[]},today));
ok("import bad fav",C.validateImport({app:"cauliflower-bd",version:1,log:[],favs:["zzz"]},today));
ok("import bad best",C.validateImport({app:"cauliflower-bd",version:1,log:[],best:99},today));
ok("import bad entry",C.validateImport({app:"cauliflower-bd",version:1,log:[{kind:"eat",form:"curd",grams:1,heads:0,date:today}]},today));
console.log(`${pass}/${pass+fail} unit tests passed`);
process.exit(fail?1:0);
