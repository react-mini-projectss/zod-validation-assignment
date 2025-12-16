"use client";

import { useState } from "react";
import { userSchema } from "@/schemas/user.schema";

export default function RegisterPage() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        age: "",
    });

    const [errors, setErrors] = useState<any>({});

    const handleSubmit = async (e: any) => {
        e.preventDefault();

        // Frontend Zod Validation
        const parsed = userSchema.safeParse({
            ...form,
            age: Number(form.age),
        });

        if (!parsed.success) {
            const fieldErrors: any = {};
            parsed.error.issues.forEach((err) => {
                const field = err.path[0] as string;
                fieldErrors[field] = err.message;
            });

            setErrors(fieldErrors);
            return;
        }

        setErrors({});

        // Send to Backend
        const res = await fetch("/api/users", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(parsed.data),
        });

        let data = null;

        try {
            data = await res.json();
        } catch {
            alert("Server error. Please try again.");
            return;
        }

        if (!res.ok) {
            const backendErrors: Record<string, string> = {};
            data.errors?.forEach((err: { field: string; message: string }) => {
                backendErrors[err.field] = err.message;
            });
            setErrors(backendErrors);
        } else {
            alert("User Registered Successfully");
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                placeholder="Name"
                onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <p>{errors.name}</p>

            <input
                placeholder="Email"
                onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <p>{errors.email}</p>

            <input
                placeholder="Password"
                type="password"
                onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
            <p>{errors.password}</p>

            <input
                placeholder="Age"
                onChange={(e) => setForm({ ...form, age: e.target.value })}
            />
            <p>{errors.age}</p>

            <button type="submit">Register</button>
        </form>
    );
}
