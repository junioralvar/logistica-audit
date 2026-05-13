import { Badge, Button, Table } from "react-bootstrap";
import { BsEye, BsPencilFill, BsPlusSquareFill, BsX, BsXSquareFill } from "react-icons/bs";
import { getCurrentDate, getCurrentDate_YYYYMMDD2DD_MM_YYYY } from "../../compra/Utils/calendar";
import { arrayToString } from "../../compra/Utils/array";
import { Checkbox, Tooltip, tooltipClasses } from "@mui/material";
import { styled } from '@mui/material/styles';
import { definirEstado } from "../funciones";

const CustomWidthTooltip = styled(({ className, ...props }) => (
    <Tooltip {...props} classes={{ popper: className }} />
  ))({
    [`& .${tooltipClasses.tooltip}`]: {
      maxWidth: 500,
      whiteSpace: 'pre-line',
    },
  });

const label = { inputProps: { 'aria-label': 'Checkbox demo' } };


// function Tabla_Articulos({ usrMode, datos_fila, openRqView, openRqEdit, openRqDelete, enButtons, checkRq, filter}) {
function Tabla_Articulos({ usrMode, datos_fila, openRqEdit, deleteRq, filter}) {
    // RETORNAR INFORMACIÓN
    // const {editBtn, deleteBtn} = enButtons;

    // console.log(filter.estado)

    return (
        <>
            {/* INICIO TABLA */}
            <div className="table-responsive">
                <table className="table table-hover table-sm table-bordered">
                    <thead className="table-secondary text-center table-sm">
                        <tr>
                            <th className="align-middle tw-w-12 tw-text-sm">ID</th>
                            <th className="align-middle tw-w-24 tw-text-sm">Codigo SAP</th>
                            <th className="align-middle tw-w-96 tw-text-sm">Tipo</th>
                            <th className="align-middle tw-w-96 tw-text-sm">Descripción</th>
                            <th className="align-middle tw-w-60 tw-text-sm">Solicitante</th>
                            <th className="align-middle tw-w-56 tw-text-sm">Area reponsable</th>
                            <th className="align-middle tw-w-56 tw-text-sm">F. Registro</th>
                            <th className="align-middle tw-w-56 tw-text-sm">Estado</th>
                            <th className="align-middle tw-text-sm" style={{width: '50px'}}>Operación</th>
                        </tr>
                    </thead>

                    <tbody className="list">
                            {datos_fila.length > 0 ?
                            (   
                                datos_fila.map((dato, index) => {
                                    return(
                                        <tr key={index + 1}>
                                            <td className="td-cadena !tw-py-[3px]"><span className="tw-text-sm">{dato?.Id}</span></td>
                                            <td className="td-cadena !tw-py-[3px]">
                                                {!dato?.ItemCode ? (<Badge bg="secondary" text="white" className="tw-text-[11px]">⌛⌛....</Badge>) : (dato?.ItemCode)}
                                            </td>
                                            <td className="td-cadena !tw-py-[3px]"><span className="tw-text-sm">{dato?.ItemType}</span></td>
                                            <td className="td-cadena !tw-py-[3px]"><span className="tw-text-sm">{dato?.ItemName}</span></td>
                                            <td className="td-cadena !tw-py-[3px]"><span className="tw-text-sm">{dato?.User}</span></td>
                                            <td className="td-cadena !tw-py-[3px]"><span className="tw-text-sm">{dato?.Owner}</span></td>
                                            <td className="td-cadena !tw-py-[3px]"><span className="tw-text-sm">{getCurrentDate_YYYYMMDD2DD_MM_YYYY(dato.CreationDate)}</span></td>
                                            <td className="td-cadena !tw-py-[3px]"><span className="tw-text-sm">{definirEstado({s_general: dato.State, 
                                                                                                                                s_conta: dato.s_conta, 
                                                                                                                                s_logi: dato.s_logi,
                                                                                                                                s_cali: dato.s_cali,
                                                                                                                                s_desp: dato.s_desp,
                                                                                                                                ItemType: dato.ItemType})}</span></td>
                                            <td className="td-cadena !tw-py-[3px]">
                                                <div className="tw-flex tw-justify-center tw-gap-2">
                                                    <Button variant={(filter.estado === 'P') ? "outline-info" : "secondary"} 
                                                        className="!tw-p-1 !tw-h-7 !tw-w-7 tw-flex tw-items-center tw-justify-center" 
                                                        disabled={(filter.estado !== 'P')} 
                                                        onClick={()=>{openRqEdit(dato?.Id, dato?.s_conta, dato?.s_logi, dato?.User)}}><BsPencilFill size={12}/>
                                                    </Button>
                                                    <Button variant={((filter.estado === 'P') && !usrMode) ? "outline-danger" : "secondary"} 
                                                        className="!tw-p-1 !tw-h-7 !tw-w-7 tw-flex tw-items-center tw-justify-center" 
                                                        disabled={(filter.estado !== 'P') || !!usrMode} 
                                                        onClick={()=>{deleteRq(dato?.Id)}}><BsX variant='danger' size={12}/>
                                                    </Button>
                                                </div>
                                            </td>
                                        </tr>
                                        )
                                }
                            )
                        ) :
                        (
                            <tr>
                                <td className="text-center" colSpan="10">Sin datos</td>
                            </tr>
                        )
                        }
                    </tbody>

                </table>
            </div>
            {/* FIN TABLA */}
        </>
    );
}

function AccountTable({datos_fila, handleModal, handleEliminarCuenta}) {
    // RETORNAR INFORMACIÓN
    // const {editBtn, deleteBtn} = enButtons;

    // console.log(filter.estado)

    return (
        <>
            {/* INICIO TABLA */}
            <div className="table-responsive">
                <table className="table table-hover table-sm table-bordered">
                    <thead className="table-secondary text-center table-sm">
                        <tr>
                            <th className="align-middle tw-w-12 tw-text-sm">Id</th>
                            <th className="align-middle tw-w-24 tw-text-sm">N. Cuenta</th>
                            <th className="align-middle tw-text-sm">Dscp. Cuenta</th>
                            <th className="align-middle tw-w-24 tw-text-sm">Precodigo</th>
                            <th className="align-middle tw-w-14 tw-text-sm">Largo</th>
                            <th className="align-middle tw-w-10 tw-text-sm">Editar</th>
                        </tr>
                    </thead>

                    <tbody className="list">
                            {datos_fila.length > 0 ?
                            (   
                                datos_fila.map((dato, index) => {
                                    return(
                                        <tr key={index + 1}>
                                            <td className="td-cadena !tw-py-[3px]"><span className="tw-text-sm">{dato?.Id}</span></td>
                                            <td className="td-cadena !tw-py-[3px]"><span className="tw-text-sm">{dato?.c_cuenta}</span></td>
                                            <td className="td-cadena !tw-py-[3px]"><span className="tw-text-sm">{dato?.d_cuenta}</span></td>
                                            <td className={`td-cadena !tw-py-[3px] ${!dato?.precode ? '!tw-bg-yellow-200' : ''}`}><span className="tw-text-sm">{dato?.precode}</span></td>
                                            <td className={`td-cadena !tw-py-[3px] ${!dato?.precode ? '!tw-bg-yellow-200' : ''}`}><span className="tw-text-sm">{dato?.lencode}</span></td>
                                            <td className="td-cadena !tw-py-[3px]">
                                                <span className="tw-text-sm">
                                                    <div className="tw-flex tw-gap-1">
                                                        <Button variant="warning" size="sm" className="tw-py-0 tw-px-2" 
                                                            onClick={()=>handleModal({show:true, title: "Editar cuenta-precodigo", size:'md', 
                                                                params: {
                                                                    Id: dato?.Id, 
                                                                    c_cuenta: dato?.c_cuenta,
                                                                    d_cuenta: dato?.d_cuenta,
                                                                    precode: dato?.precode,
                                                                    lencode: dato?.lencode
                                                                },
                                                                tipo: 'actualizar',
                                                                btnName: 'Actualizar'
                                                            })}
                                                        >
                                                            <BsPencilFill size={9}/>
                                                        </Button>
                                                        <Button variant="danger" size="sm" className="tw-py-0 tw-px-2" 
                                                            onClick={()=>handleEliminarCuenta(
                                                                {
                                                                    Id: dato?.Id, 
                                                                },
                                                            )}
                                                        >
                                                            <BsX size={9}/>
                                                        </Button>
                                                    </div>
                                                </span></td>
                                        </tr>
                                        )
                                }
                            )
                        ) :
                        (
                            <tr>
                                <td className="text-center" colSpan="10">Sin datos</td>
                            </tr>
                        )
                        }
                    </tbody>

                </table>
            </div>
            {/* FIN TABLA */}
        </>
    );
}

// function SubFamiliaTable({datos_fila, handleModal, handleEliminarCuenta}) {
function SubFamiliaTable({datos_fila, handleEliminarSubFamilia, handleModal}) {
    // RETORNAR INFORMACIÓN
    // const {editBtn, deleteBtn} = enButtons;

    // console.log(filter.estado)

    return (
        <>
            {/* INICIO TABLA */}
            <div className="table-responsive">
                <table className="table table-hover table-sm table-bordered">
                    <thead className="table-secondary text-center table-sm">
                        <tr>
                            <th className="align-middle tw-w-12 tw-text-sm">Id</th>
                            <th className="align-middle tw-w-36 tw-text-sm">Marca</th>
                            <th className="align-middle tw-w-36 tw-text-sm">Familia</th>
                            <th className="align-middle tw-w-36 tw-text-sm">Subfamilia</th>
                            <th className="align-middle tw-w-14 tw-text-sm">Precodigo</th>
                            <th className="align-middle tw-w-10 tw-text-sm">Largo</th>
                            <th className="align-middle tw-w-10 tw-text-sm">Editar</th>
                        </tr>
                    </thead>

                    <tbody className="list">
                            {datos_fila.length > 0 ?
                            (   
                                datos_fila.map((dato, index) => {
                                    return(
                                        <tr key={index + 1}>
                                            <td className="td-cadena !tw-py-[3px]"><span className="tw-text-sm">{dato?.id}</span></td>
                                            <td className="td-cadena !tw-py-[3px]"><span className="tw-text-sm">{dato?.marca?.text}</span></td>
                                            <td className="td-cadena !tw-py-[3px]"><span className="tw-text-sm">{dato?.familia?.text}</span></td>
                                            <td className={"td-cadena !tw-py-[3px]"}><span className="tw-text-sm">{dato?.subfamilia?.text}</span></td>
                                            <td className={"td-cadena !tw-py-[3px]"}><span className="tw-text-sm">{dato?.precode}</span></td>
                                            <td className={"td-cadena !tw-py-[3px]"}><span className="tw-text-sm">{dato?.lencode}</span></td>
                                            <td className="td-cadena !tw-py-[3px]">
                                                <span className="tw-text-sm">
                                                    <div className="tw-flex tw-gap-1">
                                                        <Button variant="warning" size="sm" className="tw-py-0 tw-px-2" 
                                                            onClick={()=>handleModal({show:true, title: "Editar subfamilia-precodigo", size:'md', 
                                                                params: {
                                                                    id: dato?.id, 
                                                                    d_marca: dato?.marca?.text,
                                                                    d_familia: dato?.familia?.text,
                                                                    d_subfamilia: dato?.subfamilia?.text,
                                                                    precode: dato?.precode,
                                                                    lencode: dato?.lencode
                                                                },
                                                                tipo: 'actualizarsubfamilia',
                                                                btnName: 'Actualizar'
                                                            })}
                                                        >
                                                            <BsPencilFill size={9}/>
                                                        </Button>
                                                        <Button variant="danger" size="sm" className="tw-py-0 tw-px-2" 
                                                            onClick={()=>handleEliminarSubFamilia({id: dato?.id})}
                                                        >
                                                            <BsX size={9}/>
                                                        </Button>
                                                    </div>
                                                </span>
                                            </td>
                                        </tr>
                                        )
                                }
                            )
                        ) :
                        (
                            <tr>
                                <td className="text-center" colSpan="10">Sin datos</td>
                            </tr>
                        )
                        }
                    </tbody>

                </table>
            </div>
            {/* FIN TABLA */}
        </>
    );
}
                                            // <td className="td-cadena !tw-py-[3px]">
                                            //     <span className="tw-text-sm">
                                            //         <div className="tw-flex tw-gap-1">
                                            //             <Button variant="warning" size="sm" className="tw-py-0 tw-px-2" 
                                            //                 onClick={()=>handleModal({show:true, title: "Editar cuenta-precodigo", size:'md', 
                                            //                     params: {
                                            //                         Id: dato?.Id, 
                                            //                         c_cuenta: dato?.c_cuenta,
                                            //                         d_cuenta: dato?.d_cuenta,
                                            //                         precode: dato?.precode,
                                            //                         lencode: dato?.lencode
                                            //                     },
                                            //                     tipo: 'actualizar',
                                            //                     btnName: 'Actualizar'
                                            //                 })}
                                            //             >
                                            //                 <BsPencilFill size={9}/>
                                            //             </Button>
                                            //             <Button variant="danger" size="sm" className="tw-py-0 tw-px-2" 
                                            //                 onClick={()=>handleEliminarCuenta(
                                            //                     {
                                            //                         Id: dato?.Id, 
                                            //                     },
                                            //                 )}
                                            //             >
                                            //                 <BsX size={9}/>
                                            //             </Button>
                                            //         </div>
                                            //     </span></td>

export {Tabla_Articulos, AccountTable, SubFamiliaTable}
