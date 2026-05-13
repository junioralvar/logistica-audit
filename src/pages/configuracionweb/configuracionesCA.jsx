import { useEffect, useState } from 'react'
import { Button, Card, Dropdown, DropdownButton, Form, InputGroup, Tab, Tabs } from 'react-bootstrap';
import { AccountTable } from '../solicitudes/articulo/Components/Tabla2';
import { crearCuentaxCentroCosto, crearSubFamiliaCodigo, deleteCuentaExistente, deleteSubfamilia, getAccounts, getGrupoArticulos, getMarcaFamiliaSubfamilia, getSubfamiliasxGrp, updateCombinacionSubfamilia, updateCuentaExistente } from '../solicitudes/articulo/services/configuracionServices';
import { getAreaSubArea } from '../solicitudes/compra/services/rqServices';
import { VentanaModalCuentraxPrecodigo } from '../solicitudes/articulo/Components/VentanaModal';
import { ConfiguracionCuentas } from '../solicitudes/articulo/UI/configuracionCuentas';
import { ConfiguracionSubFamilia } from '../solicitudes/articulo/UI/configuracionSubFamilia';

//Aqui va el codigo de configuraciones para el sistema de creacion de articulos

function ConfiguracionWCA() {
    const [ccValues, setCcValues] = useState([]) //lista de centros de costo
    const [ccSelected, setCcSelected] = useState({id: null, text: null}) //cc selecionado
    const [cuentas, setCuentas] = useState([])
    const [modalCuentaxPre, setModalCuentaxPre] = useState({title:'',show:false, size:'sm', params:{}, tipo: null})
    const [refrescarCuenta, setRefrescarCuenta] = useState(false)
    
    //Estados para subfamilias
    const [grSelected, setGrSelected] = useState({id: null, text: null}) //cc selecionado
    const [grupos, setGrupos] = useState([]) //cc selecionado
    const [subfamilias, setSubFamilias] = useState([])
    const [marcafamiliasub, setMarcaFamiliaSub] = useState({marca_familia: [], subfamilia: []})
    const [marfamsub, setMarFamSub] = useState({c_mar: null, d_mar: null, c_fam: null, d_fam: null, c_sub: null, d_sub: null, precode: null, lencode: null})
    const [refrescarSubFa, setRefrescarSubFa] = useState(false)

    //handleModalCuenta
    const handleModal = (obj) => setModalCuentaxPre((prev) => ({...prev, ...obj }))
    const handleModalParams = (obj) => setModalCuentaxPre((prev) => ({...prev, ...{params: {...prev.params, ...obj}} }))

    //handleMarFamSub
    const handleMarFamSub = (obj) => setMarFamSub((prev) => ({...prev, ...obj }))

    const handleCCSelected = (cxc) => {
        const resultado = ccValues.find(item => item.id === cxc);
        if (resultado) {
            setCcSelected(resultado)
        }
    }

    const handleGrpSelected = (grp) => {
        const resultado = grupos.find(item => item.id === grp);
        if (resultado) {
            setGrSelected(resultado)
        }
    }

    //actualiza los campos del modal
    const handleParamsModal = (value, inputName) => {
        handleModalParams({[inputName]: value.toUpperCase()})
    }

    //actualiza datos de la cuenta, como precodigo y longitud de codigo item
    const handleActualizarCuenta = async () => {
        if(modalCuentaxPre.tipo === 'actualizar'){
            if(!!Object.keys(modalCuentaxPre?.params || {}).length){
                const {state, msg} = await updateCuentaExistente(modalCuentaxPre?.params)
                state ? alert('Cambios realizados...') : alert(msg)
                state && setRefrescarCuenta(!refrescarCuenta)
                state && setModalCuentaxPre({show: false}) //cierra ventana modal
            }
        }else if(modalCuentaxPre.tipo === 'crear'){
            if(!!Object.keys(modalCuentaxPre?.params || {}).length){
                const {state, msg} = await crearCuentaxCentroCosto(modalCuentaxPre?.params, ccSelected?.id)
                alert(msg)
                state && setRefrescarCuenta(!refrescarCuenta)
                state && setModalCuentaxPre({show: false}) //cierra ventana modal
            }
        }else if(modalCuentaxPre.tipo === 'crearsubfamilia'){
            if(Object.values(marfamsub).every(valor => valor !== null) && !!grSelected?.id){ //se verifica que ningun valor sea no null
                const {state, msg} = await crearSubFamiliaCodigo({marfamsub: marfamsub, itemGrp: grSelected})
                alert(msg)
                state && setRefrescarSubFa(!refrescarSubFa)
                state && setModalCuentaxPre({show: false}) //cierra ventana modal
            }else{
                alert("Todos los campos son obligatorios")
            }
        }else if(modalCuentaxPre.tipo === 'actualizarsubfamilia'){
            if(Object.values(modalCuentaxPre.params).every(valor => valor !== null)){ //se verifica que ningun valor sea no null
                const {state, msg} = await updateCombinacionSubfamilia(modalCuentaxPre.params)
                alert(msg)
                state && setRefrescarSubFa(!refrescarSubFa)
                state && setModalCuentaxPre({show: false}) //cierra ventana modal
            }else{
                alert("Todos los campos son obligatorios")
            }
        }
    }
    
    //elimina datos de la cuenta, como precodigo y longitud de codigo item
    const handleEliminarCuenta = async (param) => {
        const resultado = confirm("¿Estás seguro de eliminar la cuenta?");
        if(resultado){
            const response = await deleteCuentaExistente(param)
            response ? alert("Cuenta Eliminada") : alert("Error al eliminar")
            response && setRefrescarCuenta(!refrescarCuenta)
            response && setModalCuentaxPre({show: false}) //cierra ventana modal
        }
    }

    //elimina datos de combinacion marca, familia y subfamilia
    const handleEliminarSubFamilia = async (param) => {
        const resultado = confirm("¿Estás seguro de eliminar la combinacion seleccionada?");
        if(resultado){
            const response = await deleteSubfamilia(param)
            response ? alert("Combinación Eliminada") : alert("Error al eliminar")
            response && setRefrescarSubFa(!refrescarSubFa)
        }
    }

    useEffect(()=>{
        const cargarcuentas = async () => {
            const response = await getAreaSubArea() //aca se obtiene el centro de costo 
            const response1 = await getGrupoArticulos() //aca obtiene la lista de grupos de articulo
            setCcValues([...response.subarea])
            setGrupos([...response1])
        }
        cargarcuentas()
    },[])
    
    // (●'◡'●) Se activa cada vez que se selecciona un centro de costo
    useEffect(()=>{
        const getCuentasXCc = async () => {
            const cuentasxcentrocosto = await getAccounts(ccSelected.id)
            setCuentas([...cuentasxcentrocosto])
        }
        if(!!ccSelected.id){
            getCuentasXCc()
        }
    },[ccSelected.id, refrescarCuenta])

    // (●'◡'●) PARA CONFIGURACION FAMILIAS Y PRECODIGO
    useEffect(()=>{
        const getSubFamiliasXGrp = async () => {
            const subfamiliasxgrp = await getSubfamiliasxGrp(grSelected.id)
            setSubFamilias([...subfamiliasxgrp])
        }
        if(!!grSelected.id){
            getSubFamiliasXGrp()
        }
    },[grSelected.id, refrescarSubFa])

    // (●'◡'●) CARGA LOS PARES MARCA Y FAMILIA
    useEffect(()=>{
        const obtenerMarcaFamiliaSubFamilia = async () => {
            const subfamiliasxgrp = await getMarcaFamiliaSubfamilia(grSelected)
            setMarcaFamiliaSub({...subfamiliasxgrp})
            handleMarFamSub({c_mar: null, d_mar: null, c_fam: null, d_fam: null, c_sub: null, d_sub: null, precode: null, lencode: null})
        }
        if(!!modalCuentaxPre.show && modalCuentaxPre.tipo === 'crearsubfamilia'){
            obtenerMarcaFamiliaSubFamilia()
        }
    },[modalCuentaxPre.show])


  return (
        // <div className='tw-flex tw-w-full tw-justify-center'>
        <div className={`tw-w-[670px] tw-h-[670px] tw-mx-auto tw-bg-slate-50 tw-rounded-lg card_shadow`}>
            <Tabs
                    defaultActiveKey="cuentas"
                    id="uncontrolled-tab-example"
            >
                <Tab eventKey="cuentas" title="Cuentas">
                    <ConfiguracionCuentas 
                        ccSelected={ccSelected} 
                        ccValues={ccValues} 
                        cuentas={cuentas} 
                        handleModal={handleModal} 
                        handleEliminarCuenta={handleEliminarCuenta}
                        handleCCSelected={handleCCSelected}
                    />
                </Tab>
                <Tab eventKey="subfamilias" title="Subfamilias">
                    <ConfiguracionSubFamilia 
                        grSelected={grSelected} 
                        grupos={grupos} 
                        handleGrpSelected={handleGrpSelected}
                        subfamilias={subfamilias}
                        handleModal={handleModal}
                        handleEliminarSubFamilia={handleEliminarSubFamilia}
                    />
                </Tab>
            </Tabs>                                              

            <VentanaModalCuentraxPrecodigo
                title = {modalCuentaxPre.title}
                show = {modalCuentaxPre.show}
                onHide = {()=>handleModal({show: false})}
                size = {modalCuentaxPre.size}
                handleAceptar = {handleActualizarCuenta}
                btnName={modalCuentaxPre.btnName}
            >
                {(modalCuentaxPre?.tipo === 'crear' || modalCuentaxPre?.tipo === 'actualizar') ? (
                    <div className='tw-flex tw-flex-col tw-gap-2'>
                        <InputGroup className="" size='sm'>
                            <InputGroup.Text>Id</InputGroup.Text>
                            <Form.Control value={modalCuentaxPre?.params?.Id || ''} onChange={(e)=>handleParamsModal(e.target.value, 'Id')} disabled={true}/>
                        </InputGroup>
                        <InputGroup className="" size='sm'>
                            <InputGroup.Text>N. Cuenta</InputGroup.Text>
                            <Form.Control value={modalCuentaxPre?.params?.c_cuenta || ''} onChange={(e)=>handleParamsModal(e.target.value, 'c_cuenta')} disabled={modalCuentaxPre?.tipo === 'actualizar' ? true: false}/>
                        </InputGroup>
                        <InputGroup className="" size='sm'>
                            <InputGroup.Text>Dscp. Cuenta</InputGroup.Text>
                            <Form.Control value={modalCuentaxPre?.params?.d_cuenta || ''} onChange={(e)=>handleParamsModal(e.target.value, 'd_cuenta')} disabled={modalCuentaxPre?.tipo === 'actualizar' ? true: false}/>
                        </InputGroup>
                        {modalCuentaxPre?.tipo === 'actualizar' && (
                            <>
                                <InputGroup className="" size='sm'>
                                    <InputGroup.Text>Precodigo</InputGroup.Text>
                                    <Form.Control value={modalCuentaxPre?.params?.precode || ''} onChange={(e)=>handleParamsModal(e.target.value, 'precode')}/>
                                </InputGroup>
                                <InputGroup className="" size='sm'>
                                    <InputGroup.Text>Longitud</InputGroup.Text>
                                    <Form.Control value={modalCuentaxPre?.params?.lencode || ''} onChange={(e)=>handleParamsModal(e.target.value, 'lencode')} type='number' min={0}/>
                                </InputGroup>
                            </>
                        )}

                    </div>
                ) : (modalCuentaxPre?.tipo === 'crearsubfamilia' ? (
                    <div className='tw-flex tw-flex-col tw-gap-2'>
                        <InputGroup size='sm' className="!tw-w-full">
                            <InputGroup.Text>Marca-Familia</InputGroup.Text>
                            <DropdownButton
                                variant="outline-secondary"
                                title={ !!marfamsub.d_mar ? `${marfamsub.d_mar}-${marfamsub.d_fam}` : "Seleccione una opción"}
                                className='!tw-w-full'
                            >
                                {/* {c_mar: null, d_mar: null, c_fam: null, d_fam, c_sub: null, d_sub: null} */}
                                <div className='tw-h-72 tw-overflow-y-scroll'>
                                    {marcafamiliasub?.marca_familia?.map((idx, index)=>(
                                        <Dropdown.Item
                                            key={`${index.toString()}`} 
                                            className='!tw-w-full'
                                            onClick={()=>handleMarFamSub({c_mar: idx.c_marca, d_mar: idx.d_marca, c_fam: idx.c_familia, d_fam: idx.d_familia})}
                                        >{`${idx.d_marca}-${idx.d_familia}`}</Dropdown.Item>
                                    ))}
                                </div>
                            </DropdownButton>
                        </InputGroup>
                        <InputGroup size='sm' className="!tw-w-full">
                            <InputGroup.Text>SubFamilia</InputGroup.Text>
                            <DropdownButton
                                variant="outline-secondary"
                                title={!!marfamsub.d_sub ? `${marfamsub.d_sub}` : "Seleccione una opción"}
                                className='!tw-w-full'
                            >
                                <div className='tw-h-72 tw-overflow-y-scroll'>
                                    {marcafamiliasub.subfamilia.map((idx, index)=>(
                                        <Dropdown.Item
                                            key={idx.d_subfamilia} 
                                            className='!tw-w-full'
                                            onClick={()=>handleMarFamSub({c_sub: idx.c_subfamilia, d_sub: idx.d_subfamilia})}
                                        >{`${idx.d_subfamilia}`}</Dropdown.Item>
                                    ))}
                                </div>
                            </DropdownButton>
                        </InputGroup>
                        <InputGroup className="" size='sm'>
                            <InputGroup.Text>Precodigo</InputGroup.Text>
                            <Form.Control value={marfamsub?.precode || ''} onChange={(e)=>handleMarFamSub({precode: e.target.value.toUpperCase()})}/>
                        </InputGroup>
                        <InputGroup className="" size='sm'>
                            <InputGroup.Text>Longitud</InputGroup.Text>
                            <Form.Control value={marfamsub?.lencode || ''} onChange={(e)=>handleMarFamSub({lencode: e.target.value})} type='number' min={0}/>
                        </InputGroup>
                    </div>
                ):(
                    <div className='tw-flex tw-flex-col tw-gap-2'>
                        <InputGroup size='sm' className="!tw-w-full">
                            <InputGroup.Text>Marca-Familia</InputGroup.Text>
                            <DropdownButton
                                variant="outline-secondary"
                                title={ `${modalCuentaxPre?.params?.d_marca}-${modalCuentaxPre?.params?.d_familia}`}
                                className='!tw-w-full'
                                disabled={true}
                            />
                        </InputGroup>
                        <InputGroup size='sm' className="!tw-w-full">
                            <InputGroup.Text>SubFamilia</InputGroup.Text>
                            <DropdownButton
                                variant="outline-secondary"
                                title={`${modalCuentaxPre?.params?.d_subfamilia}`}
                                className='!tw-w-full'
                                disabled={true}
                            />
                        </InputGroup>
                        <InputGroup className="" size='sm'>
                            <InputGroup.Text>Precodigo</InputGroup.Text>
                            <Form.Control value={modalCuentaxPre?.params?.precode || ''} onChange={(e)=>handleModalParams({precode: e.target.value.toUpperCase()})}/>
                        </InputGroup>
                        <InputGroup className="" size='sm'>
                            <InputGroup.Text>Longitud</InputGroup.Text>
                            <Form.Control value={modalCuentaxPre?.params?.lencode || ''} onChange={(e)=>handleModalParams({lencode: e.target.value})} type='number' min={0}/>
                        </InputGroup>
                    </div>
                ))}
            </VentanaModalCuentraxPrecodigo>
        </div>
  )
}


export {ConfiguracionWCA}
