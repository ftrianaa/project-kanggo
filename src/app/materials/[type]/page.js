'use client';

import React, { useState } from 'react';
import {
    VStack,
    Box,
    Heading,
    Text,
    SimpleGrid,
    HStack,
    Input,
    Button,
    Divider,
    Toaster
} from '@chakra-ui/react';
import { units } from '@/data/units';
import { convertToMeter } from '@/helper/convertToMeter';
import { calculateArea, calculateVolume } from '@/helper/calculate';
import axios from 'axios';
import { useRouter } from 'next/navigation';

export default function InputMaterialsPage() {
    const router = useRouter()
    // State untuk setiap dimensi
    const [nama, setNama] = useState('');

    const [panjang, setPanjang] = useState('');
    const [panjangUnit, setPanjangUnit] = useState('m');

    const [lebar, setLebar] = useState('');
    const [lebarUnit, setLebarUnit] = useState('m');

    const [tinggi, setTinggi] = useState('');
    const [tinggiUnit, setTinggiUnit] = useState('m');

    // Konversi ke meter untuk kalkulasi
    const volume = calculateVolume({ panjang, panjangUnit, lebar, lebarUnit, tinggi, tinggiUnit });
    const area = calculateArea({ panjang, panjangUnit, tinggi, tinggiUnit });

    // Hitung volume dalam m³

    const handleReset = () => {
        setPanjang('');
        setPanjangUnit('m');
        setLebar('');
        setLebarUnit('m');
        setTinggi('');
        setTinggiUnit('m');
        setNama('')
    };

    const handleSubmit = async () => {
        try {
            const result = await axios.post("/api/materials/submit", {
                name: nama,
                width: lebar,
                width_unit: lebarUnit,
                length: panjang,
                length_unit: panjangUnit,
                height: tinggi,
                height_unit: tinggiUnit,
                area,
                volume
            })

            if (result.data.success) {
                router.back()
            }

        } catch (error) {

        }
    }

    // Style untuk select dropdown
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

    return (
        <VStack spacing={6} align="stretch">
            <Box>
                <Heading size="lg" color="gray.800" mb={2}>
                    Input Materials
                </Heading>
                <Text color="gray.600">
                    Masukkan dimensi material dengan unit yang dapat disesuaikan
                </Text>
            </Box>

            <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={6}>
                {/* Form Input */}
                <Box bg="white" p={6} borderRadius="lg" borderWidth="1px" borderColor="gray.200">
                    <Text fontWeight="bold" fontSize="lg" color="gray.800" mb={6}>
                        Input Dimensi
                    </Text>

                    <VStack spacing={5} align="stretch">
                        <Box>
                            <Text mb={2} fontWeight="medium" color="gray.700">
                                Nama Barang
                            </Text>
                            <HStack spacing={3}>
                                <Input
                                    type="text"
                                    placeholder="0"
                                    value={nama}
                                    onChange={(e) => setNama(e.target.value)}
                                    size="lg"
                                    flex={2}
                                />
                            </HStack>
                        </Box>
                        {/* Panjang */}
                        <Box>
                            <Text mb={2} fontWeight="medium" color="gray.700">
                                Panjang
                            </Text>
                            <HStack spacing={3}>
                                <Input
                                    type="number"
                                    placeholder="0"
                                    value={panjang}
                                    onChange={(e) => setPanjang(e.target.value)}
                                    size="lg"
                                    flex={2}
                                />
                                <select
                                    value={panjangUnit}
                                    onChange={(e) => setPanjangUnit(e.target.value)}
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

                        {/* Lebar */}
                        <Box>
                            <Text mb={2} fontWeight="medium" color="gray.700">
                                Lebar
                            </Text>
                            <HStack spacing={3}>
                                <Input
                                    type="number"
                                    placeholder="0"
                                    value={lebar}
                                    onChange={(e) => setLebar(e.target.value)}
                                    size="lg"
                                    flex={2}
                                />
                                <select
                                    value={lebarUnit}
                                    onChange={(e) => setLebarUnit(e.target.value)}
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

                        {/* Tinggi */}
                        <Box>
                            <Text mb={2} fontWeight="medium" color="gray.700">
                                Tinggi
                            </Text>
                            <HStack spacing={3}>
                                <Input
                                    type="number"
                                    placeholder="0"
                                    value={tinggi}
                                    onChange={(e) => setTinggi(e.target.value)}
                                    size="lg"
                                    flex={2}
                                />
                                <select
                                    value={tinggiUnit}
                                    onChange={(e) => setTinggiUnit(e.target.value)}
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

                        {/* <Divider /> */}

                        {/* Button Reset */}
                        <HStack justify={'space-between'} marginTop={5}>
                            <Button
                                colorScheme="red"
                                variant="outline"
                                onClick={handleReset}
                                size="lg"
                            >
                                Reset
                            </Button>

                            <Button
                                variant={'solid'}
                                onClick={handleSubmit}
                                size="lg"
                            >
                                Submit

                            </Button>
                        </HStack>
                    </VStack>
                </Box>

                {/* Hasil Kalkulasi */}
                <VStack spacing={4} align="stretch">
                    <Box bg="white" p={6} borderRadius="lg" borderWidth="1px" borderColor="gray.200">
                        <Text fontWeight="bold" fontSize="lg" color="gray.800" mb={4}>
                            Dimensi Input
                        </Text>
                        <VStack spacing={3} align="stretch">
                            <HStack justify="space-between" p={3} bg="gray.50" borderRadius="md">
                                <Text color="gray.600">Panjang:</Text>
                                <Text fontWeight="bold" color="gray.800">
                                    {convertToMeter(panjang, panjangUnit) || 0} {"m"}
                                </Text>
                            </HStack>
                            <HStack justify="space-between" p={3} bg="gray.50" borderRadius="md">
                                <Text color="gray.600">Lebar:</Text>
                                <Text fontWeight="bold" color="gray.800">
                                    {convertToMeter(lebar, lebarUnit) || 0} {"m"}
                                </Text>
                            </HStack>
                            <HStack justify="space-between" p={3} bg="gray.50" borderRadius="md">
                                <Text color="gray.600">Tinggi:</Text>
                                <Text fontWeight="bold" color="gray.800">
                                    {convertToMeter(tinggi, tinggiUnit) || 0} {"m"}
                                </Text>
                            </HStack>
                        </VStack>
                    </Box>

                    <Box bg="orange.50" p={6} borderRadius="lg" borderWidth="2px" borderColor="orange.200">
                        <Text fontWeight="bold" fontSize="lg" color="gray.800" mb={4}>
                            Hasil Kalkulasi
                        </Text>
                        <VStack spacing={4} align="stretch">
                            <Box>
                                <Text fontSize="sm" color="gray.600" mb={1}>
                                    Luas (Panjang × Tinggi)
                                </Text>
                                <Text fontSize="3xl" fontWeight="bold" color="orange.500">
                                    {area} m²
                                </Text>
                            </Box>
                            {/* <Divider borderColor="orange.300" /> */}
                            <Box>
                                <Text fontSize="sm" color="gray.600" mb={1}>
                                    Volume (Panjang × Lebar × Tinggi)
                                </Text>
                                <Text fontSize="3xl" fontWeight="bold" color="orange.500">
                                    {volume} m³
                                </Text>
                            </Box>
                        </VStack>
                    </Box>

                    {/* Info Konversi */}
                    <Box bg="blue.50" p={4} borderRadius="lg" borderWidth="1px" borderColor="blue.200">
                        <Text fontSize="sm" fontWeight="semibold" color="blue.800" mb={2}>
                            💡 Info Konversi
                        </Text>
                        <Text fontSize="xs" color="blue.700">
                            Semua unit akan dikonversi ke meter (m) untuk kalkulasi. Hasil ditampilkan dalam m² untuk luas dan m³ untuk volume.
                        </Text>
                    </Box>
                </VStack>
            </SimpleGrid>
        </VStack>
    );
}