/* eslint-disable react/display-name */
import { forwardRef } from 'react'
import { Box, Image, Spinner, Text, useColorModeValue } from '@chakra-ui/react'

export const DogSpinner = () => (
  <Spinner
    size="xl"
    position="absolute"
    left="50%"
    top="50%"
    ml="calc(0px - var(--spinner-size) / 2)"
    mt="calc(0px - var(--spinner-size))"
  />
)

// Shown instead of the room when WebGL or the model is unavailable
export const RoomFallback = () => {
  const muted = useColorModeValue('gray.600', 'gray.400')
  return (
    <Box
      position="absolute"
      left="50%"
      top="40%"
      transform="translate(-50%, -50%)"
      textAlign="center"
      maxW="260px"
    >
      <Image
        src="/perrito.svg"
        alt=""
        w="96px"
        h="96px"
        mx="auto"
        mb={3}
        sx={{ imageRendering: 'pixelated' }}
      />
      <Text fontSize="sm" color={muted}>
        Perrito&apos;s room couldn&apos;t load on this device. The pages still
        work 🐾
      </Text>
    </Box>
  )
}

// Fills its parent: the full-screen room behind every page
export const DogContainer = forwardRef(({ children }, ref) => (
  <Box ref={ref} className="voxel-dog" w="100%" h="100%" position="relative">
    {children}
  </Box>
))

const Loader = () => {
  return (
    <DogContainer>
      <DogSpinner />
    </DogContainer>
  )
}

export default Loader
