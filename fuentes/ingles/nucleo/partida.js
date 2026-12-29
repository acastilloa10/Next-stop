const blank=()=>({v5:true,pick:0,log:[],ep:0,mig:false,xp:0,g:{},snd:true,lvl:"",lt:0,place:null,u:{},srs:{},days:{},read:{},exam:{},goal:20,gt:0,t:{},fuera:{},pag:{}});
// Lecciones que se han dividido: si ya tenías superada la original, sus partes nuevas también cuentan
const up=x=>{ if(x&&x.g&&!x.v5){for(const u of UNITS){const o=u.par&&x.g[u.par];if(o&&o.st>=3&&!x.g[u.id])x.g[u.id]={st:3,s:o.s}}} if(x&&Object.keys(x).length)x.v5=true; return x };
