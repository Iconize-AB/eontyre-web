import {stegaClean} from 'next-sanity'

import type {ButtonData} from '@/sanity/content-types'

import {RollingLabel} from './motion/RollingLabel'
import {SmartLink} from './SmartLink'

export const buttonStyles = {
  primary:
    'bg-accent text-on-accent font-medium px-6 h-[46px]',
  outline:
    'border border-white/25 text-fg font-medium px-6 h-[46px]',
} as const

const base =
  'rolling inline-flex items-center justify-center whitespace-nowrap rounded-full text-[14px]'

export function Button({button, className = ''}: {button: ButtonData | null | undefined; className?: string}) {
  if (!button?.label) return null
  const variant = stegaClean(button.variant) === 'outline' ? 'outline' : 'primary'

  return (
    <SmartLink link={button.link} data-cursor="cta" className={`${base} ${buttonStyles[variant]} ${className}`}>
      <RollingLabel>{button.label}</RollingLabel>
    </SmartLink>
  )
}
