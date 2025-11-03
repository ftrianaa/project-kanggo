'use client';

import React, { useEffect, useState } from 'react';
import { VStack, Box, Heading, Text, SimpleGrid, HStack, Icon, Button } from '@chakra-ui/react';
import { FiPackage, FiLayers, FiBox, FiTruck } from 'react-icons/fi';
import { useRouter } from 'next/navigation';
import { getCollectionFirebase } from '@/services/firebaseService';

export default function MaterialsPage() {
  const router = useRouter()

  const [materials, setMaterials] = useState([])

  const getDataMaterials = async () => {
    const result = await getCollectionFirebase('material')

    setMaterials(result)
  }

  useEffect(() => {
    getDataMaterials()
  }, [])

  return (
    <VStack spacing={6} align="stretch">
      <HStack justify={"space-between"}>
        <Box>
          <Heading size="lg" color="gray.800" mb={2}>
            Materials
          </Heading>
          <Text color="gray.600">
            Daftar material konstruksi yang tersedia
          </Text>
        </Box>
        <Button onClick={() => router.push("/materials/add")}>
          Add Material
        </Button>
      </HStack>

      <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={6}>
        {materials.map((material, index) => (
          <Box
            key={index}
            bg="white"
            p={6}
            borderRadius="lg"
            borderWidth="1px"
            borderColor="gray.200"
            _hover={{ shadow: 'md', transform: 'translateY(-2px)' }}
            transition="all 0.2s"
          >
            <HStack spacing={4} mb={4}>

              <Text fontWeight="bold" fontSize="lg" color="gray.800">
                {material.name}
              </Text>
            </HStack>

            {/* Ganti Stat dengan Box biasa */}
            <HStack>
              <Box>
                <Text fontSize="sm" color="gray.600" mb={1}>
                  Ukuran Luas
                </Text>
                <Text fontSize="xl" fontWeight="bold" color="orange.500" mb={1}>
                  {material.area} {"m2"}
                </Text>
              </Box>
              <Box>
                <Text fontSize="sm" color="gray.600" mb={1}>
                  Ukuran volume
                </Text>
                <Text fontSize="xl" fontWeight="bold" color="orange.500" mb={1}>
                  {material.volume} {"m3"}
                </Text>
              </Box>

            </HStack>
          </Box>
        ))}
      </SimpleGrid>
    </VStack>
  );
}