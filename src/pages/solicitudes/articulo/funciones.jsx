import { Badge, InputGroup } from "react-bootstrap"
import { getAlmacenes, getAreas, getAreaSubArea, getCatalogoExistencias, 
    getCentroCosto, getClasiGasto, getCommercialTaxes, getDetraccion, 
    getGastoEspejo, 
    getGrupoArticulo, getIntervalo, getPercepcion, 
    getProjects, getResponsables, getUndInventario, 
    getUnidadMedida, 
    getUnitMeasurements } from "../compra/services/rqServices"
import { get_User_Company } from "../compra/Utils/jwt"

//aqui se tiene que agregar el concatenado U_MSSC_CORE: esto concatena la marca y la familia SIN MARCA - UTILES MERCHADISING

const datos = {
    'inventariable': {InvntItem: 'Y', validFor: 'Y', U_MSSL_MVA: '1'},
    'gasto': {  InvntItem: 'N', validFor: 'Y', DfltWH: '01', U_MSSL_TEX: '99', U_MSSL_MVA: '9'},
    'trabajocurso':  {InvntItem: 'N', validFor: 'Y', DfltWH: '01', U_MSSL_TEX: '99', U_MSSL_MVA: '9', U_MSSL_CUM: 'NIU'},
    'servicio': {   InvntItem: 'N', validFor: 'Y', DfltWH: '01', U_MSSL_TEX: '99', U_MSSL_MVA: '9'},
    'matrices': {   InvntItem: 'Y', validFor: 'Y', U_MSSC_TIFO: null, 
                    BuyUnitMsr: 'NIU', NumInBuy: 1, SalUnitMsr: 'NIU', 
                    NumInSale: 1, U_MSSL_CUM: 'NIU', U_MSSL_TEX: '91', 
                    U_MSSC_COPU: 'N', SellItem: 'N', PrchseItem: 'N',
                    U_MSSL_MVA: '1'},
    'espejo': { InvntItem: 'N', U_MSSC_ESP: 'Y', U_MSSC_CORE: null, 
        U_MSSC_MAR: null, U_MSSC_FAM: null, U_MSSC_SUF: null,
        U_MSSL_TEX: '99', U_MSSL_CUM: 'ZZ'
      },
    'productoproceso': {InvntItem: 'Y', NumInSale: 1, NumInBuy: 1, validFor: 'Y', U_MSSL_TEX: '99', U_MSSL_MVA: '1', U_MSSL_CUM: 'NIU'},
    'mercaderias': {InvntItem: 'Y', validFor: 'Y', U_MSSL_TEX: '01', U_MSSL_MVA: '1', PurPackMsr: 'UNIDAD'},
    // 'mercaderias': {InvntItem: 'Y', validFor: 'Y', U_MSSL_TEX: '01', U_MSSL_MVA: '1'},
    'productoterminado': {InvntItem: 'Y', NumInSale: 1, NumInBuy: 1, validFor: 'Y', U_MSSL_TEX: '02', U_MSSL_MVA: '1', U_MSSL_CUM: 'NIU'},
}


export const agregarCampos = (obj, tipo) => { //LA CONFIGURACION ESTA PARA CREAR NUEVO ARTICULO
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    let copia = JSON.parse(JSON.stringify(obj)) //copia
    if (tipo in datos)
        return {...copia, ...datos[tipo], ...{Emp: company, User_SWC: user}}
    else
        return copia
}

export function filtrarPorCia(data, ciaBuscada) {
    return {
        ...data,
        options: data.options.filter(option => option.cia.includes(ciaBuscada))
    };
}


/**
 * Aqui va, pendiente y eliminado, una sola respuesta
 * Aqui va, aprobado y rechazado, dos respuesta 
 */
function defEstado(s_conta, s_logi, s_cali, s_desp, ItemType){
    return (
    <div className="tw-flex tw-flex-row tw-w-full tw-justify-center">
        <InputGroup className="mb-0 tw-w-full tw-flex tw-justify-center">
            <InputGroup.Text className={`!tw-w-[37px] tw-mx-0 tw-px-[0px] tw-text-[10px] tw-font-semibold tw-flex tw-justify-center ${colores(s_logi)}`}>COMP</InputGroup.Text>
        {(ItemType === 'MERCADERIAS' || ItemType === 'PRODUCTOTERMINADO') && (
            <>
                <InputGroup.Text className={`!tw-w-[37px] tw-mx-0 tw-px-[0px] tw-text-[10px] tw-font-semibold tw-flex tw-justify-center ${colores(s_cali)}`}>CALI</InputGroup.Text>
                <InputGroup.Text className={`!tw-w-[37px] tw-mx-0 tw-px-[0px] tw-text-[10px] tw-font-semibold tw-flex tw-justify-center ${colores(s_desp)}`}>ALMC</InputGroup.Text>
            </>
        )}
            <InputGroup.Text className={`!tw-w-[37px] tw-mx-0 tw-px-[0px] tw-text-[10px] tw-font-semibold tw-flex tw-justify-center ${colores(s_conta)}`}>CONTA</InputGroup.Text>
        </InputGroup>
    </div> 

)
}

// <div className="tw-flex tw-flex-row tw-w-full tw-justify-center tw-gap-2">
//     <div className="tw-flex tw-w-full tw-justify-end tw-gap-0 tw-items-center">
//         <Badge bg={colores(s_logi)} className="tw-px-1">COMP</Badge>
//     </div>

//     {(ItemType === 'MERCADERIAS' || ItemType === 'PRODUCTOTERMINADO') && (
//         <>
//             <div className="tw-flex tw-w-full tw-justify-center tw-gap-0 tw-items-center">
//                 <Badge bg={colores(s_conta)} className="tw-px-1">CALI</Badge>
//             </div>
//             <div className="tw-flex tw-w-full tw-justify-center tw-gap-0 tw-items-center">
//                 <Badge bg={colores(s_cali)} className="tw-px-1">ALMC</Badge>
//             </div>
//         </>
//     )}

//     <div className="tw-flex tw-w-full tw-justify-start tw-gap-0 tw-items-center">
//         <Badge bg={colores(s_desp)} className="tw-px-1">CONTA</Badge>
//     </div>
// </div>

function colores(estado){
    switch (estado) {
        case 'E':
            return 'tw-bg-red-600'
            // return 'danger'
        case 'P':
            return 'tw-bg-yellow-500'
            // return 'warning'
        case 'A':
            return 'tw-bg-green-600'
            // return 'success'
        case 'R':
            return 'tw-bg-gray-500'
            // return 'secondary'
        default:
            return 'tw-bg-gray-500'; // o null, o lanzar un error, según el caso
            // return 'secondary'; // o null, o lanzar un error, según el caso
    }
}

export function definirEstado({s_general, s_conta, s_logi, s_cali, s_desp, ItemType}){
    switch (s_general) {
        case 'M':
            return 'MIGRADO'
        case 'E':
            return 'ELIMINADO'
        case 'P':
            return defEstado(s_conta, s_logi, s_cali, s_desp, ItemType)
        case 'A':
            return defEstado(s_conta, s_logi, s_cali, s_desp, ItemType)
        case 'R':
            return defEstado(s_conta, s_logi, s_cali, s_desp, ItemType)
        default:
            return 'XXX'; // o null, o lanzar un error, según el caso
    }
}



export async function loadCombos({questions_, user}) {
    let copiedQuestions = JSON.parse(JSON.stringify(questions_));

    //Grupo de articulos
    const index_0 = questions_.findIndex(obj => obj.inputName === 'grupo');
    if(index_0>0 && !('loadFrom' in questions_[index_0])){
        const grupo_options = await getGrupoArticulo(questions_[0].answer.toUpperCase())
        copiedQuestions[index_0].options = [...grupo_options]
    }
    
    //fetch proyectos
    const index_1 = questions_.findIndex(obj => obj.inputName === 'proyecto');
    if(index_1>0 && !('loadFrom' in questions_[index_1])){
        const proy_options = await getProjects()
        const proy_options_modified = proy_options.map(item=>({id: item.Proy_Codigo, text: item.Proy_Nombre}))
        copiedQuestions[index_1].options = proy_options_modified
    }
    
    //fetch area responsable
    const index_2 = questions_.findIndex(obj => obj.inputName === 'arearesponsable');
    if(index_2>0 && !('loadFrom' in questions_[index_2])){
        const cc_options = await getAreas()
        copiedQuestions[index_2].options = [...cc_options]
    }
    
    //fetch centro de costo
    const index_15 = questions_.findIndex(obj => obj.inputName === 'centrocosto');
    if(index_15>0 && !('loadFrom' in questions_[index_15])){
        const cc_options = await getCentroCosto({usr: user}) //aqui se tiene que enviar userCode del solicitante
        // console.log(cc_options)
        copiedQuestions[index_15].options = [...cc_options]
    }
    
    
    // fetch unidades de medida
    const index_3 = questions_.findIndex(obj => obj.inputName === 'unidadcompra');
    const index_14 = questions_.findIndex(obj => obj.inputName === 'unidadventa');
    if(index_3>0 || index_14>0){
        const UoMList = await getUnitMeasurements({cType: questions_[0]?.answer?.toUpperCase()})
        if(index_3>0 && !('loadFrom' in questions_[index_3])){
            copiedQuestions[index_3].options = [...UoMList]
        }
        if(index_14>0 && !('loadFrom' in questions_[index_14])){
            copiedQuestions[index_14].options = [...UoMList]
        }
    }

    
    //fetch unidades de medida
    // const index_12 = questions_.findIndex(obj => obj.inputName === 'medidaembalaje');
    // if(index_12>0 && !('loadFrom' in questions_[index_12])){
    //     const UoMList = await getUnitMeasurements()
    //     copiedQuestions[index_12].options = [...UoMList]
    // }
    
    // //fetch marca
    // const index_4 = questions_.findIndex(obj => obj.inputName === 'marca');
    // if(index_4>0 && !('loadFrom' in questions_[index_4])){
    //     const marcas = await getArticleProperties('MARCA')
    //     copiedQuestions[index_4].options = [...marcas]
    // }
    
    // //fetch familia
    // const index_5 = questions_.findIndex(obj => obj.inputName === 'familia');
    // if(index_5>0 && !('loadFrom' in questions_[index_5])){
    //     const familias = await getArticleProperties('FAMILIA')
    //     copiedQuestions[index_5].options = [...familias]
    // }
    
    // // fetch subfamilia
    // const index_6 = questions_.findIndex(obj => obj.inputName === 'subfamilia');
    // if(index_6>0 && !('loadFrom' in questions_[index_6])){
    //     const subfamilias = await getArticleProperties('SUBFAMILIA')
    //     copiedQuestions[index_6].options = [...subfamilias]
    // }
    
    //fetch taxes codes
    const index_7 = questions_.findIndex(obj => obj.inputName === 'impuestocompra');
    const index_8 = questions_.findIndex(obj => obj.inputName === 'impuestoventa');
    if(index_7>0){
        const taxes = await getCommercialTaxes() //Taxes por empresa
        copiedQuestions[index_7].options = [...taxes]
        copiedQuestions[index_8].options = [...taxes]
    }
    
    //fetch taxes codes
    const index_9 = questions_.findIndex(obj => obj.inputName === 'cataexistencia');
    if(index_9>0 && !('loadFrom' in questions_[index_9])){
        const cataExistencias = await getCatalogoExistencias() //catalogo existencias
        copiedQuestions[index_9].options = [...cataExistencias]
    }
    
    //fetch percepcion
    const index_10 = questions_.findIndex(obj => obj.inputName === 'percepcion');
    if(index_10>0 && !('loadFrom' in questions_[index_10])){
        const opcPercepcion = await getPercepcion() //catalogo percepcion
        copiedQuestions[index_10].options = [...opcPercepcion]
    }
    
    //fetch detraccion
    const index_11 = questions_.findIndex(obj => obj.inputName === 'detraccion');
    if(index_11>0 && !('loadFrom' in questions_[index_11])){
        const opcDetraccion = await getDetraccion() //catalogo detraccion
        copiedQuestions[index_11].options = [...opcDetraccion]
    }
    
    //fetch almacenes
    const index_13 = questions_.findIndex(obj => obj.inputName === 'almacen');
    if(index_13>0 && !('loadFrom' in questions_[index_13])){
        const opcAlmacenes = await getAlmacenes() //catalogo detraccion
        copiedQuestions[index_13].options = [...opcAlmacenes]
    }
    
    //fetch responsable
    const index_17 = questions_.findIndex(obj => obj.inputName === 'responsable');
    if(index_17>0 && !('loadFrom' in questions_[index_17])){
        const opcAlmacenes = await getResponsables() //catalogo detraccion
        copiedQuestions[index_17].options = [...opcAlmacenes]
    }

    //fetch intervalo
    const index_18 = questions_.findIndex(obj => obj.inputName === 'intervalo');
    if(index_18>0 && !('loadFrom' in questions_[index_18])){
        const opcIntervalo = await getIntervalo() //intervalo
        copiedQuestions[index_18].options = [...opcIntervalo]
    }
    
    //fetch unidad inventario
    const index_19 = questions_.findIndex(obj => obj.inputName === 'unidadinventario');
    if(index_19>0 && !('loadFrom' in questions_[index_19])){
        const opcUnidadesInv = await getUndInventario() //unidades inventario
        copiedQuestions[index_19].options = [...opcUnidadesInv]
    }

    //fetch clasificacion de gasto
    const index_20 = questions_.findIndex(obj => obj.inputName === 'clasigasto');
    if(index_20>0 && !('loadFrom' in questions_[index_20])){
        const opcClasiGastos = await getClasiGasto() //unidades inventario
        copiedQuestions[index_20].options = [...opcClasiGastos]
    }

    //fetch tipo de gasto para espejo
    const index_21 = questions_.findIndex(obj => obj.inputName === 'gastoespejo');
    if(index_21>0 && !('loadFrom' in questions_[index_21])){
        const opcClasiGastosEspejo = await getGastoEspejo() //unidades inventario
        copiedQuestions[index_21].options = [...opcClasiGastosEspejo]
    }

    //fetch codigo unidad de medida
    const index_22 = questions_.findIndex(obj => obj.inputName === 'codigounidad');
    if(index_22>0 && !('loadFrom' in questions_[index_22])){
        const opcClasiGastosUnidad = await getUnidadMedida() //campos de usuario
        copiedQuestions[index_22].options = [...opcClasiGastosUnidad]
    }

    //fetch area subarea (centro de cost campo de usuario)
    const index_23 = questions_.findIndex(obj => obj.inputName === 'areasubarea');
    if(index_23>0 && !('loadFrom' in questions_[index_23])){
        const opcionesAreaSubArea = await getAreaSubArea() //campos de usuario
        // console.log(opcionesAreaSubArea)
        copiedQuestions[index_23].options = [[...opcionesAreaSubArea?.area], [...opcionesAreaSubArea?.subarea]]
    }
    
    return copiedQuestions
}

export function hayElementosFaltantes(original, input) {
  // Verificamos que todos los elementos de input estén en original
  const todosValidos = input.every(el => original.includes(el));

  // Verificamos si faltan elementos del original
  const faltan = original.some(el => !input.includes(el));

  return todosValidos && faltan;
}


export function reemplazarAsteriscos(base, texto) {
    // Validaciones de tipo
    if (typeof base !== 'string' || typeof texto !== 'string') {
        throw new Error('Ambos parámetros deben ser strings.');
    }

    // Contar cantidad de asteriscos
    const cantidadAsteriscos = (base.match(/\*/g) || []).length;
    if (cantidadAsteriscos === 0) {
        throw new Error('El primer string debe contener al menos un asterisco (*).');
    }

    // Limpiar el segundo input
    const limpio = texto.replace(/\*/g, '');

    // Truncar si excede la cantidad de asteriscos (tomar desde el INICIO)
    const truncado = limpio.slice(0, cantidadAsteriscos);

    // Convertir base a array para reemplazo
    let baseArray = base.split('');
    let j = truncado.length - 1;

    // Reemplazar asteriscos de derecha a izquierda
    for (let i = baseArray.length - 1; i >= 0 && j >= 0; i--) {
        if (baseArray[i] === '*') {
            baseArray[i] = truncado[j];
            j--;
        }
    }

    return baseArray.join('');
}

export function reemplazarConAsteriscos(input1, input2) {
  let start = input1.length - input2.length;
  let resultado = '';

  for (let i = 0; i < input1.length; i++) {
    if (i >= start && input1[i] === input2[i - start]) {
      resultado += '*';
    } else {
      resultado += input1[i];
    }
  }

  return resultado;
}

export function contarSeccionesUnicas(data) {
  const seccionesUnicas = new Set();

  data.forEach(objeto => {
    if (objeto.seccion) {
      seccionesUnicas.add(objeto.seccion);
    }
  });

  return seccionesUnicas.size;
}

export function capPrimeraLetra(palabra) {
    let word = palabra;
    if (!palabra) 
        return '';
    else if(palabra === 'almacen_y_despacho')
        word = 'Almc. y Desp.'
  return word.charAt(0).toUpperCase() + word.slice(1);
}

