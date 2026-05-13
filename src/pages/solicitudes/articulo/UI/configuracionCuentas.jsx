import { Button, Dropdown, DropdownButton } from "react-bootstrap"
import { AccountTable } from "../Components/Tabla2"


function ConfiguracionCuentas({ccSelected, ccValues, cuentas, handleModal, handleEliminarCuenta, handleCCSelected}) {
  return (
        <div className="card tw-w-full">
        {/* INICIO BARRA DE NAVEGACION */}
            <div className="card-header border-0 card-header">
                <div className="align-items-center gy-3 row">
                    <div className="col-sm">
                        <h5 className="card-title mb-0">{`Configuración cuenta - precodigo ⚙️`}</h5>
                    </div>
                </div>
            </div>
            <div className="p-0 card-body">
                <div className='tw-w-full tw-flex tw-justify-between tw-px-6 tw-py-4'>
                    <div className="tw-flex tw-gap-2 tw-items-center tw-font-semibold">
                        <p className="tw-my-0">C. de costo:</p>
                        <DropdownButton id="dropdown-basic-button" title={ccSelected.text || "Seleccione una opción"} size='sm' className='tw-mr-2'>
                            <div className='tw-h-80 tw-overflow-y-scroll'>
                                {ccValues.map((cxc, idx)=>(<Dropdown.Item key={`${idx}`}  onClick={()=>handleCCSelected(cxc.id)}>{cxc.text}</Dropdown.Item>))}
                            </div>
                        </DropdownButton>
                    </div>
                    <Button size='sm' variant='success' onClick={()=>handleModal({show:true, title: `Crear cuenta (${ccSelected.text})`, size:'md', 
                                                        params: {
                                                            Id: '', 
                                                            c_cuenta: '',
                                                            d_cuenta: '',
                                                            precode: '',
                                                            lencode: ''
                                                        },
                                                        tipo: 'crear',
                                                        btnName: 'Crear'
                                                    })} disabled={!ccSelected.text}>Agregar cuenta</Button>
                </div>
                <div>
                    <AccountTable datos_fila={cuentas} handleModal={handleModal} handleEliminarCuenta={handleEliminarCuenta}/>
                </div>
            </div>
        </div>
  )
}


export {ConfiguracionCuentas}
