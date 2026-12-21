const assert=require('node:assert/strict');
const fs=require('node:fs');
const {clips,rate}=Function(fs.readFileSync(__dirname+'/radio.js','utf8')+fs.readFileSync(__dirname+'/sons.js','utf8')+';return Sons')();
assert.deepEqual(Object.keys(clips).filter(id=>id.startsWith('radio_')).sort(),
 ['radio_clear','radio_full','radio_jets']);
function rms(track){return Math.sqrt(track.reduce((s,x)=>s+x*x,0)/track.length)}
for(const [id,clip] of Object.entries(clips)){
 const [l,r]=clip.render();
 for(const track of [l,r]){
   assert.equal(track.length,Math.round(clip.duration*(clip.rate || rate)));
   assert(track.every(x=>Math.abs(x)<1),id);
   assert(rms(track)>.01,id);
   if(clip.loop) assert(Math.abs(track[0]-track.at(-1))<.18,id);
 }
 console.log(id,rms(l).toFixed(3),rms(r).toFixed(3));
 if(['passagem','jato'].includes(id)){
   const n=l.length/3;
   assert(rms(l.slice(0,n))>2*rms(r.slice(0,n)));
   assert(rms(r.slice(-n))>2*rms(l.slice(-n)));
 }
}
