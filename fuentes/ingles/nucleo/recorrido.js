// ---- El juego: orden de paradas, qué está abierto y en qué fase vas
const LN=["A0",...LV], NODES=LN.flatMap(l=>[...(l==="A0"?ZERO:UNITS.filter(u=>u.l===l)),{id:"boss-"+l,l,boss:true,title:"Estación final "+l,sub:"Supera el reto y completa el nivel"}]), NODE={}; NODES.forEach((n,i)=>{NODE[n.id]=n;n.ix=i});
