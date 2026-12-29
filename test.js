const {test}=require('node:test'),a=require('node:assert/strict')
const {compare,confirmReview}=require('./core')
test('仅空格不同',()=>a.equal(compare('a  b','a b').state,'same'))
test('改动连接词',()=>a.deepEqual(compare('phone and email','phone or email').changes,[{claim:'and',source:'or'}]))
test('原文缺失',()=>a.equal(compare('example',' ').state,'missing'))
test('漏掉否定词',()=>a.equal(compare('is covered','is not covered').changes[0].source,'not'))
test('空白不能签字',()=>a.throws(()=>confirmReview({},' ','reason')))
test('签字不覆盖原记录',()=>{const x=compare('a','b');a.equal(confirmReview(x,'Lee','check').reviewer,'Lee');a.ok(!x.reviewer)})

test('预定位路径保留四次检索',()=>{
 global.window={};require('./tasks');const {docs,tasks}=window.SET
 const map=new Map(docs.map(d=>[d.id,d.text]))
 a.equal(tasks.length,12)
 a.equal(tasks.filter(t=>t.hint!==t.ref).length,4)
 a.equal(tasks.filter(t=>t.hint&&t.hint!==t.ref).length,1)
 a.equal(tasks.filter(t=>!map.has(t.ref)).length,2)
 a.equal(tasks.filter(t=>map.get(t.ref)===t.quote).length,5)
 const records=require('./bench.json');a.equal(records.length,20)
 for(const r of records){a.equal(r.correct,12);a.equal(r.actions,r.mode==='manual'?37:21)}
})
