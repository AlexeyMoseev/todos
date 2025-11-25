export const useBodyScrollLock = (isLocked: Ref<boolean>) => {
  watch(
    isLocked,
    (locked) => {
      if (import.meta.client) {
        document.body.style.overflow = locked ? 'hidden' : ''
      }
    },
    { immediate: true }
  )

  onUnmounted(() => {
    if (import.meta.client) {
      document.body.style.overflow = ''
    }
  })
}
