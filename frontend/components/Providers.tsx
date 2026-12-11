'use client'

import { BookingProvider, useBooking } from '@frontend/contexts/booking-context'
import BookingModal from '@frontend/components/BookingModal'
import { ReactNode } from 'react'

function ModalRenderer() {
  const { isOpen: bookingOpen, close: closeBooking } = useBooking()
  return bookingOpen ? <BookingModal onClose={closeBooking} /> : null
}

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <BookingProvider>
      {children}
      <ModalRenderer />
    </BookingProvider>
  )
}
