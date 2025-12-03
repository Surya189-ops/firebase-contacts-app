import {IoMdTrash} from "react-icons/io";
import {RiEditCircleLine} from "react-icons/ri";
import {HiOutlineUserCircle} from "react-icons/hi";
import {db} from '../config/firebase'
import { deleteDoc,doc } from "firebase/firestore";
import { AddandUpdate } from "./AddandUpdate";
import {useDisclouse} from '../hooks/useDisclouse';
import {toast} from 'react-toastify';



export const ContactCard=({contact})=>{

  const [open,onClose ,onOpen] =useDisclouse();

  
  const deleteContact=async(id)=>{
    try{
      await deleteDoc(doc(db,"contacts",id));
      toast.success("Contact Deleted");
    }
    catch(error){
      console.log(error);
    }
  }

  return(
      <>
        <div className="bg-yellow flex justify-between items-center p-2 rounded-lg">

          <div className="flex gap-2">
            <HiOutlineUserCircle className="text-4xl text-orange"/>

            <div className="">
              <h2 className="font-medium">{contact.name}</h2>
              <p className="text-sm">{contact.email}</p>
            </div>

          </div>

          <div className="flex text-3xl">
            <RiEditCircleLine onClick={onOpen} className="cursor-pointer"/>
            <IoMdTrash className="text-orange cursor-pointer" onClick={()=>deleteContact(contact.id)}/>
          </div>
        </div>
        <AddandUpdate contact={contact} isUpdate open={open} onClose={onClose}/>
      </>
    );
};