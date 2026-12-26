'use client'

import React, { useState } from 'react'
import Image from 'next/image'

/** About-page portrait. Homepage uses a square crop of the same seated photo. */
export const FOUNDER_PORTRAIT_SRC = '/images/team/steven-robin-about.webp'

function initialsFrom(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

type FounderPortraitProps = {
  name: string
  alt: string
  caption: string
}

export default function FounderPortrait({ name, alt, caption }: FounderPortraitProps) {
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <figure className="relative mx-auto w-full max-w-[26rem] overflow-hidden rounded-xl border border-slate-200 bg-slate-100 lg:mx-0 lg:max-w-none">
      <div className="relative aspect-[2/3]">
        {imageFailed ? (
          <div className="flex h-full w-full items-center justify-center bg-slate-200">
            <span className="font-serif text-6xl font-extrabold tracking-wide text-slate-500">
              {initialsFrom(name)}
            </span>
          </div>
        ) : (
          <Image
            src={FOUNDER_PORTRAIT_SRC}
            alt={alt}
            fill
            priority
            sizes="(max-width: 1024px) 26rem, 32rem"
            className="object-cover object-top"
            onError={() => setImageFailed(true)}
          />
        )}
      </div>
      <figcaption className="border-t border-slate-200 bg-white/95 py-3 pl-4 pr-36 text-sm leading-snug text-slate-600 lg:pr-4">
        {caption}
      </figcaption>
    </figure>
  )
}
