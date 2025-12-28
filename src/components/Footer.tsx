import {
  Box,
  Container,
  Stack,
  Text,
  Link,
  Divider,
  Flex,
  IconButton,
} from "@chakra-ui/react";
import { FaGithub, FaTwitter, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <Box bg="gray.800" color="gray.200" mt="auto">
      <Container maxW="container.xl" py={10}>
        <Stack spacing={8}>
          <Flex
            direction={{ base: "column", md: "row" }}
            justify="space-between"
            align={{ base: "center", md: "flex-start" }}
            gap={8}
          >
            <Stack align={{ base: "center", md: "flex-start" }}>
              <Text fontSize="2xl" fontWeight="bold" color="white">
                ShopHub
              </Text>
              <Text fontSize="sm">Your one-stop shop for tech</Text>
            </Stack>

            <Stack direction={{ base: "column", md: "row" }} spacing={8}>
              <Stack>
                <Text fontWeight="bold" color="white">
                  Shop
                </Text>
                <Link href="/products">All Products</Link>
                <Link href="/products">Electronics</Link>
                <Link href="/products">Accessories</Link>
              </Stack>

              <Stack>
                <Text fontWeight="bold" color="white">
                  Support
                </Text>
                <Link>Contact Us</Link>
                <Link>Shipping Info</Link>
                <Link>Returns</Link>
              </Stack>

              <Stack>
                <Text fontWeight="bold" color="white">
                  Company
                </Text>
                <Link>About Us</Link>
                <Link>Privacy Policy</Link>
                <Link>Terms of Service</Link>
              </Stack>
            </Stack>
          </Flex>

          <Divider />

          <Flex
            direction={{ base: "column", md: "row" }}
            justify="space-between"
            align="center"
            gap={4}
          >
            <Text fontSize="sm">© 2025 ShopHub. All rights reserved.</Text>

            <Stack direction="row" spacing={3}>
              <IconButton
                as="a"
                href="#"
                aria-label="GitHub"
                icon={<FaGithub />}
                size="sm"
                variant="ghost"
                colorScheme="whiteAlpha"
              />
              <IconButton
                as="a"
                href="#"
                aria-label="Twitter"
                icon={<FaTwitter />}
                size="sm"
                variant="ghost"
                colorScheme="whiteAlpha"
              />
              <IconButton
                as="a"
                href="#"
                aria-label="LinkedIn"
                icon={<FaLinkedin />}
                size="sm"
                variant="ghost"
                colorScheme="whiteAlpha"
              />
            </Stack>
          </Flex>
        </Stack>
      </Container>
    </Box>
  );
};

export default Footer;
