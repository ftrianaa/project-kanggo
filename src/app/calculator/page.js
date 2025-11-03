// ========================================
// FILE: app/kalkulator/page.jsx
// ========================================
'use client';

import React, { useState } from 'react';
import { VStack, Box, Heading, Text, SimpleGrid, HStack, Icon } from '@chakra-ui/react';
import { FiBox, FiPackage, FiLayers } from 'react-icons/fi';

export default function KalkulatorPage() {
  const [panjang, setPanjang] = useState(5);
  const [tinggi, setTinggi] = useState(3);

  const luas = panjang * tinggi;
  const bataNeeded = Math.ceil(luas * 70);
  const semenNeeded = (luas * 11).toFixed(2);
  const pasirNeeded = (luas * 0.044).toFixed(3);

  return (
    <VStack spacing={6} align="stretch">
      <Box>
        <Heading size="lg" color="gray.800" mb={2}>
          Kalkulator Material
        </Heading>
        <Text color="gray.600">
          Hitung kebutuhan material untuk pemasangan bata
        </Text>
      </Box>

      <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={6}>
        <Box bg="white" p={6} borderRadius="lg" borderWidth="1px" borderColor="gray.200">
          <Text fontWeight="bold" fontSize="lg" color="gray.800" mb={4}>
            Input Ukuran
          </Text>
          <VStack spacing={4} align="stretch">
            <Box>
              <Text mb={2} color="gray.700" fontWeight="medium">
                Panjang (meter): {panjang}m
              </Text>
              <input
                type="range"
                min="1"
                max="20"
                value={panjang}
                onChange={(e) => setPanjang(Number(e.target.value))}
                style={{ width: '100%' }}
              />
            </Box>
            <Box>
              <Text mb={2} color="gray.700" fontWeight="medium">
                Tinggi (meter): {tinggi}m
              </Text>
              <input
                type="range"
                min="1"
                max="10"
                value={tinggi}
                onChange={(e) => setTinggi(Number(e.target.value))}
                style={{ width: '100%' }}
              />
            </Box>
            <Box bg="orange.50" p={4} borderRadius="md" mt={2}>
              <Text color="gray.700">Luas Dinding:</Text>
              <Text fontSize="2xl" fontWeight="bold" color="orange.500">
                {luas} m²
              </Text>
            </Box>
          </VStack>
        </Box>

        <Box bg="white" p={6} borderRadius="lg" borderWidth="1px" borderColor="gray.200">
          <Text fontWeight="bold" fontSize="lg" color="gray.800" mb={4}>
            Kebutuhan Material
          </Text>
          <VStack spacing={4} align="stretch">
            <Box p={4} bg="gray.50" borderRadius="md">
              <HStack justify="space-between" mb={1}>
                <Text color="gray.600">Bata Merah</Text>
                <Icon as={FiBox} color="orange.500" />
              </HStack>
              <Text fontSize="xl" fontWeight="bold" color="gray.800">
                {bataNeeded} pcs
              </Text>
            </Box>
            <Box p={4} bg="gray.50" borderRadius="md">
              <HStack justify="space-between" mb={1}>
                <Text color="gray.600">Semen</Text>
                <Icon as={FiPackage} color="orange.500" />
              </HStack>
              <Text fontSize="xl" fontWeight="bold" color="gray.800">
                {semenNeeded} kg
              </Text>
            </Box>
            <Box p={4} bg="gray.50" borderRadius="md">
              <HStack justify="space-between" mb={1}>
                <Text color="gray.600">Pasir</Text>
                <Icon as={FiLayers} color="orange.500" />
              </HStack>
              <Text fontSize="xl" fontWeight="bold" color="gray.800">
                {pasirNeeded} m³
              </Text>
            </Box>
          </VStack>
        </Box>
      </SimpleGrid>
    </VStack>
  );
}