import React, { useEffect, useState } from "react";
import { Form, ListGroup, Spinner } from "react-bootstrap";
import {
  getItem4Production,
  getProviderSap,
  getUNSPSC,
} from "../services/rqServices";
import "../style/BarraBuscadora.css";
import { Tooltip } from "@mui/material";
import { useDebounce } from "use-debounce";
import { useDebounceTerm } from "../Utils/useDebonce";

function BarraBuscadora({
  dataFounded: results,
  bBuscadoraAtributos,
  handleOptionSelected,
  handleTextInputChange,
  value,
}) {
  let results_ = Array.isArray(results) ? results : [];
  return (
    <Form.Group className="typeahead-form-group">
      <Form.Control
        type="text"
        autoComplete="off"
        size="sm"
        value={value}
        onChange={handleTextInputChange}
        placeholder="Buscar por código o nombre"
      />
      <ListGroup className="typeahead-list-group">
        {!bBuscadoraAtributos.isNameSelected && results_.length > 0 && (
          <div className="tw-h-80 tw-overflow-y-scroll">
            {results_.map((result) => (
              <ListGroup.Item
                key={result.ItemCode}
                className="typeahead-list-group-item"
                style={{ padding: "5px 10px" }}
                onClick={() =>
                  handleOptionSelected({
                    itemCode: result.ItemCode,
                    itemName: result.ItemName,
                    UOM: result.Und,
                    precio_sin_igv: result?.UltimoPrecio,
                  })
                }
              >
                {`${result.ItemCode}-${result.ItemName}`}
              </ListGroup.Item>
            ))}
          </div>
        )}
        {!results_.length && bBuscadoraAtributos.isLoading && (
          <div className="typeahead-spinner-container">
            <Spinner animation="border" variant="info" />
          </div>
        )}
      </ListGroup>
    </Form.Group>
  );
}

function BarraBuscadora_proveedores({
  handleBBuscadorAtributos,
  bBuscadoraAtributos,
  buscadoraText,
  setBuscadoraText,
  onProviderSelected,
  flag = true,
}) {
  const [results, setResults] = useState([]);

  const handleProvider = (obj) => onProviderSelected(obj);
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounceTerm(searchTerm, 500);

  useEffect(() => {
    if (debouncedSearchTerm.length > 1) {
      performSearch(debouncedSearchTerm);
    } else {
      setResults([]);
    }
  }, [debouncedSearchTerm]);

  const performSearch = async (term) => {
    handleBBuscadorAtributos({ isLoading: true });

    try {
      let response = await getProviderSap(term.toUpperCase());
      setResults(response.slice(0, 10));
    } catch (error) {
      console.log("Error en bùsqueda Proveedor:", error);
      setResults([]);
    } finally {
      handleBBuscadorAtributos({ isLoading: false });
    }
  };

  //cuando escriben en la barra de busqueda
  const handleTextInputChange = async (e) => {
    const nameValue = e.target.value;
    setSearchTerm(nameValue)
    
    // const nameValue = e.target.value;
    setBuscadoraText(nameValue.toUpperCase());
    handleBBuscadorAtributos({ isNameSelected: false });
    // setResults([]);
    // if (nameValue.length > 1) {
    //   handleBBuscadorAtributos({ isLoading: true });
    //   let response = await getProviderSap(nameValue.toUpperCase());
    //   setResults(response.slice(0, 10)); //muestra los 10 primeros resultados
    //   handleBBuscadorAtributos({ isLoading: false });
    // }
  };

  const handleOptionSelected = (obj) => {
    handleProvider(obj);
    setBuscadoraText(`${obj.ruc}-${obj.cardName}`);
    handleBBuscadorAtributos({ inputTextDisabled: true });
    setResults([]);
  };

  // <Form.Group className="typeahead-form-group" style={{ width: 'calc(100% - 42px)' }}>

  return (
    // <Form.Group className="typeahead-form-group tw-w-3/4">
    <Form.Group
      className="typeahead-form-group"
      style={flag ? { width: "75%" } : { width: "calc(100% - 42px)" }}
    >
      <Form.Control
        type="text"
        autoComplete="off"
        size="sm"
        value={buscadoraText}
        onChange={handleTextInputChange}
        placeholder="Buscar por ruc o razon social"
        disabled={bBuscadoraAtributos.inputTextDisabled}
      />
      <ListGroup className="typeahead-list-group">
        {!bBuscadoraAtributos.isNameSelected &&
          results.length > 0 &&
          results.map((result) => (
            <ListGroup.Item
              key={result.CardCode}
              className="typeahead-list-group-item"
              style={{ padding: "5px 10px" }}
              onClick={() =>
                handleOptionSelected({
                  cardCode: result.CardCode,
                  ruc: result.RUC,
                  cardName: result.CardName,
                  condPagoId: result.CondPagoID,
                  condPagoDesc: result.CondPagoDes,
                  moneda: result.Moneda,
                  secundario: { tipo: "proveedor" },
                })
              }
            >
              {`${result.RUC}-${result.CardName}`}
            </ListGroup.Item>
          ))}
        {!results.length && bBuscadoraAtributos.isLoading && (
          <div className="typeahead-spinner-container">
            <Spinner animation="border" variant="info" />
          </div>
        )}
      </ListGroup>
    </Form.Group>
  );
}

function BarraBuscadora_arti_({
  handleBBuscadorAtributos,
  bBuscadoraAtributos,
  buscadoraText,
  setBuscadoraText,
  onProviderSelected,
  flag = true,
}) {
  const [results, setResults] = useState([]);
  const [focused, setFocused] = useState(false);
  const [debounceTextFilter] = useDebounce(buscadoraText, 500);
  const handleProvider = (obj) => onProviderSelected(obj);

  useEffect(() => {
    const doFetch = async () => {
      setResults([]);
      if (buscadoraText.length > 1) {
        handleBBuscadorAtributos({ isLoading: true });
        let response = await getItem4Production({
          pattern: buscadoraText.toUpperCase(),
        }); //aca viene la magia
        setResults(response.slice(0, 10)); //muestra los 10 primeros resultados
        handleBBuscadorAtributos({ isLoading: false });
      }
    };
    doFetch();
  }, [debounceTextFilter]);

  //cuando escriben en la barra de busqueda
  const handleTextInputChange = async (e) => {
    const nameValue = e.target.value;
    handleProvider({
      value: nameValue,
      secundario: { tipo: "arti_" },
    });
    setBuscadoraText(nameValue.toUpperCase());
  };

  const saleDelFoco = () => {
    setFocused(false);
    setResults([]); //limpia la lista cuando sale del foco del input  form
  };

  // <Form.Group className="typeahead-form-group" style={{ width: 'calc(100% - 42px)' }}>

  return (
    // <Form.Group className="typeahead-form-group tw-w-3/4">
    <Form.Group
      className="typeahead-form-group"
      style={flag ? { width: "75%" } : { width: "calc(100% - 42px)" }}
      onFocus={() => setFocused(true)}
      onBlur={saleDelFoco}
    >
      <Form.Control
        type="text"
        autoComplete="off"
        size="sm"
        value={buscadoraText}
        onChange={handleTextInputChange}
      />
      <ListGroup className="typeahead-list-group">
        {!bBuscadoraAtributos.isNameSelected &&
          results.length > 0 &&
          results.map((result) => (
            <ListGroup.Item
              key={result.CardCode}
              className="typeahead-list-group-item"
              style={{ padding: "5px 10px" }}
            >
              {`${result.id}-${result.text}`}
            </ListGroup.Item>
          ))}
        {!results.length && bBuscadoraAtributos.isLoading && (
          <div className="typeahead-spinner-container">
            <Spinner animation="border" variant="info" />
          </div>
        )}
      </ListGroup>
    </Form.Group>
  );
}

function BarraBuscadora_articulos({
  handleBBuscadorAtributos,
  bBuscadoraAtributos,
  buscadoraText,
  setBuscadoraText,
  results,
  setResults,
  onProviderSelected,
  msg,
}) {
  // //cuando escriben en la barra de busqueda
  const handleTextInputChange = async (e) => {
    const nameValue = e.target.value;
    setBuscadoraText(nameValue.toUpperCase());
    // handleBBuscadorAtributos({isNameSelected: false})
    setResults([]); // Limpia lista resultados
    if (nameValue.length > 2) {
      //se copsidera mas de 2 caracteres para empezar la busqueda
      handleBBuscadorAtributos({ isLoading: true });
      let response = await getItem4Production({
        pattern: nameValue.toUpperCase(),
      });
      setResults(response.slice(0, 50)); //muestra los 50 primeros resultados [Aca se tiene que colocar el scroll]
      handleBBuscadorAtributos({ isLoading: false });
    }
  };

  const handleOptionSelected = (obj) => {
    onProviderSelected(obj);
    setBuscadoraText(`${obj.id}-${obj.text}`);
    handleBBuscadorAtributos({ inputTextDisabled: true }); //se desabilita el ingreso de texto
    setResults([]); // limpia items del array results
  };

  return (
    <Form.Group
      className="typeahead-form-group"
      style={{ width: "calc(100% - 42px)" }}
    >
      <Form.Control
        type="text"
        autoComplete="off"
        size="sm"
        value={buscadoraText}
        onChange={handleTextInputChange}
        placeholder="Buscar por nombre o codigo"
        disabled={bBuscadoraAtributos.inputTextDisabled}
      />
      <ListGroup className="typeahead-list-group">
        {results.length > 0 && (
          <div className="tw-h-40 tw-overflow-y-scroll">
            {results.length > 0 &&
              results.map((result) => (
                <ListGroup.Item
                  key={result?.id}
                  className="typeahead-list-group-item"
                  style={{ padding: "5px 10px" }}
                  onClick={() =>
                    handleOptionSelected({
                      id: result.id,
                      text: result.text,
                      secundario: {
                        tipo: "articulos",
                        ItmsGrp: result.ItmsGrp,
                        Area_Responsable: result.Area_Responsable,
                      },
                    })
                  }
                >
                  {`${result.id}-${result?.text}`}
                </ListGroup.Item>
              ))}
          </div>
        )}
      </ListGroup>
    </Form.Group>
  );
}

function BarraBuscadora_segmentos({
  handleBBuscadorAtributos,
  bBuscadoraAtributos,
  buscadoraText,
  setBuscadoraText,
  results,
  setResults,
  onProviderSelected,
  msg,
}) {
  // //cuando escriben en la barra de busqueda
  const handleTextInputChange = async (e) => {
    const nameValue = e.target.value;
    setBuscadoraText(nameValue.toUpperCase());
    // handleBBuscadorAtributos({isNameSelected: false})
    setResults([]); // Limpia lista resultados
    if (nameValue.length > 2) {
      //se copsidera mas de 2 caracteres para empezar la busqueda
      handleBBuscadorAtributos({ isLoading: true });
      let response = await getUNSPSC({ pattern: nameValue.toUpperCase() });
      setResults(response.slice(0, 50)); //muestra los 50 primeros resultados [Aca se tiene que colocar el scroll]
      handleBBuscadorAtributos({ isLoading: false });
    }
  };

  const makeText = ({ cSeg, dSeg, cFam, dFam, cCla, dCla }) => {
    //crea el texto para mostar segmento, familia y clase
    let text = (
      <div>
        {`SEGMENTO:▶️ ${dSeg}`}
        <br />
        {`FAMILIA:▶️ ${dFam}`}
        <br />
        {`CLASE:▶️ ${dCla}`}
      </div>
    );
    return text;
  };

  const handleOptionSelected = (obj) => {
    onProviderSelected(obj);
    setBuscadoraText(`${obj.text}-${obj.id}`);
    handleBBuscadorAtributos({ inputTextDisabled: true }); //se desabilita el ingreso de texto
    setResults([]); // limpia items del array results
  };

  return (
    <Form.Group
      className="typeahead-form-group"
      style={{ width: "calc(100% - 42px)" }}
    >
      <Form.Control
        type="text"
        autoComplete="off"
        size="sm"
        value={buscadoraText}
        onChange={handleTextInputChange}
        placeholder="Buscar por nombre o codigo"
        disabled={bBuscadoraAtributos.inputTextDisabled}
      />
      <ListGroup className="typeahead-list-group">
        {results.length > 0 && (
          <div className="tw-h-40 tw-overflow-y-scroll">
            {results.length > 0 &&
              results.map((result) => (
                <Tooltip
                  key={result?.id}
                  title={makeText({
                    dSeg: result.segmento.text,
                    dFam: result.familia.text,
                    dCla: result.clase.text,
                  })}
                  placement="top-end"
                >
                  <ListGroup.Item
                    className="typeahead-list-group-item"
                    style={{ padding: "5px 10px" }}
                    onClick={() =>
                      handleOptionSelected({
                        id: result.id,
                        text: result.text,
                        secundario: {
                          tipo: "segmentos",
                          c_clase: result.clase.id,
                          c_familia: result.familia.id,
                          c_segmento: result.segmento.id,
                        },
                      })
                    }
                  >
                    {`${result?.text}-${result.id}`}
                  </ListGroup.Item>
                </Tooltip>
              ))}
            {!results.length && bBuscadoraAtributos.isLoading && (
              <div className="typeahead-spinner-container">
                <Spinner animation="border" variant="info" />
              </div>
            )}
          </div>
        )}
      </ListGroup>
    </Form.Group>
  );
}

export {
  BarraBuscadora,
  BarraBuscadora_proveedores,
  BarraBuscadora_articulos,
  BarraBuscadora_segmentos,
  BarraBuscadora_arti_,
};
