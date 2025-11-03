import React from 'react';
import { VStack, Box, Heading, Text, SimpleGrid, HStack } from '@chakra-ui/react';

export default function PasangBataPage() {
  return (
    <VStack spacing={6} align="stretch">
      <Box>
        <Heading size="lg" color="gray.800" mb={2}>
          Pasang Bata
        </Heading>
        <Text color="gray.600">
          Panduan dan kalkulasi pemasangan bata
        </Text>
      </Box>

      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
        <Box bg="white" p={6} borderRadius="lg" borderWidth="1px" borderColor="gray.200">
          <Text fontWeight="bold" fontSize="lg" color="gray.800" mb={4}>
            Standar Kebutuhan
          </Text>
          <VStack align="stretch" spacing={3}>
            <HStack justify="space-between">
              <Text color="gray.600">Bata per m²</Text>
              <Text fontWeight="semibold" color="orange.500">70 pcs</Text>
            </HStack>
            <HStack justify="space-between">
              <Text color="gray.600">Semen per m²</Text>
              <Text fontWeight="semibold" color="orange.500">11 kg</Text>
            </HStack>
            <HStack justify="space-between">
              <Text color="gray.600">Pasir per m²</Text>
              <Text fontWeight="semibold" color="orange.500">0.044 m³</Text>
            </HStack>
          </VStack>
        </Box>

        <Box bg="white" p={6} borderRadius="lg" borderWidth="1px" borderColor="gray.200">
          <Text fontWeight="bold" fontSize="lg" color="gray.800" mb={4}>
            Tips Pemasangan
          </Text>
          <VStack align="stretch" spacing={2}>
            <Text color="gray.600" fontSize="sm">• Rendam bata sebelum dipasang</Text>
            <Text color="gray.600" fontSize="sm">• Gunakan benang untuk hasil lurus</Text>
            <Text color="gray.600" fontSize="sm">• Ketebalan nat 1-1.5 cm</Text>
            <Text color="gray.600" fontSize="sm">• Periksa kerataan dengan waterpass</Text>
          </VStack>
        </Box>
      </SimpleGrid>
    </VStack>
  );
}
