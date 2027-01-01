import { LocalLinter, Dialect } from 'harper.js';
import { binary } from 'harper.js/binary';
import { performance } from 'node:perf_hooks';
const cases = [
 ['A1','She are happy.','She is happy.'],
 ['A1','I have two cat.','I have two cats.'],
 ['A2','Yesterday I go to school.','Yesterday I went to school.'],
 ['A2','He is interested on music.','He is interested in music.'],
 ['B1','If I will see him, I will tell him.','If I see him, I will tell him.'],
 ['B1','I look forward to meet you.','I look forward to meeting you.'],
 ['B2','The number of students have increased.','The number of students has increased.'],
 ['B2','She suggested me to leave.','She suggested that I leave.'],
 ['C1','Rarely I have seen such a sight.','Rarely have I seen such a sight.'],
 ['C1','Had I knew, I would have called.','Had I known, I would have called.'],
 ['C2','Not until dawn the rescue team arrived.','Not until dawn did the rescue team arrive.'],
 ['C2','The evidence, together with the reports, were compelling.','The evidence, together with the reports, was compelling.']
];
for (const [dialect,variant] of [[Dialect.American,'US'],[Dialect.British,'UK']]) {
 const t=performance.now(), linter=new LocalLinter({binary,dialect});
 const stats={cases:0,anyAlert:0,exactSingleSuggestion:0,cleanAlerts:0};
 try {
 await linter.setup();
 const setupMs=performance.now()-t;
 for(const [level,bad,good] of cases){
  const start=performance.now();
  const lints=await linter.lint(bad,{language:'plaintext'});
  const clean=await linter.lint(good,{language:'plaintext'});
  let exact=false;
  try {
   for(const lint of lints){
    const suggestions=lint.suggestions();
    try {for(const s of suggestions) if(await linter.applySuggestion(bad,lint,s)===good) exact=true;}
    finally {for(const s of suggestions) s.free?.();}
   }
   stats.cases++;stats.anyAlert+=Number(lints.length>0);stats.exactSingleSuggestion+=Number(exact);stats.cleanAlerts+=Number(clean.length>0);
   console.log(JSON.stringify({variant,level,bad,good,alerts:lints.map(l=>l.message()),cleanAlerts:clean.map(l=>l.message()),exact,ms:performance.now()-start}));
  } finally {for(const l of [...lints,...clean]) l.free?.();}
 }
 console.log(JSON.stringify({variant,setupMs,...stats,heapBytes:process.memoryUsage().heapUsed,rssBytes:process.memoryUsage().rss}));
 } finally {await linter.dispose();}
}
