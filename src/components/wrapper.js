'use client';

import React from 'react';
import { Box, Flex, useDisclosure } from '@chakra-ui/react';
import { Header } from './header';
import { Sidebar } from './sidebar';

export const LayoutWrapper = ({ children }) => {
  const { onOpen } = useDisclosure();

  return (
    <Box minH="100vh" bg="gray.50">
      <Header onMenuOpen={onOpen} />
      <Flex>
        <Box display={{ base: 'none', md: 'block' }}>
          <Sidebar />
        </Box>
        <Box flex={1} p={8} bg="gray.50">
          {children}
        </Box>
      </Flex>
    </Box>
  );
};