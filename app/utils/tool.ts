export const getSrc = (
  url: string,
  size: 'phone' | 'pc' = 'pc',
  domain = true
) => {
  const { app: { baseURL } } = useRuntimeConfig()
  return domain ? `${baseURL}${url}-${size}.webp` : `${url}-${size}.webp`
}

export const getSrcSet = (url: string, widths: [number, number]) => {
  const [phoneWidth, pcWidth] = widths
  const phone = getSrc(url, 'phone')
  const pc = getSrc(url, 'pc')
  return `${phone} ${phoneWidth}w, ${pc} ${pcWidth}w`
}
