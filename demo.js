const radius=document.querySelector('#radius');
radius.oninput=()=>{
  const value=Number(radius.value)+'px';
  document.querySelector('#sample').style.borderRadius=value;
  document.querySelector('#css').textContent='.action { border-radius: '+value+'; }';
};
radius.oninput();
