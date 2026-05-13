import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { getCurrentDate_object_format } from '../compra/Utils/calendar';
import { Button, Pagination } from '@mui/material'
import { Button as BootstrapButton } from 'react-bootstrap';
import SendIcon from '@mui/icons-material/Send';
import DatePicker from 'react-datepicker'
import { es } from 'date-fns/locale';
import { Form } from 'react-bootstrap';
import './style/home2.css'
import "react-datepicker/dist/react-datepicker.css";
import { MyBackDrop } from '../compra/Components/BackDrop';
import { Tabla_Articulos } from './Components/Tabla2';
import { deleteRequirementArt, getDataCardArt, getWholeRequestsArt, verificarPermisoCreador } from './services/articleServices';
import { HomeCards } from '../compra/Components/HomeCards';
import { BsArrowClockwise } from 'react-icons/bs';
// import { AreaSubArea } from './UI/componentes/combate';

const modoUsuario = {
    solicitar: 0,
    aprobar: 1
}

function Home2() {
    const { tipo } = useParams();
    const {state} = useLocation();
    const navigate = useNavigate();
    const [filter, setFilter] = useState({startDate: getCurrentDate_object_format(1), endDate: getCurrentDate_object_format(0), estado: state?.estado || 'P', nroSol: ''}) //Filtro, F. Registro endDate: hoy startDate: mes pasado
    const [rqArtList, setRqList] = useState([])

    /**
     * estados para modos de trabajo
     */
    const [usrMode, setUsrMode] = useState(modoUsuario[tipo] || 0) //0: solicitante, 1: aprobador
    const [disabledBtnCrear, setDisabledBtnCrear] = useState(true)
    // const [massiveMode, setMassiveMode] = useState(modoUsuario[tipo] || 0) //0: no massivo, 1: si massivo

    const [dataCard, setDataCard] = useState(null)
    const [refreshTable, setRefreshTable] = useState(false)
    const [isValidating, setIsValidating] = useState(false)
    // const [isValidating_rjct, setIsValidating_rjct] = useState(false)


    const handlerFilter = (obj) =>{setFilter({...filter, ...obj});}
    const handlerRqArtList = (lx) =>  setRqList(lx)
    // ****
    const handlerUserMode = (event, newValue) =>{setUsrMode(newValue);handlerFilter({estado: 'P'})}  //0: solicitante, 1: aprobador
    const handlerUserMode_ = (newValue) =>{setUsrMode(newValue);handlerFilter({estado: 'P'})}  //0: solicitante, 1: aprobador
    // ****
    const [page, setPage] = useState(1); // Página inicial
    const rqsLimitOnPage = 15;


    /**
     * Activa cuando actualiza el param tipo del URL: aprobar, solicitar
     * @param {string} tipo - P: Pendiente, A:Aprobado, R: Rechazado
     */
    useEffect(()=>{
        const actualizaTipoParamURL = async () => {
            handlerUserMode_(modoUsuario[tipo])
        }
        !state?.estado && actualizaTipoParamURL() //verifica que no existe estado (P, R, A, M) en state para que filtre por tipo url
    },[tipo])

    /**
     * Obtiene los requerimientos desde service
     * @param {string} tipo - P: Pendiente, A:Aprobado, R: Rechazado
     */
    const obtenerArticulos = async () => {
        const permisoCreador = await verificarPermisoCreador(tipo)
        const response = await getWholeRequestsArt({filtro: filter, tipo: usrMode})
        const dataCardResponse = await getDataCardArt({filtro: filter, tipo: usrMode})
        setDisabledBtnCrear(!permisoCreador.isAllowed) //verifica si el usuario tiene permiso para crear
        setDataCard({...dataCardResponse})
        handlerRqArtList([...response])
    }

    /**
     * Split data list requests according page of pagination
    */
   const dataPage = (rqList_) => {
    const limit = rqsLimitOnPage // cantidad de items por página
    const offset = (page - 1) * limit // posición inicial de la página
    const data = rqList_.slice(offset, offset + limit)
    return data
    }

    /**
     * Ingresa el modo editar RQ
     * @param {string} rqId - Id del requerimiento
     */
    const openRqEdit = (rqId, s_conta, s_logi, user) => {navigate('/gestionarticulos', {state: {rqId: rqId, s_conta: s_conta, s_logi: s_logi, user: user, usrMode: usrMode, editMode: true, estado_: filter?.estado || 'P'}})} //Redirige a la vista editar requerimiento
    
    /**
     * Abre el modal de confirmacion para eliminar Rq
     * @param {string} rqId - Id del requerimiento
     */
    const deleteRq = async (rqId_) => {
        if(confirm(`Esta seguro de eliminar solicitud ${rqId_.toString()}`)){
            const {message, status} = await deleteRequirementArt(rqId_)

            //SI ACA STATUS ES POSITIVE, ENTONCES DEBE REFRESCAR LA VENTANA
            if(status){
                alert(`Mensaje servidor: ${JSON.stringify(message)}`)
                setRefreshTable(!refreshTable)
            }else{
                alert(message)
            }
        }
    }
    
    /**
     * First render y cuando filtro fecha 
     * refreshTable : Bool que utiliza para ejecutar una actualizacion de tabla
     */
    useEffect(()=>{
        // 🎃 SE ESTA EJECUTANDO DOS VECES
        // console.log(usrMode)
        // if(!usrMode){
        // }
        // Seguridad()
        obtenerArticulos()
        setPage(1) // Inicializa la página cuando actualiza el filtro
    },[refreshTable, filter.startDate, filter.endDate, filter.estado, usrMode, filter.nroSol]) //usrMode para cuando cambia la ventana

    /**
     * Desactivar botones eliminar y editar
     */
    const activarBotones = () =>{
        return {editBtn: !!(filter?.estado === 'P'), deleteBtn: !!(filter?.estado === 'P')}
    }

    const enButtons = activarBotones()

    return (
    <>
    <MyBackDrop show={isValidating} msg={`Aprobando...`}/>
    <div className='tw-w-full tw-h-screen tw-px-3 tw-flex tw-flex-col tw-gap-3 tw-relative'>
    {/* <HomeCards handlerFilter={handlerFilter} usrMode={usrMode} handlerUserMode={handlerUserMode} filter={filter} dataCard={dataCard}/> */}
        <HomeCards 
            handlerFilter={handlerFilter} usrMode={usrMode}
            handlerUserMode={(e)=>{console.log(e)}} filter={filter} 
            dataCard={dataCard} tabTitle={{sol: 'Mis solicitudes (Articulos)', apr: 'Mis aprobaciones (Articulos)'}} 
            color={'tw-bg-gray-300'} isRq={false}
        />
        <div className="card tw-w-full">
        {/* INICIO BARRA DE NAVEGACION */}
            <div className="card-header border-0 card-header">
                <div className="align-items-center gy-3 row">
                    <div className="col-sm tw-flex tw-gap-2 tw-items-center">
                        <h4 className="card-title mb-0">{`Listado de artículos 🔨`}</h4>
                        <BootstrapButton size='sm' variant='warning' onClick={()=>setRefreshTable(!refreshTable)}><div className='tw-flex tw-flex-col tw-justify-center tw-items-center'><BsArrowClockwise /><p className='tw-my-0 tw-text-[10px]'>Refrescar</p></div></BootstrapButton>
                    </div>
                </div>
            </div>

            <div className="p-0 card-body">
                    <div className='tw-px-3 tw-py-1'>
                        <div className='tw-flex tw-items-center tw-mr-2'><h6 className='tw-my-0'>Filtrar por F. Registro:</h6></div>
                    </div>
                    <div className='d-flex flex-wrap tw-w-full'>
                        <div className='px-3 py-1 tw-mb-2 tw-flex tw-items-center tw-w-full tw-justify-between'>
                                <div className='tw-flex tw-gap-3 tw-items-center tw-flex-wrap'>
                                    <div className='tw-mr-2'>
                                        <span className='tw-text-sm'>Desde:</span>
                                        <DatePicker 
                                            className='tw-border-2 tw-rounded-lg' 
                                            selected={filter.startDate} 
                                            onChange={(date) => handlerFilter({startDate: date})}
                                            dateFormat="dd/MM/yyyy" // Define el formato de la fecha
                                            placeholderText="Seleccionar fecha"
                                            locale={es}
                                        />
                                    </div>
                                    <div>
                                        <span className='tw-text-sm'>hasta:</span>
                                        <DatePicker 
                                            className='tw-border-2 tw-rounded-lg' 
                                            selected={filter.endDate} 
                                            onChange={(date) => handlerFilter({endDate: date})}
                                            dateFormat="dd/MM/yyyy" // Define el formato de la fecha
                                            placeholderText="Seleccionar fecha"
                                            locale={es}
                                        />
                                    </div>
                                    <div className='tw-flex tw-items-center tw-flex-wrap'>
                                        <span className='tw-text-sm tw-mr-1'>ID:</span>
                                        <Form.Control type="number" size='xs' className='tw-h-7 !tw-min-w-3 !tw-w-fit' onChange={(x)=>handlerFilter({nroSol: x.target.value})}/>
                                    </div>
                                </div>
                                {/* Si usrMode es solicitante, se muestra el botón crear articulo. Caso contrario No*/}
                                { 
                                    !usrMode && (
                                        <div>
                                            <Button variant="contained" endIcon={<SendIcon />} onClick={()=>{navigate('/gestionarticulos', {state: {usrMode: 0, editMode: false}})}} disabled={disabledBtnCrear}> 
                                                Crear articulo
                                            </Button>
                                        </div>
                                    )
                                }
                        </div>

                        <div className='w-100 p-0 position-relative overflow-hidden' style={{height:'fit-content'}}>
                                <Tabla_Articulos 
                                    usrMode={usrMode} 
                                    datos_fila={dataPage(rqArtList)}
                                    openRqEdit={openRqEdit} 
                                    deleteRq={deleteRq} 
                                    filter={filter} //se pasa para desabilitar editar cuando es distinto a P
                                />
                                <div className='tw-flex tw-justify-end tw-pb-5 tw-pr-4'>
                                    <Pagination count={Math.ceil(rqArtList.length / rqsLimitOnPage)} shape="rounded" variant="outlined"  page={page} onChange={(event, value)=>setPage(value)}/>
                                </div>
                        </div>
                    </div>
            </div>
        </div>
        </div>
        </>
  )
}

export {Home2}