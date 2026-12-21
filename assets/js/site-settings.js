(()=>{
const t=document.getElementById('themeSelect');
function theme(v){
  v=v==='dark'?'dark':'light';
  document.documentElement.setAttribute('data-theme',v);
  if(t)t.value=v;
  try{localStorage.setItem('srmc-theme',v)}catch(e){}
}
let savedTheme='light';
try{savedTheme=localStorage.getItem('srmc-theme')||'light'}catch(e){}
theme(savedTheme);
if(t)t.addEventListener('change',()=>theme(t.value));
})();