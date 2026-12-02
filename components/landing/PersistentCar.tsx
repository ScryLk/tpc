'use client'

import dynamic from 'next/dynamic'

const FerrariStage = dynamic(() => import('./FerrariStage'), {
  ssr: false,
  loading: () => null,
})

export function PersistentCar() {
  return <FerrariStage />
}
