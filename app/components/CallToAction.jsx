'use client'
import React from 'react'
import Button from './Button'
import Link from 'next/link'
import { useAuth } from '../context/AuthContext'

const CallToAction = () => {
    const { currentUser } = useAuth()

    if (currentUser) {
        return (
            <div className='mx-auto'>
                <Link href={'/dashboard'}>
                    <Button dark full text="Go to dashboard"></Button>
                </Link>
            </div>
        )
    }
  return (
      <div className='grid grid-cols-2 gap-4 w-fit mx-auto'>
        <Link href={'/dashboard'}>
            <Button text="Sign Up"></Button>
        </Link>
      <Link href={'/dashboard'}>
          <Button text="Login" dark></Button>
      </Link>
    </div>
  )
}

export default CallToAction