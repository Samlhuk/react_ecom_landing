import {
  Box,
  Flex,
  HStack,
  Link,
  IconButton,
  useDisclosure,
  Stack,
  Container,
  Badge,
  Text,
} from "@chakra-ui/react";
import { HamburgerIcon, CloseIcon } from "@chakra-ui/icons";
import { FiShoppingCart } from "react-icons/fi";
import { Link as RouterLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const { isOpen, onToggle } = useDisclosure();
  const { totalItems } = useCart();

  const NavLink = ({
    to,
    children,
  }: {
    to: string;
    children: React.ReactNode;
  }) => (
    <Link
      as={RouterLink}
      to={to}
      px={2}
      py={1}
      rounded={"md"}
      _hover={{
        textDecoration: "none",
        bg: "gray.200",
      }}
      fontWeight="medium"
    >
      {children}
    </Link>
  );

  return (
    <Box bg="white" px={4} boxShadow="sm" position="sticky" top={0} zIndex={10}>
      <Container maxW="container.xl">
        <Flex h={16} alignItems={"center"} justifyContent={"space-between"}>
          <IconButton
            size={"md"}
            icon={isOpen ? <CloseIcon /> : <HamburgerIcon />}
            aria-label={"Open Menu"}
            display={{ md: "none" }}
            onClick={onToggle}
          />

          <HStack spacing={8} alignItems={"center"}>
            <Link
              as={RouterLink}
              to="/"
              fontSize="2xl"
              fontWeight="bold"
              color="brand.600"
              _hover={{ textDecoration: "none" }}
            >
              ShopHub
            </Link>

            <HStack
              as={"nav"}
              spacing={4}
              display={{ base: "none", md: "flex" }}
            >
              <NavLink to="/">Home</NavLink>
              <NavLink to="/products">Products</NavLink>
            </HStack>
          </HStack>

          <Flex alignItems={"center"}>
            <Link as={RouterLink} to="/cart" position="relative">
              <IconButton
                icon={<FiShoppingCart />}
                aria-label="Shopping Cart"
                variant="ghost"
                size="lg"
              />
              {totalItems > 0 && (
                <Badge
                  colorScheme="red"
                  borderRadius="full"
                  position="absolute"
                  top="-1"
                  right="-1"
                  fontSize="0.7em"
                  px={2}
                >
                  {totalItems}
                </Badge>
              )}
            </Link>
          </Flex>
        </Flex>

        {isOpen && (
          <Box pb={4} display={{ md: "none" }}>
            <Stack as={"nav"} spacing={4}>
              <NavLink to="/">Home</NavLink>
              <NavLink to="/products">Products</NavLink>
            </Stack>
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default Navbar;
