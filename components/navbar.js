import Logo from './logo'
import { Container, Box, HStack, useColorModeValue } from '@chakra-ui/react'
import ThemeToggleButton from './theme-toggle-button'
import LinkItem from './utils/linkItem'
import { SITE_PADDING, SITE_WIDTH } from '../libs/layout'

// Floats over the room (no background strip), in the same column as the
// hero text: logo and name on the left, links and theme on the right
const NavBar = props => {
  const { path } = props
  const fade = useColorModeValue(
    'linear(to-b, brand.cream 55%, transparent)',
    'linear(to-b, brand.night 55%, transparent)'
  )

  return (
    <Box
      position="fixed"
      as="nav"
      w="100%"
      zIndex={1}
      // Phones: a soft fade from the page colour keeps the name readable
      // when the room is zoomed in behind it
      bgGradient={{ base: fade, md: 'none' }}
    >
      <Container
        display="flex"
        alignItems="center"
        justifyContent="space-between"
        maxW={`${SITE_WIDTH}px`}
        px={`${SITE_PADDING}px`}
        py={2}
      >
        <Logo />
        {/* Two links fit on phones too: no menu to open */}
        <HStack spacing={{ base: 0, md: 1 }}>
          <LinkItem href="/#about" path={path}>
            About
          </LinkItem>
          <LinkItem href="/posts" path={path}>
            Posts
          </LinkItem>
          <ThemeToggleButton />
        </HStack>
      </Container>
    </Box>
  )
}

export default NavBar
