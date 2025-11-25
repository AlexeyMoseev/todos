export const useKeyboardShortcuts = (shortcuts: Record<string, () => void>) => {
  const handleKeyDown = (e: KeyboardEvent) => {
    // Ctrl+Z или Cmd+Z (без Shift) - Undo
    if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) {
      e.preventDefault()
      shortcuts.undo?.()
    }
    // Shift+Ctrl+Z или Shift+Cmd+Z - Redo
    else if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'z') {
      e.preventDefault()
      shortcuts.redo?.()
    }
    // Ctrl+S или Cmd+S - Save
    else if ((e.ctrlKey || e.metaKey) && e.key === 's') {
      e.preventDefault()
      shortcuts.save?.()
    }
  }

  onMounted(() => {
    globalThis.addEventListener('keydown', handleKeyDown)
  })

  onUnmounted(() => {
    globalThis.removeEventListener('keydown', handleKeyDown)
  })
}
