"use client"
import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import axios, { AxiosError } from "axios";
import toast from "react-hot-toast";
import Link from "next/link";

export default function SignupPage() {
    const router = useRouter();
    const [user, setUser] = useState({
        email: "",
        password: "",
        username: ""
    });
    const [loading, setLoading] = useState(false);

    const handleChange = useCallback((e: any) => {
        const { name, value } = e.target;
        setUser((prevState) => ({
            ...prevState,
            [name]: value,
        }));
    }, []);

    const onSignup = async () => {
        if (user.email && user.password && user.username) {
            try {
                setLoading(true);
                const response = await axios.post("/api/users/signup", user);
                console.log("Signup success", response.data);
                router.push('/login');
            } catch (error: any) {
                // Type guard to check if the error is an AxiosError
                if (axios.isAxiosError(error)) {
                    const errorMsg = error.response?.data?.message || error.message;
                    toast.error(errorMsg);
                    console.log("Signup failed:", errorMsg);
                } else {
                    toast.error("An unexpected error occurred.");
                    console.log("Unexpected error:", error);
                }
            } finally {
                setLoading(false);
            }
        }
    };

    const buttonDisabled = !(user.email && user.password && user.username);

    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h1>{loading ? "Processing" : "Signup"}</h1>
            <hr />
            <label htmlFor="username">Username</label>
            <input
                className="p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600"
                id="username"
                name="username"
                type="text"
                value={user.username}
                onChange={handleChange}
                placeholder="Username"
            />
            <label htmlFor="email">Email</label>
            <input
                className="p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600"
                id="email"
                name="email"
                type="email"
                value={user.email}
                onChange={handleChange}
                placeholder="Email"
            />
            <label htmlFor="password">Password</label>
            <input
                className="p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600"
                id="password"
                name="password"
                type="password"
                value={user.password}
                onChange={handleChange}
                placeholder="Password"
            />
            <button
                onClick={onSignup}
                className="p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600"
                disabled={buttonDisabled || loading}
            >
                {loading ? "Processing..." : buttonDisabled ? "No Signup" : "Signup"}
            </button>
            <Link href="/login">Visit login page</Link>
        </div>
    );
}
