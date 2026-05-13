import React from 'react'
import { ListGroup } from 'react-bootstrap'
import Button_Boostrap from 'react-bootstrap/Button';
import { BsChatLeftDotsFill, BsEyeFill, BsLockFill, BsUnlockFill } from 'react-icons/bs';
import OverlayTrigger from 'react-bootstrap/OverlayTrigger';
import Popover from 'react-bootstrap/Popover';

function TipoArticulo({value, onChange, options, unLockForm, loadingForm, botonRefMensaje}) {

  return (
    <ListGroup horizontal className='tw-w-full' style={{width: 360}}>
        <ListGroup.Item className='tw-p-1 tw-flex tw-items-center tw-justify-center' style={{width: 90}}>
            <h6 className='tw-my-0 tw-text-sm tw-font-semibold'>Tipo articulo</h6>
        </ListGroup.Item>
        <ListGroup.Item className='tw-p-1 tw-flex tw-items-center tw-justify-center' style={{flex: 3/3}}>
            <select 
                id="options" 
                value={value} 
                onChange={onChange}
                disabled={!(value === '-1')} //Si selecciona una opcion, se bloquea el combo
                className='tw-w-44 tw-text-sm'
            >
                {value === '-1' && (
                    <option value="-1">-- Seleccione una opción --</option>
                )}
                {options?.map(((idx, index)=>(
                    <option value={idx.id} key={(index+2).toString()}>{idx.text}</option>
                )))}
            </select>
        </ListGroup.Item>
        <ListGroup.Item className='tw-p-1' style={{width: 40}}>
            <Button_Boostrap 
                variant="success" 
                size="sm" 
                className='tw-w-[30px]' 
                onClick={unLockForm}
                disabled={(value === '-1') || loadingForm}
                >
                {value === '-1' ? (
                        <BsUnlockFill/>
                    ): (
                        <BsLockFill/>
                    )}
            </Button_Boostrap>
        </ListGroup.Item>

        <ListGroup.Item className='tw-p-1' style={{width: 40}}>
            <OverlayTrigger
                trigger="click"
                key={'right'}
                placement={'right'}
                overlay={
                    <Popover id={`popover-positioned-right`}>
                    <Popover.Header as="h3">{`Mensaje ⚠️`}</Popover.Header>
                    <Popover.Body>
                        🙋‍♂️ Para inventariable nuevo, contactar con el area de contabilidad
                        {/* Contactar con area contabilidad para creación de artículo */}
                    </Popover.Body>
                    </Popover>
                }
            >
                <Button_Boostrap 
                    variant="secondary" 
                    size="sm" 
                    className='tw-w-[30px]' 
                    onClick={()=>console.log('---line65')}
                    disabled={false}
                    ref={botonRefMensaje}
                    >
                        <BsChatLeftDotsFill />
                </Button_Boostrap>
            </OverlayTrigger>
        </ListGroup.Item>

    </ListGroup>
  )
}

export {TipoArticulo}