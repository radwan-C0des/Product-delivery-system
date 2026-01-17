"use client"
import { ShoppingBasket } from 'lucide-react'
import { motion } from 'motion/react'
import React from 'react'

function Welcome() {
  return (
    <div className='flex flex-col justify-center items-center min-h-screen text-center p-6'>
      <motion.div
      initial={{
        opacity:0,
        y:-20
      }}
      animate={{
        opacity:1,
        y:0
      }}
      transition={{
        duration:2
      }}
      className='flex items-center gap-3'
      >
        <ShoppingBasket className='w-10 h-10 text-blue-400' />
        <h1 className='text-4xl md:text-5xl font-extrabold text-blue-500'>DoorStep</h1>
      </motion.div>
      </div>
  )
}

export default Welcome