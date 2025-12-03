import { useState } from "react";

export const useDisclouse=()=>{
  const [open,setOpen] =useState(false);

  const onOpen=()=>{
    setOpen(true);
  }

  const onClose=()=>{
    setOpen(false);
  }
  return(
    [open,onClose,onOpen]
  );
}