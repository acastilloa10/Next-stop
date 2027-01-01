// Casos diagnósticos públicos; no son el banco reservado.
// Ejecutar: node fuentes/pruebas-corrector/traduccion-decision.mjs
// Extrae la expresión de decisión real de mk.check; no simula DOM ni puntuación posterior.
import { readFileSync } from 'node:fs';
import { nucleo } from '../ingles/nucleo.mjs';
const { same } = nucleo('curso');
const app = readFileSync(new URL('../ingles/app.js', import.meta.url), 'utf8');
const match = app.match(/const check=\(\)=>\{ done=true; const v=get\(\); let ok=(.*?);\n/);
if (!match) throw new Error('Cambió mk.check: revisar el contrato de prueba');
const decide = new Function('same','e','v','return '+match[1]);
const cases = [
  [
    "equivalente",
    "I have a car.",
    "I've got a car.",
    true
  ],
  [
    "alternativa explícita",
    "I have a car.",
    "I've got a car.",
    true,
    [
      "I have a car.",
      "I've got a car."
    ]
  ],
  [
    "negación",
    "I did not go.",
    "I did go.",
    false
  ],
  [
    "contracción negativa",
    "I did not go.",
    "I didn't go.",
    true
  ],
  [
    "cantidad",
    "I have two dogs.",
    "I have three dogs.",
    false
  ],
  [
    "cantidad equivalente",
    "I have two dogs.",
    "I have 2 dogs.",
    true
  ],
  [
    "decimal",
    "It costs 1.5 pounds.",
    "It costs 1-5 pounds.",
    false
  ],
  [
    "signo negativo",
    "It is -5 degrees.",
    "It is 5 degrees.",
    false
  ],
  [
    "puntuación semántica",
    "Let's eat, Grandma!",
    "Let's eat Grandma!",
    false
  ],
  [
    "variante UK/US",
    "My favourite colour is grey.",
    "My favorite color is gray.",
    true
  ]
];
cases.push(...[
  [
    "coma opcional too",
    "I have a dog too.",
    "I have a dog, too.",
    true
  ],
  [
    "coma opcional too inversa",
    "I have a dog, too.",
    "I have a dog too.",
    true
  ],
  [
    "vocativo",
    "Let's eat, Grandma!",
    "Let's eat Grandma!",
    false
  ],
  [
    "coma no final",
    "I saw her, too, yesterday.",
    "I saw her too yesterday.",
    true
  ],
  [
    "Oxford simple",
    "I bought apples, pears and oranges.",
    "I bought apples, pears, and oranges.",
    true
  ],
  [
    "Oxford ambiguo",
    "I thanked my parents, Jane and Bob.",
    "I thanked my parents, Jane, and Bob.",
    false
  ]
]);
cases.push(...[
  [
    "nombre distinto",
    "I saw Ana.",
    "I saw Anna.",
    false
  ],
  [
    "nombre idéntico",
    "I saw Anna.",
    "I saw Anna.",
    true
  ],
  [
    "pregunta frente a afirmación",
    "You are coming?",
    "You are coming.",
    false
  ],
  [
    "punto opcional",
    "I am here.",
    "I am here",
    true
  ],
  [
    "guion semántico",
    "I saw a man-eating shark.",
    "I saw a man eating shark.",
    false
  ],
  [
    "signo Unicode",
    "It is −5 degrees.",
    "It is 5 degrees.",
    false
  ]
]);
cases.push(...[["pregunta WH sin signo","Why is the shop closed?","Why is the shop closed",true],["pregunta WH con signo","Why is the shop closed?","Why is the shop closed?",true],["pregunta declarativa sin signo","You are coming?","You are coming",false],["pregunta WH con negación cambiada","Why is the shop not closed?","Why is the shop closed",false],["pregunta WH con punto","Why is the shop closed?","Why is the shop closed.",false]]);
cases.push(...[["yes/no be","Is she ready?","Is she ready",true],["yes/no modal","Can you swim?","Can you swim",true],["yes/no do","Do you like tea?","Do you like tea",true],["declarative","She is ready?","She is ready",false],["negation","Can you not swim?","Can you swim",false],["explicit period","Can you swim?","Can you swim.",false],["imperative","Do it now?","Do it now",false],["existential","Is there a problem?","Is there a problem",true],["imperative have","Have it ready?","Have it ready",false]]);
cases.push(...[["group","I owe 1,000 pounds.","I owe 1000 pounds.",true],["decimal","I owe 1,000 pounds.","I owe 1.000 pounds.",false],["group 2","I owe 12,345 pounds.","I owe 12345 pounds.",true],["group 3","I owe 1,234,567 pounds.","I owe 1234567 pounds.",true],["space","I owe 1, 000 pounds.","I owe 1000 pounds.",false],["group decimal","I owe 1,000.50 pounds.","I owe 1000.50 pounds.",true],["different","I owe 1,000 pounds.","I owe 100 pounds.",false],["negative","I owe -1,000 pounds.","I owe 1000 pounds.",false],["range","I owe 1,000 pounds.","I owe 1-000 pounds.",false],["malformed","I owe 1,000,00 pounds.","I owe 1000,00 pounds.",false],["leading zero","It is 0,001.","It is 0001.",false],["signed grouping","It is -1,000.","It is -1000.",true]]);
cases.push(...[["range typography","I saw 1–5 birds.","I saw 1-5 birds.",true],["range reverse","I saw 1-5 birds.","I saw 1–5 birds.",true],["minus","I saw 1–5 birds.","I saw 1−5 birds.",false],["different","I saw 1–5 birds.","I saw 1-6 birds.",false],["decimal","It costs 1.5 pounds.","It costs 1–5 pounds.",false],["identifier","Code A1–5.","Code A1-5.",false]]);
cases.push(...[["too medial reverse","I saw her too yesterday.","I saw her, too, yesterday.",true],["too today","I saw her, too, today.","I saw her too today.",true],["too tomorrow","I will see her, too, tomorrow.","I will see her too tomorrow.",true],["vocative remains","Let's eat, Grandma!","Let's eat Grandma!",false],["ambiguous list","I thanked my parents, Jane and Bob.","I thanked my parents, Jane, and Bob.",false],["different adverb","I saw her, too, yesterday.","I saw her too today.",false]]);
cases.push(...[["coma desplazada","Let's eat, Grandma, now.","Let's eat Grandma, now,.",false],["guion desplazado","I saw a man-eating shark today.","I saw a man eating-shark today.",false],["decimal desplazado","It is 1.5 and 2.","It is 1 and 5.2.",false],["negacion coma desplazada","No, more money is needed.","No more, money is needed.",false],["lista coma desplazada","I like cooking, my family and my pets.","I like cooking my family, and my pets.",false],["guion compuesto desplazado","A well-known man arrived.","A well known-man arrived.",false]]);
cases.push(...[["alcance comillas no more","He said \"no more\" today.","He said \"no\" more today.",false],["alcance comillas not guilty","She wrote \"not guilty\" twice.","She wrote \"not\" guilty twice.",false],["comillas tipográficas","He said “no more” today.","He said \"no more\" today.",true],["comillas idénticas","He said \"no more\" today.","He said \"no more\" today.",true]]);
cases.push(...[["Ive","I've got a headache.","Ive got a headache.",true],["left apostrophe","I've got a car.","I‘ve got a car.",true],["reverse","Ive got a car.","I have a car.",true],["negative","I've got a car.","I haven't got a car.",false],["different noun","I've got a car.","Ive got a bike.",false],["backtick","I've got a car.","I`ve got a car.",true]]);
// Regresión pública: significado y alternativas explícitas.
cases.push(...[
  [
    "modal obligación",
    "You must leave.",
    "You may leave.",
    false
  ],
  [
    "negación alcance",
    "Not everyone agreed.",
    "Everyone agreed.",
    false
  ],
  [
    "cantidad comparativa",
    "I need at least five tickets.",
    "I need at most five tickets.",
    false
  ],
  [
    "unidad",
    "It weighs 5 kilograms.",
    "It weighs 5 grams.",
    false
  ],
  [
    "tiempo",
    "I have lived here since 2020.",
    "I have lived here until 2020.",
    false
  ],
  [
    "registro alternativa explícita",
    "Could you help me, please?",
    "Would you mind helping me?",
    true,
    [
      "Could you help me, please?",
      "Would you mind helping me?"
    ]
  ],
  [
    "variante explícita",
    "The lift is broken.",
    "The elevator is broken.",
    true,
    [
      "The lift is broken.",
      "The elevator is broken."
    ]
  ],
  [
    "control idéntico",
    "Not everyone agreed.",
    "Not everyone agreed.",
    true
  ]
]);
let failures=0;
for (const [label,reference,given,expected,alternatives] of cases) {
  const actual=decide(same,{k:'t',a:alternatives||[reference]},[given]);
  if(actual!==expected) failures++;
  console.log(actual===expected?'OK':'FALLO',label,{expected,actual});
}
console.log(cases.length-failures+'/'+cases.length);
if(failures) process.exitCode=1;
