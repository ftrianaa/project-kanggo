import { LayoutWrapper } from '@/components/wrapper';
import { ChakraProvider } from '@chakra-ui/react';
import { Providers } from './providers';

export const metadata = {
  title: 'BuildApp - Construction Management',
  description: 'Aplikasi manajemen konstruksi',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <Providers>
          <LayoutWrapper>
            {children}
          </LayoutWrapper>
        </Providers>
      </body>
    </html>
  );
}