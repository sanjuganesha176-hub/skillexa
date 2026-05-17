import React from 'react'
import { motion } from 'framer-motion'

export default function Button({children, onClick, className=''}){
  return (
    <motion.button whileTap={{scale:0.98}} onClick={onClick} className={`px-4 py-2 rounded-md bg-gradient-to-r from-[#6D28D9] to-[#06B6D4] text-white font-semibold ${className}`}>
      {children}
    </motion.button>
  )
}
