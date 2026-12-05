export type SlamLang = "en" | "es";

export type SlamCopy = {
  id: string;
  title: string;
  body: string;
  resetLabel: string;
};

type SlamCtx = {
  missed: number;
  closeRate: number;
  ticket: number;
  people: number;
  hoursWk: number;
  workers: number;
  jobHours: number;
  pay: number;
  materials: number;
  margin: number;
  leadsDay: number;
  loseRate: number;
  replyTicket: number;
};

const RESETS: Record<string, Partial<SlamCtx>> = {
  empty: {
    missed: 8,
    closeRate: 35,
    ticket: 450,
    people: 4,
    hoursWk: 12,
    workers: 2,
    jobHours: 4,
    pay: 35,
    materials: 150,
    margin: 20,
    leadsDay: 6,
    loseRate: 25,
    replyTicket: 450,
  },
  missed_calls: { missed: 8 },
  close_rate: { closeRate: 35 },
  ticket: { ticket: 450 },
  leads_day: { leadsDay: 6 },
  lose_rate: { loseRate: 25 },
  people: { people: 4 },
  hours_wk: { hoursWk: 12 },
  workers: { workers: 2 },
  job_hours: { jobHours: 4 },
  pay: { pay: 35 },
  materials: { materials: 150 },
  margin: { margin: 20 },
  combo: {
    missed: 8,
    closeRate: 35,
    ticket: 450,
    people: 4,
    hoursWk: 12,
    workers: 2,
    jobHours: 4,
    pay: 35,
    materials: 150,
    margin: 20,
    leadsDay: 6,
    loseRate: 25,
    replyTicket: 450,
  },
};

export function resetForSlam(id: string): Partial<SlamCtx> {
  return RESETS[id] ?? RESETS.combo;
}

function copy(
  en: boolean,
  id: string,
  titleEn: string,
  titleEs: string,
  bodyEn: string,
  bodyEs: string,
): SlamCopy {
  return {
    id,
    title: en ? titleEn : titleEs,
    body: en ? bodyEn : bodyEs,
    resetLabel: en ? "Use real numbers" : "Usar números reales",
  };
}

/** Empty box left sitting for the debounce window. */
export function emptyFieldSlam(lang: SlamLang): SlamCopy {
  return copy(
    lang === "en",
    "empty",
    "Still there?",
    "¿Sigue ahí?",
    "That was three Mississippis. An empty box doesn't run a shop. Punch in a real number, or we'll drop in a baseline so you can keep going.",
    "Fueron tres Mississippis. Una casilla vacía no corre un taller. Ponga un número real, o le ponemos una base para que pueda seguir.",
  );
}

/** First matching slam wins. Combo checked first when multiple absurd fields. */
export function detectToolsSlam(ctx: SlamCtx, lang: SlamLang): SlamCopy | null {
  const en = lang === "en";
  // No === 0 traps: clearing a field while typing becomes 0 and must not slam.
  const absurdFlags = [
    ctx.missed > 80,
    ctx.closeRate > 95,
    ctx.ticket > 50000 || (ctx.ticket > 0 && ctx.ticket < 20),
    ctx.leadsDay > 100,
    ctx.loseRate > 90,
    ctx.people > 80,
    ctx.hoursWk > 40,
    ctx.workers > 20,
    ctx.jobHours > 40,
    ctx.pay > 200 || (ctx.pay > 0 && ctx.pay < 8),
    ctx.materials > 100000,
    ctx.margin > 55,
    ctx.replyTicket > 50000 || (ctx.replyTicket > 0 && ctx.replyTicket < 20),
  ];
  const absurdCount = absurdFlags.filter(Boolean).length;

  if (absurdCount >= 2) {
    return copy(
      en,
      "combo",
      "Ok buddy.",
      "Ok buddy.",
      "You're playing with the toys. Fair. Now either put real shop numbers in, or book a call and we'll map the real leak in 15 minutes.",
      "Está jugando con los juguetes. Está bien. Ahora ponga números reales del taller, o agende y en 15 minutos mapeamos la fuga de verdad.",
    );
  }

  if (ctx.missed > 80) {
    return copy(
      en,
      "missed_calls",
      "Really?",
      "¿En serio?",
      'Nobody is missing 200 calls a week and still "seeing how the calculator works." That\'s not a shop. That\'s a call center on fire. Put a real number in, or stop playing and go get paid.',
      'Nadie pierde 200 llamadas a la semana y sigue "probando la calculadora." Eso no es un taller. Es un incendio. Ponga un número real, o deje de jugar y vaya a trabajar.',
    );
  }
  if (ctx.closeRate > 95) {
    return copy(
      en,
      "close_rate",
      "That's not how closing works.",
      "Así no se cierra.",
      "400% close rate? Cute. In the real world you close some and lose some. Enter what you actually close, then look at what the misses are costing you.",
      "¿400% de cierre? Chido. En la vida real cierra unos y pierde otros. Ponga lo que sí cierra, y mire cuánto le cuestan los que se le van.",
    );
  }
  if (ctx.ticket > 50000 || (ctx.ticket > 0 && ctx.ticket < 20)) {
    return copy(
      en,
      "ticket",
      "That's not a ticket.",
      "Eso no es un ticket.",
      "Nine million dollar average job? You're not pricing HVAC. You're writing fiction. Use what a normal job actually bills, then face the leak.",
      "No está cotizando. Está inventando. Use lo que cobra un trabajo normal, y enfrente la fuga.",
    );
  }
  if (ctx.leadsDay > 100) {
    return copy(
      en,
      "leads_day",
      "You're not Google.",
      "Usted no es Google.",
      "500 leads a day and you're still on this page? Either the number's fake or you're drowning. Pick one. Real volume, real loss.",
      "¿500 pedidos al día y sigue aquí? O el número es falso o se está ahogando. Elija. Volumen real, pérdida real.",
    );
  }
  if (ctx.loseRate > 90) {
    return copy(
      en,
      "lose_rate",
      "Everyone walks?",
      "¿Se van todos?",
      "Losing almost every lead to slow reply isn't a calculator input. It's an emergency. Put a real leak rate, then look at what that silence costs.",
      "Perder casi todos los pedidos por responder tarde no es un dato. Es una emergencia. Ponga una fuga real, y mire cuánto cuesta ese silencio.",
    );
  }
  if (ctx.people > 80) {
    return copy(
      en,
      "people",
      "That's a corporation.",
      "Eso es una corporación.",
      "If you've got 500 people, you don't need a free calculator. You need an ops team. For a real shop, put the crew you actually have.",
      "Si tiene 500 personas, no necesita una calculadora gratis. Necesita operaciones. Para un taller de verdad, ponga la cuadrilla que sí tiene.",
    );
  }
  if (ctx.hoursWk > 40) {
    return copy(
      en,
      "hours_wk",
      "Nobody has an 80-hour admin week.",
      "Nadie tiene 80 horas de papeleo.",
      "If every person is buried in paperwork that deep, the shop isn't running. Cap it at a hard week, then look at the hours you're lighting on fire.",
      "Si cada persona está así de enterrada en papeleo, el taller no está corriendo. Tope en una semana dura, y mire las horas que está quemando.",
    );
  }
  if (ctx.workers > 20) {
    return copy(
      en,
      "workers",
      "How many trucks is that?",
      "¿Cuántas camionetas son esas?",
      "Fifty people on one job isn't a quote. It's a parade. Use the crew that actually shows up, then price so you keep money.",
      "Cincuenta personas en un trabajo no es una cotización. Es un desfile. Use la cuadrilla que sí llega, y cobre para quedarse con dinero.",
    );
  }
  if (ctx.jobHours > 40) {
    return copy(
      en,
      "job_hours",
      "That's a bloated ticket.",
      "Eso es un ticket inflado.",
      "If the job takes 999 hours, you're not pricing a service call. You're pricing a remodel you haven't scoped. Put real hours. Margin only works on truth.",
      "Si el trabajo son 999 horas, no está cotizando una visita. Está cotizando una remodelación sin alcance. Ponga horas reales. El margen solo funciona con verdad.",
    );
  }
  if (ctx.pay > 200 || (ctx.pay > 0 && ctx.pay < 8)) {
    return copy(
      en,
      "pay",
      "Doctor money or under-the-table?",
      "¿Dinero de doctor o por debajo de la mesa?",
      "Nine hundred an hour loaded? Or five? Neither is how you stay in business. Put what you actually carry per tech-hour.",
      "¿Novecientos la hora cargados? ¿O cinco? Ninguno sostiene un negocio. Ponga lo que sí carga por hora de técnico.",
    );
  }
  if (ctx.materials > 100000) {
    return copy(
      en,
      "materials",
      "Materials or a house?",
      "¿Materiales o una casa?",
      "That materials line looks like a mortgage. For this tool, use what goes on a normal job, not your cousin's whole build.",
      "Esa línea de materiales parece una hipoteca. Aquí use lo de un trabajo normal, no la obra entera de su primo.",
    );
  }
  if (ctx.margin > 55) {
    return copy(
      en,
      "margin",
      "Margin isn't a lottery ticket.",
      "El margen no es lotería.",
      "99% margin is a fantasy. Pick a target you can defend on a real invoice, then see the price you should be saying out loud.",
      "99% de margen es fantasía. Elija un objetivo que pueda defender en una factura real, y vea el precio que debería decir en voz alta.",
    );
  }
  if (ctx.replyTicket > 50000 || (ctx.replyTicket > 0 && ctx.replyTicket < 20)) {
    return copy(
      en,
      "ticket",
      "That's not a ticket.",
      "Eso no es un ticket.",
      "Nine million dollar average job? You're not pricing HVAC. You're writing fiction. Use what a normal job actually bills, then face the leak.",
      "No está cotizando. Está inventando. Use lo que cobra un trabajo normal, y enfrente la fuga.",
    );
  }

  return null;
}

const SESSION_KEY = "cd-tools-slam-fired";

export function slamAlreadyFired(id: string): boolean {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return false;
    const set = new Set(JSON.parse(raw) as string[]);
    return set.has(id);
  } catch {
    return false;
  }
}

export function markSlamFired(id: string) {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    const set = new Set(raw ? (JSON.parse(raw) as string[]) : []);
    set.add(id);
    sessionStorage.setItem(SESSION_KEY, JSON.stringify([...set]));
  } catch {
    // ignore
  }
}
