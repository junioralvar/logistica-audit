import { Card} from 'react-bootstrap';
import { AreaSubArea, Combate } from './componentes/combate';
import { InputField, InputFieldClasificacion, InputFieldNumber } from './componentes/inputField';
// import { Basica_BarraBuscadora } from '../../compra/Components/BarraBuscadora';

// import React, { useState } from 'react';
// import { ButtonMsg } from '../Components/button';
// import { ListGroup, Container, Card, Form, Button } from 'react-bootstrap';

const components = {
    combo: ({datosRow, value, onChange, cmbName, valor_ini, disabled, results, msg, grupoId})=>(<Combate datosRow={datosRow} value={value} manejaEvento={onChange} nombre_cbo={cmbName} valor_ini={valor_ini} disabled={disabled} msg={msg} grupoId={grupoId}/>),
    areasubarea: ({datosRow, value, onChange, cmbName, valor_ini, disabled, results, msg, grupoId})=>(<AreaSubArea datosRow={datosRow} value={value} manejaEvento={onChange} nombre_cbo={cmbName} valor_ini={valor_ini} disabled={disabled} msg={msg} grupoId={grupoId}/>),
    text: ({datosRow, value, onChange, cmbName, valor_ini, disabled, results, msg, grupoId})=>(<InputField manejaEvento={onChange} value={value} id={cmbName} disabled={disabled}/>),
    // buscadora: ({datosRow, value, onChange, cmbName, valor_ini, disabled, results, msg, grupoId})=>(<Basica_BarraBuscadora dataFounded={results} handleTextInputChange={onChange} id={cmbName} value={value}/>),
    text_number: ({datosRow, value, onChange, cmbName, valor_ini, disabled, results, msg, grupoId})=>(<InputFieldNumber manejaEvento={onChange} value={value} id={cmbName} disabled={disabled}/>),
    buscadora_modal: ({datosRow, value, onChange, cmbName, valor_ini, disabled, results, msg, grupoId})=>(<InputFieldClasificacion manejaEvento={onChange} value={value} id={cmbName} type={'segmentos'} msg={msg}/>),
    buscadora_articulos: ({datosRow, value, onChange, cmbName, valor_ini, disabled, results, msg, grupoId})=>(<InputFieldClasificacion manejaEvento={onChange} value={value} id={cmbName} type={'articulos'} msg={msg}/>),
    buscadora_proveedor: ({datosRow, value, onChange, cmbName, valor_ini, disabled, results, msg, grupoId})=>(<InputFieldClasificacion manejaEvento={onChange} value={value} id={cmbName} type={'proveedor'} msg={msg}/>),
    buscadora_descripcion: ({datosRow, value, onChange, cmbName, valor_ini, disabled, results, msg, grupoId})=>(<InputFieldClasificacion manejaEvento={onChange} value={value} id={cmbName} type={'descripcion'} msg={msg}/>)
}

function QuestionGeneralUI({data_general=[], handleInputs, dscp_results, llaves, grupoId}) {

    const evaluaEstado = (tipo, valor) => {
        if (tipo !== 'text_number') {
            if(valor != '-1' && valor != ''){
                return '✅'
            }
        }else{
            if(valor > 0){
                return '✅'
            }
        }
        // return '❌'
        return ''
    }
  return (
    <>
        { true && 
            (
            <>
                <Card className="mb-0 tw-border-none">
                    <Card.Body className='tw-p-1'>
                        <Card.Title className='tw-text-base tw-mb-[1px]'><span className='tw-text-xs'>{`1.-`}</span>{data_general[0]?.question}{data_general[0]?.answer != '-1' && data_general[0]?.answer != '' &&  '✅'} </Card.Title>
                        {!!data_general.length && components[data_general[0]?.typeOpc]({
                                                    datosRow: data_general[0]?.options, 
                                                    value: data_general[0]?.answer, 
                                                    onChange: (e)=>{handleInputs({
                                                        orgInputId: data_general[0].id,
                                                        name: e.target.name, 
                                                        value: e.target.value, 
                                                        id: e.target.id,
                                                        secundario: e.target.secundario
                                                    })}, 
                                                    cmbName: data_general[0]?.inputName, 
                                                    valor_ini: '---Seleccione una opción---',
                                                    disabled: data_general[0]?.disabled,
                                                    results: dscp_results,
                                                    msg: data_general[0]?.msg,
                                                    grupoId: grupoId
                                                    })}
                    </Card.Body>
                </Card>
        
                {/* {data_general.slice(1).filter(idy=>(idy.visible)).filter(idw=>(idw?.relatio.)).map((item, index)=>( //aca se resuelve el tema del visible */}
                {/* {
                    
                    console.log(data_general, data_general.slice(1)
                    .filter(idy=>{
                        let visible = idy.visible
                        console.log(visible)
                        return visible
                    }) //aca muestra solo los que tienen activo la opcion visible
                    .filter(idy => {
                        let relacion = (idy.typeOpc === 'combo' && Array.isArray(idy.options) && idy.options.length > 0) || !(idy.typeOpc === 'combo')
                        console.log('nombre: ', idy.question, idy.typeOpc === 'combo', Array.isArray(idy.options), !!idy.options.length, idy.options)
                        return relacion
                    }) // aca muestra solo los que tienens items en opciones
                    // .filter(idy => (('llave' in idy) && (llaves[idy.llave])) || !('llave' in idy))
                    )
                } */}
                {!!data_general.length && data_general
                    .slice(1)
                    .filter(idy=>(idy.visible)) //aca muestra solo los que tienen activo la opcion visible
                    .filter(idy => (idy.typeOpc === 'combo' && Array.isArray(idy.options) && idy.options.length > 0) || !(idy.typeOpc === 'combo')) // aca muestra solo los que tienens items en opciones
                    .filter(idy => (('llave' in idy) && (llaves[idy.llave])) || !('llave' in idy))
                    .map((item, index)=>( //aca se resuelve el tema del visible
                            <Card className="mb-0 tw-border-none" key={item.id}>
                                <hr className='tw-my-1' />
                                <Card.Body className='tw-p-1'>
                                    <Card.Title className='tw-text-base tw-mb-[1px]'>
                                        <span className='tw-text-xs'>{`${index + 2}.-`}</span>{item.question}
                                            {
                                                evaluaEstado(item.typeOpc, item.answer)
                                            }
                                    </Card.Title>
                                    {components[item.typeOpc]({ datosRow: item.options, 
                                                                value: item.answer, 
                                                                onChange: (e)=>{handleInputs({
                                                                    orgInputId: item.id,
                                                                    name: e.target.name, 
                                                                    value: e.target.value, 
                                                                    id: e.target.id
                                                                })}, 
                                                                cmbName: item.inputName, 
                                                                valor_ini: '---Seleccione una opción---',
                                                                disabled: item.disabled,
                                                                results: item.results,
                                                                msg: item.msg,
                                                                grupoId: grupoId
                                                                })}
                                </Card.Body>
                            </Card>
                    ))
                }
            </>
            )
        }
     
    </>
)
}

export {QuestionGeneralUI}



// function QuestionGeneralUI(){
//     return ()
// };

// export {QuestionGeneralUI}

// //   return (
// //     //   {
// //     // }
// //   );

// //   const manejarEnvio = (e) => {
// //     e.preventDefault();
// //     console.log('Respuestas enviadas:', respuestas);
// //   };
// // {/* <Form onSubmit={manejarEnvio}> */}
// // {/* <Form> */}
// // {/* <Button type="submit" variant="primary">Enviar</Button> */}
// // {/* </Form> */}
// // function QuestionGeneralUI({data_general}) {
// //   return (
//     //     <ListGroup>
// //         {data_general.map((item, index)=>(
// //             <ListGroup.Item key={item.question}>
// //                 {item.question}
// //             </ListGroup.Item>
// //         ))}
// //     </ListGroup>
// //   )
// // }

// // export {QuestionGeneralUI}