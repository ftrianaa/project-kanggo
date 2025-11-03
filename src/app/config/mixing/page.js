"use client"
import React, { useEffect, useState } from 'react';
import { VStack, Box, Heading, Text, SimpleGrid, HStack, Input, Button } from '@chakra-ui/react';
import { units } from '@/data/units';
import { getSingleDocumentFirebase, setDocumentFirebase } from '@/services/firebaseService';

export default function ConfigMixingPage() {
    const selectStyle = {
        padding: '0.75rem',
        borderRadius: '0.375rem',
        border: '1px solid #E2E8F0',
        fontSize: '1rem',
        fontWeight: '500',
        backgroundColor: 'white',
        cursor: 'pointer',
        outline: 'none',
        transition: 'all 0.2s',
        minWidth: '80px',
    };

    const [width, setWidth] = useState("")
    const [widthUnit, setWidthUnit] = useState("m")

    const handleSubmit = async () =>{
        const data = {
            thick: width, unit: widthUnit
        }
        await setDocumentFirebase("config_mixing","GR2FsPq4k4hcwHcuzQ4Y",data)
    }

    const getDataConfig = async () =>{
        const result = await getSingleDocumentFirebase("config_mixing", "GR2FsPq4k4hcwHcuzQ4Y")

        if(result){
        setWidth(result.thick)
        setWidthUnit(result?.unit)
        }

    }

    useEffect(()=>{
        getDataConfig()
    },[])

    return (
        <VStack spacing={6} align="stretch">
            <Box>
                <Heading size="lg" color="gray.800" mb={2}>
                    Config Mixing
                </Heading>
                <Text color="gray.600">
                    Konfigurasi campuran material standar
                </Text>
            </Box>

            <Box>
                <Text mb={2} fontWeight="medium" color="gray.700">
                    Tebal Campuran
                </Text>
                <HStack spacing={3}>
                    <Input
                        type="number"
                        placeholder="0"
                        value={width || ''}  
                        onChange={(e) => setWidth(e.target.value)}
                        size="lg"
                        flex={2}
                    />
                    <select
                        value={widthUnit || ''}
                        onChange={(e) => setWidthUnit(e.target.value)}
                        style={selectStyle}
                    >
                        {units.map((unit) => (
                            <option key={unit.value} value={unit.value}>
                                {unit.label}
                            </option>
                        ))}
                    </select>
                </HStack>
            </Box>
            <Button onClick={handleSubmit}>
                Simpan
            </Button>
        </VStack>
    );
}