import React from "react";
import { Routes, Route } from "react-router-dom";
import { LoginV } from "../pages/login/login";
import ActuaPassword from "../pages/login/cambiocontraseña";
import ProtectedRoute from "../components/utils/ProtectedRoute";
import ReporteItems from "../pages/drawback/drawback";
import SeguimientoImportaciones from "../pages/importaciones/seguimientoimportaciones";
import ConfiguracionWRQ from "../pages/configuracionweb/configuraciones";
import ReporteSolicitudes from "../pages/reporte_solicitudes/reporte";
import Home from "../pages/solicitudes/compra/home";
import NuevoRequerimiento from "../pages/solicitudes/compra/nuevo";
import { RqView } from "../pages/solicitudes/compra/Components/RqView";
// import Home2 from "../pages/solicitudes/articulo/home2";
import { NuevoArticulo } from "../pages/solicitudes/articulo/nuevo";
import { Home2 } from "../pages/solicitudes/articulo/home2";
import { ConfiguracionWCA } from "../pages/configuracionweb/configuracionesCA";

export function MiRutas() {
    return (
        <Routes>
            <Route path="/" element={<LoginV />} />
            <Route element={<ProtectedRoute Redirige={"/"} />} >
                <Route path="/inicio" element={<div/>}/>
            </Route>
            <Route element={<ProtectedRoute Redirige={"/"} />} >
                <Route path="/cambiocontrasena" element={<ActuaPassword />} />
            </Route>
            <Route element={<ProtectedRoute Redirige={"/"} />} >
                <Route path="/reportedrawback" element={<ReporteItems />} />
            </Route>
            <Route element={<ProtectedRoute Redirige={"/"} />} >
                <Route path="/seguimientoimportaciones" element={<SeguimientoImportaciones />} />
            </Route>
            <Route element={<ProtectedRoute Redirige={"/"} />} >
                <Route path="/configuracionwrq" element={<ConfiguracionWRQ />} />
            </Route>
            <Route element={<ProtectedRoute Redirige={"/"} />}>
                <Route path="/listadosolicitudes" element={<ReporteSolicitudes />} />
            </Route>
            
            <Route element={<ProtectedRoute Redirige={"/"} />}>
                <Route path="/bandeja/:tipo" element={<Home />} />
            </Route>
            
            <Route element={<ProtectedRoute Redirige={"/"} />}>
                <Route path="/editarrequerimiento" element={<NuevoRequerimiento />} />
            </Route>
            <Route element={<ProtectedRoute Redirige={"/"} />}>
                <Route path="/nuevasolicitud" element={<NuevoRequerimiento />} />
            </Route>
            <Route element={<ProtectedRoute Redirige={"/"} />}>
                <Route path="/requerimiento" element={<RqView />} />
            </Route>
            {/* Proyecto creacion de articulo */}
                <Route element={<ProtectedRoute Redirige={"/"} />}>
                    <Route path="/bandejarticulo/:tipo" element={<Home2 />} />
                </Route>
                <Route element={<ProtectedRoute Redirige={"/"} />}>
                    <Route path="/gestionarticulos" element={<NuevoArticulo/>}/>
                </Route>
                <Route element={<ProtectedRoute Redirige={"/"} />} >
                    <Route path="/configuracionwca" element={<ConfiguracionWCA />} />
                </Route>
            {/* Fin */}
        </Routes>

    )
}