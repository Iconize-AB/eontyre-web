import type {ComponentProps} from 'react'

/** Opens and closes its content with a smooth height. Closed content stays in the HTML but can't be reached. */
export function Collapse({open, children, className = '', ...props}: ComponentProps<'div'> & {open: boolean}) {
  return (
    <div
      inert={!open}
      className={`grid transition-[grid-template-rows] duration-280 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none ${
        open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
      }`}
      {...props}
    >
      <div className={`min-h-0 overflow-hidden ${className}`}>{children}</div>
    </div>
  )
}
