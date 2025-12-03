import { AiOutlineClose } from "react-icons/ai";

import {createPortal} from 'react-dom';

export const Model = ({ open, onClose ,children }) => {
  return createPortal(
    <>
      {open &&
        <div  className="grid place-items-center absolute top-0 z-40 h-screen w-screen backdrop-blur">
          <div className="relative z-50 min-h-[200px] min-w-[80%] bg-white p-4 m-auto">
            <div className="flex justify-end">
                  <AiOutlineClose onClick={onClose} className="text-2xl cursor-pointer " />
            </div>
            
            <div className="mt-2">
              {children}
            </div>
            
          </div>

        </div>
      }
    </>
  ,document.getElementById("modal-root"));
}