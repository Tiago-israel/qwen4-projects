// Converte falhas de requisição em mensagens compreensíveis para a interface.
export function describeRequestError(error: unknown): string {
  if (error instanceof TypeError) {
    return "Falha de rede. Verifique sua conexão com a internet."
  }
  if (error instanceof Error) {
    return error.message
  }
  return "Erro desconhecido."
}