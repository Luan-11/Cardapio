import { useEffect, useState } from "react"
import { useFoodDataMutate } from "../../hooks/useFoodDataMutate";
import type { FoodData } from "../../interface/FoodData";

import "./modal.css";

interface InputProps {
  label: string,
  value: string | number,
  updateValue(value: any): void
}

interface ModalProps {
  closeModal(): void
}

const Input = ({label, value, updateValue}: InputProps) => {
  return (
    <>
      <label>{label}</label>
      <input value = {value} onChange = {event => updateValue(event.target.value)}></input>
    </>
  )
}

export function CreateModal({closeModal}: ModalProps){

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState(0);
  const [image, setImage] = useState("");
  const {mutate, isSuccess, isPending}= useFoodDataMutate();

  const submit = () => {
    const foodData: FoodData = {
      title,
      price,
      image
    }
    mutate(foodData )
  }

  useEffect (() => {
    if(!isSuccess) return  
    closeModal();  
  }, [isSuccess])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeModal();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [closeModal]);

  return(
    <div className="modal-overlay" onClick={closeModal}>
      <div className="modal-body" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Cadastre um novo item no cardápio</h2>
          <button 
            type="button"
            className="btn-close" 
            onClick={closeModal} 
            aria-label="fechar"
          >
            &times;
          </button>
        </div>
        
        <form className="input-container">
          <Input label="title" value={title} updateValue={setTitle}/>
          <Input label="price" value={price} updateValue={setPrice}/>
          <Input label="image" value={image} updateValue={setImage}/>
        </form>
        <button onClick={submit} className="btn-secondary" disabled={isPending}>
          {isPending ? 'postando...' : 'postar'}
        </button>
      </div>
    </div>
  );
}