import axios from "axios";
import { get_User_Company } from "../../compra/Utils/jwt";
import { Url } from "../../../../constants/global";


async function getAccounts(cxc) {
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    try{
        const response = await axios.get(`${Url}/compras_logistica/articulo/obtener_cuentas/${company}/${cxc}`);
        if (!!response.data && response.status === 200){
            return response.data
        }else
        {
            return []
        }
    }catch(error){
        console.log(`An Error ocurred: (getAccounts) _ ${error}`);
        return []
    }
}

async function getSubfamiliasxGrp(pGrp) {
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    try{
        const response = await axios.get(`${Url}/compras_logistica/articulo/listar_configuracion_subfamilias/${company}/${pGrp}`);
        if (!!response.data && response.status === 200){
            return response.data
        }else
        {
            return []
        }
    }catch(error){
        console.log(`An Error ocurred: (getSubfamiliasxGrp) _ ${error}`);
        return []
    }
}

async function getMarcaFamiliaSubfamilia(grSelected) {
    // {id: 109, text: 'Sub Producto'}
    // console.log(pGrp)
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    const pGrp = grSelected?.id
    try{
        const response = await axios.get(`${Url}/compras_logistica/articulo/listar_marca_familia_subfamilia/${company}/${pGrp}`);
        if (!!response.data && response.status === 200){
            return response.data
        }else
        {
            return []
        }
    }catch(error){
        console.log(`An Error ocurred: (getMarcaFamiliaSubfamilia) _ ${error}`);
        return []
    }
}

async function updateCuentaExistente(params) {
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    const body = {
        Emp: company,
        ...params
    }
    try{
        const response = await axios.patch(`${Url}/compras_logistica/articulo/actualizar_cuentas/`, body);
        if (!!response.data && response.status === 202){    
            return {state: true, msg: response.data}
        }else
        {
            return {state: false, msg: 'Operacion no concretada'}
        }
    }catch(error){
        console.log(`An Error ocurred: (updateCuentaExistente) _ ${error}`);
        return {state: false, msg: JSON.stringify(error.response.data)}
    }
}

async function updateCombinacionSubfamilia(params) {
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    console.log(params)
    const body = {
        Emp: company,
        id: params?.id,
        lencode: params?.lencode,
        precode: params?.precode,
        c_fam: 'XX',
        c_mar: 'XX',
        c_sub: 'XX',
        d_fam: 'XX',
        d_mar: 'XX',
        d_sub: 'XX',
        dgr: 'XX',
        crg: 'XX'
    }
    try{
        const response = await axios.patch(`${Url}/compras_logistica/articulo/actualizar_combinacion_subfamilias/`, body);
        if (!!response.data && response.status === 202){    
            return {state: true, msg: response.data.message}
        }else
        {
            return {state: false, msg: response.data.message}
        }
    }catch(error){
        console.log(`An Error ocurred: (updateCombinacionSubfamilia) _ ${error}`);
        return {state: false, msg: JSON.stringify(error.response.data)}
    }
}

async function deleteCuentaExistente(params) {
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    const body = {
        Emp: company,
        ...params
    }
    try{
        const response = await axios.delete(`${Url}/compras_logistica/articulo/eliminar_cuenta/`, {
            data: body
        });
        if (!!response.data && response.status === 202){    
            return {state: true, msg: response.data}
        }else
        {
            return {state: false, msg: 'Operacion no concretada'}
        }
    }catch(error){
        console.log(`An Error ocurred: (deleteCuentaExistente) _ ${error}`);
        return {state: false, msg: JSON.stringify(error.response.data)}
    }
}

async function deleteSubfamilia(params) {
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    const body = {
        Emp: company,
        ...params
    }
    // {Emp: 'TCN', id: 201}
    try{
        const response = await axios.delete(`${Url}/compras_logistica/articulo/eliminar_combinacion_subfamilia/`, {
            data: body
        });
        if (!!response.data && response.status === 202){    
            return {state: true, msg: response.data}
        }else
        {
            return {state: false, msg: 'Operacion no concretada'}
        }
    }catch(error){
        console.log(`An Error ocurred: (deleteCuentaExistente) _ ${error}`);
        return {state: false, msg: JSON.stringify(error.response.data)}
    }
}

async function crearCuentaxCentroCosto(params, cc) {
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    const body = {
        Emp: company,
        ...{...params,...{Id:0, lencode: 0, precode: 'XX', prccode: cc}} //se colocan datos genericos para pasar el basemodel, lo que importa es el codigo y nombre de la cuenta
    }
    try{
        const response = await axios.post(`${Url}/compras_logistica/articulo/crear_cuenta_cc/`, body);
        if (!!response.data && response.status === 202){    
            return {state: response.data.status, msg: JSON.stringify(response.data)}
        }else
        {
            return {state: response.data.status, msg: 'Operacion no concretada'}
        }
    }catch(error){
        console.log(`An Error ocurred: (crearCuentaxCentroCosto) _ ${error}`);
        return {state: false, msg: JSON.stringify(error.response.data)}
    }
}

async function crearSubFamiliaCodigo({marfamsub, itemGrp}) {
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    const body = {
        Emp: company,
        ...marfamsub,
        crg: itemGrp?.id.toString(),
        dgr: itemGrp?.text.toUpperCase()
    }
    try{
        const response = await axios.post(`${Url}/compras_logistica/articulo/crear_precodigo_subfamilia/`, body);
        if (!!response.data && response.status === 202){    
            return {state: response.data.status, msg: JSON.stringify(response.data)}
        }else
        {
            return {state: response.data.status, msg: 'Operacion no concretada'}
        }
    }catch(error){
        console.log(`An Error ocurred: (crearCuentaxCentroCosto) _ ${error}`);
        return {state: false, msg: JSON.stringify(error.response.data)}
    }
}

async function getGrupoArticulos() {
    const {user, company} = get_User_Company(sessionStorage.getItem('CDTToken'))
    try{
        const response = await axios.get(`${Url}/compras_logistica/articulo/listar_grupo_articulos/${company}/`); //PRODUCCION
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

export {
    getAccounts,
    updateCuentaExistente,
    crearCuentaxCentroCosto,
    deleteCuentaExistente,
    getGrupoArticulos,
    getSubfamiliasxGrp,
    getMarcaFamiliaSubfamilia,
    crearSubFamiliaCodigo,
    deleteSubfamilia,
    updateCombinacionSubfamilia
}