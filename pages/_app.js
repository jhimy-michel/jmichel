import { ChakraProvider } from '@chakra-ui/react'
import { AnimatePresence } from 'framer-motion'
import { M_PLUS_Rounded_1c } from 'next/font/google'

import Layout from '../components/layouts/main'
import theme from '../libs/theme'

// Self-hosted at build time: no request to Google, no serif flash
const rounded = M_PLUS_Rounded_1c({
  weight: ['300', '700'],
  subsets: ['latin'],
  display: 'swap'
})

const Website = ({ Component, pageProps, router }) => {
  return (
    <ChakraProvider theme={theme}>
      <style jsx global>{`
        :root {
          --font-rounded: ${rounded.style.fontFamily};
        }
      `}</style>
      <Layout router={router}>
        <AnimatePresence mode="wait" initial={true}>
          <Component {...pageProps} key={router.route} />
        </AnimatePresence>
      </Layout>
    </ChakraProvider>
  )
}

export default Website
