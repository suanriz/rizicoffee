const aosEnabled = false

export default defineNuxtPlugin(async (nuxtApp) => {
  if (!aosEnabled) return

  const { default: AOS } = await import('aos')
  await import('aos/dist/aos.css')

  nuxtApp.hook('app:mounted', () => {
    AOS.init({
      disable: () => window.innerWidth < 768,
      initClassName: 'aos-init',
      disableMutationObserver: false,
      once: true
    })
  })

  nuxtApp.hook('page:finish', () => {
    AOS.refresh()
  })
})
