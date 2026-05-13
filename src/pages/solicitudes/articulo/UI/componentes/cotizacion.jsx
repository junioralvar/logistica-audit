import React from 'react'
import { Form, ListGroup } from 'react-bootstrap'
import Button_Boostrap from 'react-bootstrap/Button';
import { BsEyeFill, BsFileEarmarkPdfFill, BsUpload, BsXSquareFill } from 'react-icons/bs';

function ManejoCotizacion({handleModal, pdfFile, setPdfFile, usrMode}) {
  return (
            <ListGroup horizontal className='tw-w-full' style={{width: 268}}>
                                <ListGroup.Item className='tw-p-1 tw-flex tw-items-center tw-justify-center' style={{ width: 80 }}>
                                    <h6 className='tw-my-0 tw-text-sm tw-font-semibold'>Cotización</h6>
                                </ListGroup.Item>
                                <ListGroup.Item className='tw-p-1' style={{ width: 160 }}>
                                    <Form.Group controlId="formFileSm" className="mb-0">
                                        <div className="tw-flex tw-gap-2 tw-ml-2">
                                            {(!usrMode) && ( //solo se muestra cuando existe PDF, y modo usuario solicitante
                                                <Button_Boostrap variant="primary" 
                                                    size="sm" 
                                                    className='tw-w-[40px]' 
                                                    onClick={()=>handleModal({show: true, 
                                                                            title: 'Adjuntar cotización', 
                                                                            tipo:'upload', 
                                                                            btnOk: 'Cargar cotización',
                                                                            value: null,
                                                                            size: 'md'})}
                                                    >
                                                    <BsUpload />
                                                </Button_Boostrap>
                                            )}
                                            {
                                                (!!pdfFile && !usrMode) && ( //solo se muestra cuando existe PDF, y modo usuario solicitante
                                                <Button_Boostrap variant="danger" size="sm" className='tw-w-[40px]' onClick={()=>setPdfFile(null)}>
                                                    {/* Eliminar  */}
                                                    <BsXSquareFill />
                                                </Button_Boostrap>)
                                            }
                                            {
                                                !!pdfFile && ( 
                                                    <Button_Boostrap variant="success" size="sm" className='tw-w-[40px]' onClick={()=>handleModal({show: true, 
                                                        title: 'Visualizar cotización', 
                                                        tipo:'visualizer', 
                                                        btnOk: 'Cerrar',
                                                        value: null,
                                                        size: 'lg'})}>
                                                        {/* Ver archivo */}
                                                        <BsFileEarmarkPdfFill />
                                                        {/* <BsEyeFill /> */}
                                                    </Button_Boostrap>
                                                )
                                            }
                                        </div>
                                    </Form.Group>
                                </ListGroup.Item>
                                </ListGroup>
  )
}

export {ManejoCotizacion}
