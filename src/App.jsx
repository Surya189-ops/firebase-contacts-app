import {Navbar} from "../src/components/Navbar";
import {FiSearch} from "react-icons/fi";
import {AiFillPlusCircle} from "react-icons/ai"
import { useState,useEffect } from "react";
import {collection,getDocs, onSnapshot, snapshotEqual} from "firebase/firestore"
import {db} from "./config/firebase";
import { ContactCard } from "./components/ContactCard";
import { AddandUpdate } from "./components/AddandUpdate";
import { useDisclouse } from "./hooks/useDisclouse";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { ContactNotFound } from "./components/ContactNotFound";


const App=()=>{
  const [contacts,setContacts] =useState([]);
  const [open,onClose,onOpen]=useDisclouse();

  const contactsRef=collection(db,"contacts");

  const filteredContacts=(event)=>{
    const value=event.target.value.toLowerCase();
    onSnapshot(contactsRef,(snapshot)=>
      {
          const ContactLists=snapshot.docs.map((doc)=>{
          return {
            id:doc.id,
            ...doc.data(),
          };
        });

      const filteredContacts=ContactLists.filter((contact)=>{
        return contact.name.toLowerCase().includes(value);
      }
          
      );

      setContacts(filteredContacts);
    });
  }


  useEffect(()=>{
    const getContacts=async()=>{
      try{
        
        onSnapshot(contactsRef,(snapshot)=>{
          const ContactLists=snapshot.docs.map((doc)=>{
          return {
            id:doc.id,
            ...doc.data()
          };
        });

          setContacts(ContactLists);
          return ContactLists;
        
        });
        }
      catch(error){
        console.log(error);
      }
    }
    getContacts();
  },[])

  return (
    <>
    <div className="mx-auto max-w-[370px] px-4">
      <Navbar />

      <div className="flex gap-2">
        <div className="flex relative items-center flex-grow">
          <FiSearch className="mx-1 absolute text-white text-3xl"/>
          <input onChange={filteredContacts} type="text" className="flex-grow bg-transparent border border-white h-10 rounded-md text-white pl-9"/>
        </div>

          <AiFillPlusCircle onClick={onOpen} className="cursor-pointer text-5xl text-white"/>

      </div>

    <div className="mt-4 flex flex-col gap-3">{
      contacts.length<=0 ?(
        <ContactNotFound />
      ):
      (
        contacts.map((contact)=>{
        return(
        <ContactCard key={contact.id} contact={contact}/>
      );
    }))
    }</div>  
    
    </div>

    <AddandUpdate open={open} onClose={onClose}/>
    <ToastContainer position="bottom-center"/>
   </>
  );
};

export default App;