const fixs=s=>s.replace(/ +(<(?:mark|del|ins)[^>]*>)'/g,"$1'").replace(/\s+([.,?!])/g,"$1");
const noh=s=>s.replace(/\s*\([^)]*\)/g,"");
