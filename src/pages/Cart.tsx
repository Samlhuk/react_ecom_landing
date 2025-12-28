import {
  Box,
  Container,
  Heading,
  VStack,
  Text,
  Button,
  Divider,
  Flex,
  HStack,
} from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import { useCart } from "../context/CartContext";
import CartItem from "../components/CartItem";
import {
  formatPrice,
  calculateSubtotal,
  calculateTax,
  calculateTotal,
} from "../utils/formatPrice";

const Cart = () => {
  const { cartItems, totalItems, clearCart } = useCart();

  const subtotal = calculateSubtotal(cartItems);
  const tax = calculateTax(subtotal);
  const shipping = subtotal > 50 ? 0 : 10;
  const total = calculateTotal(subtotal, tax, shipping);

  if (cartItems.length === 0) {
    return (
      <Container maxW="container.md" py={20} textAlign="center">
        <Heading size="lg" mb={4}>
          Your cart is empty
        </Heading>
        <Text color="gray.600" mb={6}>
          Add some products to get started!
        </Text>
        <Button as={RouterLink} to="/products" colorScheme="brand" size="lg">
          Browse Products
        </Button>
      </Container>
    );
  }

  return (
    <Container maxW="container.xl" py={10}>
      <Heading size="xl" mb={2}>
        Shopping Cart
      </Heading>
      <Text color="gray.600" mb={8}>
        {totalItems} {totalItems === 1 ? "item" : "items"} in your cart
      </Text>

      <Flex
        direction={{ base: "column", lg: "row" }}
        gap={8}
        align="flex-start"
      >
        {/* Cart Items */}
        <VStack flex="1" spacing={4} align="stretch">
          {cartItems.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}

          <Button
            variant="ghost"
            colorScheme="red"
            size="sm"
            alignSelf="flex-start"
            onClick={clearCart}
          >
            Clear Cart
          </Button>
        </VStack>

        {/* Order Summary */}
        <Box
          w={{ base: "full", lg: "400px" }}
          p={6}
          borderWidth="1px"
          borderRadius="lg"
          bg="white"
          position="sticky"
          top="20px"
        >
          <Heading size="md" mb={4}>
            Order Summary
          </Heading>

          <VStack spacing={3} align="stretch">
            <Flex justify="space-between">
              <Text>Subtotal</Text>
              <Text fontWeight="medium">{formatPrice(subtotal)}</Text>
            </Flex>

            <Flex justify="space-between">
              <Text>Shipping</Text>
              <Text fontWeight="medium">
                {shipping === 0 ? "FREE" : formatPrice(shipping)}
              </Text>
            </Flex>

            <Flex justify="space-between">
              <Text>Tax (8%)</Text>
              <Text fontWeight="medium">{formatPrice(tax)}</Text>
            </Flex>

            {subtotal < 50 && (
              <Text fontSize="sm" color="blue.600">
                Add {formatPrice(50 - subtotal)} more for free shipping!
              </Text>
            )}

            <Divider />

            <Flex justify="space-between" fontSize="xl" fontWeight="bold">
              <Text>Total</Text>
              <Text color="brand.600">{formatPrice(total)}</Text>
            </Flex>
          </VStack>

          <Button
            as={RouterLink}
            to="/checkout"
            w="full"
            size="lg"
            colorScheme="brand"
            mt={6}
          >
            Proceed to Checkout
          </Button>

          <Button
            as={RouterLink}
            to="/products"
            w="full"
            variant="outline"
            mt={3}
          >
            Continue Shopping
          </Button>
        </Box>
      </Flex>
    </Container>
  );
};

export default Cart;
