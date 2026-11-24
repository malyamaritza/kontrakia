let serverOffsetMs = 0

export function setServerTimestamp(serverIsoString: string) {
  const serverTime = Date.parse(serverIsoString)
  if (!isNaN(serverTime)) {
    serverOffsetMs = serverTime - Date.now()
  }
}

export function getServerNow(): Date {
  return new Date(Date.now() + serverOffsetMs)
}

export function getServerOffsetMs(): number {
  return serverOffsetMs
}
