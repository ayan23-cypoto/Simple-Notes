import React from 'react'
import { fugazOne, shareTech } from './Fonts'

const Button = (props) => {
    const { text, dark, full, clickHandler } = props
  return (
    <button onClick={clickHandler} className={`rounded-full duration-200 overflow-hidden hover:opacity-60 border-2 border-solid border-indigo-600 ${dark ? ' text-white bg-indigo-600' : '  text-indigo-600'} ${full ? ' grid place-items-center w-full' : ' ' }`}>
        <p className={`px-6 sm:px-10 whitespace-nowrap py-2 sm:py-3 ${shareTech.className}`}>
            {text}
        </p>
    </button>
  )
}

export default Button