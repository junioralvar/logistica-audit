import React, { useState, useContext } from "react";
import { useMediaQuery } from "react-responsive";

import {
  Header,
  Menu_bar,
  Bt_menu,
  Nav,
  Ul,
  Li,
  A,
  Span,
  Caret,
  Children,
  Children_Li,
  Children_A,
  Children_Span,
} from "./NavbarV1.elements";

import "./navbarV1_Tecnopress.css";
import "./static/fonts.css";

import { NavLink } from "react-router-dom";
import { ProductionContext } from "../../../Context/ProduccionContext.jsx";

const NavbarV1 = () => {
  const [activeNav, setActiveNav] = useState("nav_menu");
  const isReprocesoMobil = useMediaQuery({ query: "(max-width: 800px)" });
  const [activeChildren, setActiveChildren] = useState("children");
  const { logoC } = useContext(ProductionContext);

  const navToggle = () => {
    activeNav === "nav_menu"
      ? setActiveNav("nav_menu nav_active")
      : setActiveNav("nav_menu");
  };

  const childrenToggle = () => {
    activeChildren === "children"
      ? setActiveChildren("children children_active")
      : setActiveChildren("children");

    console.log(activeChildren);
  };

  const clearCredentials = () => {
    sessionStorage.removeItem("CDTToken");
    sessionStorage.removeItem("Logo");
  };

  return (
    <header>
      <div className={"menu_bar"}>
        <a href="#" className={"bt-menu"}>
          <span className={"icon-menu"} onClick={navToggle}></span>
          <img src={logoC} className="LogoEmpresa" />
        </a>
      </div>

      {/*<img src={meLogo} className="LogoEmpresa" />*/}

      <nav className={activeNav}>
        <ul>
          <li className={"submenu"}>
            <NavLink
              to=""
              onClick={() => {
                childrenToggle;
              }}
            >
              <span className={"icon-options"}></span>Aplicaciones
              <span className={"caret icon-chevron-thin-down"}></span>
            </NavLink>
            <ul className={activeChildren}>
              <li className={isReprocesoMobil ? "submenu" : "parent"}>
                <NavLink to="#" onClick={childrenToggle}>
                  Importaciones<span className="expand reprocesoflecha"></span>
                </NavLink>
                <ul className={isReprocesoMobil ? activeChildren : "child"}>
                  <li>
                    <NavLink to="/seguimientoimportaciones">
                      Seguimiento
                    </NavLink>
                  </li>
                </ul>
              </li>
              <li className={isReprocesoMobil ? "submenu" : "parent"}>
                <NavLink to="#" onClick={childrenToggle}>
                  DrawBack<span className="expand reprocesoflecha"></span>
                </NavLink>
                <ul className={isReprocesoMobil ? activeChildren : "child"}>
                  <li>
                    <NavLink to="/reportedrawback">Reporte</NavLink>
                  </li>
                </ul>
              </li>
              <li className={isReprocesoMobil ? "submenu" : "parent"}>
                <NavLink to="#" onClick={childrenToggle}>
                  Requerimientos<span className="expand reprocesoflecha"></span>
                </NavLink>
                <ul className={isReprocesoMobil ? activeChildren : "child"}>
                  {/* <li><NavLink to="/nuevasolicitud">Nueva compra</NavLink></li> */}
                  {/* <li><NavLink to="/bandejasolicitudes">Bandeja</NavLink></li> */}
                  <li>
                    <NavLink to="/bandeja/solicitar">Crear</NavLink>
                  </li>
                  <li>
                    <NavLink to="/bandeja/aprobar">Aprobar</NavLink>
                  </li>
                </ul>
              </li>
              <li className={isReprocesoMobil ? "submenu" : "parent"}>
                <NavLink to="#" onClick={childrenToggle}>
                  Articulos<span className="expand reprocesoflecha"></span>
                </NavLink>
                <ul className={isReprocesoMobil ? activeChildren : "child"}>
                  <li>
                    <NavLink to="/bandejarticulo/solicitar">Crear</NavLink>
                  </li>
                  <li>
                    <NavLink to="/bandejarticulo/aprobar">Aprobar</NavLink>
                  </li>
                </ul>
              </li>
            </ul>
          </li>
          <li className={"submenu"}>
            <NavLink
              to=""
              onClick={() => {
                childrenToggle;
              }}
            >
              <span className={"icon-options"}></span>Configuraciones
              <span className={"caret icon-chevron-thin-down"}></span>
            </NavLink>
            <ul className={activeChildren}>
              <li className={isReprocesoMobil ? "submenu" : "parent"}>
                <NavLink to="#" onClick={childrenToggle}>
                  Configuracion WRQ
                  <span className="expand reprocesoflecha"></span>
                </NavLink>
                <ul className={isReprocesoMobil ? activeChildren : "child"}>
                  <li>
                    <NavLink to="/configuracionwrq">Centros de costo</NavLink>
                  </li>
                  <li>
                    <NavLink to="/listadosolicitudes">
                      Listado requerimientos
                    </NavLink>
                  </li>
                </ul>
              </li>
              <li className={isReprocesoMobil ? "submenu" : "parent"}>
                <NavLink to="#" onClick={childrenToggle}>
                  Configuracion WCA
                  <span className="expand reprocesoflecha"></span>
                </NavLink>
                <ul className={isReprocesoMobil ? activeChildren : "child"}>
                  <li>
                    <NavLink to="/configuracionwca">
                      Cuentas y Subfamilias
                    </NavLink>
                  </li>
                  {/* <li><NavLink to="/listadosolicitudes">Listado requerimientos</NavLink></li> */}
                </ul>
              </li>
            </ul>
          </li>
          {/*                   
                    <li className={"submenu"}>
                        <NavLink to="" onClick={childrenToggle}><span className={"icon-options"}></span>Configuracion<span className={"caret icon-chevron-thin-down"}></span></NavLink>
                        <ul className={activeChildren}>
                            <li><NavLink to="/tiporq"><span className={"icon-home"}></span>Tipo Requerimiento</NavLink></li>
                        </ul>
                    </li>
                    */}
          <li className={"submenu"}>
            <NavLink to="" onClick={childrenToggle}>
              <span className={"icon-options"}></span>Usuario
              <span className={"caret icon-chevron-thin-down"}></span>
            </NavLink>
            {/*<ul className={'children'}>*/}
            <ul className={activeChildren}>
              <li>
                <NavLink to="/cambiocontrasena">
                  Cambio de Contraseña
                  <span className={"icon-dot-single"}></span>
                </NavLink>
              </li>
              <li>
                <NavLink to="/">
                  Inicio de Sesion<span className={"icon-dot-single"}></span>
                </NavLink>
              </li>
            </ul>
          </li>
          <li onClick={clearCredentials}>
            <NavLink to="http://192.168.5.121/">
              <span className={"icon-mail"}></span>Salir
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default NavbarV1;
