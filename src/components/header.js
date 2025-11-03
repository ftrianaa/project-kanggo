import React from 'react';
import { Box, Flex, Text, HStack, VStack, Icon, Avatar, IconButton, AvatarRoot, AvatarFallback } from '@chakra-ui/react';
import { FiMenu, FiBriefcase } from 'react-icons/fi';

export const Header = ({ onMenuOpen }) => {
    return (
        <Box
            bg="white"
            px={6}
            py={4}
            borderBottom="1px"
            borderColor="gray.200"
            position="sticky"
            top={0}
            zIndex={10}
        >
            <Flex justify="space-between" align="center">
                <HStack spacing={4}>
                    <IconButton
                        display={{ base: 'flex', md: 'none' }}
                        icon={<FiMenu />}
                        variant="ghost"
                        onClick={onMenuOpen}
                        aria-label="Open menu"
                    />
                    <HStack spacing={2}>
                        <Box bg="orange.500" p={2} borderRadius="md">
                            <Icon as={FiBriefcase} color="white" boxSize={6} />
                        </Box>
                        <Text fontSize="xl" fontWeight="bold" color="gray.800">
                            BuildApp
                        </Text>
                    </HStack>
                </HStack>

                <HStack spacing={3}>
                    <VStack spacing={0} align="flex-end" display={{ base: 'none', sm: 'flex' }}>
                        <Text fontSize="sm" fontWeight="semibold" color="gray.700">
                            John Doe
                        </Text>
                        <Text fontSize="xs" color="gray.500">
                            Admin
                        </Text>
                    </VStack>
                    <AvatarRoot size={'xs'}>
                        <AvatarFallback name="John Doe" />
                    </AvatarRoot>
                </HStack>
            </Flex>
        </Box>
    );
};