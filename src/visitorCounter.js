const counterKey = 'vo-co-truyen-ute-website-visits-2026-9a7c3e'
const sessionKey = 'vo-co-truyen-ute-visit-counted'
const counterBase = 'https://countapi.mileshilliard.com/api/v1'

let counterRequest

export function getVisitorCount() {
  if (counterRequest) return counterRequest

  let countedThisSession = false
  try {
    countedThisSession = sessionStorage.getItem(sessionKey) === '1'
  } catch {
    // The counter still works if the browser blocks session storage.
  }

  const action = countedThisSession ? 'get' : 'hit'
  counterRequest = fetch(`${counterBase}/${action}/${counterKey}`, { cache: 'no-store' })
    .then((response) => {
      if (!response.ok) throw new Error('Không tải được lượt truy cập')
      return response.json()
    })
    .then(({ value }) => {
      const count = Number(value)
      if (!Number.isSafeInteger(count) || count < 0) throw new Error('Số lượt truy cập không hợp lệ')

      if (!countedThisSession) {
        try {
          sessionStorage.setItem(sessionKey, '1')
        } catch {
          // The count has already been recorded by the service.
        }
      }
      return count
    })
    .catch((error) => {
      counterRequest = undefined
      throw error
    })

  return counterRequest
}
