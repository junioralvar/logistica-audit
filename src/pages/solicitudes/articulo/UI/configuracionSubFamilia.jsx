import React from 'react'
import { Button, Dropdown, DropdownButton } from 'react-bootstrap'
import { AccountTable, SubFamiliaTable } from '../Components/Tabla2'


function ConfiguracionSubFamilia({subfamilias, grSelected, grupos, handleGrpSelected, handleModal, handleEliminarSubFamilia}) {
  return (
        <div className="card tw-w-full">
            {/* INICIO BARRA DE NAVEGACION */}
                <div className="card-header border-0 card-header">
                    <div className="align-items-center gy-3 row">
                        <div className="col-sm">
                            <h5 className="card-title mb-0">{`Configuración subfamilia - precodigo ⚙️`}</h5>
                        </div>
                    </div>
                </div>
                <div className="p-0 card-body">
                    <div className='tw-w-full tw-flex tw-justify-between tw-px-6 tw-py-4'>
                        <div className="tw-flex tw-gap-2 tw-items-center tw-font-semibold">
                            <p className="tw-my-0">Grp. de Articulos:</p>
                            <DropdownButton id="dropdown-basic-button" title={grSelected.text || "Seleccione una opción"} size='sm' className='tw-mr-2'>
                                <div className='tw-h-80 tw-overflow-y-scroll'>
                                    {grupos.map((cxc, idx)=>(<Dropdown.Item key={`${idx}`}  onClick={()=>handleGrpSelected(cxc.id)}>{cxc.text}</Dropdown.Item>))}
                                </div>
                            </DropdownButton>
                        </div>
                        <Button size='sm' variant='success' onClick={()=>handleModal({show:true, title: `Crear Subfamilia - Grupo: ${grSelected.text}`, size:'md', 
                                                            params: {},
                                                            tipo: 'crearsubfamilia',
                                                            btnName: 'Crear'
                                                        })} disabled={!grSelected.text}>Agregar Subfamilia</Button>
                    </div>
                    <div>
                        <SubFamiliaTable datos_fila={subfamilias} handleEliminarSubFamilia={handleEliminarSubFamilia} handleModal={handleModal}/>
                    </div>
                </div>
            </div>
  )
}



export {ConfiguracionSubFamilia}
