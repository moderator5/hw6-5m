import axios from 'axios';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { ToastContainer, toast } from 'react-toastify';



const schema = yup.object().shape({
    name: yup.string().required('Введите имя!'), 
    age: yup.string().required('Введите возраст!'),
    password: yup.string().required('Введите пароль').min(6, 'Минимум 6 символов')
})

export default function Form({getUser}) {
    const {register, handleSubmit, formState: {errors}} = useForm({
        resolver: yupResolver(schema)
    });

    const submit = (e) => {
        console.log(e);
        axios.post('http://localhost:5000/user', e)
        .then(() => {getUser()})
        .catch((e) => console.log(e))
        toast.success('Успешно создан пользователь!')
    }
  return (
    <form className="form" onSubmit={handleSubmit(submit)}> 
        <h1>Введит имя и возраст</h1>
        <input {...register('name')} placeholder="Имя" />
        <p className='error'>{errors.name?.message}</p>
        <input {...register('age')} placeholder="Возраст"/>
        <p className='error'>{errors.age?.message}</p>
        <input {...register('password')} placeholder="Введите пароль"/>
        <p className='error'>{errors.password?.message}</p>
        <button type="submit">Submit</button>
        <ToastContainer />
    </form>
  )
}
