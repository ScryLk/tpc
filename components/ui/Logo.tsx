import Image from 'next/image'

type LogoProps = {
  className?: string
  size?: number
  priority?: boolean
}

const ASPECT = 780 / 343

export function Logo({ className = '', size = 40, priority = false }: LogoProps) {
  return (
    <Image
      src="/_LOGO_TCP.png"
      alt="TPC Performance"
      width={Math.round(size * ASPECT)}
      height={size}
      className={className}
      priority={priority}
    />
  )
}
