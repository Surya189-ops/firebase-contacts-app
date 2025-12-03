import {Model} from './Model';
import {Formik,Form,Field, ErrorMessage} from 'formik';
import {db} from '../config/firebase'
import { addDoc,collection, updateDoc ,doc} from 'firebase/firestore';
import { toast } from 'react-toastify';
import * as Yup from 'yup';

const contactSchemaValidation=Yup.object().shape({
  name:Yup.string().required("Name is Required"),
  email:Yup.string().email("Invalid Email").required("Email is Required")
});

export const AddandUpdate=({isUpdate,open ,onClose,contact})=>{

  const addContact=async(contact)=>{
    try{
      const contactRef=collection(db,"contacts");
      await addDoc(contactRef,contact);
      toast.success("Contact Added Successfully")
      onClose();
    }
    catch(error){
      console.log(error);
    }
  }

  const updateContact=async(contact,id)=>{
    try{
      const contactRef=doc(db,"contacts",id);
      await updateDoc(contactRef,contact);
      toast.success("Contact Updated Successfully");
      onClose();
    }
    catch(error){
      console.log(error);
    }
  }
  return(
    <div>
      <Model open={open} onClose={onClose} >
        <Formik
         validationSchema={contactSchemaValidation}
         initialValues={isUpdate?
        {
          name:contact.name,
          email:contact.email
        }:{
          name:"",
          email:""
        }} onSubmit={(values)=>{
          console.log(values);
          isUpdate?updateContact(values,contact.id) :addContact(values);
        }}>
          <Form className='flex flex-col justify-end gap-4'>
            <div className='flex flex-col gap-1'>
              <label htmlFor='name'>Name</label>
              <Field className='border h-10 rounded' name='name'/>
              <div className='text-red-500 text-xs'>
                <ErrorMessage name="name" />
              </div>
            </div>

            <div className='flex flex-col gap-1'>
              <label htmlFor='email'>Email</label>
              <Field className='border h-10 rounded' name='email'/>
              <div className='text-red-500 text-xs'>
                <ErrorMessage name="email" />
              </div>
            </div>

            <button className='bg-orange px-3 py-1.5 self-end border'>
              {isUpdate?'update':'add'} contact
            </button>
          </Form>
        </Formik>
      </Model>
    </div>
  );
}