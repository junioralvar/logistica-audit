import axios from "axios";
import { Url } from "../../../../constants/global"
import { get_User_Company } from "../Utils/jwt";
import { getCurrentDate_YY_MM_DD } from "../Utils/calendar";

let urlCL = Url + "/compras_logistica"

async function getItemSap(filtro) {
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    let params = {
        pCia: company,
        pNombre: filtro
    }

    try{
        const response = await axios.get(`${urlCL}/requerimientos/itemsap/${params.pCia}/${params.pNombre}`);
        if (!!response.data && response.status === 200){
            return response.data;
        }else
        {
            return [];
        }
    }catch(error){
        console.log(`An Error ocurred: (getItemSap) _ ${error}`);
        return error?.response?.status
    }
}

async function getCostoCenters() {
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    try{
        // const response = await axios.get(`${urlCL}/requerimientos/centrocostoxusuario/${company}/${'RAGUIRRE'); DESARROLLO
        const response = await axios.get(`${urlCL}/requerimientos/centrocostoxusuario/${company}/${user}`); //PRODUCCION
        if (!!response.data && response.status === 200){
            return response.data;
        }else
        {
            return [];
        }
    }catch(error){
        console.log(`An Error ocurred: (getCostoCenters) _ ${error}`);
        return error?.response?.status
    }
}

async function postNewRequirement(body) {
    try{
        const response = await axios.post(`${urlCL}/requerimientos/nuevo/`, body);
        if (!!response.data && response.status === 201){
            return {data: response.data, status: response.status};
        }else
        {
            return [];
        }
    }catch(error){
        console.log(`An Error ocurred: (postNewRequirement) _ ${error}`);
        return error?.response?.status
    }
}

async function updateRequirement(body){
    try{
        const response = await axios.put(`${urlCL}/requerimientos/actualizar/`, body);
        if (!!response.data && response.status === 202){
            return {data: response.data, status: response.status};
        }else
        {
            return [];
        }
    }catch(error){
        console.log(`An Error ocurred: (updateRequirement) _ ${error}`);
        return error?.response?.status
        }
}


async function deleteRequirement(rq_, centro_costo_id){
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    let body = {
        "cia": company,
        "codigo_rq": Number(rq_),
        "centro_costo_id": centro_costo_id ? centro_costo_id.toString() : null,
        "usuario": user,
        "lineas": []
    }
    try{
        const response = await axios.delete(`${urlCL}/requerimientos/eliminar/`, {data: body});
        if (!!response.data && response.status === 200){
            return {data: response.data, status: response.status};
        }else
        {
            return [];
        }
    }catch(error){
        console.log(`An Error ocurred: (deleteRequirement) _ ${error}`);
        return error?.response?.status
    }
}

async function getUserData() {
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    try{
        const response = await axios.get(`${urlCL}/requerimientos/email/${user}/`);
        if (!!response.data && response.status === 200){
            return response.data;
        }else
        {
            return [];
        }
    }catch(error){
        console.log(`An Error ocurred: (getUserData) _ ${error}`);
        return error?.response?.status
    }
}

async function getPymtCond() {
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    try{
        const response = await axios.get(`${urlCL}/requerimientos/proveedorcondpago/${company}/`);
        if (!!response.data && response.status === 200){
            return response.data;
        }else
        {
            return [];
        }
    }catch(error){
        console.log(`An Error ocurred: (getPymtCond) _ ${error}`);
        return error?.response?.status
    }
}

async function getProviderSap(filtro) {
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    try{
        const response = await axios.get(`${urlCL}/requerimientos/proveedoressap/${company}/${filtro}`); //PRODUCCION
        if (!!response.data && response.status === 200){
            return response.data;
        }else
        {
            return [];
        }
    }catch(error){
        console.log(`An Error ocurred: (getProviderSap) _ ${error}`);
        return [];
    }
}

async function getDataCard(filtro, tipo = 'S') { //S: Solicitante, A: Aprobador
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    let body = {
        cia: company,
        desde: getCurrentDate_YY_MM_DD(filtro.startDate, ''),
        hasta: getCurrentDate_YY_MM_DD(filtro.endDate, ''),
        //usuario: 'EPUGA', //!REGRESAR! //DESARROLLO
        usuario: user, //!REGRESAR! //PRODUCCION
    }
    try{
        if(tipo === 'S'){
            const response = await axios.post(`${urlCL}/requerimientos/totales/`, body); //SOLICITANTE
            if (!!response.data && response.status === 200){
                return response.data;
            }else
            {
                return [];
            }
        }else if(tipo === 'A'){
            const response = await axios.post(`${urlCL}/requerimientos/totalesaprobadores/`, body); //APROBADOR
            if (!!response.data && response.status === 200){
                return response.data;
            }else
            {
                return [];
            }
        }
    }catch(error){
        console.log(`An Error ocurred: (getWholeRequirements) _ ${error}`);
        return error?.response?.status
    }
}

async function getWholeRequirements(filtro) {
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    let body = {
        cia: company,
        desde: getCurrentDate_YY_MM_DD(filtro.startDate, ''),
        hasta: getCurrentDate_YY_MM_DD(filtro.endDate, ''),
        estado: filtro?.estado,
        usuario: user,
        nro_sol: filtro?.nroSol,
    }
    try{
        const response = await axios.post(`${urlCL}/requerimientos/listado/`, body); //PRUEBA
        if (!!response.data && response.status === 200){
            return response.data;
        }else
        {
            return [];
        }
    }catch(error){
        console.log(`An Error ocurred: (getWholeRequirements) _ ${error}`);
        return error?.response?.status
    }
}

async function getPendingRq(filtro) {
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    let body = {
        cia: company,
        desde: getCurrentDate_YY_MM_DD(filtro.startDate, ''),
        hasta: getCurrentDate_YY_MM_DD(filtro.endDate, ''),
        estado: filtro.estado,
        // usuario: 'RAGUIRRE' //DESARROLLO
        usuario: user, //PRODUCCION
        nro_sol: filtro?.nroSol,
    }
    try{
        const response = await axios.post(`${urlCL}/requerimientos/bandejaaprobacion/`, body);
        if (!!response.data && response.status === 202){
            return response.data;
        }else
        {
            return [];
        }
    }catch(error){
        console.log(`An Error ocurred: (getPendingRq) _ ${error}`);
        return error?.response?.status
    }
}

async function getRqData_service(rqId) {
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    try{
        const response = await axios.get(`${urlCL}/requerimientos/${company}/${rqId}`); 
        if (!!response.data && response.status === 202){
            return response.data;
        }else
        {
            return [];
        }
    }catch(error){
        console.log(`An Error ocurred: (getRqData_service) _ ${error}`);
        return error?.response?.status
    }
}

async function upGradeRq_service(codigo_rq, upgraderComments) {
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    let body = {
        cia: company,
        codigo_rq: codigo_rq.toString(),
        usuario_aprueba: user, //PRODUCCION
        // usuario_aprueba: 'RAGUIRRE', //DESARROLLO
        observaciones: upgraderComments
    }

    try{
        const response = await axios.post(`${urlCL}/requerimientos/aprobar/`, body);
        if (!!response.data && response.status === 202){
            return true;
        }else
        {
            return false;
        }
    }catch(error){
        console.log(`An Error ocurred: (upGradeRq_service) _ ${error}`);
        return false
    }
    return false
}

async function rjctRq_service(codigo_rq, upgraderComments) {
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    let body = {
        cia: company,
        codigo_rq: codigo_rq.toString(),
        usuario_aprueba: user, //PRODUCCION
        // usuario_aprueba: 'EPUGA', //DESARROLLO
        observaciones: upgraderComments
    }
    try{
        const response = await axios.delete(`${urlCL}/requerimientos/rechazar/`, {data: body});
        if (!!response.data && response.status === 202){
            return true;
        }else
        {
            return false;
        }
    }catch(error){
        console.log(`An Error ocurred: (rjctRq_service) _ ${error}`);
        return false
    }
    return false
}

async function getCuentaItem(itemCode) {
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    try{
        const response = await axios.get(`${urlCL}/requerimientos/listacuentasxitems/${company}/${itemCode}`);
        if (!!response.data && response.status === 200){
            return response.data;
        }else
        {
            return null;
        }
    }catch(error){
        console.log(`An Error ocurred: (getCuentaItem) _ ${error}`);
        return null
    }
}

async function getCtgyxCuenta(ctaCode) {
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    try{
        const response = await axios.get(`${urlCL}/requerimientos/listacatexcuenta/${company}/${ctaCode}`);
        if (!!response.data && response.status === 200){
            return response.data;
        }else
        {
            return null;
        }
    }catch(error){
        console.log(`An Error ocurred: (getCtgyxCuenta) _ ${error}`);
        return null
    }
}

async function getProjects() {
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    try{
        const response = await axios.get(`${urlCL}/requerimientos/listaproyectos/${company}/%20`);
        if (!!response.data && response.status === 200){
            return response.data;
        }else
        {
            return null;
        }
    }catch(error){
        console.log(`An Error ocurred: (getProjects) _ ${error}`);
        return null
    }
}

async function getAlmacenes() {
    //aca el tipo puede ser: marca, familia y subfamilia
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    try{
        const response = await axios.get(`${urlCL}/articulo/obtener_opciones_almacenes/${company}`); //PRODUCCION
        if (!!response.data && response.status === 200){
            return response.data;
        }else
        {
            return [];
        }
    }catch(error){
        console.log(`An Error ocurred: (getAlmacenes) _ ${error}`);
        return error?.response?.status
    }
}

async function getAreas() {
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    try{
        const response = await axios.get(`${urlCL}/articulo/obtener_opciones_areas/${company}/`); //PRODUCCION
        if (!!response.data && response.status === 200){
            return response.data;
        }else
        {
            return [];
        }
    }catch(error){
        console.log(`An Error ocurred: (getAreas) _ ${error}`);
        return error?.response?.status
    }
}

async function getCatalogoExistencias() {
    //aca el tipo puede ser: marca, familia y subfamilia
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    try{
        const response = await axios.get(`${urlCL}/articulo/obtener_catalogo_existencias/${company}`); //PRODUCCION
        if (!!response.data && response.status === 200){
            return response.data;
        }else
        {
            return [];
        }
    }catch(error){
        console.log(`An Error ocurred: (getCatalogoExistencias) _ ${error}`);
        return error?.response?.status
    }
}

async function getCentroCosto({usr}) {
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    let usrs = !!usr ? usr : user
    try{
        const response = await axios.get(`${urlCL}/articulo/centrocostoxusuario/${company}/${usrs}`); //PRODUCCION
        if (!!response.data && response.status === 200){
            return response.data?.data || [];
        }else
        {
            return [];
        }
    }catch(error){
        console.log(`An Error ocurred: (getCentroCosto) _ ${error}`);
        return error.response.data?.data || [];
    }
}

async function getCommercialTaxes() {
    //aca el tipo puede ser: marca, familia y subfamilia
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    try{
        const response = await axios.get(`${urlCL}/articulo/obtener_impuestos_codigos/${company}`); //PRODUCCION
        if (!!response.data && response.status === 200){
            return response.data;
        }else
        {
            return [];
        }
    }catch(error){
        console.log(`An Error ocurred: (getCommercialTaxes) _ ${error}`);
        return error?.response?.status
    }
}

async function getDetraccion() {
    //aca el tipo puede ser: marca, familia y subfamilia
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    try{
        const response = await axios.get(`${urlCL}/articulo/obtener_opciones_detraccion/${company}`); //PRODUCCION
        if (!!response.data && response.status === 200){
            return response.data;
        }else
        {
            return [];
        }
    }catch(error){
        console.log(`An Error ocurred: (getDetraccion) _ ${error}`);
        return error?.response?.status
    }
}

async function getGrupoArticulo(tipo) {
    //aca el tipo puede ser: marca, familia y subfamilia
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    try{
        const response = await axios.get(`${urlCL}/articulo/obtener_grupo_articulos/${company}/${tipo}`); //PRODUCCION
        if (!!response.data && response.status === 200){
            return response.data;
        }else
        {
            return [];
        }
    }catch(error){
        console.log(`An Error ocurred: (getGrupoArticulo) _ ${error}`);
        return error?.response?.status
    }
}


async function getIntervalo() {
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    try{
        const response = await axios.get(`${urlCL}/articulo/obtener_opciones_intervalo/${company}/`); //PRODUCCION
        if (!!response.data && response.status === 200){
            return response.data;
        }else
        {
            return [];
        }
    }catch(error){
        console.log(`An Error ocurred: (getIntervalo) _ ${error}`);
        return error?.response?.status
    }
}

async function getPercepcion() {
    //aca el tipo puede ser: marca, familia y subfamilia
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    try{
        const response = await axios.get(`${urlCL}/articulo/obtener_opciones_percepcion/${company}`); //PRODUCCION
        if (!!response.data && response.status === 200){
            return response.data;
        }else
        {
            return [];
        }
    }catch(error){
        console.log(`An Error ocurred: (getPercepcion) _ ${error}`);
        return error?.response?.status
    }
}


async function getResponsables() {
    // const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    try{
        const response = await axios.get(`${urlCL}/articulo/obtener_opciones_responsables/`); //PRODUCCION
        if (!!response.data && response.status === 200){
            return response.data;
        }else
        {
            return [];
        }
    }catch(error){
        console.log(`An Error ocurred: (getAreas) _ ${error}`);
        return error?.response?.status
    }
}

async function getUndInventario() {
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    try{
        const response = await axios.get(`${urlCL}/articulo/obtener_opciones_unidades/${company}/`); //PRODUCCION
        if (!!response.data && response.status === 200){
            return response.data;
        }else
        {
            return [];
        }
    }catch(error){
        console.log(`An Error ocurred: (getIntervalo) _ ${error}`);
        return error?.response?.status
    }
}

async function getClasiGasto() {
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    try{
        const response = await axios.get(`${urlCL}/articulo/obtener_clasificacion_gastos/${company}/`); //PRODUCCION
        if (!!response.data && response.status === 200){
            return response.data;
        }else
        {
            return [];
        }
    }catch(error){
        console.log(`An Error ocurred: (getClasiGasto) _ ${error}`);
        return []
    }
}

async function getGastoEspejo() {
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    try{
        const response = await axios.get(`${urlCL}/articulo/obtener_tipogasto_espejo/${company}/`); //PRODUCCION
        if (!!response.data && response.status === 200){
            return response.data;
        }else
        {
            return [];
        }
    }catch(error){
        console.log(`An Error ocurred: (getGastoEspejo) _ ${error}`);
        return []
    }
}

async function getUnidadMedida() {
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    try{
        const response = await axios.get(`${urlCL}/articulo/obtener_codigos_unidadmedida/${company}/`); //PRODUCCION
        if (!!response.data && response.status === 200){
            return response.data;
        }else
        {
            return [];
        }
    }catch(error){
        console.log(`An Error ocurred: (getUnidadMedida) _ ${error}`);
        return []
    }
}

async function getAreaSubArea() {
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    try{
        const response = await axios.get(`${urlCL}/articulo/obtener_area_subarea/${company}/`); //PRODUCCION
        if (!!response.data && response.status === 200){
            return response.data;
        }else
        {
            return [];
        }
    }catch(error){
        console.log(`An Error ocurred: (getAreaSubArea) _ ${error}`);
        return []
    }
}

async function getUnitMeasurements({cType}) {
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    try{
        // const response = await axios.get(`${urlCL}/articulo/obtener_unidades/${company}/${cType}`); //PRODUCCION
        const response = await axios.get(`${urlCL}/articulo/obtener_unidades/${company}/`); //PRODUCCION
        if (!!response.data && response.status === 200){
            return response.data;
        }else
        {
            return [];
        }
    }catch(error){
        console.log(`An Error ocurred: (getUnitMeasurements) _ ${error}`);
        return error?.response?.status
    }
}

async function getBrandByGroup(cGroup) {
    //aca el tipo puede ser: marca, familia y subfamilia
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    try{
        const response = await axios.get(`${urlCL}/articulo/obtener_marca_por_grupo/${company}/${cGroup}`); //PRODUCCION
        if (!!response.data && response.status === 200){
            return response.data;
        }else
        {
            return [];
        }
    }catch(error){
        console.log(`An Error ocurred: (getBrandByGroup) _ ${error}`);
        return error?.response?.status
    }
}

async function getFamilyByBrand(cGroup, cBrand) {
    //aca el tipo puede ser: marca, familia y subfamilia
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    try{
        const response = await axios.get(`${urlCL}/articulo/obtener_familia_por_grupo/${company}/${cGroup}/${cBrand}`); //PRODUCCION
        if (!!response.data && response.status === 200){
            return response.data;
        }else
        {
            return [];
        }
    }catch(error){
        console.log(`An Error ocurred: (getFamilyByBrand) _ ${error}`);
        return error?.response?.status
    }
}

async function getSubFamByFamily(cGroup, cBrand, cFamily) {

    //aca el tipo puede ser: marca, familia y subfamilia
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    try{
        const response = await axios.get(`${urlCL}/articulo/obtener_subfamilia_por_familia/${company}/${cGroup}/${cBrand}/${cFamily}`); //PRODUCCION
        if (!!response.data && response.status === 200){
            return response.data;
        }else
        {
            return [];
        }
    }catch(error){
        console.log(`An Error ocurred: (getSubFamByFamily) _ ${error}`);
        return error?.response?.status
    }
}

async function getItem4Production({pattern}) {
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    try{
        const response = await axios.get(`${urlCL}/articulo/obtener_articulos_produccion/${company}/${pattern}`);
        if (!!response.data && response.status === 200){
            return response.data;
        }else
        {
            return null;
        }
    }catch(error){
        console.log(`An Error ocurred: (getUNSPSC) _ ${error}`);
        return null
    }
}

async function getUNSPSC({pattern}) {
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    try{
        const response = await axios.get(`${urlCL}/articulo/obtener_codigo_segmento/${company}/${pattern}`);
        if (!!response.data && response.status === 200){
            return response.data;
        }else
        {
            return null;
        }
    }catch(error){
        console.log(`An Error ocurred: (getUNSPSC) _ ${error}`);
        return null
    }
}

export {getItemSap, 
        getCostoCenters, 
        getProviderSap, 
        getUserData, 
        postNewRequirement, 
        getWholeRequirements, 
        getRqData_service, 
        getPendingRq, 
        upGradeRq_service, 
        getPymtCond, 
        rjctRq_service, 
        updateRequirement,
        getDataCard,
        deleteRequirement,
        getCuentaItem,
        getCtgyxCuenta,
        getProjects,
        /**metodos de creacion de articulos 🔽 */
        getAlmacenes, //N()
        getAreas, //N()
        getCatalogoExistencias, //N()
        getCentroCosto,  //SI requiere usuario
        getCommercialTaxes,  //N()
        getDetraccion, //N()
        getGrupoArticulo, //N()
        getIntervalo,  //N()
        getPercepcion, //N()
        getResponsables, //N()
        getUndInventario, //N()
        getClasiGasto, //N()
        getUnitMeasurements, //N()
        getBrandByGroup, //N()
        getFamilyByBrand, //N()
        getSubFamByFamily, //N()
        getItem4Production, //N()
        getUNSPSC, //N()
        getGastoEspejo,
        getUnidadMedida,
        getAreaSubArea
    }