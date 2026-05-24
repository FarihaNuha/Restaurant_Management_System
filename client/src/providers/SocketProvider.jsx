import { useEffect, createContext, useContext, useRef } from 'react'
import { io } from 'socket.io-client'
import useAuthStore from '@/store/authStore'

const SocketContext = createContext()

export function useSocket() {
  const context = useContext(SocketContext)
  if (!context) {
    throw new Error('useSocket must be used within a SocketProvider')
  }
  return context
}

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000'

export default function SocketProvider({ children }) {
  const socketRef = useRef(null)
  const { isAuthenticated, user, accessToken } = useAuthStore()

  useEffect(() => {
    if (!isAuthenticated || !user) return

    const socket = io(SOCKET_URL, {
      auth: {
        token: accessToken,
        userId: user._id,
        restaurantId: user.restaurant,
      },
      transports: ['websocket', 'polling'],
    })

    socket.on('connect', () => {
      console.log('Socket connected')
    })

    socket.on('disconnect', (reason) => {
      console.log('Socket disconnected:', reason)
    })

    socket.on('connect_error', (error) => {
      console.error('Socket connection error:', error.message)
    })

    socketRef.current = socket

    return () => {
      socket.disconnect()
      socketRef.current = null
    }
  }, [isAuthenticated, user?._id])

  const emit = (event, data) => {
    socketRef.current?.emit(event, data)
  }

  const on = (event, callback) => {
    socketRef.current?.on(event, callback)
    return () => socketRef.current?.off(event, callback)
  }

  const off = (event) => {
    socketRef.current?.off(event)
  }

  return (
    <SocketContext.Provider value={{ socket: socketRef.current, emit, on, off }}>
      {children}
    </SocketContext.Provider>
  )
}
