export const reveal = {
  mounted(el, binding) {
    const delay = binding.value?.delay ?? 0
    const distance = binding.value?.distance ?? 28
    const direction = binding.value?.direction ?? 'up'

    const axis = direction === 'left' ? 'X' : direction === 'right' ? 'X' : 'Y'
    const sign = (direction === 'down' || direction === 'right') ? -distance : distance

    el.style.opacity = '0'
    el.style.transform = `translate${axis}(${sign}px)`
    el.style.transition = `opacity 0.65s cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform 0.65s cubic-bezier(0.22,1,0.36,1) ${delay}ms`

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = '1'
          el.style.transform = `translate${axis}(0px)`
          observer.disconnect()
        }
      },
      { threshold: 0.12 }
    )
    observer.observe(el)
  },
}
