import React from 'react'
import { motion } from 'framer-motion'

export default function GradientCard({children, className=''}){
  return (
    <motion.div whileHover={{scale:1.01}} className={`p-4 rounded-xl glass ${className}`}>
      {children}
    </motion.div>
  )
}
