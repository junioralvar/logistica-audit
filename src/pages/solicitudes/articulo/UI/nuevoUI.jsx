import * as React from 'react';
// import { BsArrowDown, BsArrowLeft, BsArrowLeftSquare, BsArrowRight, BsCheck2Square, BsEyeFill, BsFilePdf, BsFilePdfFill, BsLockFill, BsSave2, BsSearch, BsUnlockFill } from 'react-icons/bs';
import { BsArrowLeftSquare, BsCheck2Square, BsSave2 } from 'react-icons/bs';
import Button from '@mui/material/Button';
import Button_Boostrap from 'react-bootstrap/Button';
import { Form } from 'react-bootstrap';
import { Modal_V1, PDFVisualizer } from './modals/modal_V1';
import { useState, useEffect } from 'react';
import { ManejoCotizacion } from './componentes/cotizacion';
import { TipoArticulo } from './componentes/tipoarticulo';


function NuevoArticuloUI(props) {
    /**
     * closeType: false para cerrar sin guardar
     */
    const [modal, setModal] = useState({show: false, title: '', returVal: null, tipo: null, btnOk: '', size: 'lg', closeType: false})
    

    const answer = props?.tipoArticulo?.answer;
    const id = props?.tipoArticulo?.id;
    const name = props?.tipoArticulo?.inputName;
    const options = props?.tipoArticulo?.options;

    const handleModal = (obj) => setModal((prev) => ({ ...prev, ...obj }))

    //captura data cuando cierra modal
    useEffect(()=>{
        //verifica que closeType sea tipo guardar, show false de close, y existe data en returVal
        if(!!modal.closeType && !modal.show && !!modal.returVal){
            props.setPdfFile(modal.returVal)
            handleModal({returVal: null, btnOkVisible: false});
        }
    },[modal.show])

    const handleFileChange = (e) => {
        const file = e.target.files[0]
        if(file && file.type === "application/pdf"){ //verifica que el archivo sea de tipo PDF
            if(!!e.target.files.length){
                handleModal({returVal: file, btnOkVisible: true});
            }else{
                handleModal({returVal: null, btnOkVisible: true});
            }
        }else
            alert("Solo se permiten archivos PDF")
    };

    const unLockForm = () => {
        props.setTipoArticulo({
            orgInputId: id,
            name: name, 
            value: '-1'
        }) //cambia valor de selector tipo articulo
        props.setDesplegarForm({fromForm: '1', show: false})
    }

  return (
        //aqui viene el tema del responsive
        <div className={`${false ? '' : 'tw-w-[670px]'} tw-h-fit tw-mx-auto tw-bg-slate-50 tw-rounded-lg card_shadow`}>
                <div className="p-0 card-body">
                        <div className='d-flex tw-flex-col'>
                            {props.aprobacionComp}
                        </div>
                </div>
                <div className='card tw-w-full'>
                        <div className="card-header border-0 rounded-0">
                            <div className="tw-flex tw-items-center tw-justify-between">
                                <ManejoCotizacion handleModal={handleModal} pdfFile={props.pdfFile} setPdfFile={props.setPdfFile} usrMode={props.usrMode}/>
                                <TipoArticulo value={answer}
                                            onChange={(e)=>{
                                            props.setTipoArticulo({
                                            orgInputId: id,
                                            name: name, 
                                            value: e.target.value
                                            })}}
                                            options={options}
                                            unLockForm={unLockForm}
                                            loadingForm={props.loadingForm}
                                            botonRefMensaje={props.botonRefMensaje}
                                />
                            </div>
                        </div>
                </div>
                <div className="p-0 card-body">
                        <div className='d-flex tw-flex-col'>
                            {props.children}
                        </div>
                </div>
        {/* Inicio de boton */}
                <div className='tw-flex tw-justify-center tw-gap-5 tw-px-3 tw-pt-8 tw-pb-3'>
                    <div className='tw-w-1/6'>
                        <Button_Boostrap variant="secondary" className='tw-w-full' onClick={props.returnWindow}>
                            <BsArrowLeftSquare />&nbsp;
                            Salir
                        </Button_Boostrap>
                    </div>
                    {!props.usrMode ? (
                        <div className='tw-w-1/6'>
                            <Button_Boostrap variant="success" className='tw-w-full' onClick={props.guardarFormulario} disabled={!!(props.usrMode === undefined)}>
                                {/* Guardar es para crear nueva solicitud y Editar para cambiar una ya creada */}
                                {props.editMode ? 'Editar' : 'Crear'} 
                                &nbsp;<BsSave2 />
                            </Button_Boostrap>
                        </div>
                    ) : (
                        <div className='tw-w-1/3'>
                            <Button_Boostrap variant="success" className='tw-w-full' onClick={props.aprobarFormulario} disabled={!Object.values(props.llaves).some(value => value === true)}>
                                {/* Guardar es para crear nueva solicitud y Editar para cambiar una ya creada */}
                                {'Aprobar / Rechazar'}
                                &nbsp;<BsCheck2Square />
                            </Button_Boostrap>
                        </div>
                    )}
                </div>
                {/* Fin de boton */}  
                <Modal_V1 show={modal.show} handleClose={(valor)=>handleModal({show: false, closeType: valor})} title={modal.title} btnOk={modal.btnOk} btnOkVisible={modal.btnOkVisible} size={modal.size}>
                    {modal.tipo === 'upload' && ( //para cargar pdf
                        <Form.Group controlId="formFileSm" className="mb-0">
                            <Form.Control type="file" size="sm" onChange={handleFileChange}/>
                        </Form.Group>
                    )}
                    {modal.tipo === 'visualizer' && ( //para visualizar el pdf
                        <Form.Group controlId="formFileSm" className="mb-0">
                            <PDFVisualizer pdfFile={props.pdfFile}/> 
                        </Form.Group>
                    )}
                </Modal_V1>
        </div>
  )
}

export {NuevoArticuloUI}