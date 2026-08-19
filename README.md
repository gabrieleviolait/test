# A Testa in Giù — waitlist concept site

Landing statica + Cloudflare Pages Function + database D1. Nessun pagamento, ordine o preordine; niente analytics, pixel, font esterni o cookie di profilazione.

## Deploy Cloudflare Pages

1. Cloudflare → Workers & Pages → Create application → Pages → Connect to Git.
2. Seleziona `gabrieleviolait/test` (puoi rinominarlo in seguito).
3. Branch produzione: `main`. Nessun build command. Directory output: `/` (root del repository).
4. Crea un database D1, ad es. `testa-in-giu-waitlist`.
5. Esegui il contenuto di `schema.sql` nel database D1.
6. Nel progetto Pages: Settings → Bindings → Add → D1 database. Variable name: `WAITLIST`; scegli il DB creato.
7. Redeploy dopo aver aggiunto il binding.

## Dati raccolti
Solo email, timestamp, versione del consenso e identificativo casuale applicativo. Il codice non salva volontariamente IP o user-agent nel database.

## Prima della pubblicazione
Verificare i dati identificativi del titolare e aggiungere eventuali dati fiscali/aziendali obbligatori applicabili. La configurazione è pensata come lista d'attesa/manifestazione d'interesse, non come vendita. Prima di accettare pagamenti o preordini servono condizioni di vendita e verifiche legali/prodotto dedicate.
