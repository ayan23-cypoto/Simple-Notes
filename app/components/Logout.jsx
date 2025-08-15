'use client'
import React from 'react'
import Button from './Button'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '../context/AuthContext'

const Logout = () => {
    const pathname = usePathname()

    const { logout, currentUser } = useAuth()
    if (!currentUser) {
        return null
    }
    if (!(pathname === '/dashboard')) {
        return <Link href={'/dashboard'}>
            <Button text="Go to dashboard"/>
        </Link>
    }
  return (
    <Button text='Logout' clickHandler={logout} />
  )
}

export default Logout