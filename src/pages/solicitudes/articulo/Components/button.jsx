import React from 'react'
import { OverlayTrigger, Popover } from 'react-bootstrap'
import Button_Boostrap from 'react-bootstrap/Button';
import { BsChatLeftDotsFill } from 'react-icons/bs';

function ButtonMsg({msg}) {
  return (
     <OverlayTrigger
                trigger="click"
                key={'right'}
                placement={'right'}
                overlay={
                    <Popover id={`popover-positioned-right`}>
                    <Popover.Header as="h3">{`Mensaje ⚠️`}</Popover.Header>
                    <Popover.Body>
                        {msg}
                    </Popover.Body>
                    </Popover>
                }
            >
                <Button_Boostrap 
                    variant="secondary" 
                    size="sm" 
                    className='tw-w-[30px]' 
                    onClick={()=>console.log('Click informativo')}
                    disabled={false}
                >
                    <BsChatLeftDotsFill />
                </Button_Boostrap>
            </OverlayTrigger>
  )
}


export {ButtonMsg}
