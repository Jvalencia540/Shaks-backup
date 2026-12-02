import { Link, createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent, type ReactNode } from "react";
import { BotonTema } from "@/lib/tema";
import { enviarSolicitud } from "@/lib/solicitudes";

export const Route = createFileRoute("/landing")({
  head: () => ({
    meta: [
      { title: "Shaks — Software para restaurantes de comida rápida" },
      {
        name: "description",
        content:
          "Mesas, cocina y cobro dividido en una sola app para restaurantes de comida rápida. 14 días gratis.",
      },
      { property: "og:title", content: "Shaks — Del pedido a la cocina sin papelitos" },
    ],
  }),
  component: Landing,
});

const PLANES = [
  {
    id: "basico" as const,
    nombre: "Básico",
    precio: "$59.900",
    para: "Para arrancar con un solo turno.",
    incluye: [
      "Plano de mesas, para llevar y domicilio",
      "Pantalla de cocina por rondas",
      "Cobro con cuenta dividida y recibo",
      "Hasta 3 usuarios",
    ],
  },
  {
    id: "pro" as const,
    nombre: "Pro",
    precio: "$99.900",
    para: "Para el restaurante que quiere ver sus números.",
    incluye: [
      "Todo lo del Básico",
      "Usuarios ilimitados",
      "Ventas del día y cuentas cobradas",
      "Recibos con su logo y sus datos",
    ],
  },
];

const PASOS = [
  {
    titulo: "El mesero toca la mesa y manda la ronda",
    texto:
      "Elige productos por categoría, la salsa o el licor de cada uno y un comentario. La ronda llega a cocina con su número de mesa.",
  },
  {
    titulo: "La cocina la ve al instante",
    texto:
      "Cada ronda aparece en orden de llegada. A los 8 minutos se pone amarilla y a los 15 roja, para que nada se quede atrás.",
  },
  {
    titulo: "Se cobra dividido en segundos",
    texto:
      "Cada persona paga lo suyo, por productos o por unidades. Shaks calcula el cambio, imprime el recibo de 80 mm y libera la mesa.",
  },
];

const MAS = [
  ["Para llevar y domicilio", "Con cliente, teléfono y dirección, en pestañas aparte del salón."],
  [
    "Su plano, a su manera",
    "El administrador arrastra, agrega y renumera mesas cuadradas o redondas.",
  ],
  ["Mover y corregir", "Cambie una cuenta de mesa o pase productos a otra sin perder lo pagado."],
  ["Hecho para el afán", "Botones grandes para tablet o celular, y modo oscuro para la noche."],
  [
    "Dos roles",
    "El personal toma pedidos y cobra; el administrador ve las ventas y edita el plano.",
  ],
  ["Opciones del menú", "Salsas, licores, sabores y notas por producto, como los pide el cliente."],
];

const PREGUNTAS = [
  [
    "¿Qué equipos necesito?",
    "Una tablet, un celular o un computador con navegador e internet. Para los recibos, una impresora térmica de 80 mm (opcional).",
  ],
  [
    "¿Qué incluye la implementación?",
    "Una visita para cargar su menú con precios y opciones, dibujar su plano de mesas y enseñarle al equipo. Se paga una sola vez, cuando decide quedarse después de la prueba.",
  ],
  ["¿Hay permanencia?", "No. La suscripción es mensual y puede cancelarla cuando quiera."],
  [
    "¿Funciona sin internet?",
    "No. Mesas, cocina y caja comparten la información en línea, por eso todos ven lo mismo al mismo tiempo.",
  ],
];

function Landing() {
  return (
    <div className="bg-background text-foreground">
      <Nav />
      <Hero />
      <Problema />
      <ComoFunciona />
      <Mas />
      <Precios />
      <Inicio />
      <Formulario />
      <Preguntas />
      <Pie />
    </div>
  );
}

function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary font-display text-lg text-primary-foreground">
        S
      </span>
      <span className="font-display text-2xl tracking-tight text-primary">SHAKS</span>
    </span>
  );
}

function Banda({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`scroll-mt-20 px-4 py-14 sm:px-6 sm:py-20 lg:px-8 ${className}`}>
      <div className="mx-auto w-full max-w-[76rem]">{children}</div>
    </section>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/95 backdrop-blur">
      <nav className="mx-auto flex w-full max-w-[76rem] items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <a href="#inicio" aria-label="Shaks, inicio">
          <Logo />
        </a>
        <div className="hidden items-center gap-6 whitespace-nowrap text-base font-bold lg:flex">
          <a href="#como-funciona" className="hover:text-primary">
            Cómo funciona
          </a>
          <a href="#precios" className="hover:text-primary">
            Precios
          </a>
          <a href="#preguntas" className="hover:text-primary">
            Preguntas
          </a>
        </div>
        <div className="flex items-center gap-2">
          <BotonTema />
          <Link
            to="/login"
            className="hidden min-h-12 items-center whitespace-nowrap rounded-xl border-2 border-border px-4 font-bold hover:bg-secondary sm:flex"
          >
            Ingresar
          </Link>
          <a
            href="#prueba"
            className="flex min-h-12 items-center whitespace-nowrap rounded-xl bg-primary px-4 font-extrabold text-primary-foreground"
          >
            Prueba gratis
          </a>
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section
      id="inicio"
      className="bg-primary px-4 pb-14 pt-10 text-primary-foreground sm:px-6 lg:px-8 lg:pb-20 lg:pt-16"
    >
      <div className="mx-auto grid w-full max-w-[76rem] items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div>
          <h1 className="font-display text-[clamp(2.4rem,6vw,4.25rem)] leading-[1.02] tracking-tight">
            Del pedido a la cocina sin papelitos ni gritos.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed opacity-90 sm:text-xl">
            Shaks organiza las mesas de su restaurante de comida rápida, manda cada ronda a la
            pantalla de cocina y cobra la cuenta dividida en segundos.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#prueba"
              className="flex min-h-14 items-center rounded-2xl bg-gold px-6 text-lg font-extrabold text-gold-foreground shadow-lg"
            >
              Pedir 14 días gratis
            </a>
            <a
              href="#precios"
              className="flex min-h-14 items-center rounded-2xl border-2 border-primary-foreground/60 px-6 text-lg font-bold"
            >
              Ver precios
            </a>
          </div>
          <p className="mt-5 text-base opacity-80">
            Desde $59.900 al mes · sin permanencia · le ayudamos a instalarlo
          </p>
        </div>
        <EscenaServicio />
      </div>
    </section>
  );
}

// Ilustración: el plano de mesas en una tablet, una comanda de cocina y un recibo.
const MESAS: {
  n: number;
  c: number;
  f: number;
  forma: "c" | "r";
  e: "libre" | "ocupada" | "lista";
}[] = [
  { n: 1, c: 0, f: 0, forma: "c", e: "ocupada" },
  { n: 2, c: 0, f: 1, forma: "c", e: "libre" },
  { n: 3, c: 0, f: 2, forma: "c", e: "libre" },
  { n: 4, c: 2, f: 0, forma: "r", e: "lista" },
  { n: 5, c: 2, f: 1, forma: "r", e: "libre" },
  { n: 6, c: 2, f: 2, forma: "r", e: "ocupada" },
  { n: 7, c: 4, f: 0, forma: "c", e: "ocupada" },
  { n: 8, c: 4, f: 1, forma: "c", e: "libre" },
  { n: 9, c: 4, f: 2, forma: "c", e: "ocupada" },
  { n: 10, c: 5, f: 2, forma: "r", e: "libre" },
];

const COLOR_MESA = {
  libre: "border-accent bg-card text-accent",
  ocupada: "border-primary bg-primary text-primary-foreground",
  lista: "border-gold bg-gold text-gold-foreground",
};

function EscenaServicio() {
  return (
    <div className="relative mx-auto w-full max-w-[36rem] pb-44 sm:pb-16" aria-hidden="true">
      <div className="rounded-[1.75rem] border-[10px] border-[#1d1713] bg-card text-card-foreground shadow-2xl">
        <div className="flex gap-1 border-b border-border px-3 pt-3 text-xs font-bold sm:text-sm">
          <span className="rounded-t-lg bg-background px-3 py-2 text-primary">Salón · 4</span>
          <span className="rounded-t-lg px-3 py-2 text-muted-foreground">Para llevar · 2</span>
          <span className="hidden rounded-t-lg px-3 py-2 text-muted-foreground sm:block">
            Domicilio · 1
          </span>
        </div>
        <div className="relative m-3 aspect-[6/3.4] rounded-xl bg-background">
          {MESAS.map((m) => (
            <span
              key={m.n}
              className={`absolute grid aspect-square w-[11%] place-items-center border-[3px] font-display text-sm sm:text-lg ${
                m.forma === "r" ? "rounded-full" : "rounded-lg"
              } ${COLOR_MESA[m.e]} ${m.n === 7 ? "ring-4 ring-gold ring-offset-2 ring-offset-background" : ""}`}
              style={{ left: `${4 + m.c * 16}%`, top: `${9 + m.f * 31}%` }}
            >
              {m.n}
            </span>
          ))}
        </div>
      </div>

      {/* Comanda de cocina */}
      <div className="absolute bottom-0 right-0 w-[78%] rotate-[2deg] sm:-bottom-2 sm:w-[58%] rounded-xl border-[3px] border-primary bg-card p-3 text-card-foreground shadow-xl sm:-right-4 sm:p-4">
        <div className="flex items-start justify-between gap-2">
          <p className="font-display text-base leading-tight sm:text-lg">Mesa 7 · Ronda 2</p>
          <span className="shrink-0 rounded-md bg-gold px-2 py-0.5 text-sm font-extrabold text-gold-foreground">
            9 min
          </span>
        </div>
        <ul className="mt-2 space-y-1 text-sm font-semibold">
          <li>
            2× Alitas x 7 unidades <span className="block text-xs text-primary">Salsa: BBQ</span>
          </li>
          <li>
            1× Cerveza Envenenada{" "}
            <span className="block text-xs text-primary">Tequila · Maracuyá</span>
          </li>
          <li>
            1× Salchipapa Especial{" "}
            <span className="block text-xs text-muted-foreground">Sin cebolla</span>
          </li>
        </ul>
        <span className="mt-3 block rounded-lg bg-accent py-2 text-center text-sm font-extrabold text-accent-foreground">
          Listo
        </span>
      </div>

      {/* Recibo */}
      <div className="absolute -bottom-6 left-2 hidden w-[40%] min-w-[11rem] -rotate-[3deg] bg-white sm:block p-3 font-mono text-[11px] leading-snug text-black shadow-xl sm:-left-4 sm:text-xs">
        <p className="text-center font-bold tracking-widest">SHAKS</p>
        <p className="mt-1 border-t border-dashed border-black/40 pt-1">Mesa 1 · Persona 2</p>
        <p className="flex justify-between">
          <span>1× Arepa Paisa</span>
          <span>15.000</span>
        </p>
        <p className="flex justify-between">
          <span>1× Limonada Cherry</span>
          <span>8.500</span>
        </p>
        <p className="mt-1 flex justify-between border-t border-dashed border-black/40 pt-1 font-bold">
          <span>Total</span>
          <span>$23.500</span>
        </p>
        <p className="flex justify-between">
          <span>Efectivo</span>
          <span>$30.000</span>
        </p>
        <p className="flex justify-between">
          <span>Cambio</span>
          <span>$6.500</span>
        </p>
      </div>
    </div>
  );
}

function Problema() {
  const dolores = [
    [
      "La comanda se pierde",
      "El pedido se canta o se anota en un papel que se moja, se cae o nadie entiende.",
    ],
    ["La cocina adivina el orden", "Nadie sabe qué mesa pidió primero ni cuánto lleva esperando."],
    ["La cuenta dividida no cuadra", "Cinco amigos, una calculadora y al cierre la caja no da."],
  ];
  return (
    <Banda>
      <h2 className="max-w-3xl font-display text-[clamp(1.8rem,4vw,2.75rem)] leading-tight tracking-tight">
        En hora pico, el desorden cuesta plata.
      </h2>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {dolores.map(([t, d]) => (
          <div key={t} className="rounded-2xl border-2 border-border bg-card p-6">
            <p className="text-xl font-extrabold text-primary">{t}</p>
            <p className="mt-2 text-lg text-muted-foreground">{d}</p>
          </div>
        ))}
      </div>
    </Banda>
  );
}

function ComoFunciona() {
  return (
    <Banda id="como-funciona" className="bg-accent text-accent-foreground">
      <h2 className="max-w-3xl font-display text-[clamp(1.8rem,4vw,2.75rem)] leading-tight tracking-tight">
        Así trabaja un turno con Shaks
      </h2>
      <ol className="mt-10 grid gap-8 md:grid-cols-3">
        {PASOS.map((p, i) => (
          <li key={p.titulo} className="flex gap-4 md:flex-col">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gold font-display text-2xl text-gold-foreground">
              {i + 1}
            </span>
            <div>
              <h3 className="text-xl font-extrabold">{p.titulo}</h3>
              <p className="mt-2 text-lg opacity-90">{p.texto}</p>
            </div>
          </li>
        ))}
      </ol>
    </Banda>
  );
}

function Mas() {
  return (
    <Banda>
      <h2 className="max-w-3xl font-display text-[clamp(1.8rem,4vw,2.75rem)] leading-tight tracking-tight">
        Pensado por y para un restaurante de comida rápida
      </h2>
      <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
        Shaks nació en un restaurante real, con un menú de 105 productos y su hora pico.
      </p>
      <div className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
        {MAS.map(([t, d]) => (
          <div key={t} className="border-t-4 border-gold pt-4">
            <p className="text-lg font-extrabold">{t}</p>
            <p className="mt-1 text-base text-muted-foreground">{d}</p>
          </div>
        ))}
      </div>
    </Banda>
  );
}

function Precios() {
  return (
    <Banda id="precios" className="bg-secondary">
      <h2 className="font-display text-[clamp(1.8rem,4vw,2.75rem)] leading-tight tracking-tight">
        Precios claros, por restaurante
      </h2>
      <p className="mt-3 text-lg text-muted-foreground">
        Pesos colombianos al mes. 14 días gratis y sin permanencia.
      </p>
      <div className="mt-8 grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.9fr)]">
        {PLANES.map((p) => (
          <div
            key={p.id}
            className={`flex flex-col rounded-3xl border-4 bg-card p-6 sm:p-8 ${p.id === "pro" ? "border-primary" : "border-border"}`}
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-display text-2xl">{p.nombre}</h3>
              {p.id === "pro" && (
                <span className="rounded-full bg-primary px-3 py-1 text-sm font-extrabold text-primary-foreground">
                  Recomendado
                </span>
              )}
            </div>
            <p className="mt-1 text-base text-muted-foreground">{p.para}</p>
            <p className="mt-5 whitespace-nowrap font-display text-5xl text-primary">
              {p.precio}
              <span className="ml-1 font-sans text-lg font-bold text-muted-foreground">/mes</span>
            </p>
            <ul className="mt-6 flex-1 space-y-3 text-lg">
              {p.incluye.map((i) => (
                <li key={i} className="flex gap-3">
                  <span className="mt-2 h-3 w-3 shrink-0 rounded-sm bg-accent" />
                  {i}
                </li>
              ))}
            </ul>
            <a
              href="#prueba"
              className={`mt-8 flex min-h-14 items-center justify-center rounded-2xl text-lg font-extrabold ${
                p.id === "pro"
                  ? "bg-primary text-primary-foreground"
                  : "border-2 border-primary text-primary"
              }`}
            >
              Probar {p.nombre} gratis
            </a>
          </div>
        ))}
        <div className="flex flex-col justify-between rounded-3xl bg-accent p-6 text-accent-foreground sm:p-8">
          <div>
            <h3 className="font-display text-2xl">Implementación</h3>
            <p className="mt-5 whitespace-nowrap font-display text-4xl">$250.000</p>
            <p className="mt-1 text-lg font-bold opacity-90">una sola vez</p>
            <p className="mt-5 text-lg opacity-90">
              Cargamos su menú con precios y opciones, dibujamos su plano de mesas y le enseñamos al
              equipo. Solo se paga si decide quedarse después de la prueba.
            </p>
          </div>
        </div>
      </div>
    </Banda>
  );
}

function Inicio() {
  const pasos = [
    ["Pide la prueba", "Deje sus datos abajo y le escribimos por WhatsApp."],
    ["Lo instalamos juntos", "En una visita de cerca de una hora cargamos su menú y su plano."],
    ["14 días gratis", "Su equipo lo usa en turnos reales, sin pagar nada."],
    ["Decide", "Si le sirve, paga la implementación y la mensualidad. Si no, no paga."],
  ];
  return (
    <Banda>
      <h2 className="font-display text-[clamp(1.8rem,4vw,2.75rem)] leading-tight tracking-tight">
        Empezar es sencillo
      </h2>
      <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {pasos.map(([t, d], i) => (
          <li key={t} className="rounded-2xl border-2 border-border bg-card p-5">
            <p className="font-display text-3xl text-gold">{i + 1}</p>
            <p className="mt-2 text-lg font-extrabold">{t}</p>
            <p className="mt-1 text-base text-muted-foreground">{d}</p>
          </li>
        ))}
      </ol>
    </Banda>
  );
}

type Estado = "listo" | "enviando" | "enviado" | "error";

function Formulario() {
  const [f, setF] = useState({
    nombre: "",
    restaurante: "",
    telefono: "",
    ciudad: "",
    mesas: "",
    plan: "pro" as "basico" | "pro",
    mensaje: "",
    acepta: false,
  });
  const [estado, setEstado] = useState<Estado>("listo");
  const [error, setError] = useState<string | null>(null);
  const cambiar = (k: keyof typeof f) => (e: { target: { value: string } }) =>
    setF((v) => ({ ...v, [k]: e.target.value }));

  const enviar = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    const telefono = f.telefono.trim();
    if (!/^[0-9 +()-]{7,20}$/.test(telefono)) {
      setError("Revise el teléfono: solo números, de 7 a 20 dígitos.");
      return;
    }
    if (!f.acepta) {
      setError("Necesitamos su autorización para usar sus datos y contactarle.");
      return;
    }
    setEstado("enviando");
    try {
      await enviarSolicitud({
        nombre: f.nombre.trim(),
        restaurante: f.restaurante.trim(),
        telefono,
        ciudad: f.ciudad.trim(),
        mesas: f.mesas ? Number(f.mesas) : null,
        plan: f.plan,
        mensaje: f.mensaje.trim() || null,
        acepta_datos: true,
      });
      setEstado("enviado");
    } catch {
      setEstado("error");
      setError("No pudimos guardar su solicitud. Intente de nuevo en un momento.");
    }
  };

  const campo =
    "h-14 w-full rounded-xl border-2 border-input bg-background px-4 text-lg outline-none focus:border-primary";

  return (
    <Banda id="prueba" className="bg-primary text-primary-foreground">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)]">
        <div>
          <h2 className="font-display text-[clamp(1.8rem,4vw,2.75rem)] leading-tight tracking-tight">
            Pida 14 días gratis
          </h2>
          <p className="mt-4 text-lg opacity-90">
            Le escribimos por WhatsApp para agendar la instalación. No pedimos tarjeta.
          </p>
          <ul className="mt-6 space-y-2 text-lg font-bold">
            <li>Instalación acompañada</li>
            <li>Sin permanencia</li>
            <li>Para tablet, celular o computador</li>
          </ul>
        </div>

        <div className="rounded-3xl bg-card p-6 text-card-foreground shadow-xl sm:p-8">
          {estado === "enviado" ? (
            <div role="status" className="py-6 text-center">
              <p className="font-display text-3xl text-accent">¡Solicitud recibida!</p>
              <p className="mt-3 text-lg text-muted-foreground">
                Gracias, {f.nombre.trim().split(" ")[0]}. Le escribiremos al {f.telefono.trim()}{" "}
                para agendar la instalación de {f.restaurante.trim()}.
              </p>
            </div>
          ) : (
            <form onSubmit={enviar} className="grid gap-4 sm:grid-cols-2">
              <Campo etiqueta="Su nombre" id="s-nombre">
                <input
                  id="s-nombre"
                  required
                  minLength={2}
                  maxLength={80}
                  autoComplete="name"
                  value={f.nombre}
                  onChange={cambiar("nombre")}
                  className={campo}
                />
              </Campo>
              <Campo etiqueta="Restaurante" id="s-restaurante">
                <input
                  id="s-restaurante"
                  required
                  minLength={2}
                  maxLength={80}
                  autoComplete="organization"
                  value={f.restaurante}
                  onChange={cambiar("restaurante")}
                  className={campo}
                />
              </Campo>
              <Campo etiqueta="WhatsApp" id="s-telefono">
                <input
                  id="s-telefono"
                  required
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="300 123 4567"
                  value={f.telefono}
                  onChange={cambiar("telefono")}
                  className={campo}
                />
              </Campo>
              <Campo etiqueta="Ciudad" id="s-ciudad">
                <input
                  id="s-ciudad"
                  required
                  minLength={2}
                  maxLength={60}
                  autoComplete="address-level2"
                  value={f.ciudad}
                  onChange={cambiar("ciudad")}
                  className={campo}
                />
              </Campo>
              <Campo etiqueta="Número de mesas (opcional)" id="s-mesas">
                <input
                  id="s-mesas"
                  type="number"
                  min={1}
                  max={200}
                  inputMode="numeric"
                  value={f.mesas}
                  onChange={cambiar("mesas")}
                  className={campo}
                />
              </Campo>
              <Campo etiqueta="Plan que le interesa" id="s-plan">
                <select id="s-plan" value={f.plan} onChange={cambiar("plan")} className={campo}>
                  <option value="pro">Pro · $99.900/mes</option>
                  <option value="basico">Básico · $59.900/mes</option>
                </select>
              </Campo>
              <div className="sm:col-span-2">
                <Campo etiqueta="¿Algo que debamos saber? (opcional)" id="s-mensaje">
                  <textarea
                    id="s-mensaje"
                    maxLength={500}
                    rows={3}
                    value={f.mensaje}
                    onChange={cambiar("mensaje")}
                    className={`${campo} h-auto py-3`}
                  />
                </Campo>
              </div>
              <label className="flex items-start gap-3 text-base sm:col-span-2">
                <input
                  type="checkbox"
                  checked={f.acepta}
                  onChange={(e) => setF((v) => ({ ...v, acepta: e.target.checked }))}
                  className="mt-1 h-6 w-6 shrink-0 accent-[var(--primary)]"
                />
                <span>
                  Autorizo a Shaks a usar estos datos solo para contactarme sobre la prueba, según
                  la Ley 1581 de 2012.
                </span>
              </label>
              {error && (
                <p
                  role="alert"
                  className="rounded-xl bg-destructive px-4 py-3 font-bold text-destructive-foreground sm:col-span-2"
                >
                  {error}
                </p>
              )}
              <button
                type="submit"
                disabled={estado === "enviando"}
                className="min-h-16 rounded-2xl bg-primary text-xl font-extrabold text-primary-foreground shadow-lg transition-transform enabled:active:scale-95 disabled:opacity-60 sm:col-span-2"
              >
                {estado === "enviando" ? "Enviando…" : "Quiero mis 14 días gratis"}
              </button>
            </form>
          )}
        </div>
      </div>
    </Banda>
  );
}

function Campo({ etiqueta, id, children }: { etiqueta: string; id: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-base font-bold">
        {etiqueta}
      </label>
      {children}
    </div>
  );
}

function Preguntas() {
  return (
    <Banda id="preguntas">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)]">
        <h2 className="font-display text-[clamp(1.8rem,4vw,2.75rem)] leading-tight tracking-tight">
          Preguntas frecuentes
        </h2>
        <div className="divide-y-2 divide-border border-y-2 border-border">
          {PREGUNTAS.map(([p, r]) => (
            <details key={p} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-extrabold">
                {p}
                <span className="text-2xl text-primary transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-2 text-lg text-muted-foreground">{r}</p>
            </details>
          ))}
        </div>
      </div>
    </Banda>
  );
}

function Pie() {
  return (
    <footer className="border-t-4 border-primary bg-card px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-[76rem] flex-wrap items-center justify-between gap-6">
        <div>
          <Logo />
          <p className="mt-2 text-base text-muted-foreground">
            Software para restaurantes de comida rápida · Pereira y Dosquebradas
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href="#prueba"
            className="flex min-h-12 items-center rounded-xl bg-primary px-5 font-extrabold text-primary-foreground"
          >
            Pedir prueba gratis
          </a>
          <Link
            to="/login"
            className="flex min-h-12 items-center rounded-xl border-2 border-border px-5 font-bold"
          >
            Ingresar a Shaks
          </Link>
        </div>
      </div>
    </footer>
  );
}
