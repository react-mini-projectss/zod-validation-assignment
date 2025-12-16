import { NextResponse } from "next/server";
import { userSchema } from "@/schemas/user.schema";
import { zodValidator } from "@/lib/zodValidator";
import { connectDB } from "@/lib/db";
import User from "@/models/User";

export async function POST(req: Request) {
    try {
        // Zod validation
        const validationResult: any = await zodValidator(req, userSchema);

        if (validationResult instanceof NextResponse) {
            return validationResult;
        }

        // DB connect
        await connectDB();

        // Save user
        const user = await User.create(validationResult.data);

        return NextResponse.json(
            {
                success: true,
                data: user,
            },
            { status: 201 }
        );
    } catch (error) {
        console.error("API ERROR:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Internal Server Error",
            },
            { status: 500 }
        );
    }
}
