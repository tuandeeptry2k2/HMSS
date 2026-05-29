'use client'

import { useAuth } from '@/hooks/use-auth'
import { FloatingChatButton } from '@/components/chat/floating-chat-button'
import { ChatNotificationToast } from '@/components/chat/chat-notification-toast'

export function ClientLayout() {
  const { isLoading } = useAuth()
  if (isLoading) {
    return null
  }

  return (
    <>
      <FloatingChatButton />
      <ChatNotificationToast />
    </>
  )
}