import { useEffect as useEff, type ReactNode } from "react";
import {
  Link,
  Navigate,
  Outlet,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { AuthProvider, canAccess, useAuth } from "../lib/auth";
import { BotonTema, TEMA_SCRIPT } from "../lib/tema";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-7xl text-foreground">404</h1>
        <p className="mt-2 text-sm text-muted-foreground">La página que buscas no existe.</p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-xl bg-primary px-6 py-3 text-lg font-bold text-primary-foreground"
          >
            Volver a Caja
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEff(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold text-foreground">Esta página no cargó</h1>
        <button
          onClick={() => {
            router.invalidate();
            reset();
          }}
          className="mt-6 rounded-xl bg-primary px-6 py-3 text-lg font-bold text-primary-foreground"
        >
          Intentar de nuevo
        </button>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Shaks — Pedidos rápidos para tu restaurante" },
      {
        name: "description",
        content:
          "Shaks: mapa de mesas, pedidos para llevar y domicilios, cocina en tiempo real y cuentas divididas por persona.",
      },
      { property: "og:title", content: "Shaks — Pedidos rápidos para tu restaurante" },
      {
        property: "og:description",
        content: "Pedidos por mesa, cocina al día y cuentas divididas. Sin gritos, sin desorden.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Archivo+Black&family=Barlow:wght@400;600;700;800&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        {/* Aplica el modo oscuro guardado antes de pintar, para que no parpadee. */}
        <script dangerouslySetInnerHTML={{ __html: TEMA_SCRIPT }} />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

const PUBLICAS = ["/landing"];

const NAV = [
  { to: "/", icono: "🍽️", texto: "Mesas" },
  { to: "/cocina", icono: "🍳", texto: "Cocina" },
  { to: "/metricas", icono: "📊", texto: "Métricas" },
] as const;

function Header() {
  const { rol, nombre, signOut } = useAuth();
  const nav = NAV.filter((n) => canAccess(n.to, rol));

  return (
    <>
      <header className="sticky top-0 z-20 border-b-4 border-primary bg-card shadow-sm print:hidden">
        <div className="mx-auto flex w-full max-w-[96rem] items-center justify-between gap-3 px-4 py-2.5 sm:px-6 md:py-3 lg:px-8">
          <Link to="/" className="flex shrink-0 items-center gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-primary text-2xl text-primary-foreground md:h-12 md:w-12">
              🍔
            </span>
            <span className="font-display text-2xl tracking-tight text-primary md:text-3xl">
              SHAKS
            </span>
          </Link>

          {/* Menú superior: desde tablet (md) en adelante. */}
          <nav aria-label="Secciones" className="hidden items-center gap-2 md:flex">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                activeOptions={{ exact: true }}
                activeProps={{ className: "bg-primary text-primary-foreground" }}
                inactiveProps={{ className: "bg-secondary text-secondary-foreground" }}
                className="rounded-xl px-4 py-3 text-base font-bold transition-colors lg:text-lg"
              >
                {n.icono} {n.texto}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <span className="hidden flex-col items-end px-2 leading-tight lg:flex">
              <span className="max-w-40 truncate text-sm font-bold text-foreground">{nombre}</span>
              <span className="text-xs font-semibold uppercase text-muted-foreground">
                {rol === "admin" ? "Administrador" : "Personal"}
              </span>
            </span>
            <BotonTema />
            <button
              onClick={() => signOut()}
              className="min-h-12 rounded-xl border-2 border-border px-4 text-base font-bold text-foreground transition-colors hover:bg-secondary lg:text-lg"
            >
              Salir
            </button>
          </div>
        </div>
      </header>

      {/* Barra inferior: solo en celular, al alcance del pulgar. */}
      <nav
        aria-label="Secciones"
        className="fixed inset-x-0 bottom-0 z-20 grid border-t-4 border-primary bg-card pb-[env(safe-area-inset-bottom)] md:hidden print:hidden"
        style={{ gridTemplateColumns: `repeat(${nav.length}, minmax(0, 1fr))` }}
      >
        {nav.map((n) => (
          <Link
            key={n.to}
            to={n.to}
            activeOptions={{ exact: true }}
            activeProps={{ className: "bg-primary/10 text-primary" }}
            inactiveProps={{ className: "text-muted-foreground" }}
            className="flex min-h-16 flex-col items-center justify-center gap-0.5 text-sm font-bold"
          >
            <span className="text-2xl leading-none">{n.icono}</span>
            {n.texto}
          </Link>
        ))}
      </nav>
    </>
  );
}

function FullScreenMessage({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center text-lg text-muted-foreground">{children}</div>
    </div>
  );
}

// Decide qué ve el usuario según su sesión y su rol.
function AuthGate() {
  const { session, rol, loading, signOut } = useAuth();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isLogin = pathname === "/login";

  // Páginas públicas para cualquier visitante, con o sin sesión, sin el encabezado interno.
  if (PUBLICAS.includes(pathname)) {
    return <Outlet />;
  }

  if (loading) {
    return <FullScreenMessage>Cargando…</FullScreenMessage>;
  }

  if (!session) {
    return isLogin ? <Outlet /> : <Navigate to="/login" replace />;
  }

  if (!rol) {
    return (
      <FullScreenMessage>
        <p className="font-bold text-foreground">Su usuario no tiene un rol asignado.</p>
        <p className="mt-2">
          Pida al administrador que le asigne el rol de personal o de administrador.
        </p>
        <button
          onClick={() => signOut()}
          className="mt-6 rounded-xl bg-primary px-6 py-3 text-lg font-bold text-primary-foreground"
        >
          Salir
        </button>
      </FullScreenMessage>
    );
  }

  if (isLogin || !canAccess(pathname, rol)) {
    return <Navigate to="/" replace />;
  }

  return (
    <>
      <Header />
      {/* En celular deja espacio para la barra inferior. */}
      <div className="pb-24 md:pb-0 print:pb-0">
        <Outlet />
      </div>
    </>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <div className="min-h-screen bg-background">
          <AuthGate />
        </div>
      </AuthProvider>
    </QueryClientProvider>
  );
}
