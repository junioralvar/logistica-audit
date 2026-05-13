import React, { useState } from 'react'
import { Button, InputGroup } from 'react-bootstrap';
import Form from 'react-bootstrap/Form';
import { BsSearch } from 'react-icons/bs';
import { BarraBuscadora_arti_, BarraBuscadora_articulos, BarraBuscadora_proveedores, BarraBuscadora_segmentos } from '../../../compra/Components/BarraBuscadora';
import { ButtonMsg } from '../../Components/button';

function InputField({manejaEvento, value, id, disabled}) {
  return (
    <div>
        <Form.Control
            id={id}
            aria-describedby="passwordHelpBlock"
            onChange={manejaEvento}
            value={value}
            size='sm'
            disabled={disabled}
      />
    </div>
  )
}

function InputFieldNumber({manejaEvento, value, id, disabled}) {
  return (
    <div>
        <Form.Control
            type={'number'}
            id={id}
            aria-describedby="passwordHelpBlock"
            onChange={manejaEvento}
            value={value}
            size='sm'
            disabled={disabled}
            min={0}
      />
    </div>
  )
}

function InputFieldClasificacion({manejaEvento, value, id, type, msg}) {
  const [buscadoraText, setBuscadoraText] = useState(value)
  const [results, setResults] = useState([])
  const [buscadoraAtributos, setBuscadoraAtributos] = useState({isLoading: false, inputTextDisabled: (value !== '')})
  const handleBBuscadorAtributos = (obj) => setBuscadoraAtributos((prev)=>({...prev,...obj}))


  //Graba el answer del casillero 
  const onProviderSelected = (e) => {
    if(('secundario' in e) && e?.secundario?.tipo === 'articulos'){
      let sec = e.secundario
      manejaEvento({target: {id: id, value: `${e.id}-${e.text}`, secundario: {ItemCode: e.id , ItemName: e.text, ItmsGrpCod: sec.ItmsGrp.id, Area: sec.Area_Responsable.id}}})
    }else if(('secundario' in e) && e?.secundario?.tipo === 'segmentos'){
      manejaEvento({target: {id: id, value: `${e.text}-${e.id}`}})
    }else if(e?.secundario?.tipo === 'proveedor'){
      console.log({target: {id: id, value: `${e.cardCode}-${e.cardName}`}})
      manejaEvento({target: {id: id, value: `${e.cardCode}-${e.cardName}`}})
    }else if(e?.secundario?.tipo === 'arti_'){
      manejaEvento({target: {id: id, value: e.value}})
    }
  }
  
  //Borra el answer del casillero 
  const handleSearchAgain = () => {
    handleBBuscadorAtributos({inputTextDisabled: false});
    setBuscadoraText('')
    manejaEvento({target: {id: id, value: '', secundario: {ItemCode: null, ItemName: '', ItmsGrpCod: null}}})
}

  return (
    <div>
      <Form.Group
          size='sm'
          // className='tw-h-[31px] tw-flex-col'
          className='tw-h-[31px] tw-flex'
          // style={{ width: 'calc(100% - 42px)' }}
      >
        <InputGroup className="mb-3">
            {  (type === 'segmentos') ? (
                <BarraBuscadora_segmentos 
                    handleBBuscadorAtributos={handleBBuscadorAtributos} 
                    bBuscadoraAtributos={buscadoraAtributos}
                    buscadoraText={buscadoraText}
                    setBuscadoraText={setBuscadoraText}
                    results={results}
                    setResults={setResults}
                    onProviderSelected={onProviderSelected}
                    msg={msg}
                />
            ) : (type === 'articulos') ? (
                  <BarraBuscadora_articulos
                      handleBBuscadorAtributos={handleBBuscadorAtributos} 
                      bBuscadoraAtributos={buscadoraAtributos}
                      buscadoraText={buscadoraText}
                      setBuscadoraText={setBuscadoraText}
                      results={results}
                      setResults={setResults}
                      onProviderSelected={onProviderSelected}
                      msg={msg}
                  />
            ) : (type === 'proveedor') ? (
                  <BarraBuscadora_proveedores
                      handleBBuscadorAtributos={handleBBuscadorAtributos} 
                      bBuscadoraAtributos={buscadoraAtributos}
                      buscadoraText={buscadoraText}
                      setBuscadoraText={setBuscadoraText}
                      results={results}
                      setResults={setResults}
                      onProviderSelected={onProviderSelected}
                      msg={msg}
                      flag={false}
                  />
                ) : (type === 'descripcion') ? (
                    <BarraBuscadora_arti_
                        handleBBuscadorAtributos={handleBBuscadorAtributos} 
                        bBuscadoraAtributos={buscadoraAtributos}
                        buscadoraText={buscadoraText}
                        setBuscadoraText={setBuscadoraText}
                        results={results}
                        setResults={setResults}
                        onProviderSelected={onProviderSelected}
                        msg={msg}
                        flag={false}
                    />
              ) : (<div>vacio</div>)
            }
            {type !== 'descripcion' && (
              <Button variant="outline-secondary" id="button-addon2" className='tw-h-8 tw-py-0' onClick={handleSearchAgain}><BsSearch className='!tw-m-0 !tw-p-0'/></Button>
            )}
        </InputGroup>
        {!!msg && (
          <ButtonMsg msg={msg}/>
        )}
      </Form.Group>
    </div>
  )
}

export {InputField, InputFieldNumber, InputFieldClasificacion}