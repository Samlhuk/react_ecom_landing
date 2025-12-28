import {
  Container,
  VStack,
  Heading,
  Text,
  Button,
  Box,
  Icon,
  Divider,
} from "@chakra-ui/react";
import { FiCheckCircle } from "react-icons/fi";
import { Link as RouterLink, useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/formatPrice";

const OrderSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { clearCart } = useCart();
  const { orderId, total, email } = location.state || {};

  useEffect(() => {
    if (!orderId) {
      navigate("/");
      return;
    }

    // Clear cart after successful order
    clearCart();
  }, [orderId, clearCart, navigate]);

  if (!orderId) {
    return null;
  }

  return (
    <Container maxW="container.md" py={20}>
      <VStack spacing={6} textAlign="center">
        <Icon as={FiCheckCircle} boxSize={20} color="green.500" />

        <Heading size="2xl">Order Confirmed!</Heading>

        <Text fontSize="lg" color="gray.600" maxW="md">
          Thank you for your purchase. Your order has been successfully placed.
        </Text>

        <Box
          w="full"
          p={8}
          borderWidth="1px"
          borderRadius="lg"
          bg="gray.50"
          textAlign="left"
        >
          <VStack spacing={4} align="stretch">
            <Box>
              <Text fontSize="sm" color="gray.600" mb={1}>
                Order Number
              </Text>
              <Text fontSize="xl" fontWeight="bold" color="brand.600">
                #{orderId}
              </Text>
            </Box>

            <Divider />

            <Box>
              <Text fontSize="sm" color="gray.600" mb={1}>
                Order Total
              </Text>
              <Text fontSize="2xl" fontWeight="bold">
                {formatPrice(total)}
              </Text>
            </Box>

            <Divider />

            <Box>
              <Text fontSize="sm" color="gray.600" mb={1}>
                Confirmation Email
              </Text>
              <Text fontWeight="medium">{email}</Text>
            </Box>
          </VStack>
        </Box>

        <Text fontSize="sm" color="gray.500" maxW="md">
          We've sent a confirmation email to {email} with your order details and
          tracking information.
        </Text>

        <VStack spacing={3} pt={4} w="full">
          <Button
            as={RouterLink}
            to="/products"
            colorScheme="brand"
            size="lg"
            w={{ base: "full", sm: "auto" }}
            minW="200px"
          >
            Continue Shopping
          </Button>

          <Button
            as={RouterLink}
            to="/"
            variant="ghost"
            size="lg"
            w={{ base: "full", sm: "auto" }}
            minW="200px"
          >
            Back to Home
          </Button>
        </VStack>
      </VStack>
    </Container>
  );
};

export default OrderSuccess;
