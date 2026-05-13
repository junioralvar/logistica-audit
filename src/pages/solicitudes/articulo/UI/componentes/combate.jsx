import { Form, InputGroup } from "react-bootstrap";
import { ButtonMsg } from "../../Components/button";


export const Combate = ({ datosRow, nombre_cbo, manejaEvento, valor_ini, value, disabled, msg, grupoId}) => {
    if(nombre_cbo==='clasigasto'){
        if(grupoId === '-1' || grupoId === undefined){
            const unicos = datosRow.map(item=>({id: item.id, text: item.text})).filter((obj, index, self) =>
                index === self.findIndex(o => o.id === obj.id && o.text === obj.text)
        );
        datosRow = [...unicos]
    }else{
            const filtradosxGrupo = datosRow.filter(item=>item.text2 === grupoId.toString()).map(item=>({id: item.id, text: item.text}))
            datosRow = [...filtradosxGrupo]
        }
    }
    return (
        <div className="tw-w-full tw-flex tw-gap-2">
            <select className="form-select form-select-sm" name={nombre_cbo} onChange={manejaEvento} value={value} disabled={disabled}>
                    {value === '-1' && (
                        <option value="-1" disabled>
                        Seleccione una opción
                        </option>
                    )}
                    {datosRow.map((data, index) =>(<option key={index}  value={data.id}>{data.text}</option>))}
            </select>
            {
                !!msg && (
                    <ButtonMsg msg={msg}/>                                              
                )
            }
        </div>
    );
};

export const AreaSubArea = ({ datosRow, nombre_cbo, manejaEvento, value, disabled, msg, grupoId}) => {
    console.log(nombre_cbo[0])
    return (
        <InputGroup size="sm">
            <InputGroup.Text>Area</InputGroup.Text>
            <select className="form-select form-select-sm" name={`${nombre_cbo}0`} onChange={manejaEvento} value={value[0]} disabled={disabled[0]}>
                {value[0] === '-1' && (
                    <option value="-1" disabled>
                    Seleccione una opción
                    </option>
                )}
                {datosRow[0].map((data, index) =>(<option key={index}  value={data.id}>{data.text}</option>))}
            </select>
            <InputGroup.Text>SubArea</InputGroup.Text>
            <select className="form-select form-select-sm" name={`${nombre_cbo}1`} onChange={manejaEvento} value={value[1]} disabled={disabled[1]}>
                {value[1] === '-1' && (
                    <option value="-1" disabled>
                    Seleccione una opción
                    </option>
                )}
                {datosRow[1].map((data, index) =>(<option key={index}  value={data.id}>{data.text}</option>))}
            </select>
        </InputGroup>
    )

}

