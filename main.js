function toggleFaq(el){
  const item=el.parentElement;
  item.classList.toggle('open');
}

function calcEMI(){
  const price=+document.getElementById('price-range').value;
  const dp=+document.getElementById('dp-range').value;
  const tenure=+document.getElementById('tenure-range').value;
  const loan=Math.max(0,price-dp);
  const r=12/12/100;
  const emi=r===0?loan/tenure:Math.round(loan*r*Math.pow(1+r,tenure)/(Math.pow(1+r,tenure)-1));
  document.getElementById('price-val').textContent='₹'+price.toLocaleString('en-IN');
  document.getElementById('dp-val').textContent='₹'+dp.toLocaleString('en-IN');
  document.getElementById('tenure-val').textContent=tenure+' months';
  document.getElementById('emi-result').textContent='₹'+emi.toLocaleString('en-IN');
}
document.getElementById('price-range').addEventListener('input',calcEMI);
document.getElementById('dp-range').addEventListener('input',calcEMI);
document.getElementById('tenure-range').addEventListener('input',calcEMI);
calcEMI();