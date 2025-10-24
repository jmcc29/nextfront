export function getFrontendUrl(): string {
  const host = process.env.NEXT_PUBLIC_SERVER_FRONTEND_HOST;
  const port = process.env.NEXT_PUBLIC_SERVER_FRONTEND_PORT;

  return `http://${host}:${port}/`;
}

export function getBackendUrl(): string {
  const host = process.env.NEXT_PUBLIC_SERVER_BACKEND_HOST;
  const port = process.env.NEXT_PUBLIC_SERVER_BACKEND_PORT;

  return `http://${host}:${port}`;
}

export function getClientId(): string {
  const clientId = process.env.NEXT_PUBLIC_CLIENT_ID;
  if (!clientId) throw new Error("Falta definir NEXT_PUBLIC_CLIENT_ID");
  return clientId;
}