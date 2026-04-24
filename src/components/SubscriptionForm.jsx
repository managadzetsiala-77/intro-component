import React from 'react'
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useForm } from 'react-hook-form';


export default function () {
const schema = yup.object({
name: yup.string().required("First Name cannot be empty").min(2, "min length is 2"),

})
const {
register, 
handleSubmit,
reset,
formState: {errors},
} = useForm({resolver: yupResolver(schema), mode: "onTouched"})
function submit(data) {
    console.log(data);
    reset()
    
}

  return (
    <>
    <div className="w-80 h-96 bg-white rounded-[10px] shadow-[0px_8px_0px_0px_rgba(0,0,0,0.15)] p-6">
        <form onSubmit={handleSubmit(submit)}>
<div className="w-72 h-14 bg-white rounded-[5px] border border-neutral-200 py-3.75  " >
    <div className='flex items-center justify-around'>
    <input className='outline-0' type="text" placeholder='First Name' {...register("name")}/>
    <img className='w-6 h-6' src="/images/info.svg" alt="" /> 
    </div>
   
    <div>
    {errors.name && (<p className="text-red-400">{errors.name.message}</p>)}
    </div>
</div>


<button className="w-72 h-14 bg-emerald-400 rounded-[5px] shadow-[inset_0px_-4px_0px_0px_rgba(0,0,0,0.09)] text-white text-base font-semibold font-['Poppins'] leading-6 tracking-wide">CLAIM YOUR FREE TRIAL</button>
        </form>
    </div>
    
    </>
  )
}
