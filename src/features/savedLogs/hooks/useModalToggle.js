import { useEffect, useRef, useState } from "react"

export const useModalToggle = () => {
    const [isOpen, setIsOpen] = useState(false)
    const dialogRef = useRef(null)

    const openModal = () => setIsOpen(true)
    const closeModal = () => setIsOpen(false)

    useEffect(() => {
        if (!dialogRef.current) return
        
        if (isOpen) {
            dialogRef.current.showModal()
        } else {
            dialogRef.current.close()
        }
    }, [isOpen])

    return{
        openModal,
        closeModal,
        dialogRef
    }
}