// File generato da scripts/genera-catalogo.ts (pnpm --filter @ivanlaomarketing/n8n-nodes-risveglia genera): non modificarlo a mano.

export const gruppi = ["Messaggi","Contatti e trattative","Telefonate","Gruppi e canali","Agente AI","Fonti","Media","Campagne e automazioni","Attivatori","Account"] as const;

export const operazioni = [
  {
    "id": "numeri.elenca",
    "method": "GET",
    "path": "/v2/numeri",
    "scope": "sources:read",
    "group": "Account",
    "title": "Numeri collegati e stato del collegamento",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "invii.crea",
    "method": "POST",
    "path": "/v2/invii",
    "scope": "messages:send",
    "group": "Messaggi",
    "title": "Invia in una chat, subito o alla data scelta: testo, file della libreria (foto, video, documento, vocale), sondaggio, posizione, contatto, evento, reazione, modifica o eliminazione",
    "idempotent": true,
    "binary": false
  },
  {
    "id": "invii.elenca",
    "method": "GET",
    "path": "/v2/invii",
    "scope": "messages:send",
    "group": "Messaggi",
    "title": "Invii recenti di una chat e il loro stato",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "invii.annulla",
    "method": "POST",
    "path": "/v2/invii/{id}/annulla",
    "scope": "messages:send",
    "group": "Messaggi",
    "title": "Annulla un invio ancora in attesa",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "chat.letta",
    "method": "PUT",
    "path": "/v2/chats/{id}/letta",
    "scope": "messages:send",
    "group": "Messaggi",
    "title": "Segna una chat come letta fino a un messaggio (spunte blu se accese sul numero)",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "chat.da-leggere",
    "method": "PUT",
    "path": "/v2/chats/{id}/da-leggere",
    "scope": "crm:write",
    "group": "Messaggi",
    "title": "Segna una chat come da leggere, o letta fino in fondo",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "chat.risolta",
    "method": "PUT",
    "path": "/v2/chats/{id}/risolta",
    "scope": "crm:write",
    "group": "Messaggi",
    "title": "Segna una chat come risolta o la riapre",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "chat.presenza",
    "method": "POST",
    "path": "/v2/chats/{id}/presenza",
    "scope": "messages:send",
    "group": "Messaggi",
    "title": "Mostra «sta scrivendo» o «sta registrando» in una chat (solo QR code)",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "chat.assegnatario",
    "method": "GET",
    "path": "/v2/chats/{id}/assegnatario",
    "scope": "sources:read",
    "group": "Messaggi",
    "title": "A chi è assegnata una chat e a chi si può assegnare",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "chat.assegna",
    "method": "PUT",
    "path": "/v2/chats/{id}/assegnatario",
    "scope": "crm:write",
    "group": "Messaggi",
    "title": "Assegna una chat a una persona del team o toglie l'assegnazione",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "chat.segni",
    "method": "GET",
    "path": "/v2/chats/{id}/segni",
    "scope": "sources:read",
    "group": "Messaggi",
    "title": "Messaggi importanti e fissati di una chat",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "messaggio.segna",
    "method": "PUT",
    "path": "/v2/messaggi/{id}/segno",
    "scope": "crm:write",
    "group": "Messaggi",
    "title": "Segna un messaggio come importante o lo fissa nella chat",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "messaggio.conferme",
    "method": "GET",
    "path": "/v2/messaggi/{id}/conferme",
    "scope": "sources:read",
    "group": "Messaggi",
    "title": "Chi ha letto un messaggio mandato in un gruppo (solo QR code)",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "programmati.elenca",
    "method": "GET",
    "path": "/v2/invii/programmati",
    "scope": "messages:send",
    "group": "Messaggi",
    "title": "Messaggi programmati in attesa e non partiti",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "programmati.modifica",
    "method": "PATCH",
    "path": "/v2/invii/{id}",
    "scope": "messages:send",
    "group": "Messaggi",
    "title": "Cambia data o testo di un messaggio programmato",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "programmati.invia-ora",
    "method": "POST",
    "path": "/v2/invii/{id}/invia-ora",
    "scope": "messages:send",
    "group": "Messaggi",
    "title": "Manda subito un messaggio programmato",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "programmati.riprova",
    "method": "POST",
    "path": "/v2/invii/{id}/riprova",
    "scope": "messages:send",
    "group": "Messaggi",
    "title": "Riprova un messaggio programmato non partito",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "invii.impostazioni",
    "method": "GET",
    "path": "/v2/invii/impostazioni",
    "scope": "messages:send",
    "group": "Messaggi",
    "title": "Tetti e fasce orarie degli invii",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "eventi.elenca",
    "method": "GET",
    "path": "/v2/eventi-whatsapp",
    "scope": "sources:read",
    "group": "Messaggi",
    "title": "Eventi mandati in una chat con le risposte (Ci sarò, Non ci sarò, Forse)",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "numero.canali",
    "method": "GET",
    "path": "/v2/invii/numero/canali",
    "scope": "messages:send",
    "group": "Messaggi",
    "title": "Numeri mittenti con i canali collegati (QR, API) e modelli approvati",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "numero.invia",
    "method": "POST",
    "path": "/v2/invii/numero",
    "scope": "messages:send",
    "group": "Messaggi",
    "title": "Invia a un numero, anche nuovo (testo, file, sondaggio, posizione, contatto, pulsanti, lista, link o modello; QR o API)",
    "idempotent": true,
    "binary": false
  },
  {
    "id": "numero.verifica",
    "method": "GET",
    "path": "/v2/invii/numero/verifica",
    "scope": "messages:send",
    "group": "Messaggi",
    "title": "Il numero è su WhatsApp? (solo controllo, non scrive nulla)",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "numero.dettaglio",
    "method": "GET",
    "path": "/v2/invii/numero/{id}",
    "scope": "messages:send",
    "group": "Messaggi",
    "title": "Stato di un invio a un numero",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "allegati.elenca",
    "method": "GET",
    "path": "/v2/allegati",
    "scope": "sources:read",
    "group": "Messaggi",
    "title": "Allegati di un messaggio o di una chat (immagini, vocali, video, documenti)",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "allegati.dettaglio",
    "method": "GET",
    "path": "/v2/allegati/{id}",
    "scope": "sources:read",
    "group": "Messaggi",
    "title": "Dati di un allegato, con il file in base64 (contenuto=base64)",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "allegati.testo",
    "method": "GET",
    "path": "/v2/allegati/{id}/testo",
    "scope": "sources:read",
    "group": "Messaggi",
    "title": "Testo leggibile di un allegato (PDF, Word, Excel, PowerPoint, TXT, MD, CSV, vocali trascritti)",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "allegati.file",
    "method": "GET",
    "path": "/v2/allegati/{id}/file",
    "scope": "sources:read",
    "group": "Messaggi",
    "title": "Scarica il file di un allegato",
    "idempotent": false,
    "binary": true
  },
  {
    "id": "vocali.trascrivi",
    "method": "POST",
    "path": "/v2/trascrizioni/{id}",
    "scope": "sources:read",
    "group": "Messaggi",
    "title": "Trascrive un vocale con la chiave AI dell'account",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "etichette.elenca",
    "method": "GET",
    "path": "/v2/etichette",
    "scope": "contacts:read",
    "group": "Contatti e trattative",
    "title": "Elenca le etichette",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "etichette.crea",
    "method": "POST",
    "path": "/v2/etichette",
    "scope": "crm:write",
    "group": "Contatti e trattative",
    "title": "Crea un'etichetta",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "chat.etichette",
    "method": "PUT",
    "path": "/v2/chats/{id}/etichette",
    "scope": "crm:write",
    "group": "Contatti e trattative",
    "title": "Imposta le etichette di una chat",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "rubrica.salva",
    "method": "PUT",
    "path": "/v2/rubrica",
    "scope": "crm:write",
    "group": "Contatti e trattative",
    "title": "Salva o rinomina un contatto nella rubrica del telefono (solo QR code)",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "promemoria.crea",
    "method": "POST",
    "path": "/v2/reminders",
    "scope": "crm:write",
    "group": "Contatti e trattative",
    "title": "Crea un promemoria",
    "idempotent": true,
    "binary": false
  },
  {
    "id": "promemoria.aggiorna",
    "method": "PATCH",
    "path": "/v2/reminders/{id}",
    "scope": "crm:write",
    "group": "Contatti e trattative",
    "title": "Aggiorna o chiude un promemoria",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "promemoria.elimina",
    "method": "DELETE",
    "path": "/v2/reminders/{id}",
    "scope": "crm:write",
    "group": "Contatti e trattative",
    "title": "Elimina un promemoria",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "trattative.board",
    "method": "GET",
    "path": "/v2/trattative",
    "scope": "opportunities:read",
    "group": "Contatti e trattative",
    "title": "Pipeline, fasi e card delle trattative",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "trattative.card.crea",
    "method": "POST",
    "path": "/v2/trattative/card",
    "scope": "crm:write",
    "group": "Contatti e trattative",
    "title": "Mette una chat in una pipeline",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "trattative.card.sposta",
    "method": "PATCH",
    "path": "/v2/trattative/card/{id}",
    "scope": "crm:write",
    "group": "Contatti e trattative",
    "title": "Sposta o aggiorna una card",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "trattative.card.elimina",
    "method": "DELETE",
    "path": "/v2/trattative/card/{id}",
    "scope": "crm:write",
    "group": "Contatti e trattative",
    "title": "Toglie una card dalla pipeline",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "consensi.registra",
    "method": "POST",
    "path": "/v2/consensi",
    "scope": "crm:write",
    "group": "Contatti e trattative",
    "title": "Registra un consenso o una disiscrizione",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "consensi.disiscritti",
    "method": "GET",
    "path": "/v2/consensi/disiscritti",
    "scope": "contacts:read",
    "group": "Contatti e trattative",
    "title": "Elenca i contatti disiscritti, per allineare un CRM",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "campi.elenca",
    "method": "GET",
    "path": "/v2/campi",
    "scope": "contacts:read",
    "group": "Contatti e trattative",
    "title": "Elenca i campi dei contatti (località, via, scadenza...)",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "campi.crea",
    "method": "POST",
    "path": "/v2/campi",
    "scope": "campaigns:write",
    "group": "Contatti e trattative",
    "title": "Crea un campo dei contatti",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "campi.persona.leggi",
    "method": "GET",
    "path": "/v2/campi/persona",
    "scope": "contacts:read",
    "group": "Contatti e trattative",
    "title": "Legge i campi di una persona",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "campi.persona.scrivi",
    "method": "PUT",
    "path": "/v2/campi/persona",
    "scope": "crm:write",
    "group": "Contatti e trattative",
    "title": "Scrive, svuota o ripristina un campo di una persona",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "campi.rinomina",
    "method": "PATCH",
    "path": "/v2/campi/{id}",
    "scope": "campaigns:write",
    "group": "Contatti e trattative",
    "title": "Rinomina un campo dei contatti",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "campi.elimina",
    "method": "DELETE",
    "path": "/v2/campi/{id}",
    "scope": "campaigns:write",
    "group": "Contatti e trattative",
    "title": "Elimina un campo e i suoi valori",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "esclusioni.elenca",
    "method": "GET",
    "path": "/v2/esclusioni",
    "scope": "contacts:read",
    "group": "Contatti e trattative",
    "title": "Elenca i numeri esclusi dalle automazioni",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "esclusioni.crea",
    "method": "POST",
    "path": "/v2/esclusioni",
    "scope": "crm:write",
    "group": "Contatti e trattative",
    "title": "Esclude un numero dalle automazioni",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "esclusioni.elimina",
    "method": "DELETE",
    "path": "/v2/esclusioni/{id}",
    "scope": "crm:write",
    "group": "Contatti e trattative",
    "title": "Toglie un'esclusione",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "chiamate.rifiuta",
    "method": "POST",
    "path": "/v2/chiamate/{id}/rifiuta",
    "scope": "messages:send",
    "group": "Telefonate",
    "title": "Rifiuta una chiamata che sta squillando (solo entro pochi secondi)",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "spazi.elenca",
    "method": "GET",
    "path": "/v2/spazi",
    "scope": "groups:write",
    "group": "Gruppi e canali",
    "title": "Elenca gruppi, community e canali",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "spazi.dettaglio",
    "method": "GET",
    "path": "/v2/spazi/{id}",
    "scope": "groups:write",
    "group": "Gruppi e canali",
    "title": "Dettaglio di un gruppo o canale",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "spazi.gruppo.crea",
    "method": "POST",
    "path": "/v2/spazi/gruppi",
    "scope": "groups:write",
    "group": "Gruppi e canali",
    "title": "Crea un gruppo",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "spazi.canale.crea",
    "method": "POST",
    "path": "/v2/spazi/canali",
    "scope": "groups:write",
    "group": "Gruppi e canali",
    "title": "Crea un canale",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "spazi.azione",
    "method": "POST",
    "path": "/v2/spazi/{id}/azioni",
    "scope": "groups:write",
    "group": "Gruppi e canali",
    "title": "Impostazioni, amministratori, rimozioni, richieste e link di invito",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "spazi.invitabili",
    "method": "GET",
    "path": "/v2/spazi/{id}/contatti",
    "scope": "groups:write",
    "group": "Gruppi e canali",
    "title": "Contatti invitabili in un gruppo",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "spazi.inviti.crea",
    "method": "POST",
    "path": "/v2/spazi/{id}/inviti",
    "scope": "groups:write",
    "group": "Gruppi e canali",
    "title": "Mette in coda gli inviti, con i tetti giornalieri",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "spazi.inviti.elenca",
    "method": "GET",
    "path": "/v2/spazi/inviti",
    "scope": "groups:write",
    "group": "Gruppi e canali",
    "title": "Code degli inviti",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "spazi.inviti.dettaglio",
    "method": "GET",
    "path": "/v2/spazi/inviti/{id}",
    "scope": "groups:write",
    "group": "Gruppi e canali",
    "title": "Stato di una coda degli inviti",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "spazi.inviti.azione",
    "method": "POST",
    "path": "/v2/spazi/inviti/{id}/{azione}",
    "scope": "groups:write",
    "group": "Gruppi e canali",
    "title": "Mette in pausa, riprende o annulla una coda degli inviti",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "pubblicazioni.elenca",
    "method": "GET",
    "path": "/v2/pubblicazioni",
    "scope": "groups:write",
    "group": "Gruppi e canali",
    "title": "Elenca le pubblicazioni",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "pubblicazioni.destinazioni",
    "method": "GET",
    "path": "/v2/pubblicazioni/destinazioni",
    "scope": "groups:write",
    "group": "Gruppi e canali",
    "title": "Gruppi, canali e stato dove si può pubblicare",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "pubblicazioni.crea",
    "method": "POST",
    "path": "/v2/pubblicazioni",
    "scope": "groups:write",
    "group": "Gruppi e canali",
    "title": "Crea una pubblicazione in gruppi, canali o stato",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "pubblicazioni.dettaglio",
    "method": "GET",
    "path": "/v2/pubblicazioni/{id}",
    "scope": "groups:write",
    "group": "Gruppi e canali",
    "title": "Dettaglio di una pubblicazione",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "pubblicazioni.azione",
    "method": "POST",
    "path": "/v2/pubblicazioni/{id}/{azione}",
    "scope": "groups:write",
    "group": "Gruppi e canali",
    "title": "Programma, mette in pausa o annulla una pubblicazione",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "agente.stato",
    "method": "GET",
    "path": "/v2/agente",
    "scope": "agent:write",
    "group": "Agente AI",
    "title": "Impostazioni dell'agente e chat in pausa",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "agente.riprendi",
    "method": "POST",
    "path": "/v2/agente/pause/{id}/riprendi",
    "scope": "agent:write",
    "group": "Agente AI",
    "title": "Fa riprendere l'agente in una chat in pausa",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "utenti.elenca",
    "method": "GET",
    "path": "/v2/utenti",
    "scope": "agent:write",
    "group": "Agente AI",
    "title": "Persone del team con email, ruolo e assenza (per il giro a turno)",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "utenti.assenza",
    "method": "PUT",
    "path": "/v2/utenti/{id}/assenza",
    "scope": "agent:write",
    "group": "Agente AI",
    "title": "Segna una persona presente o assente nel giro a turno (id da «Persone del team» oppure io)",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "fonti.elenca",
    "method": "GET",
    "path": "/v2/files",
    "scope": "sources:write",
    "group": "Fonti",
    "title": "Elenca i file delle fonti con stato e versione",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "fonti.dettaglio",
    "method": "GET",
    "path": "/v2/files/{id}",
    "scope": "sources:write",
    "group": "Fonti",
    "title": "Stato di un file delle fonti (in elaborazione, pronto, non leggibile)",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "fonti.carica",
    "method": "POST",
    "path": "/v2/files/fonte",
    "scope": "sources:write",
    "group": "Fonti",
    "title": "Carica o sostituisci un file nelle fonti: con lo stesso nome sostituisce il precedente quando il nuovo è pronto",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "media.elenca",
    "method": "GET",
    "path": "/v2/media",
    "scope": "media:write",
    "group": "Media",
    "title": "Elenca la libreria media",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "media.dettaglio",
    "method": "GET",
    "path": "/v2/media/{id}",
    "scope": "media:write",
    "group": "Media",
    "title": "Dettaglio e stato di una generazione",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "media.file",
    "method": "GET",
    "path": "/v2/media/{id}/file",
    "scope": "media:write",
    "group": "Media",
    "title": "Scarica il file di un media",
    "idempotent": false,
    "binary": true
  },
  {
    "id": "media.fal",
    "method": "GET",
    "path": "/v2/media/fal",
    "scope": "media:write",
    "group": "Media",
    "title": "Stato della chiave fal.ai e budget",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "media.stima",
    "method": "POST",
    "path": "/v2/media/fal/stima",
    "scope": "media:write",
    "group": "Media",
    "title": "Stima il costo di una generazione",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "media.genera",
    "method": "POST",
    "path": "/v2/media/genera",
    "scope": "media:write",
    "group": "Media",
    "title": "Genera un'immagine o un video con fal.ai",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "media.da-link",
    "method": "POST",
    "path": "/v2/media/da-link",
    "scope": "media:write",
    "group": "Media",
    "title": "Importa un file da un link nella libreria, per mandarlo in chat",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "media.prepara-caricamento",
    "method": "POST",
    "path": "/v2/media/caricamento",
    "scope": "media:write",
    "group": "Media",
    "title": "Prepara il caricamento diretto di un file nella libreria",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "template.elenca",
    "method": "GET",
    "path": "/v2/waba/template",
    "scope": "campaigns:write",
    "group": "Campagne e automazioni",
    "title": "Elenca i modelli di messaggio approvati",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "template.sincronizza",
    "method": "POST",
    "path": "/v2/waba/template/sincronizza",
    "scope": "campaigns:write",
    "group": "Campagne e automazioni",
    "title": "Rilegge i modelli da Meta",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "template.crea",
    "method": "POST",
    "path": "/v2/waba/template",
    "scope": "campaigns:write",
    "group": "Campagne e automazioni",
    "title": "Crea un modello di messaggio e lo manda in revisione a Meta",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "template.modifica",
    "method": "PUT",
    "path": "/v2/waba/template/{id}",
    "scope": "campaigns:write",
    "group": "Campagne e automazioni",
    "title": "Modifica un modello di messaggio",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "template.elimina",
    "method": "DELETE",
    "path": "/v2/waba/template/{id}",
    "scope": "campaigns:write",
    "group": "Campagne e automazioni",
    "title": "Elimina un modello di messaggio",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "template.libreria",
    "method": "GET",
    "path": "/v2/waba/template/libreria",
    "scope": "campaigns:write",
    "group": "Campagne e automazioni",
    "title": "Cerca nella libreria dei modelli pronti di Meta",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "template.da-libreria",
    "method": "POST",
    "path": "/v2/waba/template/da-libreria",
    "scope": "campaigns:write",
    "group": "Campagne e automazioni",
    "title": "Crea un modello dalla libreria di Meta",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "liste.elenca",
    "method": "GET",
    "path": "/v2/liste",
    "scope": "campaigns:write",
    "group": "Campagne e automazioni",
    "title": "Elenca le liste dei destinatari",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "liste.crea",
    "method": "POST",
    "path": "/v2/liste",
    "scope": "campaigns:write",
    "group": "Campagne e automazioni",
    "title": "Crea una lista dinamica dai dati dell'archivio",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "liste.importa",
    "method": "POST",
    "path": "/v2/liste/importa",
    "scope": "campaigns:write",
    "group": "Campagne e automazioni",
    "title": "Crea una lista da righe di numeri, con il consenso dichiarato",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "liste.importa.anteprima",
    "method": "POST",
    "path": "/v2/liste/importa/anteprima",
    "scope": "campaigns:write",
    "group": "Campagne e automazioni",
    "title": "Controlla un elenco di numeri prima di importarlo, senza salvare nulla",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "liste.contatti.aggiungi",
    "method": "POST",
    "path": "/v2/liste/{id}/contatti",
    "scope": "campaigns:write",
    "group": "Campagne e automazioni",
    "title": "Aggiunge numeri a una lista importata",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "liste.modifica",
    "method": "PATCH",
    "path": "/v2/liste/{id}",
    "scope": "campaigns:write",
    "group": "Campagne e automazioni",
    "title": "Cambia nome, soglie o numero di una lista",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "liste.elimina",
    "method": "DELETE",
    "path": "/v2/liste/{id}",
    "scope": "campaigns:write",
    "group": "Campagne e automazioni",
    "title": "Elimina una lista",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "liste.ricalcola",
    "method": "POST",
    "path": "/v2/liste/{id}/ricalcola",
    "scope": "campaigns:write",
    "group": "Campagne e automazioni",
    "title": "Ricalcola una lista",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "liste.membri",
    "method": "GET",
    "path": "/v2/liste/{id}/membri",
    "scope": "campaigns:write",
    "group": "Campagne e automazioni",
    "title": "Membri di una lista con lo stato del consenso",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "liste.membri.rimuovi",
    "method": "POST",
    "path": "/v2/liste/{id}/rimossi",
    "scope": "campaigns:write",
    "group": "Campagne e automazioni",
    "title": "Rimuove un contatto da una lista",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "liste.membri.ripristina",
    "method": "POST",
    "path": "/v2/liste/{id}/rimossi/ripristina",
    "scope": "campaigns:write",
    "group": "Campagne e automazioni",
    "title": "Ripristina in una lista un contatto rimosso",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "campagne.esclusioni.elenca",
    "method": "GET",
    "path": "/v2/campagne/esclusioni",
    "scope": "campaigns:write",
    "group": "Campagne e automazioni",
    "title": "Elenca i numeri esclusi dalle campagne",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "campagne.esclusioni.aggiungi",
    "method": "POST",
    "path": "/v2/campagne/esclusioni",
    "scope": "campaigns:write",
    "group": "Campagne e automazioni",
    "title": "Esclude un numero da tutte le campagne",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "campagne.esclusioni.revoca",
    "method": "DELETE",
    "path": "/v2/campagne/esclusioni/{id}",
    "scope": "campaigns:write",
    "group": "Campagne e automazioni",
    "title": "Riammette un numero nelle campagne future",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "campagne.elenca",
    "method": "GET",
    "path": "/v2/campagne",
    "scope": "campaigns:write",
    "group": "Campagne e automazioni",
    "title": "Elenca le campagne con numeri, modelli e liste usabili",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "campagne.prontezza",
    "method": "GET",
    "path": "/v2/campagne/prontezza",
    "scope": "campaigns:write",
    "group": "Campagne e automazioni",
    "title": "Che cosa è pronto per le campagne e che cosa manca, con chi può completarlo",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "campagne.simula",
    "method": "POST",
    "path": "/v2/campagne/simula",
    "scope": "campaigns:write",
    "group": "Campagne e automazioni",
    "title": "Simula insieme il calendario di più campagne dello stesso numero",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "campagne.allega-media",
    "method": "POST",
    "path": "/v2/campagne/allegati",
    "scope": "campaigns:write",
    "group": "Campagne e automazioni",
    "title": "Mette un file della libreria nell'intestazione di una o più bozze",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "campagne.crea",
    "method": "POST",
    "path": "/v2/campagne",
    "scope": "campaigns:write",
    "group": "Campagne e automazioni",
    "title": "Crea una campagna in bozza, anche con data e ora di partenza",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "campagne.leggi",
    "method": "GET",
    "path": "/v2/campagne/{id}",
    "scope": "campaigns:write",
    "group": "Campagne e automazioni",
    "title": "Dettaglio e risultati di una campagna",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "campagne.modifica",
    "method": "PUT",
    "path": "/v2/campagne/{id}",
    "scope": "campaigns:write",
    "group": "Campagne e automazioni",
    "title": "Modifica una campagna in bozza",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "campagne.elimina",
    "method": "DELETE",
    "path": "/v2/campagne/{id}",
    "scope": "campaigns:write",
    "group": "Campagne e automazioni",
    "title": "Elimina una campagna in bozza",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "campagne.anteprima",
    "method": "GET",
    "path": "/v2/campagne/{id}/anteprima",
    "scope": "campaigns:write",
    "group": "Campagne e automazioni",
    "title": "Riepilogo prima del via: destinatari, esclusi, costo e fine prevista",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "campagne.destinatari",
    "method": "GET",
    "path": "/v2/campagne/{id}/destinatari",
    "scope": "campaigns:write",
    "group": "Campagne e automazioni",
    "title": "Destinatari di una campagna con lo stato di ogni messaggio",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "campagne.avvia",
    "method": "POST",
    "path": "/v2/campagne/{id}/avvia",
    "scope": "campaigns:launch",
    "group": "Campagne e automazioni",
    "title": "Avvia una campagna: parte alla data e ora di partenza della bozza",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "campagne.pausa",
    "method": "POST",
    "path": "/v2/campagne/{id}/pausa",
    "scope": "campaigns:write",
    "group": "Campagne e automazioni",
    "title": "Mette in pausa una campagna",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "campagne.riprendi",
    "method": "POST",
    "path": "/v2/campagne/{id}/riprendi",
    "scope": "campaigns:launch",
    "group": "Campagne e automazioni",
    "title": "Riprende una campagna in pausa",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "campagne.ritmo",
    "method": "POST",
    "path": "/v2/campagne/{id}/ritmo",
    "scope": "campaigns:write",
    "group": "Campagne e automazioni",
    "title": "Cambia tetto giornaliero, fascia oraria e giorni di una campagna avviata",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "campagne.annulla",
    "method": "POST",
    "path": "/v2/campagne/{id}/annulla",
    "scope": "campaigns:write",
    "group": "Campagne e automazioni",
    "title": "Annulla una campagna avviata: chi non l'ha ricevuta non la riceve",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "automazioni.simula",
    "method": "POST",
    "path": "/v2/automazioni/simula",
    "scope": "automations:write",
    "group": "Campagne e automazioni",
    "title": "Simula un'automazione sugli ultimi 30 giorni",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "automazioni.esecuzioni",
    "method": "GET",
    "path": "/v2/flussi/esecuzioni",
    "scope": "automations:write",
    "group": "Campagne e automazioni",
    "title": "Elenca le esecuzioni delle automazioni",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "webhook.elenca",
    "method": "GET",
    "path": "/v2/webhook",
    "scope": "webhooks:write",
    "group": "Attivatori",
    "title": "Elenca gli indirizzi iscritti",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "webhook.iscrivi",
    "method": "POST",
    "path": "/v2/webhook",
    "scope": "webhooks:write",
    "group": "Attivatori",
    "title": "Iscrive un indirizzo alle attività",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "webhook.elimina",
    "method": "DELETE",
    "path": "/v2/webhook/{id}",
    "scope": "webhooks:write",
    "group": "Attivatori",
    "title": "Toglie un indirizzo iscritto",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "webhook.prova",
    "method": "POST",
    "path": "/v2/webhook/{id}/prova",
    "scope": "webhooks:write",
    "group": "Attivatori",
    "title": "Manda un evento di prova",
    "idempotent": false,
    "binary": false
  },
  {
    "id": "webhook.consegne",
    "method": "GET",
    "path": "/v2/webhook/{id}/consegne",
    "scope": "webhooks:write",
    "group": "Attivatori",
    "title": "Registro delle consegne",
    "idempotent": false,
    "binary": false
  }
] as const;

export const eventi = [
  {
    "value": "message.received",
    "name": "Messaggio ricevuto"
  },
  {
    "value": "message.sent",
    "name": "Messaggio inviato (anche dal telefono)"
  },
  {
    "value": "message.status",
    "name": "Stato di consegna (consegnato, letto)"
  },
  {
    "value": "message.reaction",
    "name": "Reazione a un messaggio"
  },
  {
    "value": "message.edited",
    "name": "Messaggio modificato"
  },
  {
    "value": "message.deleted",
    "name": "Messaggio cancellato"
  },
  {
    "value": "call.received",
    "name": "Chiamata ricevuta"
  },
  {
    "value": "call.accepted",
    "name": "Chiamata accettata dal telefono"
  },
  {
    "value": "call.rejected",
    "name": "Chiamata rifiutata (dal telefono o da una regola di RisveglIA)"
  },
  {
    "value": "call.missed",
    "name": "Chiamata persa (nessuna risposta o rifiutata dal telefono)"
  },
  {
    "value": "label.changed",
    "name": "Etichetta di WhatsApp aggiunta o tolta"
  },
  {
    "value": "number.connected",
    "name": "Numero collegato"
  },
  {
    "value": "number.disconnected",
    "name": "Numero scollegato"
  },
  {
    "value": "group.joined",
    "name": "Ingresso in un gruppo sincronizzato"
  },
  {
    "value": "group.left",
    "name": "Uscita da un gruppo sincronizzato"
  },
  {
    "value": "group.join_request",
    "name": "Richiesta di ingresso in un gruppo da approvare"
  },
  {
    "value": "chat.assigned",
    "name": "Chat assegnata a una persona del team (a mano o a turno)"
  },
  {
    "value": "agent.handoff",
    "name": "L'agente AI passa la chat a una persona"
  },
  {
    "value": "contact.saved",
    "name": "Contatto salvato o rinominato nella rubrica del telefono"
  },
  {
    "value": "contact.from_ad",
    "name": "Contatto arrivato da un annuncio Meta (clic su WhatsApp)"
  },
  {
    "value": "contact.identified",
    "name": "Numero del contatto ora noto (anche chat provvisoria unita)"
  },
  {
    "value": "contact.consent_revoked",
    "name": "Contatto disiscritto o consenso tolto (pulsante, STOP, portale...)"
  },
  {
    "value": "contact.consent_given",
    "name": "Consenso del contatto dato o ridato (START, portale...)"
  }
] as const;
