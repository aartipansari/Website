const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
toggle.addEventListener('click',()=>{
  const open=nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded',String(open));
  toggle.textContent=open?'×':'☰';
});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded','false');
  toggle.textContent='☰';
}));
document.getElementById('year').textContent=new Date().getFullYear();
document.getElementById('enquiry-form').addEventListener('submit',e=>{
  e.preventDefault();
  const form=e.currentTarget;
  if(!form.reportValidity()) return;
  const data=new FormData(form);
  const message=[
    'Jai Shree Ram! I would like to enquire about a premium email ID.',
    'Name: '+data.get('fullName'),
    'Mobile: '+data.get('phone'),
    'Existing email: '+data.get('emailAddress'),
    'Preferred ID: '+data.get('preferred')+'@JaiShreeRam.net',
    'Message: '+(data.get('message')||'Not provided')
  ].join('\n');
  document.getElementById('form-status').textContent='Your enquiry is ready in WhatsApp. Please review the details and press Send there to complete submission.';
  window.open('https://wa.me/918888674926?text='+encodeURIComponent(message),'_blank','noopener');
});
