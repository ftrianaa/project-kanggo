import { NextResponse } from 'next/server';
import { addDocumentFirebase } from "@/services/firebaseService";

export async function POST(request) {
    try {
        const body = await request.json();
        const { name, length, length_unit, width, width_unit, height, height_unit, volume, area } = body;

        // Validasi
        if (!name || !length || !length_unit || !width || !width_unit || !height || !height_unit || !volume || !area) {
            return NextResponse.json(
                {
                    success: false,
                    message: 'Missing required fields!'
                },
                { status: 400 }
            );
        }

        const data = {
            name, 
            length, 
            length_unit, 
            width, 
            width_unit, 
            height, 
            height_unit, 
            volume, 
            area
        }
        // Simpan ke Firebase
        const result = await addDocumentFirebase("material", data);

        if (result) {
            return NextResponse.json(
                {
                    success: true,
                    message: `Success add ${name} to database!`,
                    data: {
                        documentId: result
                    }
                },
                { status: 200 }
            );
        }

        // Jika result tidak ada
        return NextResponse.json(
            {
                success: false,
                message: `Failed to save data: ${result}`
            },
            { status: 500 }
        );

    } catch (error) {
        console.error('API Error:', error);
        return NextResponse.json(
            {
                success: false,
                error: error.message,
                message: 'Failed to add materials to database'
            },
            { status: 500 }
        );
    }
}