// src/shared/hooks/useDocumentTitle.ts
import { useEffect } from "react";
import { useMatches } from "react-router-dom";

interface RouteHandle {
  title?: string | ((data: any, params: any) => string | undefined);
}

interface MatchWithHandle {
  id: string;
  data: any;
  params: Record<string, string | undefined>;
  handle?: RouteHandle;
}

const APP_NAME = "Sistema de Gestión"; // Nombre base/sufijo de tu app

export const useDocumentTitle = () => {
  const matches = useMatches() as MatchWithHandle[];

  useEffect(() => {
    // 1. Buscamos el último match que haya definido un handle.title
    const currentMatchWithTitle = matches
      .slice()
      .reverse()
      .find((match) => Boolean(match.handle?.title));

    if (!currentMatchWithTitle) {
      document.title = APP_NAME;
      return;
    }

    const { handle, data, params } = currentMatchWithTitle;
    const titleHandler = handle?.title;

    // 2. Evaluamos si es una función o un string estático
    const resolvedTitle =
      typeof titleHandler === "function"
        ? titleHandler(data, params)
        : titleHandler;

    // 3. Formateamos el título final (ejemplo: "Carlos Pérez | Mi Aplicación")
    document.title = resolvedTitle ? `${resolvedTitle} | ${APP_NAME}` : APP_NAME;
  }, [matches]);
};