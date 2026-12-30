type ValidationError = { msg?: string; loc?: (string | number)[] }

export async function ensureSessionOk(response: Response, fallback: string): Promise<void> {
  if (response.ok) return

  if (response.status === 401) {
    throw new Error('Sesja wygasła. Zaloguj się ponownie.')
  }

  const detail = (await response.json().catch(() => null))?.detail

  if (typeof detail === 'string') throw new Error(detail)

  if (Array.isArray(detail)) {
    throw new Error(
      detail
        .map((item: ValidationError) =>
          `${item.loc?.join('.') ?? 'Pole'}: ${item.msg ?? 'Nieprawidłowa wartość'}`,
        )
        .join('\n'),
    )
  }

  throw new Error(fallback)
}
