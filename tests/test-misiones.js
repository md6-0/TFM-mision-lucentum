// Comprueba las 27 misiones sin navegador: para cada una ejecuta la solución de referencia,
// el código inicial con los huecos bien rellenados y un intento incorrecto, en todos sus mapas.
// Uso: npm install && npm test
const fs=require('fs');const path=require('path');
global.window={ts:require('typescript')};
const h=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8'); const main=[...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].pop()[1]; new Function(main);
const simSrc=h.slice(h.indexOf('id="simSrc">')+12, h.indexOf('</script>', h.indexOf('id="simSrc">')));
const S=new Function(simSrc+';return {runProgram,SIM_LEVELS};')();
const F=new Function('window', main.slice(main.indexOf('  /* Divide una línea'), main.indexOf('function execute'))+';return {compile, findGap};')(global.window);
const L=eval('(function(){'+main.slice(main.indexOf('  var LEVELS = ['), main.indexOf('  /* Una solución de referencia'))+'return LEVELS;})()');
const SOL=eval(main.slice(main.indexOf('var SOLUTIONS = ')+16, main.indexOf(';\n  var PLANNED')));
console.log('misiones:', L.length, 'simulador:', S.SIM_LEVELS.length, 'soluciones:', SOL.length);
const run=(l,src)=>{const c=F.compile(src); if(c.error) return 'ERR '+c.error.msg; return S.SIM_LEVELS[l].variants.map(v=>S.runProgram(c.js,l,v,src).verdict.ok?'OK':'falla').join(' ');};
// rellenos correctos de los huecos de cada código inicial con huecos
const FILL={0:['"east"','collect','"north"'],2:['3','pasos','pasos'],4:['-','1'],6:['let','1','escalon'],8:['distance','libres'],10:['string','number','string','boolean'],12:['"base"','"north"'],14:['||','if','collect'],16:['6','move'],18:['"rock"','"east"'],20:['3','collect','3'],22:['largo','bajarEscalon','3'],24:['"north"','length','i']};
const BAD={0:'move("east");\nmove("east");\nmove("east");\nmove("north");',3:'move("east", 2);\nmove("north", 2);\nmove("east", 2);\nmove("north", 2);',4:'move("east", 4);\ncollect();\nmove("east", 1);',
 6:'const escalon: number = 1;\nmove("east", escalon);\nmove("north", escalon);\nescalon = escalon + 1;\nmove("east", escalon);\nmove("north", escalon);\nescalon = escalon + 1;\nmove("east", escalon);\nmove("north", escalon);',
 7:'move("east", 3);\nmove("south", 3);\nmove("east", 2);\nmove("south", 2);\nmove("east", 1);\nmove("south", 1);',
 8:'move("east", 3);',
 10:'const nombre: string = "Ares";\nconst libres: string = distance("east");\nmove("east", libres);',
 11:'const n: string = "Ares";\nconst r: number = 3;\nconst l: boolean = false;\nmove("east", distance("east"));\nconsole.log(n, r, l);',
 14:'move("east", 2);',15:'move("north", 2);',16:'move("east", 6);',18:'move("east", 3);',20:'for (let i: number = 0; i < 9; i++) {\n  move("east");\n  collect();\n}',21:'move("east", 3);',22:'move("east", 2);\nmove("south", 2);\nmove("east", 1);\nmove("south", 1);\nmove("east", 3);\nmove("south", 3);',23:'while (scan("east") !== "base") {\n  const d: string = scan("east");\n  if (d === "rock" || d === "crater") {\n    move("north");\n    move("east", 2);\n    move("south");\n  } else {\n    move("east");\n  }\n}\nmove("east");',24:'move("east", 2);\nmove("north", 2);\nmove("east", 2);',25:'move("east", distance("east"));\nmove("north", distance("north"));\nmove("east", distance("east"));\nmove("north", distance("north"));\nconsole.log(8);',26:'while (scan("east") !== "base") {\n  move("east");\n}'};
let fails=0;
L.forEach((lv,l)=>{
  const gap=F.findGap(lv.starter), fill=FILL[l];
  let filled=null; if(fill){ let k=0; filled=lv.starter.split("\n").map(ln=>{const i=ln.indexOf("//"); const code=i<0?ln:ln.slice(0,i), com=i<0?"":ln.slice(i); return code.replace(/___/g,()=>fill[k++])+com;}).join("\n"); }
  const sol=run(l,SOL[l]); const fl= filled? run(l,filled):'-'; const bad= BAD[l]? run(l,BAD[l]) : '-';
  if(BAD[l]&&process.env.V) console.log('   BAD →', bad);
  const ok= !sol.includes('falla') && !sol.startsWith('ERR') && (!fill || (gap>0 && !fl.includes('falla') && !fl.startsWith('ERR'))) && (!BAD[l] || bad.includes('falla') || bad.startsWith('ERR'));
  if(!ok) fails++;
  console.log((ok?'✓':'✗'), String(l+1).padStart(2), lv.name.padEnd(24), '| solución:', sol.padEnd(12), '| hueco en línea', String(gap).padEnd(2), '| rellenado:', fl.padEnd(8), '| incorrecta:', bad);
});
console.log(fails? fails+' FALLOS':'todo correcto');
process.exitCode = fails ? 1 : 0;
