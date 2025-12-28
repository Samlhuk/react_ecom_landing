import {
  Box,
  Container,
  Heading,
  Text,
  Button,
  SimpleGrid,
  Flex,
  Icon,
  Stack,
  VStack,
} from "@chakra-ui/react";
import { FiTruck, FiShield, FiCreditCard } from "react-icons/fi";
import { Link as RouterLink } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProducts, type Product } from "../services/productService";
import ProductCard from "../components/ProductCard";

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      const products = await getProducts();
      setFeaturedProducts(products.slice(0, 4)); // Show first 4 products
      setLoading(false);
    };
    loadProducts();
  }, []);

  return (
    <Box>
      {/* Hero Section */}
      <Box
        bg="gradient(to-r, brand.600, brand.800)"
        bgGradient="linear(to-r, brand.500, brand.700)"
        color="white"
        py={20}
      >
        <Container maxW="container.xl">
          <VStack spacing={6} align="center" textAlign="center">
            <Heading size="2xl" fontWeight="bold">
              Welcome to ShopHub
            </Heading>
            <Text fontSize="xl" maxW="2xl">
              Discover amazing products at unbeatable prices. Your one-stop shop
              for all things tech.
            </Text>
            <Button
              as={RouterLink}
              to="/products"
              size="lg"
              colorScheme="whiteAlpha"
              variant="solid"
            >
              Shop Now
            </Button>
          </VStack>
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxW="container.xl" py={16}>
        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={10}>
          <Flex direction="column" align="center" textAlign="center">
            <Icon as={FiTruck} boxSize={12} color="brand.500" mb={4} />
            <Heading size="md" mb={2}>
              Free Shipping
            </Heading>
            <Text color="gray.600">On orders over $50</Text>
          </Flex>

          <Flex direction="column" align="center" textAlign="center">
            <Icon as={FiShield} boxSize={12} color="brand.500" mb={4} />
            <Heading size="md" mb={2}>
              Secure Payment
            </Heading>
            <Text color="gray.600">100% secure transactions</Text>
          </Flex>

          <Flex direction="column" align="center" textAlign="center">
            <Icon as={FiCreditCard} boxSize={12} color="brand.500" mb={4} />
            <Heading size="md" mb={2}>
              Easy Returns
            </Heading>
            <Text color="gray.600">30-day return policy</Text>
          </Flex>
        </SimpleGrid>
      </Container>

      {/* Featured Products Section */}
      <Box bg="gray.50" py={16}>
        <Container maxW="container.xl">
          <VStack spacing={8} mb={10}>
            <Heading size="xl">Featured Products</Heading>
            <Text fontSize="lg" color="gray.600">
              Check out our most popular items
            </Text>
          </VStack>

          {loading ? (
            <Text textAlign="center">Loading products...</Text>
          ) : (
            <SimpleGrid columns={{ base: 1, sm: 2, lg: 4 }} spacing={6}>
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </SimpleGrid>
          )}

          <Flex justify="center" mt={10}>
            <Button
              as={RouterLink}
              to="/products"
              size="lg"
              colorScheme="brand"
            >
              View All Products
            </Button>
          </Flex>
        </Container>
      </Box>
    </Box>
  );
};

export default Home;
