const avisos=()=>{ const I=(a,b)=>a+Math.floor(Math.random()*(b-a+1)), up=I(2,9); const L=[()=>{const a=2*I(11,48);return[`Reto de hoy: ${a} × 5`,`Truco: la mitad de ${a} es ${a/2}, y le pones un cero. Son ${a*5}.`]},
 ()=>{const a=I(12,78);return[`Reto de hoy: ${a} × 9`,`Truco: ${a} × 10 son ${a*10}. Quitas ${a} y quedan ${a*9}.`]},
 ()=>{const a=I(1,8),b=I(1,9-a);return[`Reto de hoy: ${a}${b} × 11`,`Truco: separas las cifras y en medio pones su suma, ${a}+${b}=${a+b}. Son ${a}${a+b}${b}.`]},
 ()=>{const a=I(2,9);return[`Reto de hoy: ${a}5 × ${a}5`,`Truco: ${a} × ${a+1} son ${a*(a+1)}, y detrás siempre va 25. Son ${a*(a+1)}25.`]},
 ()=>{const a=I(23,88);return[`Reto de hoy: ${a} + 99`,`Truco: sumas 100 y quitas 1. ${a+100} menos 1 son ${a+99}.`]},
 ()=>{const b=20*I(2,12);return[`Reto de hoy: el 15 % de ${b}`,`Truco: el 10 % son ${b/10} y el 5 % es la mitad, ${b/20}. Juntos, ${b*3/20}.`]},
 ()=>{const b=10*I(3,15);return[`Reto de hoy: ${b} € con un 20 % de descuento`,`Truco: el 10 % son ${b/10} €, así que te quitan ${b/5} €. Pagas ${b*4/5} €.`]},
 ()=>{const a=I(11,24);return[`Reto de hoy: ${a} × 25`,`Truco: 25 es la cuarta parte de 100. ${a*100} entre 4 son ${a*25}.`]}]; return shuf(L).slice(0,7).map(f=>f()) };

