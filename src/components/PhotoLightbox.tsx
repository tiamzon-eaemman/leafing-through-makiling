import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import type { Photo } from '../data/types.ts'
import { Copy, plain } from './Copy.tsx'
import { photoSrc } from './PhotoFrame.tsx'

type OpenFn = (photo: Photo, trigger: HTMLElement) => void
const LightboxContext = createContext<OpenFn>(() => {})
export const useLightbox = () => useContext(LightboxContext)

export function LightboxProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const triggerRef = useRef<HTMLElement | null>(null)
  const [photo, setPhoto] = useState<Photo | null>(null)

  const open = useCallback<OpenFn>((p, trigger) => {
    triggerRef.current = trigger
    setPhoto(p)
  }, [])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || !photo) return
    if (!dialog.open) dialog.showModal()
    document.documentElement.classList.add('no-scroll')
  }, [photo])

  const handleClose = () => {
    document.documentElement.classList.remove('no-scroll')
    setPhoto(null)
    triggerRef.current?.focus()
  }

  return (
    <LightboxContext.Provider value={open}>
      {children}
      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label="Photo viewer"
        onClose={handleClose}
        onClick={(e) => {
          // Click on the backdrop (the dialog itself, not its content) closes it.
          if (e.target === e.currentTarget) dialogRef.current?.close()
        }}
      >
        {photo?.file && (
          <figure className="lightbox__figure">
            <img
              src={photoSrc(photo.file, 1920)}
              alt={plain(photo.alt)}
              width={photo.width}
              height={photo.height}
            />
            <figcaption>
              <Copy text={photo.caption} />
              {photo.credit && <span className="credit"> · Photo: {photo.credit}</span>}
            </figcaption>
          </figure>
        )}
        <button className="lightbox__close" onClick={() => dialogRef.current?.close()} autoFocus>
          Close
        </button>
      </dialog>
    </LightboxContext.Provider>
  )
}
