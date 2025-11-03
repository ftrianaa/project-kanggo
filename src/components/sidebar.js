import React from 'react';
import { Box, VStack, HStack, Text, Icon } from '@chakra-ui/react';
import { FiBox, FiSettings, FiBriefcase, FiCalculator } from 'react-icons/fi';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export const Sidebar = ({ onItemClick }) => {
  const pathname = usePathname();
  
  const menuItems = [
    { id: 'materials', label: 'Materials', icon: FiBox, href: '/materials' },
    { id: 'config-mixing', label: 'Config Mixing', icon: FiSettings, href: '/config/mixing' },
    { id: 'pasang-bata', label: 'Pasang Bata', icon: FiBriefcase, href: '/unit-calculate' },
    { id: 'kalkulator', label: 'Kalkulator', icon: FiCalculator, href: '/calculator' },
  ];
  
  return (
    <Box 
      bg="gray.50" 
      w={{ base: 'full', md: '260px' }} 
      h={{ base: 'auto', md: 'calc(100vh - 73px)' }}
      borderRight={{ md: '1px' }}
      borderColor={{ md: 'gray.200' }}
      position={{ md: 'sticky' }}
      top={{ md: '73px' }}
    >
      <VStack spacing={2} align="stretch" p={4}>
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          
          return (
            <Box
              key={item.id}
              as={Link}
              href={item.href}
              onClick={onItemClick}
              bg={isActive ? 'orange.500' : 'transparent'}
              color={isActive ? 'white' : 'gray.700'}
              px={4}
              py={3}
              borderRadius="lg"
              transition="all 0.2s"
              _hover={{
                bg: isActive ? 'orange.600' : 'gray.100',
                transform: 'translateX(4px)',
                textDecoration: 'none',
              }}
              cursor="pointer"
              textAlign="left"
            >
              <HStack spacing={3}>
               {/* <div> {item.icon}</div> */}
                <Text fontWeight="medium" fontSize="sm">
                  {item.label}
                </Text>
              </HStack>
            </Box>
          );
        })}
      </VStack>
    </Box>
  );
};