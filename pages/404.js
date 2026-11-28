import NextLink from 'next/link'
import Head from 'next/head'
import { Box, Button, Heading, Text, useColorModeValue } from '@chakra-ui/react'

// Lost page, shown in the panel over the room
const NotFound = () => {
  const muted = useColorModeValue('gray.600', 'gray.400')

  return (
    <>
      <Head>
        <title>Lost - Jhimy Michel</title>
      </Head>
      <Box fontSize="5xl" mb={4} aria-hidden>
        🐾 🐾 🐾
      </Box>
      <Heading as="h1" size="lg" mb={3} pr={12}>
        This page went for a walk
      </Heading>
      <Text mb={2}>
        Perrito sniffed every corner of the room and couldn&apos;t find it.
      </Text>
      <Text mb={8} color={muted}>
        Error 404 · maybe it&apos;s under the rug.
      </Text>
      <Button as={NextLink} href="/" scroll={false} variant="primary">
        Back to the room
      </Button>
    </>
  )
}

export default NotFound
