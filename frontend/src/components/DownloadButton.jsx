import { motion } from 'framer-motion'
import { Download, ExternalLink } from 'lucide-react'
import { useDownload, OS_CONFIGS } from '../hooks/useDownload'

/* ─── tiny OS SVG icons ─────────────────────────────────────────────────── */

function WindowsIcon({ className = 'h-4 w-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-13.051-1.851" />
    </svg>
  )
}

/* ─── Loading shimmer ────────────────────────────────────────────────────── */

function Shimmer({ className = '' }) {
  return (
    <span
      className={`inline-block animate-pulse rounded bg-white/10 ${className}`}
      aria-hidden
    />
  )
}

/* ─── Hero-size download block ───────────────────────────────────────────── */

export function HeroDownloadButton({ githubUrl }) {
  const { os, assets, loading, releasesUrl } = useDownload()

  const primary = assets?.[os]
  const href = primary?.url ?? releasesUrl

  return (
    <div className="flex w-full flex-col items-center gap-3">
      {/* ── primary row ── */}
      <div className="flex w-full flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center">
        {/* main download button */}
        <motion.a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          download={primary?.name}
          whileHover={{ opacity: 0.93 }}
          whileTap={{ scale: 0.985 }}
          className="group relative inline-flex flex-1 items-center justify-center gap-2.5 rounded-xl bg-blue-500 px-6 py-3.5 text-[14px] font-semibold text-white shadow-lg shadow-blue-500/25 transition-colors hover:bg-blue-400 sm:flex-initial sm:min-w-[220px] md:px-7 md:py-4 md:text-[15px]"
        >
          <WindowsIcon className="h-4 w-4 shrink-0" />
          {loading ? (
            <>
              <Shimmer className="h-4 w-28" />
            </>
          ) : (
            <>
              <span>Download for {OS_CONFIGS[os]?.label ?? 'Windows'}</span>
              {primary?.size && (
                <span className="rounded-md bg-blue-400/30 px-1.5 py-0.5 text-[11px] font-medium text-blue-100 tabular-nums">
                  {primary.size}
                </span>
              )}
            </>
          )}
        </motion.a>

        {/* github link */}
        <motion.a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ backgroundColor: 'rgba(255,255,255,0.07)' }}
          whileTap={{ scale: 0.985 }}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/20 bg-transparent px-5 py-3.5 text-[14px] font-semibold text-neutral-200 transition-colors hover:border-white/35 sm:flex-initial sm:min-w-[120px] md:px-6 md:py-4 md:text-[15px]"
        >
          GitHub
          <ExternalLink className="h-3.5 w-3.5 opacity-60" strokeWidth={2} />
        </motion.a>
      </div>
    </div>
  )
}

/* ─── Compact navbar download button ────────────────────────────────────── */

export function NavDownloadButton() {
  const { os, assets, loading, releasesUrl } = useDownload()

  const primary = assets?.[os]

  return (
    <motion.a
      href={primary?.url ?? releasesUrl}
      target="_blank"
      rel="noopener noreferrer"
      download={primary?.name}
      whileHover={{ opacity: 0.92 }}
      whileTap={{ scale: 0.97 }}
      className="flex items-center gap-1.5 rounded-full bg-blue-500 px-4 py-2.5 text-[13px] font-semibold text-white shadow-lg shadow-blue-500/20 transition-colors hover:bg-blue-400"
    >
      {loading ? (
        <>
          <Download className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
          <Shimmer className="h-3.5 w-16" />
        </>
      ) : (
        <>
          <WindowsIcon className="h-3.5 w-3.5 shrink-0" />
          <span>Download</span>
        </>
      )}
    </motion.a>
  )
}
