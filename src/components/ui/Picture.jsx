export default function Picture({
  src,
  alt = '',
  width,
  height,
  priority = false,
  className,
  style,
}) {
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
