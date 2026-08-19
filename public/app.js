(() => {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
  const form = document.getElementById('waitlist-form');
  if (!form) return;
  const status = document.getElementById('form-status');
  const submit = form.querySelector('button[type="submit"]');
  form.addEventListener('submit', async (event) => {
    event.preventDefault(); status.className='form-status'; status.textContent='';
    const email=form.email.value.trim(), consent=form.consent.checked, website=form.website.value.trim();
    if (!email || !form.email.validity.valid) { status.classList.add('error'); status.textContent='Inserisci un indirizzo e-mail valido.'; form.email.focus(); return; }
    if (!consent) { status.classList.add('error'); status.textContent='Per iscriverti devi confermare di aver letto l’informativa privacy.'; form.consent.focus(); return; }
    submit.disabled=true; submit.textContent='ISCRIZIONE…';
    try {
      const response=await fetch('/api/waitlist',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({email,consent,website})});
      const data=await response.json().catch(()=>({}));
      if(!response.ok) throw new Error(data.error||'Impossibile completare l’iscrizione.');
      status.classList.add('success'); status.textContent=data.alreadyExists?'Sei già nella lista. Non devi fare altro.':'Fatto. Sei nella lista d’attesa — nessun pagamento e nessun impegno.'; form.reset();
    } catch(error) { status.classList.add('error'); status.textContent=error.message||'Errore temporaneo. Riprova più tardi.'; }
    finally { submit.disabled=false; submit.textContent='ENTRA NELLA LISTA ↓'; }
  });
})();
