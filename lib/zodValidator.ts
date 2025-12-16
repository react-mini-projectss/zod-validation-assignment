import { ZodSchema } from "zod";
import { NextResponse } from "next/server";

export async function zodValidator(req: Request, schema: ZodSchema) {
    try {
        const body = await req.json();
        const validated = schema.parse(body);
        return { success: true, data: validated };
    } catch (error: any) {
        return NextResponse.json(
            {
                success: false,
                errors: error.errors?.map((err: any) => ({
                    field: err.path[0],
                    message: err.message,
                })),
            },
            { status: 400 }
        );
    }
}
