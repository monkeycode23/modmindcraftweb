"use client"
// pages/login.jsx

import { useActionState, useState  } from 'react'
import { login } from '@/app/actions/auth';

import { useRouter } from "next/navigation";
import Link from 'next/link';

export default function Login() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  //  const {setUser,setToken} = useUserStore()

  const [state, formAction, isPending] = useActionState(
    async (prevState: any, formData: FormData) => {
      const res = await login(prevState, formData)     
      console.log(res)
      if(res && res.data){
        const {username,email,role,_id} = res?.data
        router.push("/dashboard")
      }
      return res
    },
    {errors:{}}
  )

 /*  const handleSubmit = async (e) => {
    e.preventDefault();

    // Aquí llamas a tu API /auth/login
    try {
      // Simulación de login
      if (form.email === "admin@example.com" && form.password === "123456") {
        router.push("/dashboard"); // redirige al dashboard
      } else {
        setError("Email o contraseña incorrecta");
      }
    } catch (err) {
      setError("Ocurrió un error, intenta de nuevo");
    }
  };
 */
  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-950 text-white">
      <div className="bg-zinc-900 p-10 rounded-2xl w-full max-w-md border border-white/10">
        <h1 className="text-3xl font-bold mb-6 text-center">Login</h1>
        {error && <p className="text-red-500 mb-4">{error}</p>}

        <form action={formAction} className="flex flex-col gap-4">
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="p-3 rounded-md bg-zinc-800 border border-white/10"
            required
          />
          {Array.isArray((state?.errors as any)?.email) && (
              <p className="mt-1 text-sm text-red-600">{(state?.errors as any).email.join(', ')}</p>
            )}
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className="p-3 rounded-md bg-zinc-800 border border-white/10"
            required
          />
          {Array.isArray((state?.errors as any)?.password) && (
              <p className="mt-1 text-sm text-red-600">{(state?.errors as any).password.join(', ')}</p>
            )}
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 py-3 rounded-xl mt-2 font-semibold"
          >
           {isPending ? "entrando..." : "login"}
          </button>
        </form>
        <p className="mt-4 text-gray-400 text-center">
          No tienes cuenta?{" "}
          <Link href="/auth/register" className="text-blue-500 hover:underline">
            Regístrate
          </Link>
        </p>
      </div>
    </div>
  );
}
