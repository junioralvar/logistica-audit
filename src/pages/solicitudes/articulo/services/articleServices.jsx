import axios from "axios";
import { getCurrentDate_YY_MM_DD } from "../../compra/Utils/calendar"
import { get_User_Company } from "../../compra/Utils/jwt"
import { Url } from "../../../../constants/global";

async function verificarPermisoCreador() {
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    try{
        const response = await axios.post(`${Url}/compras_logistica/articulo/obtener_permiso_creador/`, {User_SWC: user}); //PRUEBA
        
        console.log(`${Url}/articulo/obtener_permiso_creador/`)

        if (!!response.data && response.status === 200){
            return response.data;
        }else
        {
            return [];
        }
    }catch(error){
        console.log(`An Error ocurred: (verificarPermisoCreador) _ ${error}`);
        return error?.response?.status
    }
}

async function getWholeRequestsArt({filtro, tipo}) {
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    let body = {
        User_SWC: user,
        Emp: company,
        F_start: getCurrentDate_YY_MM_DD(filtro.startDate, ''),
        F_end: getCurrentDate_YY_MM_DD(filtro.endDate, ''),
        estado: filtro?.estado,
        tipo: tipo,
        nro: filtro.nroSol
    }
    try{
        const response = await axios.post(`${Url}/compras_logistica/articulo/obtener_lista_solicitudes/`, body); //PRUEBA
        if (!!response.data && response.status === 200){
            return response.data;
        }else
        {
            return [];
        }
    }catch(error){
        console.log(`An Error ocurred: (getWholeRequestsArt) _ ${error}`);
        return error?.response?.status
    }
}

async function getDataCardArt({filtro, tipo}) {
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    let body = {
        User_SWC: user,
        Emp: company,
        F_start: getCurrentDate_YY_MM_DD(filtro.startDate, ''),
        F_end: getCurrentDate_YY_MM_DD(filtro.endDate, ''),
        tipo: tipo,
    }
    try{
        const response = await axios.post(`${Url}/compras_logistica/articulo/obtener_totales_tarjetas/`, body); //SOLICITANTE
        if (!!response.data && response.status === 200){
            return response.data;
        }else
        {
            return [];
        }
    }catch(error){
        console.log(`An Error ocurred: (getDataCardArt) _ ${error}`);
        return error?.response?.status
    }
}


async function deleteRequirementArt(rqId_){
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    let body = {
            "Emp": company,
            "User_SWC": user,
            "Id": rqId_
        }
    try{
        const response = await axios.delete(`${Url}/compras_logistica/articulo/eliminar_articulo/`, {data: body});
        if (!!response.data && response.status === 202){
            return response.data
        }else
        {
            return [];
        }
    }catch(error){
        console.log(`An Error ocurred: (deleteRequirementArt) _ ${error}`);
        return error?.response?.status
    }
}

async function getRequirementArt(body_){
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    let body = {...{
                    "Emp": company,
                    "User_SWC": user.toUpperCase()
                }, ...body_}
    try{
        const response = await axios.get(`${Url}/compras_logistica/articulo/obtener_articulo/`, {params: body});
        if (!!response.data && response.status === 200){
            return response.data
        }else
        {
            return [];
        }
    }catch(error){
        console.log(`An Error ocurred: (getRequirementArt) _ ${error}`);
        return error?.response?.status
    }
}

async function getFileQuotation(bd){
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))

    let body = {
        ...bd, ...{Emp: company}
    }

    try{
        const response = await axios.get(`${Url}/compras_logistica/articulo/obtener_cotizacion/`, {
            params: body,
            responseType: 'blob'
        });
        if (!!response.data && response.status === 200 && response.data.size !== 0){
            return response.data
        }else
        {
            return null;
        }
    }catch(error){
        console.log(`An Error ocurred: (getFileQuotation) _ ${error}`);
        return null
    }
}

async function getTipoGastosArt(ItemType, cGroup, cCosto) { //obtiene tipo gasto por centro de costo, tipo de articulo y empresa
    //aca el tipo puede ser: 1 o 2: 2 para tipos de articulos que nos son trabajo en curso y 1 para el resto
    const code = {
        gasto: 1,
        trabajocurso: 2,
        servicio: 1,
    }
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    let cCode = code[ItemType]
    try{
        const response = await axios.get(`${Url}/compras_logistica/articulo/obtener_opciones_tipogasto/${company}/${cCosto}/${cCode}/${cGroup}`); //PRODUCCION
        if (!!response.data && response.status === 200){
            return response.data;
        }else
        {
            return [];
        }
    }catch(error){
        console.log(`An Error ocurred: (getTipoGastos) _ ${error}`);
        return error?.response?.status
    }
}


async function saveQuotation({body, Id}) { //archivo PDF
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    const formData = new FormData();
    formData.append('file', body);
    let fileName = `COT_${company}_${Id.toString()}.pdf`
    try{
        const response = await axios.post(`${Url}/compras_logistica/articulo/registrar_cotizacion/${fileName}/`, formData, {
            headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });
        if (!!response.data && response.status === 200){
            return {state:true, msg: JSON.stringify(response.data.message)};
        }else
        {
            return {state:false, msg: JSON.stringify(response.data)};
        }
    }catch(error){
        console.log(error);
        return {state:false, msg: !!error.response ? JSON.stringify(error.response.data) : 'error'};
    }
}

async function deleteQuotation({Id}) { //archivo PDF
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    let fileName = `COT_${company}_${Id.toString()}.pdf`
    try{
        const response = await axios.delete(`${Url}/compras_logistica/articulo/eliminar_cotizacion/${fileName}/`);
        if (!!response.data && response.status === 202  ){
            return {state:true, msg: 'Eliminado correctamente'};
        }else
        {
            return {state:false, msg: 'Problemas para eliminar archivo'};
        }
    }catch(error){
        console.log(error);
        return {state:false, msg: !!error.response ? JSON.stringify(error.response.data) : 'error'};
    }
}

async function saveArticleRequest({body}) { //Esto se ejecuta la primera vez que registra la solicitud
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    let payload = {
        ...body, ...{Emp: company, User_SWC: user.toUpperCase()}
    }
    try{
        const response = await axios.post(`${Url}/compras_logistica/articulo/registrar_articulo/`, payload);
        if (!!response.data && response.status === 202){
            return {state:true, msg: JSON.stringify(response.data.message), Id: response.data.Id};
        }else
        {
            return {state:false, msg: JSON.stringify(response.data)};
        }
    }catch(error){
        return {state:false, msg: !!error.response ? JSON.stringify(error.response.data) : 'error'};
    }
}

async function updateArticleRequest({body}) {
    let payload = {
        ...body, ...{User_SWC: ''} //en este caso no importa si el userSWC no figura
    }
    try{
        const response = await axios.patch(`${Url}/compras_logistica/articulo/actualizar_articulo/`, payload);
        if (!!response.data && response.status === 202){
            return {state:true, msg: JSON.stringify(response.data.message)};
        }else
        {
            return {state:false, msg: JSON.stringify(response.data)};
        }
    }catch(error){
        console.log(error);
        return {state:false, msg: !!error.response ? JSON.stringify(error.response.data) : 'error'};
    }
}

async function rejectRequest({Id, Comments}) {
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    let body = {
        User_SWC: user,
        Emp: company,
        Id: Id,
        Comments: Comments
    }
    try{
        const response = await axios.post(`${Url}/compras_logistica/articulo/rechazar_solicitud/`, body);
        if (!!response.data && response.status === 202){
            return {state:true, msg: JSON.stringify(response.data.message)};
        }else
        {
            return {state:false, msg: JSON.stringify(response.data)};
        }
    }catch(error){
        console.log(`An Error ocurred: (rejectRequest) _ ${error}`);
        return error?.response?.status
    }
}

async function acceptRequest({Id, Comments, ItemCode}) {
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    let body = {
        User_SWC: user,
        Emp: company,
        Id: Id,
        Comments: Comments,
        ItemCode: ItemCode
    }
    try{
        const response = await axios.post(`${Url}/compras_logistica/articulo/aprobar_solicitud/`, body);
        if (!!response.data && response.status === 202){
            return {state:true, msg: (response.data.message)};
        }else
        {
            return {state:false, msg: (response.data.message)};
        }
    }catch(error){
        console.log(`An Error ocurred: (acceptRequest) _ ${error}`);
        const { state, message } = error.response.data;
        return {state:state, msg: message};
    }
}

export {
    getWholeRequestsArt, 
    deleteRequirementArt, 
    getRequirementArt, 
    getTipoGastosArt,
    saveArticleRequest,
    updateArticleRequest,
    saveQuotation,
    getFileQuotation,
    deleteQuotation,
    getDataCardArt,
    rejectRequest,
    acceptRequest,
    verificarPermisoCreador
}