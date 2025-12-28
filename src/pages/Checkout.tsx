import {
  Box,
  Container,
  Heading,
  Grid,
  VStack,
  FormControl,
  FormLabel,
  Input,
  Button,
  Text,
  Divider,
  Flex,
  useToast,
} from "@chakra-ui/react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import {
  formatPrice,
  calculateSubtotal,
  calculateTax,
  calculateTotal,
} from "../utils/formatPrice";

const Checkout = () => {
  const navigate = useNavigate();
  const { cartItems, clearCart } = useCart();
  const toast = useToast();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
  });

  const subtotal = calculateSubtotal(cartItems);
  const tax = calculateTax(subtotal);
  const shipping = subtotal > 50 ? 0 : 10;
  const total = calculateTotal(subtotal, tax, shipping);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Basic validation
    const isFormValid = Object.values(formData).every(
      (value) => value.trim() !== ""
    );

    if (!isFormValid) {
      toast({
        title: "Missing information",
        description: "Please fill in all fields",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    // Simulate order placement
    const orderId = Math.random().toString(36).substring(7).toUpperCase();

    navigate("/order-success", {
      state: {
        orderId,
        total,
        email: formData.email,
      },
    });
  };

  if (cartItems.length === 0) {
    navigate("/cart");
    return null;
  }

  return (
    <Container maxW="container.xl" py={10}>
      <Heading size="xl" mb={8}>
        Checkout
      </Heading>

      <form onSubmit={handleSubmit}>
        <Grid templateColumns={{ base: "1fr", lg: "2fr 1fr" }} gap={8}>
          {/* Shipping Form */}
          <VStack spacing={6} align="stretch">
            <Box p={6} borderWidth="1px" borderRadius="lg" bg="white">
              <Heading size="md" mb={4}>
                Shipping Information
              </Heading>

              <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap={4}>
                <FormControl isRequired>
                  <FormLabel>First Name</FormLabel>
                  <Input
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                  />
                </FormControl>

                <FormControl isRequired>
                  <FormLabel>Last Name</FormLabel>
                  <Input
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                  />
                </FormControl>

                <FormControl isRequired>
                  <FormLabel>Email</FormLabel>
                  <Input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </FormControl>

                <FormControl isRequired>
                  <FormLabel>Phone</FormLabel>
                  <Input
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </FormControl>

                <FormControl isRequired gridColumn={{ md: "span 2" }}>
                  <FormLabel>Street Address</FormLabel>
                  <Input
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                  />
                </FormControl>

                <FormControl isRequired>
                  <FormLabel>City</FormLabel>
                  <Input
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                  />
                </FormControl>

                <FormControl isRequired>
                  <FormLabel>State</FormLabel>
                  <Input
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                  />
                </FormControl>

                <FormControl isRequired>
                  <FormLabel>ZIP Code</FormLabel>
                  <Input
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleChange}
                  />
                </FormControl>
              </Grid>
            </Box>
          </VStack>

          {/* Order Summary */}
          <Box>
            <Box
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

              <VStack spacing={3} align="stretch" mb={4}>
                {cartItems.map((item) => (
                  <Flex key={item.id} justify="space-between" fontSize="sm">
                    <Text>
                      {item.title} × {item.quantity}
                    </Text>
                    <Text fontWeight="medium">
                      {formatPrice(item.price * item.quantity)}
                    </Text>
                  </Flex>
                ))}
              </VStack>

              <Divider mb={3} />

              <VStack spacing={2} align="stretch" fontSize="sm">
                <Flex justify="space-between">
                  <Text>Subtotal</Text>
                  <Text>{formatPrice(subtotal)}</Text>
                </Flex>
                <Flex justify="space-between">
                  <Text>Shipping</Text>
                  <Text>{shipping === 0 ? "FREE" : formatPrice(shipping)}</Text>
                </Flex>
                <Flex justify="space-between">
                  <Text>Tax</Text>
                  <Text>{formatPrice(tax)}</Text>
                </Flex>
              </VStack>

              <Divider my={3} />

              <Flex
                justify="space-between"
                fontSize="xl"
                fontWeight="bold"
                mb={6}
              >
                <Text>Total</Text>
                <Text color="brand.600">{formatPrice(total)}</Text>
              </Flex>

              <Button type="submit" w="full" size="lg" colorScheme="brand">
                Place Order
              </Button>

              <Text fontSize="xs" color="gray.500" textAlign="center" mt={4}>
                By placing your order, you agree to our terms and conditions
              </Text>
            </Box>
          </Box>
        </Grid>
      </form>
    </Container>
  );
};

export default Checkout;
