import {stegaClean} from 'next-sanity'

/**
 * Button text that rolls up and is replaced by a copy of itself on hover, while a grey fill
 * rises behind it. The button itself needs the `rolling` class (globals.css).
 */
export function RollingLabel({children}: {children: string}) {
  return (
    <span className="rolling-window">
      <span className="rolling-label">{children}</span>
      <span aria-hidden="true" className="rolling-copy">
        {stegaClean(children)}
      </span>
    </span>
  )
}
