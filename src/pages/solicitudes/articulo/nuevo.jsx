
import React, { useEffect, useRef, useState } from 'react'
import { acceptRequest, deleteQuotation, getFileQuotation, getRequirementArt, getTipoGastosArt, rejectRequest, saveArticleRequest, saveQuotation, updateArticleRequest } from './services/articleServices'
import { NuevoArticuloUI } from './UI/nuevoUI'
import { getBrandByGroup, getFamilyByBrand, getSubFamByFamily } from '../compra/services/rqServices'
import { Accordion, Badge, Button, Card, FloatingLabel, Form, useAccordionButton } from 'react-bootstrap'
import { agregarCampos, capPrimeraLetra, contarSeccionesUnicas, filtrarPorCia, loadCombos, reemplazarAsteriscos, reemplazarConAsteriscos } from './funciones'
import { useLocation, useNavigate } from 'react-router-dom'
import { Backdrop, CircularProgress } from '@mui/material'
import { VentanaModalArticulo } from '../compra/Components/VentanaModal'
import { _isColumnsSortingCoupledToGroup } from 'ag-grid-community'
import { BsArrowLeft, BsArrowRight } from 'react-icons/bs'
import { QuestionGeneralUI } from './UI/questionGeneralUI'
import { get_Company } from '../compra/Utils/jwt'
// import { data_raiz, form_estado_inicial} from './Data/formato'
// import { Aprobaciones } from './UI/componentes/aprobacion'

const rutas = {
    getBrandByGroup: (criterio)=>getBrandByGroup(criterio),
    getFamilyByBrand: (criterio1, criterio2)=>getFamilyByBrand(criterio1, criterio2),
    getSubFamByFamily: (criterio1, criterio2, criterio3)=>getSubFamByFamily(criterio1, criterio2, criterio3),
    getTipoGastosArt: (criterio1, criterio2, criterio3)=>getTipoGastosArt(criterio1, criterio2, criterio3)
}


//aqui se tienne que evaluar dos modos | CREAR | EDITAR {AQUI TAMBIEN SE APRUEBA}
function NuevoArticulo() {
    const navigate = useNavigate(); // navigate
    //**
    const {state} = useLocation(); //importan las condicione iniciales
    // state formato: rqId: 14, usrMode: 0 (Solicitante), estado_: 'P'
    const {rqId, user, usrMode, s_conta, s_logi, editMode, estado_} = state || {rqId: undefined, user: undefined, usrMode: undefined, s_conta: undefined, s_logi: undefined, editMode: false, estado_: 'P'};
    /**/
    // console.log(usrMode)
    const [questions_, setQuestions] = useState([])
    const [data_raiz, setDataRaiz] = useState(null);
    const [step, setStep] = useState(0) // controla el paso de las secciones en el formulario
    const [loadingForm, setLoadingForm] = useState(false)
    const [backDrop, setBackDrop] = useState({show: false, msg: 'Cargando datos '})
    const [desplegarForm, setDesplegarForm] = useState({fromForm: '0', show: false})
    const [llaves, setLlaves] = useState({inventariable: false, gasto: false, servicio: false, trabajocurso: false, matrices: false, productoproceso: false, mercaderias: false, productoterminado: false})
    //estados para manejar arrows
    const [enabledArrows, setEnabledArrows] = useState(false)
    const [showArrows, setShowArrows] = useState({left: true, right: true}) //desactiva la flechas del formulario
    const [totalSecciones, setTotalSecciones] = useState(0)

    const botonRef = useRef(null);
    const botonRefMensaje = useRef(null);
    const [mainData, setMainData] = useState({Id: null, ItemRaiz: null, ItemCode: null}); //El item raiz sirve para matriceria, es el que tiene los arteriscos
    const [pdfFile, setPdfFile] = useState(null);
    const [modalAprobar, setModalAprobar] = useState({show: false, title: 'Aprobar solicitud', size: "lg", returnedVal: null});
    const prevShow = useRef(desplegarForm.show)
    const [titles, setTitles] = useState([
        'Datos generales',
        'Datos contables',
        'Datos compras',
    ]);
    const [form_estado_inicial, setFormEstadoInicial] = useState(null); //Almacena formulario principal
    const [questionRaiz, setQuestionRaiz] = useState([]) //Almacena opciones de tipo de articulo

    // //handle desplegar
    // // const handleDesplegar = () => {setDesplegarForm(prev => ({...prev, ...{show: !prev.show}}))}
    
    //handle show Arrows
    const handleShowArrows = (obj) => {setShowArrows((prev) => ({...prev, ...obj }))};

    //handle modal Aprobar
    const handleBackDrop = (obj) => {setBackDrop((prev) => ({...prev, ...obj }))};
    
    //handle modal Aprobar
    const handleModalAprobar = (obj) => {setModalAprobar((prev) => ({...prev, ...obj }))};

    //handle cmbRaiz
    const handleMainData = (obj) => {setMainData((prev) => ({...prev, ...obj }))};
    
    //handle cmbRaiz
    const handleCmbRaiz = (obj) => {setQuestionRaiz((prev) => ({...prev, ...obj }))};
    
    //handle llaves //se utiliza para validar los campos obligatorios por fomulario
    const handleLlaves = (obj) => { setLlaves((prev) => ({...prev, ...obj })) }
    
    //handle step
    const handleStep = (op) => { 
        let newstep;
        if(op === '-' && step > 0){
            newstep = step - 1
            if(newstep === 0 && totalSecciones > 1){handleShowArrows({left: false, right: true})}
            if(newstep < totalSecciones){handleShowArrows({right: true})}
            if(newstep === 0 && totalSecciones === 1){handleShowArrows({left: false, right: false})}
            setStep(newstep)
        }else if(op === '+'){
            newstep = step + 1
            if(newstep > 0 && newstep === (totalSecciones - 1)){handleShowArrows({left: true, right: false})}
            if(newstep > 0 && newstep < (totalSecciones - 1)){handleShowArrows({left: true, right: true})}
            setStep(newstep)
        }
    }
    
    //handle retornar ventana anterior
    // const handleBackward = () => {navigate(-1)}
    const returnWindow = () => {navigate(-1)}

    /**Aqui se carga la data de los formularios | es lo primero que sucede */
    useEffect(() => {
    const cargarDatos = async () => {
        try {
            const resRaiz = await fetch('/data_raiz.json');
            const jsonRaiz = await resRaiz.json();

            const resForm = await fetch('/form_estado_inicial.json');
            const jsonForm = await resForm.json();

            if(!step) //inicia ocultando la flecha izquierda
                handleShowArrows({left: false})

            setDataRaiz(jsonRaiz);
            setFormEstadoInicial(jsonForm);

            setQuestionRaiz(filtrarPorCia(jsonRaiz, get_Company())) //carga las opciones raiz para cada tipo de articulo


        } catch (error) {
            console.error('Error al cargar los archivos JSON:', error);
            setLoading(false);
        }
        };
            cargarDatos(); // Llamada al async dentro de useEffect
    }, []);

    
    //guarda informacion de formulario
    const guardarFormulario = async () => {
        try{
            //filtra todos los que tienen nombre de dbName1, answer distinto a '-1' o vacio ''
            //Esta parte del filtro esta convirtiendo las respuestas en MAYUSCULAS, por el tema del inventariable 🎃 (OJO 👁️)
                let filteredFields_1 = questions_.filter((idx) =>('dbName' in idx)).map((idy=>({[String(idy.dbName)]: (idy.answer === '-1' || idy.answer === '') ? null : String(idy.answer).toUpperCase()})));
                //[DBNAME2] filtra los que son [dbName2] por separado, siempre y cuando exista dbName1
                let filteredFields_2 = questions_
                .filter((idx) => 'dbName' in idx && 'dbName2' in idx)
                .map((idy) => ({
                    [idy.dbName2]: (idy.answer === '-1' || idy.answer === '') 
                    ? null 
                    : (idy.options.find(opt => opt.id === idy.answer)?.text2 ?? null)
                }));
    
                ////[DBNAME3] filtra los que son [dbName3] por separado, siempre y cuando exista dbName1
                let filteredFields_3 = questions_
                .filter((idx) => 'dbName' in idx && 'dbName3' in idx)
                .map((idy) => ({
                    [idy.dbName3]: (idy.answer === '-1' || idy.answer === '') 
                    ? null 
                    : (idy.options.find(opt => opt.id === idy.answer)?.text ?? null) //devuelve el text original
                }));
                if(questionRaiz?.answer !== '-1'){ //verifica que el combo raiz sea distinto a '-1'
                    filteredFields_1 = agregarCampos(Object.assign({}, ...filteredFields_1, ...filteredFields_2, ...filteredFields_3), questionRaiz?.answer) //aqui agrega valores por default propios del tipo de articulo
                    //En esta parte analiza la cotizacion
                    if(('U_MSSC_COPU' in filteredFields_1) && (filteredFields_1['U_MSSC_COPU'] === 'Y') && !pdfFile){ //coti marcado si, pero no hay archivo
                        filteredFields_1['U_MSSC_COPU'] = null
                    }
    
                    // Finalmente, guarda  el formulario 
                    if(!editMode){ //guarda en modo [NO EDITAR]
                    //    console.log({body: {...filteredFields_1, ...{ItemCode: mainData.ItemCode}}})
                        //(❁´◡`❁) INICIA REGISTRO
                            handleBackDrop({show: true, msg: "Registrando solicitud "})
                            const {state, msg, Id } = await saveArticleRequest({body: {...filteredFields_1, ...{ItemCode: mainData.ItemCode}}})
                            //Carga cotizacion
                            if(state && !!pdfFile){
                                    const {state, msg } = await saveQuotation({body: pdfFile, Id: Id})
                                }
                            handleBackDrop({show: false})
                        //(❁´◡`❁) INICIA REGISTRO
                        if(!usrMode){ //modo solicitador
                            alert (msg)
                            state && navigate('//bandejarticulo/solicitar')
                        }else{
                            return state;
                        }
                    }
                    else{ //guarda en modo [EDITAR]
                        filteredFields_1 = {...{UsrMode: usrMode}, ...filteredFields_1, ...{Id: String(rqId), ItemCode: mainData.ItemCode}} //se agrega el campo del id de la solicitud //le usrMode es para que permita editar a cualquier apobrador, usrMode 1
                        //(❁´◡`❁) INICIA ACTUALIZACION
                            handleBackDrop({show: true, msg: "Actualizando solicitud "})
                                const {state, msg } = await updateArticleRequest({body: filteredFields_1})
                                if(state && !!pdfFile && !!mainData.Id){ //graba archivo de cotizacion (PDF)
                                    const {state, msg } = await saveQuotation({body: pdfFile, Id: mainData.Id})
                                }else if(state && !pdfFile && !!mainData.Id){ //elimina arvhivo de cotizacion (PDF)
                                    const {state, msg } = await deleteQuotation({Id: mainData.Id})
                                }
                            handleBackDrop({show: false})
                        //(❁´◡`❁) TERMINA ACTUALIZACION
                        if(!usrMode){ //modo solicitador
                            alert (msg)
                            state && navigate('//bandejarticulo/solicitar')
                        }else{
                            return state;
                        }
                    }
                }
        }
        catch(error){
            console.error('Error al guardar el formulario:', error);
            alert(`Error al guardar el formulario: ${error.toString()}`)
            }
    }

    //guarda informacion de formulario
    const aprobarFormulario = async () => {
        handleModalAprobar({show: true, comments: "", returnedVal: null})
    }


    //Aca hacemos lo del effect para el modal aprobar
    useEffect(()=>{
        //APRUEBA SOLICITUD
        const aprobar = async () => {
            //☆*: .｡. o(≧▽≦)o .｡.:*☆
            let response = confirm("Los cambios se grabaran ¿Desea continuar?")
            if (response) {
                // let area = s_conta === 'P' ? 'C' : s_conta === 'A' ? 'L' : 'X'
                let response = await guardarFormulario()
                if (response) {
                    console.warn("Formulario actualizado")
                    handleBackDrop({show: true, msg: "Aprobando solicitud "})
                    const {state, msg} = await acceptRequest({Id: rqId, Comments: modalAprobar.comments, ItemCode: mainData.ItemCode})
                    handleBackDrop({show: false})
                    alert(msg)
                    state && navigate('//bandejarticulo/aprobar')
                }
            }
        }

        //RECHAZA SOLICITUD
        const rechazar = async () => {
            let response = confirm("¿Esta seguro de efectuar el cambio?")
            if (response) {
                const {state, msg} = await rejectRequest({Id: rqId, Comments: modalAprobar.comments})
                state && navigate('//bandejarticulo/aprobar')
            }
        }

        if(!modalAprobar.show && modalAprobar.returnedVal !== null){ //cierre de modal con retorno valido
            if(modalAprobar.returnedVal === 'accept'){ //se acepta la aprobacion
                aprobar();
            }else if(modalAprobar.returnedVal === 'reject'){
                rechazar();
            }
        }
    }, [modalAprobar.show])

    // console.log(questions_)

    // !!EDITAR!! primer useEffect  primer RENDER
    useEffect(() =>
        {   const loadArticle2Form = async () => {
                handleBackDrop({show: true, msg: 'Cargando datos '})
                let body = {
                    "Id": rqId,
                }
                setLoadingForm(true) //se bloquea el candado desde el inicio
                //0| Lectura de campos de formulario
                    const response = await getRequirementArt(body)
                //0.1| Lectura de cotizacion pdf si existe
                    const file = await getFileQuotation(body)
                    setPdfFile(file)
                if(response.status){ // verifica que el fetch sea el correcto
                    const fromOptions =  response?.data; //answers con data
                    const ItemType = fromOptions.ItemType.toLowerCase() //De aqui sale el tipo de articulo y para eso se cambia minusculas
                    //Aqui comienza toda la mutacion del formulario✨
                    //1| Se cambia el combo raiz
                        handleCmbRaiz({answer: ItemType})
                        //1.1|vamos a ver como va el la actualizacion de combo hijo
                    //2| Se despliega los combos llaves
                        // console.log("1")
                        setDesplegarForm({fromForm: '1', show: true})
                    //3| Se activan las llaves que corresponden al tipo de formulario
                        let keys = {inventariable: false, gasto: false, servicio: false, trabajocurso: false, matrices: false, productoproceso: false, mercaderias: false, productoterminado: false}
                        handleLlaves({...keys, ...{[ItemType]: true}})
                    //4| Primero se cargan los combos
                        const ghostForm = JSON.parse(JSON.stringify(form_estado_inicial))
                        let formatoSeleccionado = ghostForm[ItemType] //
                        formatoSeleccionado[0].answer = ItemType
                        let toOptions = await loadOptions(formatoSeleccionado)
                    //5|Luego se asignan los valores y se desvisibilizan los combos que no tienen dbName
                        const resultado = toOptions.map(item => {
                            const valor = fromOptions[item.dbName];
                            let disabled = item?.seccion !== 'general' ? {disabled: !!editMode && !usrMode} : {disabled: item.disabled} ; //Si es editar y perfil de usuario solicitante, bloquear seccion conta y logistica
                            // const     editMode && usrMode //falta agregar lo que no sea general
                                return {
                                    ...item,
                                    ...disabled,
                                    answer: (valor !== undefined && valor !== null)  ? valor : item.answer,
                                    visible: true
                                };
                            });
                    //Actualiza codigo de articulo, y el Id de la solicitud
                    //Solo para matrices
                        if(fromOptions["ItemType"] === 'matrices'){
                            let orgCode = reemplazarConAsteriscos(fromOptions['ItemCode'], fromOptions['U_TEC_COCON'])
                            handleMainData({Id: fromOptions['Id'], ItemCode: fromOptions['ItemCode'], ItemRaiz: orgCode}) //Id, ItemCode
                        }else{
                            handleMainData({Id: fromOptions['Id'], ItemCode: fromOptions['ItemCode']}) //Id, ItemCode
                        }
                    //6| Se activa los arrows para navegacion 
                        setEnabledArrows(true)
                    //primero vamos actualizar los answers
                    //carga los combos por dependecia
                        const responses = await specialLoadOptions(JSON.parse(JSON.stringify(resultado))) //aqui muta los datos que tiene loadFrom
                    /**SOLO PARA ▶ REPROCESO*/
                        let idxTipoArticuloR = responses.findIndex(obj => obj.inputName === 'tipoarticulo'); //DATO EN DURO PARA ACTUALIZAR ItemName 🎃
                        if(responses[idxTipoArticuloR].answer === 'reproceso'){
                            let idxBuscadora = responses.findIndex(obj => obj.inputName === 'reproceso'); //DATO EN DURO PARA ACTUALIZAR ItemName 🎃
                            responses[idxBuscadora].answer = `${fromOptions?.ItemCode?.slice(0, -2)}-${fromOptions?.ItemName}`
                            responses[idxBuscadora].disabled = true
                        }
                    /**FIN SOLO ▶ REPROCESO */
                    /**SOLO PARA ▶ ESPEJO*/
                        let idxTipoArticuloE = responses.findIndex(obj => obj.inputName === 'tipoarticulo'); //DATO EN DURO PARA ACTUALIZAR ItemName 🎃
                        if(responses[idxTipoArticuloE].answer === 'espejo'){
                            let idxBuscadora = responses.findIndex(obj => obj.inputName === 'espejo'); //DATO EN DURO PARA ACTUALIZAR ItemName 🎃
                            responses[idxBuscadora].answer = `${fromOptions?.ItemCode?.slice(0, -2)}-${fromOptions?.ItemName}`
                            responses[idxBuscadora].disabled = true
                        }
                    /**FIN SOLO ▶ ESPEJO */
                    //Operacion de paginado --INICIO
                        let total_secciones = contarSeccionesUnicas(responses)
                        setTotalSecciones(total_secciones) //guarda el total de secciones existentes
                        setStep(0) //inicia en la primera pagina cuando selecciona tipo articulo
                        handleShowArrows({left: false}) //desabilita arrow izquierdo
                        if((total_secciones - 1) === 0){handleShowArrows({right: false})}else{handleShowArrows({right: true})} //desabilita arrow derecho
                    //Operacion de paginado --FIN
                        setQuestions(responses) //Actualiza questionario principal (une los loadFrom con los que no son)
                }else{
                    alert('Problemas para cargar la info del articulo')
                }
                handleBackDrop({show: false})
            }
            editMode && !!form_estado_inicial && loadArticle2Form() //verifica estado editar activo y que el formulario este cargado
        } , [form_estado_inicial]); //Ingresa a estado editar solo cuando carga el formulario inicial


    // Acordion simula el click cuando cambia combo tipo articulo
    useEffect(()=>{
        // if(desplegarForm.fromForm === '1'){
        // }
        if(prevShow.current !== desplegarForm.show){
            if (botonRef.current) {
                botonRef.current.click(); // Simula el click
            }
            prevShow.current = desplegarForm.show;
        }
    },[desplegarForm.show])

        
    //carga BACKEND
    //primer render para cargar los datos de los combos desde BACKEND
    useEffect(()=>{
        const doLoad = async () => {
            if(questions_[0]?.answer !== '-1'){ //solo cuando selecciona opcion valida
                setLoadingForm(true) //empieza a girar el spinner (al final es el bloquedo del candado)
                const copiedQuestions = await loadOptions(questions_);
                setQuestions(copiedQuestions);
                setDesplegarForm({fromForm: '1', show: true});
                setLoadingForm(false); //sale del estado bloqueado el boton de candado
            }else{
                //contrae cuestionario
                setDesplegarForm({fromForm: '1', show: false});
            }
        }
        //este mensaje de cabecera ⚠️ debe ira al final como un alert
        const expand = true
        if (expand && (questions_?.length > 0) && !editMode){ //fetch data de combos si, existe items en questions (Solo modo nuevo |No editar|)
            // console.log("Hola Mundo")
            doLoad()
        }   
    },[questionRaiz?.answer]) //cuando cambia valor de tipo de articulo

    
    //SPECIAL LOAD para cargar combos dependientes durante el estado editar
    const specialLoadOptions = async (input_question) => {
        const filterQuestions  = input_question.filter(idx=>'key' in idx);
        const filterQuestions1  = input_question.filter(idx=>'key' in idx);
        const noKeyQuestions = input_question.filter(idx=>!('key' in idx));
        for (const idy of filterQuestions){
            for (const idx of filterQuestions1){
                if(('relation' in idx) && (idx.relation.idPrev.includes(idy?.id))){
                    if((idy.answer !== '-1') && ('relation' in  idx) && ('loadFrom' in idx.relation) && !!(idx.relation['loadFrom']) && (idx.typeOpc === 'combo')){
                                    if (idx.relation.params < 2){ //menos de dos parametros
                                        const response = await rutas[idx.relation['ruta']](idy.answer)
                                        if (response.length > 0)
                                            idx.options = response
                                        else
                                            idx.options = []
                                            console.log('Reset')
                                    }else if(idx.relation.params === 2){
                                        let tmpIndex = filterQuestions.findIndex(obj => obj.id === idx.relation.idParam1);
                                        let idw_t = filterQuestions[tmpIndex]?.answer
                                        // let param1 = idw_t === 'trabajocurso' ? 2 :  idw_t; ESTO SE ESTA CAMBIANDO PARA ANALIZAR TRABAJO EN CURSO
                                        let param1 = idw_t;
                                        let param2 =  idy?.answer
                                        const response = await rutas[idx.relation['ruta']](param1, param2);
                                        if (response.length > 0)
                                            idx.options = response
                                        else
                                            idx.options = []
                                            console.log('Reset')
                                    }else{
                                        let tmpIndex1 = filterQuestions.findIndex(obj => obj.id === idx.relation.idParam1);
                                        let tmpIndex2 = filterQuestions.findIndex(obj => obj.id === idx.relation.idParam2);
                                        let idw_t1 = filterQuestions[tmpIndex1]?.answer
                                        let param2 = filterQuestions[tmpIndex2]?.answer
                                        let param1 = idw_t1 === 'trabajocurso' ? 2 :  idw_t1;
                                        let param3 =  idy?.answer
                                        const response = await rutas[idx.relation['ruta']](param1, param2, param3);
                                        if (response.length > 0)
                                            idx.options = response
                                        else
                                            idx.options = []
                                            console.log('Reset')
                                    }
                            }
                        }   
                    }
        }
        //aca se tiene que que buscar y asignar al que corresponde, filterQuestion1 a  input_question 🎃
        return [...filterQuestions1, ...noKeyQuestions]
    }
    
    //loadOptions se vuelve en una funcion independiente para que se pueda reutilizar
    const loadOptions = async (input_question) => {
        console.log('Cargando combos...')
        let copiedQuestions = await loadCombos({questions_: JSON.parse(JSON.stringify(input_question)), user: user}); //se comparte user solicitante, para perfil aprobador
        return copiedQuestions;
    }
    
    
    //Maneja combo principal raiz [tipo de articulo] -> Actualiza formulario seleccionado
    const handleInputRaiz = async (e) => { 
        //primero: actualiza el primer objeto el formulario
        //El valor de e.value: inventariable, gasto, trabajo en curso .. etc
            if(e.value !== '-1'){ //valor input de entrada
                const idx = form_estado_inicial[e.value].findIndex(obj => obj.id === e.orgInputId)
                const ghostForm = JSON.parse(JSON.stringify(form_estado_inicial)) //hace una copia del formulario seleccionado
                if (idx !== -1){ //diferente a -1: existe
                    //(vvv)-Actualiza tipo de articulo formulario hijo id 1
                    //Argumentos: (target, type['1st' o '2nd' (retorno)], questions(que retorna))
                    let finalQuestions = await handleInputs({name: ghostForm[e.value][idx].inputName, id: null, value: e.value, orgInputId: e.orgInputId},'2nd', ghostForm[e.value])
                    //(vvv)-Actualiza empresa formulario hijo id 40
                    finalQuestions = await handleInputs({name: 'empresa', id: null, value: get_Company(), orgInputId: 40},'2nd', finalQuestions)
                    //Operacion de paginado --INICIO
                        let total_secciones = contarSeccionesUnicas(finalQuestions)
                        setTotalSecciones(total_secciones) //guarda el total de secciones existentes
                        setStep(0) //inicia en la primera pagina cuando selecciona tipo articulo
                        handleShowArrows({left: false}) //desabilita arrow izquierdo
                        if((total_secciones - 1) === 0){handleShowArrows({right: false})}else{handleShowArrows({right: true})} //desabilita arrow derecho
                    //Operacion de paginado --FIN
                    handleCmbRaiz({answer: e.value})
                    handleLlaves({inventariable: false, gasto: false, servicio: false, trabajocurso: false, matrices: false, productoproceso: false, mercaderias: false, productoterminado: false}) //inicia con llaves cerradas
                    setQuestions(finalQuestions) //Aca se actualiza el formulario
                }else{
                    handleCmbRaiz({answer: e.value})
                    setQuestions([]) //Aca se actualiza el formulario
                }
            }else{
                handleMainData({ItemRaiz: null, ItemCode: null}) //reinicia el precodigo del articulos
                handleCmbRaiz({answer: e.value})
                setQuestions([]) //Aca se actualiza el formulario
            }
    }
    
    //>cuando cargue todos los datos del combo, se tiene que analizar el handleInputs ['Importante']

    const handleInputs = async (e, type = '1st', ghostQuestion) => {
        let inputName = e.name
        let inputId = e.id
        let inputValue = e.value
        let id = e.orgInputId //id original del input
        let secundario = e.secundario || null //campo se utiliza para textfield | no aplica para combos

        let copiedQuestions = []
        if(type==='1st'){
            copiedQuestions = JSON.parse(JSON.stringify(questions_)); //para trabajar con question como estado
        }else if(type==='2nd'){
            copiedQuestions = JSON.parse(JSON.stringify(ghostQuestion)); //para trabajar con question como variable que retorna
        }
                
            if(['tipoarticulo', 'empresa', 'grupo', 
                'procedencia', 'articompra', 
                'artiventa', 'unidadcompra', 
                'centrocosto', 'proyecto', 
                'marca', 'familia', 
                'subfamilia', 'formulado', 
                'impuestoindirecto', 'sujetoimpuesto',
                'sujetoretencion', 'impuestocompra',
                'impuestoventa', 'existencias',
                'percepcion', 'detraccion',
                'esbebida', 'tipobebida',
                'montobebida', 'grupofise',
                'cuentagasto', 'nombrecuenta',
                'sujetoimpuesto', 'sujetoretencion',
                'impuestocompra', 'impuestoventa',
                'cataexistencia', 'grupopercep',
                'grupodetrac', 'grupofise',
                'tipoisc', 'esbebida', 'tipogasto',
                'medidaembalaje', 'almacen',
                'unidadventa', 'arearesponsable',
                'puntual', 'responsable', 'series',
                'unidadinventario', 'intervalo',
                'clasigasto', 'gastoespejo', 'codigounidad',
                'areasubarea0' , 'areasubarea1'
            ].includes(inputName)){
                
                copiedQuestions.forEach(idx=>{ //Aqui actualiza el valor de la opcion modificada
                    if(idx.inputName === inputName && idx.inputName !== 'areasubarea'){
                        idx.answer = inputValue
                    }else if(idx.inputName === 'areasubarea' && inputName === 'areasubarea0'){ //para centro de costo area
                        idx.answer[0] = inputValue
                    }else if(idx.inputName === 'areasubarea' && inputName === 'areasubarea1'){ //para centro de costo subarea 
                        idx.answer[1] = inputValue
                    }
                })
        
                if(inputName === 'grupo'){ //cuando actualiza grupo , se tiene que reiniciar el combo de clasificacion de gastos
                    let idxClasi = copiedQuestions.findIndex(obj => obj.inputName === 'clasigasto');
                    if(idxClasi !== -1)
                        copiedQuestions[idxClasi].answer = '-1'
                    //tambien se tiene que indicar si el usuario tiene o no centro de costo asociado
                    let objCentrodeCosto = copiedQuestions.find(obj => obj.inputName === 'centrocosto');
                    let objTipoArticulo = copiedQuestions.find(obj => obj.inputName === 'tipoarticulo');
                    if(!objCentrodeCosto?.options?.length && (objTipoArticulo?.answer === 'gasto' || objTipoArticulo?.answer === 'servicio')){
                        alert("No cuenta con centro de costo asociado para esta empresa, contactar con TI")
                    }
                }

                //En esta parte se evalua el itemCode
                    let obj = copiedQuestions.filter(obj=>('itemCode' in obj)&&(obj?.inputName === inputName))[0]
                    if(obj !== undefined && ('itemCode' in obj) && (!!obj['itemCode']) && obj['itemCode'] !== '-1'){
                        // console.log('2')
                        let index_16 = obj.options.findIndex(idy=>idy?.id === obj?.answer)
                        if (index_16 !== -1){
                            handleMainData({ItemCode:obj.options[index_16]['ItemCode'], ItemRaiz: obj.options[index_16]['ItemCode']})
                        }else{
                            handleMainData({ItemCode:null, ItemRaiz: null})
                        }
                    }


                        
                //Empresa: 1, Grupo: 3 //****AQUI APLICA DEPENDENCIAS DE RELACIONES*****/
                // copiedQuestions.forEach(idx=>{
            for (const idx of copiedQuestions){

                    // console.log(('relation' in idx) && (id in idx.relation.idPrev))
                    if(('relation' in idx) && (idx.relation.idPrev.includes(id))){ //aca ya esta verificando si existe enabled in relation
                        const index = copiedQuestions.findIndex(obj => obj.id === id);
                        //index del padre por que esta comparando el relation idPrev con la data del padre
                        if ((copiedQuestions[index].answer !== '-1') && ('cases' in idx.relation) && (copiedQuestions[index].answer in idx.relation.cases) && (idx.typeOpc === 'combo')){
                            idx.answer = idx.relation.cases[copiedQuestions[index].answer]
                            idx.disabled = true
                        }
                        if((copiedQuestions[index].answer !== '-1') && ('cases' in idx.relation) && !(copiedQuestions[index].answer in idx.relation.cases) && (idx.typeOpc === 'combo')){
                            idx.answer = '-1'
                            idx.disabled = false
                        }
                        if((copiedQuestions[index].answer !== '-1') && ('cases' in idx.relation) && (copiedQuestions[index].answer in idx.relation.cases) && (idx.typeOpc === 'text')){
                            idx.disabled = false
                            idx.answer = ''
                        }
                        if((copiedQuestions[index].answer !== '-1') && ('cases' in idx.relation) && !(copiedQuestions[index].answer in idx.relation.cases) && (idx.typeOpc === 'text')){
                            idx.disabled = true
                            idx.answer = '†***†'
                        }
                        if((copiedQuestions[index].answer !== '-1') && ('enabled' in idx.relation) && (copiedQuestions[index].answer in idx.relation.enabled) && (idx.typeOpc === 'combo')){
                            idx.disabled = false
                        }
                        if((copiedQuestions[index].answer !== '-1') && ('enabled' in idx.relation) && !(copiedQuestions[index].answer in idx.relation.enabled) && (idx.typeOpc === 'combo')){
                            idx.disabled = true
                            idx.answer = '-1'
                        }
                        if((copiedQuestions[index].answer !== '-1') && ('visible' in idx.relation) && (copiedQuestions[index].answer in idx.relation.visible) && (idx.typeOpc === 'combo') && (idx.relation.visible[copiedQuestions[index].answer])){
                            idx.visible = true
                            idx.answer = '-1'
                        }
                        if((copiedQuestions[index].answer !== '-1') && ('visible' in idx.relation) && (copiedQuestions[index].answer in idx.relation.visible) && (idx.typeOpc === 'combo') && !idx.relation.visible[copiedQuestions[index].answer]){
                            idx.visible = false
                            idx.answer = '-1'
                        }
                        if((copiedQuestions[index].answer !== '-1') && ('visible' in idx.relation) && !(copiedQuestions[index].answer in idx.relation.visible) && (idx.typeOpc === 'combo')){
                            idx.visible = false
                            idx.answer = '-1'
                        }
                        if((copiedQuestions[index].answer !== '-1') && ('visible' in idx.relation) && (copiedQuestions[index].answer in idx.relation.visible) && (idx.typeOpc === 'text') && (idx.relation.visible[copiedQuestions[index].answer])){
                            idx.visible = true
                        }
                        if((copiedQuestions[index].answer !== '-1') && ('visible' in idx.relation) && (copiedQuestions[index].answer in idx.relation.visible) && (idx.typeOpc === 'text') && (!idx.relation.visible[copiedQuestions[index].answer])){
                            idx.visible = false
                            idx.answer = '-1'
                        }
                        if((copiedQuestions[index].answer !== '-1') && ('visible' in idx.relation) && !(copiedQuestions[index].answer in idx.relation.visible) && (idx.typeOpc === 'text')){
                            idx.visible = false
                            idx.answer = '-1'
                        }
                        if((copiedQuestions[index].answer !== '-1') && ('visible' in idx.relation) && ('todos' in idx.relation.visible) && (idx.typeOpc === 'combo')){
                            idx.visible = true //controla solo visibilidad
                        }
                        if((copiedQuestions[index].answer === '-1') && ('visible' in idx.relation) && ('todos' in idx.relation.visible) && (idx.typeOpc === 'combo')){
                            idx.visible = false //controla solo visibilidad
                        }
                        
                        if((copiedQuestions[index].answer !== '-1') && ('loadFrom' in idx.relation) && !!(idx.relation['loadFrom']) && (idx.typeOpc === 'combo')){
                                // console.log('1')
                                if (idx.relation.params < 2){
                                    const response = await rutas[idx.relation['ruta']](copiedQuestions[index].answer)
                                    if (response.length > 0)
                                        idx.options = response
                                    else
                                    idx.options = []
                                idx.answer = '-1'
                                }else if(idx.relation.params === 2){
                                    let tmpIndex = copiedQuestions.findIndex(obj => obj.id === idx.relation.idParam1);
                                    let idw_t = copiedQuestions[tmpIndex]?.answer
                                    // let param1 = idw_t === 'trabajocurso' ? 2 :  idw_t; ESTO PARA ANALIZAR TRABAJO EN CURSO
                                    let param1 = idw_t;
                                    let param2 =  copiedQuestions[index]?.answer
                                    const response = await rutas[idx.relation['ruta']](param1, param2);
                                    if (response.length > 0)
                                        idx.options = response
                                    else
                                        idx.options = []
                                    idx.answer = '-1'
                                }else{
                                    // console.log("Si ingresa aqui")
                                    let tmpIndex1 = copiedQuestions.findIndex(obj => obj.id === idx.relation.idParam1);
                                    let tmpIndex2 = copiedQuestions.findIndex(obj => obj.id === idx.relation.idParam2);
                                    let idw_t1 = copiedQuestions[tmpIndex1]?.answer
                                    let param2 = copiedQuestions[tmpIndex2]?.answer
                                    // let param1 = idw_t1 === 'trabajocurso' ? 2 :  idw_t1;
                                    let param1 = idw_t1;
                                    let param3 =  copiedQuestions[index]?.answer
                                    const response = await rutas[idx.relation['ruta']](param1, param2, param3);

                                    // console.log(copiedQuestions[tmpIndex1], copiedQuestions[tmpIndex2])
                                    if(('itemCode' in idx) && (!response.length)){ //verifica que no exista subfamialias para reiniciar el itemcode a null
                                        handleMainData({ItemRaiz: null, ItemCode: null})
                                        alert("Subfamilia inexistente, contactar con area de compras")
                                    }

                                    if (response.length > 0)
                                        idx.options = response
                                    else
                                        idx.options = []
                                    idx.answer = '-1'
                                }
                                
                                if('child' in idx){
                                    let indices = copiedQuestions
                                    .map((item, index) => idx?.child.includes(item.id) ? index : -1)
                                    .filter(index => index !== -1);
                                    indices.forEach(index => {
                                        copiedQuestions[index].answer = '-1';
                                        copiedQuestions[index].options = [];
                                        });
                                }
                        }
                    }
                    if(('relation1' in idx) && (idx.relation1.idPrev.includes(id))){ //Se verifica una segunda condicion por el momento SAME
                        const index = copiedQuestions.findIndex(obj => obj.id === id);
                        if((copiedQuestions[index].answer !== '-1') && ('same' in idx.relation1) && !!(idx.relation1['same']) && (idx.typeOpc === 'combo')){
                            idx.answer = copiedQuestions[index].answer
                        }
                    }
                    
                    
                    // if()

                    /**
                     * Aca se analiza la apertura de los campos llave
                     */
                    //condicional especifico para el caso de la subfamilia y habilita todos los demas combos
                        const result = copiedQuestions
                        .filter(obj => obj.hasOwnProperty('key'))
                        .every(obj => obj.answer !== '-1');
                        if (result && !!questionRaiz?.answer){
                            handleLlaves({[questionRaiz?.answer]: true}) //abre los demas campos con todas las llaves
                            setEnabledArrows(true)
                        }else{
                            handleLlaves({[questionRaiz?.answer]: false}) //cierra los demas campos con todas las llaves
                            setEnabledArrows(false)
                        }


                }
                
            }else if (['descripcion', 'montoisc', 'leadtime', 'pedidomultiple', 'pedidominimo', 
                'clasificacion', 'consuman', 'reproceso', 'espejo', 'etapapi', 'numpaso',
                'coberideal', 'cobermaxima', 'coberminima', 'proveedor', 'ancho', 'alto', 
                'largo', 'peso', 'anchomaster', 'altomaster', 'largomaster', 'pesomaster', 
                'ean13', 'ean14', 'skupro', 'skusodimae', 'cantpallet', 'idadi', 'cantidadpaquete',
                'logilongitud', 'logiancho', 'logialtura', 'logivolumen'].includes(inputId)){
                /**
                 * ESTO SOLAMENTE ES PARA MATRICES ◀
                 * Actualiza el ItemCode con el valor consuman
                */
               if (['consuman'].includes(inputId)){
                const valor = reemplazarAsteriscos(mainData.ItemRaiz, inputValue.toUpperCase())
                handleMainData({ItemCode: valor})
                }
                /** */
                /**
                 * ESTO SOLAMENTE ES PARA REPROCESO ◀
                 * Actualiza el ItemCode con terminacion -R.
                */
               if (['reproceso'].includes(inputId)){
                    handleMainData({ItemCode: !!secundario.ItemCode ? `${secundario.ItemCode}-R` : null})
                    let idxItemName = copiedQuestions.findIndex(obj => obj.inputName === 'descripcion'); //DATO EN DURO PARA ACTUALIZAR ItemName 🎃
                    let idxItmsGrpCod = copiedQuestions.findIndex(obj => obj.inputName === 'grupo'); //DATOS EN DURO PARA ACTUALIZAR ItemGrpCod 🎃
                    let idxArea = copiedQuestions.findIndex(obj => obj.inputName === 'arearesponsable'); //DATOS EN DURO PARA ACTUALIZAR ItemGrpCod 🎃
                    copiedQuestions[idxItemName].answer = secundario?.ItemName?.toString() || '' //ACTUALIZA EL NOMBRE DEL ITEM
                    copiedQuestions[idxItmsGrpCod].answer = secundario?.ItmsGrpCod?.toString() || '-1' //ACTUALIZA EL GRUPO DEL ITEM
                    copiedQuestions[idxArea].answer = secundario?.Area?.toString() || '-1' //ACTUALIZA EL ID DEL AREA RESPONSABLE
                }
                /** */
                /**
                 * ESTO SOLAMENTE ES PARA ESPEJO ◀
                 * Actualiza el ItemCode con terminacion -E
                */
               if (['espejo'].includes(inputId)){
                    handleMainData({ItemCode: !!secundario.ItemCode ? `${secundario.ItemCode}-E` : null})
                    let idxItemName = copiedQuestions.findIndex(obj => obj.inputName === 'descripcion'); //DATO EN DURO PARA ACTUALIZAR ItemName 🎃
                    let idxItmsGrpCod = copiedQuestions.findIndex(obj => obj.inputName === 'grupo'); //DATOS EN DURO PARA ACTUALIZAR ItemGrpCod 🎃
                    let idxArea = copiedQuestions.findIndex(obj => obj.inputName === 'arearesponsable'); //DATOS EN DURO PARA ACTUALIZAR ItemGrpCod 🎃
                    // secundario?.Area?.toString() === undefined && secundario?.ItemName?.toString() !== '' && alert("El articulo no cuenta con area responsable")
                    copiedQuestions[idxItemName].answer = secundario?.ItemName?.toString() || '' //ACTUALIZA EL NOMBRE DEL ITEM
                    copiedQuestions[idxArea].answer = secundario?.Area?.toString() || '-1' //ACTUALIZA EL ID DEL AREA RESPONSABLE
                }
               
            copiedQuestions.forEach(idx=>{
                if(idx.inputName === inputId){
                    idx.answer = inputValue.toUpperCase()
                }
            })
        }
        if(type==='1st')
            setQuestions(copiedQuestions)
        else if(type==='2nd')
            return copiedQuestions
    }

    // console.log(mainData)
    //estado derivado para formularios de general
    const q1 = {generales: questions_.filter((idy)=>(idy.seccion === 'general')).slice(1)};
    
    //estado derivado para formularios de conta
    const q2 = {contabilidad: questions_.filter((idy)=>(idy.seccion === 'conta'))};
    
    //estado derivado para formularios de logi
    const q3 = {compras: questions_.filter((idy)=>(idy.seccion === 'logi'))};
    
    //estado derivado para formularios de cali
    const q4 = {calidad: questions_.filter((idy)=>(idy.seccion === 'cali'))};
    
    //estado derivado para formularios de cali
    const q5 = {almacen_y_despacho: questions_.filter((idy)=>(idy.seccion === 'almaydes'))};

    let formularios = {...q1, ...q2, ...q3, ...q4, ...q5}

    //respuesta de grupo de articulos para filtrar clasificacion de gastos
    //revisar como se puede hacer para servicio 🎃
    // console.log(questions_)
    let idxGrupo = questions_.findIndex(obj => obj.inputName === 'grupo');
    let idxTipo = questions_.findIndex(obj => obj.inputName === 'tipoarticulo');
    let grupoId;    
    if (questions_[idxTipo]?.answer !== 'servicio' && questions_[idxTipo]?.answer !== '-1' && questions_[idxTipo]?.answer !== undefined){
        grupoId = questions_[idxGrupo]?.answer
    }else if (questions_[idxTipo]?.answer === 'servicio'){
        grupoId = questions_[idxGrupo]?.options?.filter(opc=>opc?.id === questions_[idxGrupo]?.answer)[0]?.text2
    }else{
        grupoId = '-1'
    }

    let tipo = data_raiz?.options?.filter(item=>item.id === questionRaiz.answer)[0]?.sort
    let title = !!tipo && !!tipo.length ? `Datos ${tipo[step]}` : ''

    // console.log(questions_)

    return (
        <div className='tw-flex tw-w-full tw-justify-center'>
            {/* <NuevoArticuloUI title={title}  */}
            <NuevoArticuloUI  
                tipoArticulo={questionRaiz} // tipo formulario, inventariable, trabajo en curso, gasto
                setTipoArticulo={(e)=>handleInputRaiz(e)} //maneja el combo raiz
                setDesplegarForm={setDesplegarForm}
                loadingForm={loadingForm}
                botonRefMensaje={botonRefMensaje}
                guardarFormulario={guardarFormulario}
                returnWindow={returnWindow}
                editMode={editMode}
                usrMode={usrMode}
                pdfFile={pdfFile}
                setPdfFile={setPdfFile}
                aprobarFormulario={aprobarFormulario}
                llaves={llaves}
                aprobacionComp={
                !usrMode ? 
                    (<p className='tw-my-0 tw-px-3 tw-py-2 tw-font-semibold tw-text-lg'>
                        {!!editMode ? 'Editar solicitud' : 'Crear solicitud'} &nbsp; 
                        {!!rqId ? `Nro: ${rqId}` : ""}
                    </p>) 
                    : 
                    (<p className='tw-my-0 tw-px-3 tw-py-2 tw-font-semibold tw-text-lg'>
                        Aprobar solicitud &nbsp;
                        {/* <span className='tw-text-xs'>({s_conta === 'P' ? "CONTABILIDAD" : s_conta === 'A' ? "COMPRAS" : "XXXX"})</span> &nbsp; */}
                        {!!rqId ? `- Nro: ${rqId}` : ""}
                    </p>)
                }
            >
                {/* //aca tiene que ir para datos de articulo */}
                <Accordion>
                    <Card>
                    <Card.Header>
                    <CustomToggle ref_1={botonRef} eventKey="general"/>
                        <span className='tw-inline-block tw-w-[98%]'><div className='tw-flex tw-justify-between'>
                            <span className='tw-text-base tw-font-bold tw-underline'>{title}</span>
                            <span className='tw-w-52'>
                                <Badge bg="secondary" className='tw-flex tw-items-center tw-gap-12'>
                                    <p className='tw-my-0'>Pre-código:</p>
                                    <div className='tw-w-10 tw-flex tw-justify-center'>
                                        {!mainData.ItemCode ? (
                                            <p className='tw-my-0 tw-w-32 tw-align-middle'>....................⌛</p>
                                        ) : (
                                            <p className='tw-my-0 tw-w-32 tw-align-middle'>[&nbsp;{mainData.ItemCode}&nbsp;]</p>
                                        )}
                                    </div>
                                </Badge>
                            </span>
                        </div></span>
                    </Card.Header>
                        <Accordion.Collapse eventKey="general">
                            <Card.Body className='tw-relative'>
                                {showArrows.left && (
                                    <div className='tw-absolute tw-left-0 tw-bottom-[-31px] tw-z-50'>
                                        <Button variant="warning" className='tw-w-36 tw-flex tw-items-center tw-justify-center tw-gap-1 tw-px-0' size='sm' onClick={()=>{handleStep('-')}} disabled={!enabledArrows}>
                                            <BsArrowLeft/>
                                            <p className='tw-my-0 tw-font-semibold'>D. {!!tipo && !!tipo.length && capPrimeraLetra(tipo[step - 1])}</p>
                                        </Button></div>
                                )}
                                {showArrows.right && (
                                    <div className='tw-absolute tw-right-0 tw-bottom-[-31px] tw-z-50'>
                                        <Button variant="warning" className='tw-w-36 tw-flex tw-items-center tw-justify-center tw-gap-1 tw-px-0' size='sm' onClick={()=>{handleStep('+')}} disabled={!enabledArrows}>
                                            <p className='tw-my-0 tw-font-semibold'>D. {!!tipo && !!tipo.length && capPrimeraLetra(tipo[step + 1])}</p>
                                            <BsArrowRight/>
                                        </Button></div>
                                )}

                                {/* // data_raiz?.options?.filter(item=>item.id === questionRaiz.answer)[0]?.sort[step] --- todo esto busca la posicion del formulario con step */}
                                {/* {questionRaiz.answer !== '-1' && questionRaiz.answer !== undefined && console.log(data_raiz?.options?.filter(item=>item.id === questionRaiz.answer)[0]?.sort[step])} */}
                                {/* {console.log(data_raiz?.options?.filter(item=>item.id === questionRaiz.answer)[0]?.sort[step])} */}
                                {questionRaiz.answer !== '-1' && questionRaiz.answer !== undefined && !!tipo && !!tipo.length && (
                                    <QuestionGeneralUI data_general={formularios[tipo[step]]} handleInputs={(e)=>handleInputs(e, '1st')} dscp_results={[]} llaves={llaves} grupoId={grupoId}/>
                                )}

                            </Card.Body>
                        </Accordion.Collapse>
                    </Card>
                </Accordion>

            </NuevoArticuloUI>
            <Backdrop sx={(theme) => ({ color: '#fff', zIndex: theme.zIndex.drawer + 1 })} open={backDrop.show}>
                <div className='tw-flex tw-items-start'>
                    <p>
                        {`${backDrop.msg} ...`}
                        {/* Cargando datos ... */}
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                    </p>
                    <CircularProgress color="inherit" size={18}/>
                </div>
            </Backdrop>
            <VentanaModalArticulo show={modalAprobar.show} title={modalAprobar.title} onHide={()=>handleModalAprobar({show:false})} handleModalAprobar={handleModalAprobar}>
                <Form.Group controlId="exampleForm.ControlTextarea1">
                    <FloatingLabel controlId="floatingArea" label="Ingrese comentarios (Este campo es opcional)">
                        <Form.Control as="textarea" rows={1} maxLength={100} value={modalAprobar.comments} onChange={(e)=>handleModalAprobar({comments: e.target.value})}/>
                    </FloatingLabel>
                </Form.Group>
            </VentanaModalArticulo>
        </div>
  )
}


function CustomToggle({ ref_1, children, eventKey}) {
    const decoratedOnClick = useAccordionButton(eventKey, () =>
      console.log('totally custom!'),
    );
    return (
      <button
        ref={ref_1}
        type="button"
        style={{ backgroundColor: 'pink' }}
        onClick={decoratedOnClick}
        className='tw-invisible'
      >
        {children}
      </button>
    );
  }


//   function CustomToggle_({ eventKey, children }) {
//     const decoratedOnClick = useAccordionButton(eventKey);
//     return (
//       <div onClick={decoratedOnClick} style={{ cursor: 'pointer', display: 'inline-block' }}>
//         {children}
//       </div>
//     );
//   }

export {NuevoArticulo}