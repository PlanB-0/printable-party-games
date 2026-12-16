const preview=document.querySelector('details')
const size=document.querySelector('select')
const pdf=document.querySelector('.primary')
function update(){
  document.querySelector('#paper').textContent='@page{size:'+size.value+';margin:0}'
  pdf.href=pdf.href.replace(/\/(a4|letter)\//,'/'+size.value+'/')
}
size.onchange=update
update()
function reveal(){
  if(location.hash==='#preview') preview.open=true
}
document.querySelector('[href="#preview"]').onclick=()=>preview.open=true
window.addEventListener('hashchange',reveal)
reveal()
let previous
window.addEventListener('beforeprint',()=>{previous=preview.open;preview.open=true})
window.addEventListener('afterprint',()=>preview.open=previous)
