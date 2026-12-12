'use client'

import { X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

export interface StillImage {
  key: string
  src: string
  thumbnailSrc: string
  srcSet?: string
  description?: string | null
  year?: number | null
}

export function StillsGallery({ images }: { images: StillImage[] }) {
  const [selected, setSelected] = useState<StillImage | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    if (selected && dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal()
    }
  }, [selected])

  return (
    <>
      <ul className="grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((image) => (
          <li key={image.key}>
            <button
              type="button"
              onClick={() => setSelected(image)}
              aria-label={image.description ? `View image: ${image.description}` : 'View image'}
              className="group relative block aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#222] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B78A63]"
            >
              <img
                src={image.thumbnailSrc}
                srcSet={image.srcSet}
                sizes="(min-width: 1280px) 400px, (min-width: 1024px) 31vw, (min-width: 640px) 46vw, 90vw"
                alt=""
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <span className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black via-black/60 to-transparent p-5 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                {image.year != null && <span className="mt-1 font-label text-sm text-[#ddd]">{image.year}</span>}
                {image.description && <span className="mt-2 line-clamp-3 font-body text-sm text-[#ddd]">{image.description}</span>}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label="Image details"
        onClose={() => setSelected(null)}
        className="m-auto max-h-[90vh] w-[min(90vw,64rem)] overflow-y-auto rounded-lg border border-[#303030] bg-[#171717] p-0 text-[#F5F3EF] backdrop:bg-black/80"
      >
        {selected && (
          <div className="relative">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close image"
              className="absolute right-4 top-4 z-10 rounded-full bg-black/80 p-2 text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B78A63]"
            >
              <X aria-hidden="true" className="h-5 w-5" />
            </button>
            <img
              src={selected.src}
              srcSet={selected.srcSet}
              sizes="(max-width: 1137px) 90vw, 1024px"
              alt={selected.description || 'Gallery image'}
              decoding="async"
              className="max-h-[65vh] w-full bg-black object-contain"
            />
            <div className="space-y-2 p-6">
              {selected.year != null && <p className="font-label text-sm text-[#A5A5A5]">{selected.year}</p>}
              {selected.description && <p className="font-body text-sm leading-relaxed text-[#A5A5A5]">{selected.description}</p>}
            </div>
          </div>
        )}
      </dialog>
    </>
  )
}
