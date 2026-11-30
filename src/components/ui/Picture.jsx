export default function Picture({
  src,
  alt = '',
  width,
  height,
  priority = false,
  className,
  style,
  sizes,
}) {
  const match = src.match(/massage-(\d+)\.png$/)
  const stem = match ? `massage-${match[1]}` : null
  const maxWidth = Number.parseInt(width, 10)
  const usableWidths = maxWidth >= 1152
    ? [480, 768, 1152]
    : maxWidth >= 768
      ? [480, 768]
      : [480]

  if (!stem) {
    return (
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        loading={priority ? 'eager' : 'lazy'}
        className={className}
        style={style}
      />
    )
  }

  const avifSrcSet = usableWidths
    .map((item) => `/assets/massage/optimized/${stem}-${item}.avif ${item}w`)
    .join(', ')
  const webpSrcSet = usableWidths
    .map((item) => `/assets/massage/optimized/${stem}-${item}.webp ${item}w`)
    .join(', ')

  return (
    <picture>
      <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />
      <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        loading={priority ? 'eager' : 'lazy'}
        className={className}
        style={style}
      />
    </picture>
  )
}
