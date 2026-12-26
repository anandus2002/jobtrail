import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import styles from './Dialog.module.css'

export default function Dialog({ children, onClose, busy = false }) {
  const ref = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [])

  return (
    <dialog ref={ref} className={styles.dialog} aria-labelledby="dialog-title"
      onCancel={event => { event.preventDefault(); if (!busy) onClose() }}>
      <button type="button" className={styles.close} aria-label="Close dialog" disabled={busy} onClick={onClose}>
        <X size={22} />
      </button>
      {children}
    </dialog>
  )
}
