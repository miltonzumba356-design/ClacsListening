"use client"

import { motion } from "framer-motion"
import { useEffect, useRef, useState } from "react"

const squareData = [
  { id: 1, src: "/cne-images/cne-01.png", alt: "Sessao plenaria CNE" },
  { id: 2, src: "/cne-images/cne-02.png", alt: "Reuniao CNE com bandeira de Angola" },
  { id: 3, src: "/cne-images/cne-03.png", alt: "Apresentacao do material eleitoral" },
  { id: 4, src: "/cne-images/cne-04.png", alt: "Delegados eleitorais" },
  { id: 5, src: "/cne-images/cne-05.png", alt: "Visita de campo com observadores" },
  { id: 6, src: "/cne-images/cne-06.png", alt: "Encontro institucional CNE" },
  { id: 7, src: "/cne-images/cne-07.png", alt: "Plenario CNE Angola" },
  { id: 8, src: "/cne-images/cne-08.png", alt: "Cerimonia institucional" },
  { id: 9, src: "/cne-images/cne-09.png", alt: "Presidente CNE em reuniao" },
  { id: 10, src: "/cne-images/cne-10.png", alt: "Sala de reunioes CNE" },
  { id: 11, src: "/cne-images/cne-11.png", alt: "Conferencia internacional eleitoral" },
  { id: 12, src: "/cne-images/cne-12.png", alt: "Edificio sede da CNE" },
  { id: 13, src: "/cne-images/cne-13.png", alt: "Edificio Margaret Anstee CNE" },
  { id: 14, src: "/cne-images/cne-14.png", alt: "Eleitor em mesa de voto" },
  { id: 15, src: "/cne-images/cne-15.png", alt: "Instalacoes CNE Angola" },
  { id: 16, src: "/cne-images/cne-16.png", alt: "Actividade institucional da CNE" },
]

const shuffle = (array: typeof squareData) => {
  const arr = [...array]
  let currentIndex = arr.length

  while (currentIndex !== 0) {
    const randomIndex = Math.floor(Math.random() * currentIndex)
    currentIndex--
    ;[arr[currentIndex], arr[randomIndex]] = [arr[randomIndex], arr[currentIndex]]
  }

  return arr
}

const generateSquares = () => {
  return shuffle(squareData).map((sq) => (
    <motion.div
      key={sq.id}
      layout
      transition={{ duration: 1.5, type: "spring" }}
      className="h-full w-full overflow-hidden rounded-md bg-[#E4F5FB]"
      style={{
        backgroundImage: `url(${sq.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      aria-label={sq.alt}
      role="img"
    />
  ))
}

export const ShuffleGrid = () => {
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [squares, setSquares] = useState(generateSquares)

  useEffect(() => {
    const shuffleSquares = () => {
      setSquares(generateSquares())
      timeoutRef.current = setTimeout(shuffleSquares, 3000)
    }

    shuffleSquares()

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  return (
    <div className="grid h-[460px] grid-cols-4 grid-rows-4 gap-2 sm:h-[560px] lg:h-[640px]">
      {squares}
    </div>
  )
}
