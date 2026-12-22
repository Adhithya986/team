export default function BrandLogo({ size = 'md', showDomain = true }) {
  const sizes = {
    sm: { text: 'text-lg', domain: 'text-[11px]', width: 'w-[78px]' },
    md: { text: 'text-[22px]', domain: 'text-xs', width: 'w-[96px]' },
    lg: { text: 'text-2xl', domain: 'text-xs', width: 'w-[104px]' },
  }
  const s = sizes[size] || sizes.md

  return (
    <span className={`inline-flex flex-col leading-none select-none ${s.width}`}>
      <span className="flex items-baseline font-bold tracking-tight text-white">
        <span className={s.text}>amazon</span>
        {showDomain && (
          <span className={`${s.domain} font-normal text-gray-200 ml-[1px]`}>
            .in
          </span>
        )}
      </span>
      <svg
        viewBox="0 0 100 18"
        className="w-full h-3 -mt-0.5 overflow-visible"
        aria-hidden="true"
      >
        <path
          d="M 10 4 Q 44 17 78 6"
          fill="none"
          stroke="#FF9900"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M 72 3.5 L 80.5 5.2 L 76.5 13"
          fill="none"
          stroke="#FF9900"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  )
}
