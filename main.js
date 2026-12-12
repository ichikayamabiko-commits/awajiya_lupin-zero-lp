const show=el=>{el.classList.add('is-show');if(el.classList.contains('type'))type(el)};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){show(e.target);io.unobserve(e.target)}}),{rootMargin:'0px 0px -15% 0px'});
// 文字を1字ずつspanで包む（.capは最初から表示）
document.querySelectorAll('.type').forEach(el=>{
  const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),ns=[];
  while(w.nextNode())if(!w.currentNode.parentElement.closest('.cap'))ns.push(w.currentNode);
  ns.forEach(n=>{const f=document.createDocumentFragment();[...n.textContent].forEach(c=>{const s=document.createElement('span');s.className='ch';s.textContent=c;f.append(s)});n.replaceWith(f)});
});
function type(el){
  const cs=el.querySelectorAll('.ch'),t=el.classList.contains('c1-ttl')?90:Math.min(28,2800/cs.length);
  cs.forEach((c,i)=>setTimeout(()=>{c.classList.add('on');const em=c.closest('em');if(em)em.classList.add('on')},i*t));
}
document.querySelectorAll('.reveal,.pt-lab,.type,.light,.c3-line').forEach(el=>io.observe(el));
