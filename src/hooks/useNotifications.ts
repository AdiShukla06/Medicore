import { useState, useEffect } from 'react'

export function useNotifications() {
  const [permission, setPermission] = useState<NotificationPermission>('default')

  useEffect(() => {
    if ('Notification' in window) {
      setPermission(Notification.permission)
    }
  }, [])

  const requestPermission = async () => {
    if (!('Notification' in window)) return 'denied' as NotificationPermission
    const result = await Notification.requestPermission()
    setPermission(result)
    return result
  }

  const showNotification = async (title: string, body: string) => {
    let perm = permission
    if (perm === 'default') {
      perm = await requestPermission()
    }
    if (perm !== 'granted') return

    if ('serviceWorker' in navigator) {
      const reg = await navigator.serviceWorker.ready
      await reg.showNotification(title, {
        body,
        icon: '/favicon.svg',
        badge: '/favicon.svg',
      } as NotificationOptions)
    } else {
      new Notification(title, { body, icon: '/favicon.svg' })
    }
  }

  return { permission, requestPermission, showNotification }
}
