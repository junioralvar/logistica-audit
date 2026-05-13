import { Button, Modal } from "react-bootstrap"


const VentanaModalCuentraxPrecodigo = ({children, title, show, onHide, size, handleAceptar, btnName}) => {
    return (
        <Modal show={show} onHide={onHide} size={size}>
            <Modal.Header closeButton>
                <Modal.Title className="tw-text-lg tw-font-semibold">{title}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                {children}
            </Modal.Body>
            <Modal.Footer>
                <Button variant="success" onClick={handleAceptar}>{btnName}</Button>
            </Modal.Footer>
        </Modal >
    )
}

export {VentanaModalCuentraxPrecodigo}