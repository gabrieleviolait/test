# A Testa in Giù — waitlist concept site

Landing statica + Cloudflare Pages Function + database D1. Nessun pagamento, ordine o preordine; niente analytics, pixel, font esterni o cookie di profilazione.

## Deploy Cloudflare Pages

1. Cloudflare → Workers & Pages → Create application → Pages → Connect to Git.
2. Seleziona `gabrieleviolait/test` (puoi rinominare il repository in `a-testa-in-giu`).
3. Production branch: `main`; Framework preset: None; Build command: `exit 0`; Build output directory: `public`.
4. Crea un database D1, ad es. `testa-in-giu-waitlist`.
5. Apri la console D1 ed esegui il contenuto di `schema.sql`.
6. Nel progetto Pages: Settings → Bindings → Add → D1 database. Variable name: `WAITLIST`; scegli il database creato.
7. Redeploy dopo aver aggiunto il binding.

La directory `/functions` resta alla root del progetto, come richiesto da Cloudflare Pages Functions; gli asset statici sono in `/public`.

## Dati raccolti
Solo email, timestamp, versione del consenso e identificativo casuale applicativo. Il codice non salva volontariamente IP o user-agent nel database.

## Prima della pubblicazione
Verificare i dati identificativi del titolare e aggiungere eventuali dati fiscali/aziendali obbligatori applicabili. La configurazione è una lista d'attesa/manifestazione d'interesse, non una vendita. Prima di accettare pagamenti o preordini servono condizioni di vendita e verifiche legali/prodotto dedicate.
