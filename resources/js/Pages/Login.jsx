import { useForm } from '@inertiajs/react'
import logo from '../../asset/Logo.png'

export default function Login(){

const { data, setData, post, errors } = useForm({
    email:'',
    password:''
})

function submit(e){
    e.preventDefault()
    post('/login')
}

return(

<div className="min-h-screen flex items-center justify-center bg-gray-100">

<div className="w-full max-w-md bg-white shadow-lg rounded-xl p-8">


<div className="text-center mb-6">

<img 
src={logo}
className="w-60 mx-auto mb-3"
/>

<h2 className="text-2xl font-bold text-gray-800">
Login Admin
</h2>

</div>

<form onSubmit={submit} className="space-y-4">

{/* EMAIL */}
<div>

<input
type="email"
placeholder="Email"
className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
onChange={(e)=>setData('email',e.target.value)}
/>

{errors.email && (
<div className="text-red-500 text-sm mt-1">
{errors.email}
</div>
)}

</div>

{/* PASSWORD */}
<div>

<input
type="password"
placeholder="Password"
className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
onChange={(e)=>setData('password',e.target.value)}
/>

</div>

{/* BUTTON */}
<button
type="submit"
className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
>
Login
</button>

</form>

</div>

</div>

)

}