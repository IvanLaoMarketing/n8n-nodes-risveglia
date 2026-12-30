import {
  NodeConnectionTypes,
  NodeOperationError,
  UserError,
  type IDataObject,
  type IExecuteFunctions,
  type ILoadOptionsFunctions,
  type INodeExecutionData,
  type INodeProperties,
  type INodePropertyOptions,
  type INodeType,
  type INodeTypeDescription,
} from "n8n-workflow";
import { gruppi, operazioni } from "./catalogo";
import { CREDENZIALE, chiama } from "./richiesta";

type Operazione = (typeof operazioni)[number];

/** Valore della risorsa nel nodo: il gruppo del catalogo senza spazi né accenti. */
export const risorsaDi = (gruppo: string) =>
  gruppo
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const RISORSA_STRUMENTI = "letture";
const OPERAZIONE_STRUMENTO = "strumento.esegui";

/** Parametri del percorso (fra graffe) di un'operazione, nell'ordine in cui compaiono. */
export const parametriDi = (op: Pick<Operazione, "path">) => [...op.path.matchAll(/\{(\w+)\}/g)].map((m) => m[1]!);
const conCorpo = (op: Operazione) => op.method === "POST" || op.method === "PUT" || op.method === "PATCH";

/** Esempi di corpo e di parametri per le operazioni più usate: il resto parte da {}. */
const esempiCorpo: Record<string, IDataObject> = {
  "invii.crea": { kind: "testo", conversationId: "", text: "" },
  "etichette.crea": { name: "" },
  "chat.etichette": { labelIds: [] },
  "chat.da-leggere": { unread: true },
  "chat.risolta": { resolved: true },
  "chat.presenza": { stato: "scrive" },
  "chat.assegna": { userId: "" },
  "messaggio.segna": { kind: "importante", on: true },
  "programmati.modifica": { scheduledAt: "", text: "" },
  "promemoria.crea": { title: "", chatId: "", dueAt: "", timezone: "Europe/Rome" },
  "promemoria.aggiorna": { status: "done", version: 1 },
  "trattative.card.crea": { chatId: "" },
  "trattative.card.sposta": { stageId: "", version: 1 },
  "webhook.iscrivi": { name: "", url: "https://", events: [] },
  "media.da-link": { url: "https://", name: "" },
  "fonti.carica": { name: "file.md", content: "" },
  "template.crea": { connectionId: "", draft: { name: "", language: "it", category: "MARKETING", body: { text: "", examples: {} }, buttons: [] } },
  "liste.crea": { name: "", kind: "dormienti", params: { days: 90 } },
  "campagne.crea": { name: "", connectionId: "", templateId: "", listId: "", variables: {}, scheduledAt: "", dailyCap: 200, windowStart: 9, windowEnd: 19, weekdays: [1, 2, 3, 4, 5] },
  "campagne.avvia": { confirm: true },
  "campagne.simula": { campaignIds: [] },
  "campagne.allega-media": { mediaId: "", campaignIds: [] },
  "liste.importa.anteprima": { name: "", defaultCountry: "IT", rows: [] },
  "liste.contatti.aggiungi": { defaultCountry: "IT", rows: [] },
  "media.prepara-caricamento": { fileName: "", byteSize: 0 },
  "campagne.ritmo": { dailyCap: 200, windowStart: 9, windowEnd: 19, weekdays: [1, 2, 3, 4, 5] },
};
/** Come tenere aggiornato un file delle fonti: si mostra sopra il campo di «Carica o sostituisci un file». */
const guidaFontiCarica =
  'Testo: {"name":"dati-azienda.md","content":"…"} (.md o .txt). PDF o Word: passalo prima da «Extract from File», operazione «Move File to Base64 String», e metti il risultato in {"name":"listino.pdf","contentBase64":"…"}, al massimo 2,5 MB. ' +
  "Con lo stesso nome il file nuovo sostituisce il precedente appena è pronto; se il contenuto non è cambiato non si carica nulla (outcome «invariato»). Va nelle fonti generali dell'agente.";
/** Come scrivere il corpo di «Invia in una chat» per i tipi diversi dal testo: si mostra sopra il campo. */
const guidaInviiCrea =
  'Testo: {"kind":"testo","conversationId":"…","text":"…"}. File della libreria (foto, video, documento, vocale): {"kind":"allegato","conversationId":"…","mediaId":"…","caption":"…"}; un audio parte come nota vocale. ' +
  'Sondaggio: {"kind":"contenuto","conversationId":"…","content":{"type":"sondaggio","question":"…","options":["Sì","No"],"multipleAnswers":false}}. ' +
  'Posizione: {"type":"posizione","latitude":43.77,"longitude":11.25,"name":"…"}. Contatto: {"type":"contatto","name":"…","phone":"+39…"}. Il sondaggio va solo con il QR code; un file da un link si importa prima con «Importa un file da un link». ' +
  'Programmare: aggiungi "scheduledAt" (data e ora con il fuso, da 1 minuto a 90 giorni) a testo, file, sondaggio, posizione, contatto o evento, accanto a kind. Per esempio {"kind":"allegato","conversationId":"…","mediaId":"…","caption":"…","scheduledAt":"2027-01-15T08:30:00+01:00"}; con un\'espressione, $now.plus({ hours: 2 }).toISO(). ' +
  'Modifica entro 15 minuti: {"kind":"modifica","conversationId":"…","messageId":"…","text":"…"}. Elimina per tutti entro 48 ore: {"kind":"eliminazione","conversationId":"…","messageId":"…"}. Reazione: {"kind":"reazione","conversationId":"…","messageId":"…","emoji":"👍"}. Qui messageId va senza il prefisso «wa:». Modifica, eliminazione e reazione vanno solo con il QR code.';
const esempiQuery: Record<string, IDataObject> = {
  "invii.elenca": { conversationId: "" },
  "allegati.elenca": { messageId: "" },
  "eventi.elenca": { conversationId: "" },
};

/** «Invia a un numero» ha campi suoi al posto del corpo JSON: numero mittente e template si scelgono da elenchi. */
export const OPERAZIONE_NUMERO = "numero.invia";
const suNumero = { show: { operation: [OPERAZIONE_NUMERO] } };
const coppie = (displayName: string, name: string, description: string): INodeProperties => ({
  displayName,
  name,
  type: "fixedCollection",
  typeOptions: { multipleValues: true },
  default: {},
  displayOptions: suNumero,
  description,
  options: [
    {
      name: "voce",
      displayName: "Variabile",
      values: [
        { displayName: "Variabile", name: "chiave", type: "string", default: "", description: "1, 2… per il testo, header:1 per l'intestazione, button:0 per un link" },
        { displayName: "Valore", name: "valore", type: "string", default: "" },
      ],
    },
  ],
});
function campiNumero(): INodeProperties[] {
  return [
    {
      // eslint-disable-next-line n8n-nodes-base/node-param-display-name-wrong-for-dynamic-options
      displayName: "Numero Mittente",
      name: "numeroMittente",
      type: "options",
      typeOptions: { loadOptionsMethod: "numeriCanali" },
      required: true,
      default: "",
      displayOptions: suNumero,
      // eslint-disable-next-line n8n-nodes-base/node-param-description-wrong-for-dynamic-options
      description: "Tra parentesi i canali collegati adesso: QR, API o tutti e due. Scegli dall'elenco o usa un'espressione.",
    },
    { displayName: "Telefono Destinatario", name: "telefono", type: "string", default: "", displayOptions: suNumero, description: "Con il prefisso internazionale (senza prefisso vale l'Italia). In alternativa compila la chat." },
    { displayName: "Chat", name: "chatId", type: "string", default: "", displayOptions: suNumero, description: "ID di una chat già in archivio sul numero mittente, al posto del telefono" },
    {
      displayName: "Canale",
      name: "canale",
      type: "options",
      default: "automatico",
      displayOptions: suNumero,
      options: [
        { name: "Automatico", value: "automatico", description: "Con un testo: API se il contatto ha scritto nelle ultime 24 ore, altrimenti QR code. Con un template: API." },
        { name: "Collegamento Con QR Code", value: "qr" },
        { name: "WhatsApp Business API", value: "api" },
      ],
      description: "Con Automatico, in una chat già aperta, se un canale è fermo si passa all'altro (API solo nelle 24 ore). Con QR o API scelti l'invio si rifiuta, senza ripieghi.",
    },
    { displayName: "Testo", name: "testo", type: "string", typeOptions: { rows: 4 }, default: "", displayOptions: suNumero, description: "Compila il testo, il contenuto o il template: uno solo" },
    {
      displayName: "Contenuto (JSON)",
      name: "contenuto",
      type: "json",
      default: "",
      displayOptions: suNumero,
      description:
        'Al posto del testo: sondaggio e contatto via QR; pulsanti, lista e link via API nelle 24 ore; posizione su tutti e due. Esempio: {"type":"pulsanti","body":"Confermi?","buttons":[{"title":"Sì"},{"title":"No"}]}.',
    },
    {
      // eslint-disable-next-line n8n-nodes-base/node-param-display-name-wrong-for-dynamic-options
      displayName: "Template",
      name: "template",
      type: "options",
      typeOptions: { loadOptionsMethod: "templateNumero", loadOptionsDependsOn: ["numeroMittente"] },
      default: "",
      displayOptions: suNumero,
      // eslint-disable-next-line n8n-nodes-base/node-param-description-wrong-for-dynamic-options
      description: "Solo i template approvati del numero scelto: si creano e si modificano nel portale o da un assistente collegato",
    },
    coppie("Variabili del template", "variabili", "Valori delle variabili del template"),
    { displayName: "File Libreria Media", name: "mediaId", type: "string", default: "", displayOptions: suNumero, description: "ID di un file della libreria (foto, video, documento o vocale): da solo o con il testo come didascalia, o intestazione del template" },
    {
      // eslint-disable-next-line n8n-nodes-base/node-param-display-name-wrong-for-dynamic-options
      displayName: "Template Alternativo",
      name: "templateRiserva",
      type: "options",
      typeOptions: { loadOptionsMethod: "templateNumero", loadOptionsDependsOn: ["numeroMittente"] },
      default: "",
      displayOptions: suNumero,
      // eslint-disable-next-line n8n-nodes-base/node-param-description-wrong-for-dynamic-options
      description: "Canale Automatico con un testo, fuori dalle 24 ore e senza QR code: parte questo template invece di rifiutare",
    },
    coppie("Variabili del template di riserva", "variabiliRiserva", "Valori delle variabili del template di riserva"),
    { displayName: "Fonte Consenso", name: "consensoFonte", type: "string", default: "", displayOptions: suNumero, description: "Facoltativa: con la dichiarazione unica sul consenso attiva (Impostazioni › Consensi di RisveglIA) lasciala vuota. Se la compili, il consenso viene registrato sul contatto." },
    { displayName: "Data Consenso", name: "consensoData", type: "dateTime", default: "", displayOptions: suNumero },
    {
      displayName: "Scopo Consenso",
      name: "consensoScopo",
      type: "options",
      default: "utilita",
      displayOptions: suNumero,
      description: "Vale solo se compili la fonte. Per un template Marketing scegli Marketing.",
      options: [
        { name: "Servizio", value: "utilita" },
        { name: "Marketing", value: "marketing" },
      ],
    },
    {
      displayName: "Scritto Da Una Persona",
      name: "scrittoDaPersona",
      type: "boolean",
      default: false,
      displayOptions: suNumero,
      description: "Whether the text was written by hand by an operator (for example from a CRM): the AI agent pauses in that chat as if you had written from the portal",
    },
  ];
}

type Coppie = { voce?: { chiave?: string; valore?: string }[] };
const daCoppie = (v: Coppie | undefined) => {
  const voci = (v?.voce ?? []).filter((x) => x.chiave?.trim());
  return voci.length ? Object.fromEntries(voci.map((x) => [x.chiave!.trim(), x.valore ?? ""])) : undefined;
};

/** Il campo «Contenuto (JSON)» arriva come testo o come oggetto: vuoto vale nessun contenuto. */
function contenutoDi(v: unknown): IDataObject | undefined {
  if (v && typeof v === "object" && !Array.isArray(v)) return Object.keys(v).length ? (v as IDataObject) : undefined;
  const testo = String(v ?? "").trim();
  if (!testo || testo === "{}") return undefined;
  const nonValido = Symbol("non valido");
  let valore: unknown;
  try {
    valore = JSON.parse(testo);
  } catch {
    valore = nonValido;
  }
  if (valore === nonValido) throw new UserError("Contenuto (JSON) non è un JSON valido.");
  if (!valore || typeof valore !== "object" || Array.isArray(valore)) throw new UserError("Contenuto (JSON) deve essere un oggetto, per esempio {\"type\":\"posizione\",…}.");
  return valore as IDataObject;
}

/** Corpo di «Invia a un numero» dai campi del nodo: i campi vuoti non si mandano. */
export function corpoNumero(get: (nome: string) => unknown): IDataObject {
  const t = (nome: string) => String(get(nome) ?? "").trim();
  const body: IDataObject = { numberId: t("numeroMittente"), channel: t("canale") || "automatico" };
  for (const [campo, chiave] of [["telefono", "phone"], ["chatId", "chatId"], ["testo", "text"], ["template", "templateId"], ["mediaId", "mediaId"], ["templateRiserva", "fallbackTemplateId"]] as const) {
    const v = t(campo);
    if (v) body[chiave] = v;
  }
  const content = contenutoDi(get("contenuto"));
  if (content) body.content = content;
  const variables = daCoppie(get("variabili") as Coppie);
  if (variables) body.variables = variables;
  const fallbackVariables = daCoppie(get("variabiliRiserva") as Coppie);
  if (fallbackVariables) body.fallbackVariables = fallbackVariables;
  if (t("consensoFonte")) body.consent = { source: t("consensoFonte"), date: t("consensoData") || new Date().toISOString(), purpose: t("consensoScopo") || "utilita" };
  if (get("scrittoDaPersona") === true) body.byPerson = true;
  return body;
}

const nomiParametri: Record<string, { displayName: string; description: string }> = {
  id: { displayName: "ID", description: "Identificativo dell'elemento, come lo restituisce un'altra operazione di RisveglIA" },
  azione: { displayName: "Azione", description: "Nome dell'azione, come indicato nella guida dell'operazione" },
};

function proprieta(): INodeProperties[] {
  const risorse: INodePropertyOptions[] = [
    ...gruppi.map((g) => ({ name: g, value: risorsaDi(g) })),
    { name: "Archivio", value: RISORSA_STRUMENTI, description: "Letture dell'archivio (chat, messaggi, contatti, trattative, promemoria, telefonate) e strumenti dell'assistente ammessi dal token" },
  ];
  const props: INodeProperties[] = [
    { displayName: "Risorsa", name: "resource", type: "options", noDataExpression: true, options: risorse, default: risorsaDi("Messaggi") },
  ];
  for (const g of gruppi) {
    const ops = operazioni.filter((o) => o.group === g);
    const primaOperazione: string = ops[0]?.id ?? "";
    props.push({
      displayName: "Operazione",
      name: "operation",
      type: "options",
      noDataExpression: true,
      displayOptions: { show: { resource: [risorsaDi(g)] } },
      options: ops.map((o) => ({ name: o.title, value: o.id, action: o.title, description: `${o.method} ${o.path}` })),
      default: primaOperazione,
    });
  }
  props.push(
    {
      displayName: "Operazione",
      name: "operation",
      type: "options",
      noDataExpression: true,
      displayOptions: { show: { resource: [RISORSA_STRUMENTI] } },
      options: [{ name: "Esegui Strumento", value: OPERAZIONE_STRUMENTO, action: "Esegui uno strumento" }],
      default: OPERAZIONE_STRUMENTO,
    },
    {
      // Nomi in italiano: la regola chiede «Name or ID» e la frase inglese, che qui stonerebbero con il resto del nodo.
      // eslint-disable-next-line n8n-nodes-base/node-param-display-name-wrong-for-dynamic-options
      displayName: "Lettura",
      name: "strumento",
      type: "options",
      typeOptions: { loadOptionsMethod: "strumenti" },
      displayOptions: { show: { operation: [OPERAZIONE_STRUMENTO] } },
      default: "",
      required: true,
      // eslint-disable-next-line n8n-nodes-base/node-param-description-wrong-for-dynamic-options
      description: "Le letture ammesse dal token. Scegli dall'elenco o usa un'espressione.",
    },
    {
      displayName: "Argomenti (JSON)",
      name: "argomenti",
      type: "json",
      displayOptions: { show: { operation: [OPERAZIONE_STRUMENTO] } },
      default: "{}",
      description: "Argomenti della lettura, per esempio {\"query\": \"preventivo\"}",
    },
  );
  const nomi = [...new Set(operazioni.flatMap((o) => parametriDi(o)))];
  for (const nome of nomi) {
    props.push({
      displayName: nomiParametri[nome]?.displayName ?? nome,
      name: `percorso_${nome}`,
      type: "string",
      required: true,
      default: "",
      displayOptions: { show: { operation: operazioni.filter((o) => parametriDi(o).includes(nome)).map((o) => o.id) } },
      description: nomiParametri[nome]?.description ?? "",
    });
  }
  props.push(...campiNumero());
  for (const op of operazioni) {
    if (op.id === OPERAZIONE_NUMERO) continue;
    if (op.id === "invii.crea")
      props.push({ displayName: guidaInviiCrea, name: "guidaInviiCrea", type: "notice", default: "", displayOptions: { show: { operation: [op.id] } } });
    if (op.id === "fonti.carica")
      props.push({ displayName: guidaFontiCarica, name: "guidaFontiCarica", type: "notice", default: "", displayOptions: { show: { operation: [op.id] } } });
    if (conCorpo(op))
      props.push({
        displayName: "Corpo (JSON)",
        name: "corpo",
        type: "json",
        default: JSON.stringify(esempiCorpo[op.id] ?? {}, null, 2),
        displayOptions: { show: { operation: [op.id] } },
        description: "Dati dell'operazione, come nella documentazione dell'API di RisveglIA",
      });
    else
      props.push({
        displayName: "Parametri (JSON)",
        name: "parametri",
        type: "json",
        default: JSON.stringify(esempiQuery[op.id] ?? {}, null, 2),
        displayOptions: { show: { operation: [op.id] } },
        description: "Filtri dell'operazione, come nella documentazione dell'API di RisveglIA",
      });
  }
  props.push({
    displayName: "Chiave di idempotenza",
    name: "chiaveIdempotenza",
    type: "string",
    default: "",
    displayOptions: { show: { operation: operazioni.filter((o) => o.idempotent).map((o) => o.id) } },
    description: "Facoltativa: con la stessa chiave (da 8 a 200 caratteri) un nuovo tentativo restituisce quello già creato invece di farne un doppione, per esempio l'ID dell'elemento che ha fatto partire il flusso",
  });
  props.push({
    displayName: "Campo del file",
    name: "campoFile",
    type: "string",
    default: "data",
    displayOptions: { show: { operation: operazioni.filter((o) => o.binary).map((o) => o.id) } },
    description: "Nome del campo binario in cui mettere il file scaricato (immagine, vocale, video o documento)",
  });
  return props;
}

function json(ctx: IExecuteFunctions, nome: string, i: number): IDataObject {
  const raw = ctx.getNodeParameter(nome, i, "{}") as string | IDataObject;
  if (typeof raw !== "string") return raw;
  if (raw.trim() === "") return {};
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) return parsed as IDataObject;
  } catch {
    // sotto
  }
  throw new NodeOperationError(ctx.getNode(), `Il campo ${nome} deve essere un oggetto JSON.`, { itemIndex: i });
}

export class RisveglIa implements INodeType {
  description: INodeTypeDescription = {
    displayName: "RisveglIA",
    name: "risveglIa",
    icon: "file:risveglia.svg",
    group: ["transform"],
    version: 1,
    subtitle: '={{$parameter["operation"]}}',
    description: "Risposte WhatsApp, contatti e trattative, gruppi e canali, agente AI, media e attivatori di RisveglIA",
    defaults: { name: "RisveglIA" },
    inputs: [NodeConnectionTypes.Main],
    outputs: [NodeConnectionTypes.Main],
    usableAsTool: true,
    credentials: [{ name: CREDENZIALE, required: true }],
    properties: proprieta(),
  };

  methods = {
    loadOptions: {
      /** Letture ammesse dal token, dall'elenco dell'API: cambiano con gli ambiti del token, non con la versione del nodo. */
      async strumenti(this: ILoadOptionsFunctions): Promise<INodePropertyOptions[]> {
        const res = await chiama(this, { method: "GET", path: "/operazioni" });
        const tools = (res.body as { tools?: { name: string; title?: string; description?: string }[] }).tools ?? [];
        return tools.map((t) => ({ name: t.title || t.name, value: t.name, description: t.description }));
      },
      /** Numeri mittenti con i canali collegati adesso. */
      async numeriCanali(this: ILoadOptionsFunctions): Promise<INodePropertyOptions[]> {
        const res = await chiama(this, { method: "GET", path: "/api/v2/invii/numero/canali" });
        const numbers = (res.body as { numbers?: { id: string; label: string; channels: string }[] }).numbers ?? [];
        return numbers.map((n) => ({ name: `${n.label} (${n.channels})`, value: n.id }));
      },
      /** Template approvati del numero scelto: solo questi, gli altri non si possono mandare. */
      async templateNumero(this: ILoadOptionsFunctions): Promise<INodePropertyOptions[]> {
        const numero = String(this.getCurrentNodeParameter("numeroMittente") ?? "");
        const res = await chiama(this, { method: "GET", path: "/api/v2/invii/numero/canali" });
        const numbers = (res.body as { numbers?: { id: string; templates: { id: string; name: string; language: string; category: string; preview: string }[] }[] }).numbers ?? [];
        const templates = numbers.find((n) => n.id === numero)?.templates ?? [];
        return [{ name: "Nessuno", value: "" }, ...templates.map((t) => ({ name: `${t.name} · ${t.language.toUpperCase()} · ${t.category}`, value: t.id, description: t.preview.slice(0, 200) }))];
      },
    },
  };

  async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
    const items = this.getInputData();
    const out: INodeExecutionData[] = [];
    for (let i = 0; i < items.length; i++) {
      try {
        const operation = this.getNodeParameter("operation", i) as string;
        if (operation === OPERAZIONE_STRUMENTO) {
          const nome = this.getNodeParameter("strumento", i) as string;
          const res = await chiama(this, { method: "POST", path: `/strumenti/${encodeURIComponent(nome)}`, body: json(this, "argomenti", i), itemIndex: i });
          out.push({ json: res.body as IDataObject, pairedItem: { item: i } });
          continue;
        }
        const op = operazioni.find((o) => o.id === operation);
        if (!op) throw new NodeOperationError(this.getNode(), `Operazione sconosciuta: ${operation}`, { itemIndex: i });
        let path: string = op.path;
        for (const nome of parametriDi(op)) {
          // Gli allegati compaiono nei messaggi come media:<id>: il prefisso si accetta e si toglie.
          const valore = String(this.getNodeParameter(`percorso_${nome}`, i)).trim().replace(/^(?:media|wa):/i, "");
          if (!/^[A-Za-z0-9-]{1,64}$/.test(valore)) throw new NodeOperationError(this.getNode(), `Valore non valido per ${nomiParametri[nome]?.displayName ?? nome}.`, { itemIndex: i });
          path = path.replace(`{${nome}}`, valore);
        }
        const binario = op.binary;
        const chiave = op.idempotent ? String(this.getNodeParameter("chiaveIdempotenza", i, "")).trim() : "";
        const res = await chiama(this, {
          method: op.method,
          path: `/api${path}`,
          ...(op.id === OPERAZIONE_NUMERO
            ? { body: corpoNumero((nome) => this.getNodeParameter(nome, i, "")) }
            : conCorpo(op)
              ? { body: json(this, "corpo", i) }
              : { qs: json(this, "parametri", i) }),
          binario,
          ...(chiave ? { headers: { "Idempotency-Key": chiave } } : {}),
          itemIndex: i,
        });
        if (binario) {
          const campo = this.getNodeParameter("campoFile", i, "data") as string;
          const tipo = String(res.headers["content-type"] ?? "application/octet-stream");
          const nomeFile = /filename="?([^";]+)"?/.exec(String(res.headers["content-disposition"] ?? ""))?.[1];
          const dati = await this.helpers.prepareBinaryData(Buffer.from(res.body as ArrayBuffer), nomeFile, tipo);
          out.push({ json: { id: path.split("/")[3], fileName: dati.fileName ?? null, mimeType: dati.mimeType, sizeBytes: (res.body as ArrayBuffer).byteLength }, binary: { [campo]: dati }, pairedItem: { item: i } });
          continue;
        }
        const body = res.body;
        if (Array.isArray(body)) out.push(...body.map((b) => ({ json: b as IDataObject, pairedItem: { item: i } })));
        else out.push({ json: (body ?? { ok: true }) as IDataObject, pairedItem: { item: i } });
      } catch (error) {
        if (this.continueOnFail()) {
          out.push({ json: { error: (error as Error).message }, pairedItem: { item: i } });
          continue;
        }
        throw new NodeOperationError(this.getNode(), error as Error, { itemIndex: i });
      }
    }
    return [out];
  }
}
