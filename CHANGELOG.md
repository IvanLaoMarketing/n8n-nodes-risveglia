# Changelog

## 0.19.0 - 2026-12-30

- Programmare un messaggio vale per tutti i contenuti: testo, file della libreria (foto, video, documento, vocale), sondaggio, posizione, contatto ed evento. Nell'operazione «Invia in una chat» aggiungi `scheduledAt` al corpo, con data, ora e fuso, da 1 minuto a 90 giorni; la guida sopra il campo porta un esempio pronto.
- Sei operazioni nuove nella risorsa «Contatti e trattative» per i campi dei contatti (località, via, scadenza): elenca, crea, rinomina ed elimina un campo, leggi e scrivi i campi di una persona. Eliminare un campo cancella anche i suoi valori.
- Per aggiornare: Impostazioni › Nodi della community › «Aggiorna», poi ricarica l'editor. I flussi già salvati continuano a funzionare.

## 0.18.0 - 2026-12-27

- Dodici operazioni nuove nella risorsa «Messaggi». Sulle chat: segna risolta o riapri, segna da leggere o letta, mostra «sta scrivendo» o «sta registrando», guarda a chi è assegnata e assegnala a una persona del team.
- Sui messaggi: segna un messaggio come importante o fissalo, elenca quelli importanti e fissati di una chat, guarda chi ha letto un messaggio mandato in un gruppo.
- Sui messaggi programmati: elenco di quelli in attesa e non partiti, cambio di data o testo, invio immediato, nuovo tentativo.
- «Sta scrivendo» e «chi ha letto» funzionano solo con i numeri collegati con il QR code. Segnare una chat come letta può mandare le spunte blu al contatto.
- Il campo «ID» accetta gli id dei messaggi anche nella forma `wa:<id>`, come arrivano dalle letture.
- Per aggiornare: Impostazioni › Nodi della community › «Aggiorna», poi ricarica l'editor. I flussi già salvati continuano a funzionare.

## 0.17.0 - 2026-12-22

- Cinque operazioni nuove nella risorsa «Campagne e automazioni»: rimuovi un contatto da una lista, ripristinalo, elenca i numeri esclusi dalle campagne, escludi un numero da tutte le campagne, riammettilo.
- Chi viene rimosso da una lista resta in rubrica e nelle altre liste, e non rientra se la lista si ricalcola o si importa di nuovo.
- Le due scelte sono separate e non cambiano consensi, disiscrizioni, chat o automazioni. Riammettere un numero non vale come consenso.
- Per aggiornare: Impostazioni › Nodi della community › «Aggiorna», poi ricarica l'editor. I flussi già salvati continuano a funzionare.

## 0.16.0 - 2026-12-22

- Sei operazioni nuove per preparare le campagne WhatsApp Business: controlla un elenco di numeri prima di importarlo, aggiungi numeri a una lista importata, guarda che cosa manca per partire, simula insieme il calendario di più campagne dello stesso numero, metti un file della libreria nell'intestazione di una o più bozze, prepara il caricamento diretto di un file nella libreria.
- Le campagne accettano una data limite: dopo quel giorno non parte più nulla.
- Attenzione se importi liste: senza la data del consenso, il consenso non viene più registrato con la data di oggi. Aggiungi la data vera a ogni riga o a tutta la lista.
- Per aggiornare: Impostazioni › Nodi della community › «Aggiorna», poi ricarica l'editor. I flussi già salvati continuano a funzionare.

## 0.15.0 - 2026-12-21

- Nuovo evento «Contatto disiscritto o consenso tolto» nell'attivatore: parte quando qualcuno preme «Stop promozioni», scrive STOP o ferma le offerte dal menu di WhatsApp, e quando il consenso si toglie dal portale. Utile per aggiornare subito il CRM o il programma delle newsletter.
- Nuovo evento «Consenso del contatto dato o ridato», per esempio quando qualcuno scrive START.
- Nei dati: numero, scopo (marketing o utilità), fonte e modo. Gli eventi partono solo quando il consenso cambia davvero, non per le liste importate da file.
- Per aggiornare: Impostazioni › Nodi della community › «Aggiorna», poi ricarica l'editor. I flussi già salvati continuano a funzionare.

## 0.14.0 - 2026-12-21

- Risorsa «Campagne e automazioni» con 25 operazioni nuove: modelli di messaggio (crea, modifica, elimina, libreria, sincronizza), liste (crea, importa, modifica, elimina, ricalcola, membri) e campagne WhatsApp Business (crea, modifica, elimina, anteprima, destinatari, pausa, ritmo, annulla).
- Con il permesso «Campagne: avvio», che concede solo il titolare dell'account, un flusso avvia e riprende una campagna: parte alla data e ora della bozza, con gli stessi tetti del portale, e il titolare riceve un avviso a ogni avvio.
- L'operazione «Archivio › Leggi» ora si chiama «Archivio › Esegui strumento»: i flussi già salvati non cambiano.
- Per aggiornare: Impostazioni › Nodi della community › «Aggiorna», poi ricarica l'editor.

## 0.13.0 - 2026-12-14

- Nuovo evento «Contatto arrivato da un annuncio Meta (clic su WhatsApp)» nell'attivatore: parte quando qualcuno scrive su WhatsApp Business API cliccando un annuncio o un post, con titolo, testo, link e id dell'annuncio.
- In ogni evento il contatto porta anche adSource, l'ultimo annuncio da cui ha scritto (da passare al CRM come fonte del contatto), con ctwaClid, l'identificativo del clic per le conversioni Meta.
- Per aggiornare: Impostazioni › Nodi della community › «Aggiorna», poi ricarica l'editor. I flussi già salvati continuano a funzionare.

## 0.12.0 - 2026-12-10

- Nuova operazione «Persone del team con email, ruolo e assenza» (gruppo Agente AI): un flusso abbina le persone di RisveglIA a quelle di un programma presenze.
- Nuova operazione «Segna una persona presente o assente nel giro a turno» (gruppo Agente AI): quando qualcuno timbra o esce, il flusso aggiorna il giro e l'agente AI passa le chat solo a chi è presente.
- Per aggiornare: Impostazioni › Nodi della community › «Aggiorna», poi ricarica l'editor. I flussi già salvati continuano a funzionare.

## 0.11.0 - 2026-12-09

- Nuovo evento «Chiamata persa (nessuna risposta o rifiutata dal telefono)» nell'attivatore: arriva una volta per chiamata WhatsApp, così un flusso può richiamare il cliente o mandargli un messaggio.
- Per aggiornare: Impostazioni › Nodi della community › «Aggiorna», poi ricarica l'editor. I flussi già salvati continuano a funzionare.

## 0.10.0 - 2026-11-28

- Nuova operazione «Salva o rinomina un contatto nella rubrica del telefono» (gruppo Contatti e trattative): un flusso dà un nome a un contatto nella rubrica del telefono collegato con il QR code, per esempio quando arriva un lead da un modulo. Solo numeri collegati con il QR code.
- Nuovo evento «Contatto salvato o rinominato nella rubrica del telefono» nell'attivatore.
- Per aggiornare: Impostazioni › Nodi della community › «Aggiorna», poi ricarica l'editor. I flussi già salvati continuano a funzionare.

## 0.9.0 - 2026-11-23

- Nuova opzione «Scritto Da Una Persona» in «Invia a un numero»: se il testo l'ha scritto a mano un operatore, per esempio da un CRM, l'agente AI va in pausa in quella chat come quando scrivi dal portale.
- Per aggiornare: Impostazioni › Nodi della community › «Aggiorna», poi ricarica l'editor. I flussi già salvati continuano a funzionare.

## 0.8.0 - 2026-11-21

- Nuova operazione «Il numero è su WhatsApp?»: prima di scrivere a un contatto nuovo sai se il numero usa WhatsApp.
- Nuova operazione «Segna una chat come letta»: un flusso segna come letti i messaggi di una chat che ha già gestito. Se il collegamento con il QR code è fermo, aspetta che torni.
- Invii con canale Automatico in una chat già aperta: se il QR è fermo il messaggio parte dall'API ufficiale, solo nelle 24 ore dall'ultimo messaggio del contatto, e torna al QR quando è di nuovo stabile. Fuori dalle 24 ore l'invio si rifiuta con un errore chiaro.
- Per aggiornare: Impostazioni › Nodi della community › «Aggiorna», poi ricarica l'editor. I flussi già salvati continuano a funzionare.

## 0.7.0 - 2026-11-20

- Eventi WhatsApp: «Invia in una chat» con kind evento manda un evento (nome, giorno, ora, luogo, descrizione) in una chat o in un gruppo dei numeri collegati con il QR code. Chi lo riceve risponde «Ci sarò», «Non ci sarò» o «Forse».
- Nuova lettura «Eventi mandati in una chat con le risposte»: quante risposte per ogni scelta, chi ha risposto e quanti ospiti porta.
- Nuova operazione «Carica o sostituisci un file nelle fonti»: carica un testo, un PDF o un Word nei File e documenti che l'agente AI consulta. Con lo stesso nome sostituisce il file precedente appena il nuovo è pronto; se il contenuto non è cambiato non carica nulla. Serve il permesso «File e documenti» sul token.
- Per aggiornare: Impostazioni › Nodi della community › «Aggiorna», poi ricarica l'editor. I flussi già salvati continuano a funzionare.

## 0.6.0 - 2026-11-20

- «Crea invio» e «Invia a un numero» accettano il campo «Contenuto (JSON)»: foto, video, documenti e vocali dalla libreria media, sondaggi, posizione e scheda contatto con il collegamento QR; pulsanti, lista, link, posizione, contatto e file con WhatsApp Business API entro 24 ore dall'ultimo messaggio del contatto.
- Nuova operazione «Importa un file da link»: carica nella libreria media un file da un indirizzo web e ne restituisce l'id da usare negli invii.
- Valgono gli stessi tetti, fasce orarie e permessi del portale. Per aggiornare: Impostazioni › Nodi della community › «Aggiorna», poi ricarica l'editor. I flussi già salvati continuano a funzionare.

## 0.5.0 - 2026-11-17

- Il nodo manda a ogni chiamata la sua versione (intestazione `X-Risveglia-Client: n8n/0.5.0`): RisveglIA riconosce la versione in uso e ti avvisa nel portale e per email quando ne esce una nuova, con cosa cambia e cosa fare.
- Per aggiornare: in n8n apri Impostazioni › Nodi della community, premi «Aggiorna» accanto a @ivanlaomarketing/n8n-nodes-risveglia e ricarica l'editor. I flussi già salvati continuano a funzionare.

## 0.4.0 - 2026-11-15

- Nuova operazione «Invia a un numero», anche a un numero mai scritto prima: testo (con allegato) via QR oppure template approvato con variabili via API, canale Automatico, QR o API senza ripieghi silenziosi, template alternativo fuori dalle 24 ore, chiave di idempotenza.
- Primo messaggio a un contatto nuovo: serve un token con il permesso «Primo messaggio a contatti nuovi» e la fonte e la data del consenso. Valgono la fascia 8-21 e i tetti giornalieri dell'account.
- Nuove letture: numeri mittenti con i canali collegati e i template approvati, stato di un invio a un numero.

## 0.3.0 - 2026-11-12

- Nuova operazione «Testo leggibile di un allegato»: restituisce come testo il contenuto di PDF, Word, Excel, PowerPoint, TXT, MD e CSV, e la trascrizione dei vocali già trascritti. Serve un token con l'ambito Fonti.

## 0.2.0 - 2026-11-12

- Allegati: elenco degli allegati di un messaggio o di una chat, dati di un allegato e download del file (immagini, vocali, video, documenti) come dato binario.
- Trascrizione di un vocale con la chiave AI salvata nell'account (se è già trascritto restituisce il testo senza altra spesa).
- Gli id degli allegati si possono incollare anche nella forma `media:<id>`.
- Il token lavora con l'accesso di chi l'ha creato: se la persona perde un permesso, il collegamento lo perde con lei.
- Testi aggiornati: il token si crea in Impostazioni, Integrazioni. Pagina del nodo: https://risveglia.it/integrazioni/n8n

## 0.1.2 - 2026-11-09

- Pubblicazione tramite Trusted Publishing npm (OIDC), senza token. Codice invariato.

## 0.1.1 - 2026-11-09

- Prima pubblicazione su npm.
- URL del repository corretto per la provenance.

## 0.1.0 - 2026-11-09

Prima versione pubblica.

- Nodo **RisveglIA**: 51 operazioni (messaggi WhatsApp, contatti e trattative, etichette, promemoria, gruppi e canali, agente AI, media, webhook) e letture dall'archivio, utilizzabile anche come strumento di un AI Agent.
- Nodo **RisveglIA Trigger**: iscrizione automatica agli eventi di RisveglIA con verifica della firma.
- Credenziale **RisveglIA API** con token personale `rsv_pat_`.
- Chiave di idempotenza su invio messaggi e promemoria.
