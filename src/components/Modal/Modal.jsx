import { createPortal } from "react-dom";
import { useRef, useEffect } from "react";
import "./Modal.css";

export default function Modal({ children, open }) {
  const dialogRef = useRef();

  useEffect(() => {
    if (open) {
      dialogRef.current.showModal();
    } else {
      dialogRef.current.close();
    }
  }, [open]);

  return createPortal(
    <dialog ref={dialogRef} style={{ width: "60%" }}>
      {children}
    </dialog>,
    document.getElementById("modal-root")
  );
}
