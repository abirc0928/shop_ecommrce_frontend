"use client"

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import FormField from "@/components/auth/FormField";
import { api } from "@/lib/api";
import { toast } from "react-toastify";

const fields = [
    { label: "Full Name", name: "name", placeholder: "Enter your full name" },
    { label: "Email Address", name: "email", type: "email", placeholder: "Enter your email" },
    { label: "Password", name: "password", type: "password", placeholder: "Enter your password" },
    { label: "Confirm Password", name: "password_confirmation", type: "password", placeholder: "Confirm your password" },
];

export default function RegisterPage() {
    const router = useRouter();

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);


    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            const formData = new FormData(e.currentTarget);
            const regData = Object.fromEntries(formData.entries());

            const response = await api.post("/auth/register", regData);

            console.log(response)
            if(response.status){
                toast.success('Account Created successful!')
                router.push('/login')
            }else{
                router.push('/register')
            }
        } catch (error) {
            setError(error.message || "Login failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="flex min-h-[75vh] items-center justify-center bg-[#F2F0F1] px-4 py-12">
            <div className="w-full max-w-md rounded-[24px] bg-white p-6 shadow-sm md:p-10">
                <div className="text-center">
                    <h1 className="font-display text-3xl md:text-4xl">CREATE ACCOUNT</h1>
                    <p className="mt-3 text-sm text-black/60">Join SHOP.CO and discover your style</p>
                </div>

                <form className="mt-8 space-y-5" onClick={handleSubmit}>
                    {fields.map((f) => (
                        <FormField key={f.name} required {...f} />
                    ))}

                    <button type="submit"
                        className="w-full rounded-full bg-black py-4 font-medium text-white transition hover:bg-black/80">
                        {loading ? "CREARING..." : "CREATE ACCOUNT"}
                    </button>
                </form>

                <p className="mt-7 text-center text-sm text-black/60">
                    Already have an account?{" "}
                    <Link href="/login" className="font-semibold text-black underline">Login</Link>
                </p>
            </div>
        </main>
    );
}