"use client"
// pages/register.jsx
import { useState,useActionState } from "react";
import { useRouter } from "next/navigation";
import { register } from "@/app/actions/auth";
import Link from "next/link";

export default function Register() {
  const router = useRouter();
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

 /*  const handleSubmit = async (e) => {
    e.preventDefault();

    // Aquí llamas a tu API /auth/register
    try {
      console.log("Register user:", form);
      // Simulamos registro exitoso
      router.push("/login");
    } catch (err) {
      setError("Ocurrió un error, intenta de nuevo");
    }
  }; */


   const [state, formAction, isPending] = useActionState(
    async (prevState: any, formData: FormData) => {
      const res = await register(prevState, formData)
         
      console.log(res)
      if(res && res.data){
        const {username,email,role,_id} = res?.data
        router.push("/dashboard")
      }
      return res
    },
    {errors:{}}
  )
  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-950 text-white">
      <div className="bg-zinc-900 p-10 rounded-2xl w-full max-w-md border border-white/10">
        <h1 className="text-3xl font-bold mb-6 text-center">Register</h1>
        {error && <p className="text-red-500 mb-4">{error}</p>}
        <form action={formAction} className="flex flex-col gap-4">
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={form.username}
            onChange={handleChange}
            className="p-3 rounded-md bg-zinc-800 border border-white/10"
            required
          />
          {Array.isArray((state?.errors as any)?.username) && (
              <p className="mt-1 text-sm text-red-600">{(state?.errors as any).username.join(', ')}</p>
            )}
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
            className="bg-green-600 hover:bg-green-700 py-3 rounded-xl mt-2 font-semibold"
          >
            Register
          </button>
        </form>
        <p className="mt-4 text-gray-400 text-center">
          Ya tienes cuenta?{" "}
          <Link href="/auth/login" className="text-blue-500 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
