import {
  Box,
  Container,
  Grid,
  Image,
  Heading,
  Text,
  Button,
  Badge,
  HStack,
  VStack,
  Icon,
  NumberInput,
  NumberInputField,
  NumberInputStepper,
  NumberIncrementStepper,
  NumberDecrementStepper,
  Spinner,
  Center,
  Alert,
  AlertIcon,
  useToast,
} from "@chakra-ui/react";
import { FiStar, FiPackage } from "react-icons/fi";
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProductById, type Product } from "../services/productService";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/formatPrice";

const ProductDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const toast = useToast();

  useEffect(() => {
    const loadProduct = async () => {
      if (!id) return;

      try {
        setLoading(true);
        const data = await getProductById(parseInt(id));
        if (data) {
          setProduct(data);
          setError(null);
        } else {
          setError("Product not found");
        }
      } catch (err) {
        setError("Failed to load product");
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, quantity);
      toast({
        title: "Added to cart",
        description: `${quantity} ${product.title}(s) added to your cart.`,
        status: "success",
        duration: 2000,
        isClosable: true,
        position: "bottom-right",
      });
    }
  };

  if (loading) {
    return (
      <Center minH="60vh">
        <Spinner size="xl" color="brand.500" thickness="4px" />
      </Center>
    );
  }

  if (error || !product) {
    return (
      <Container maxW="container.xl" py={10}>
        <Alert status="error" borderRadius="md" mb={4}>
          <AlertIcon />
          {error || "Product not found"}
        </Alert>
        <Button onClick={() => navigate("/products")}>Back to Products</Button>
      </Container>
    );
  }

  return (
    <Container maxW="container.xl" py={10}>
      <Button mb={6} variant="ghost" onClick={() => navigate("/products")}>
        ← Back to Products
      </Button>

      <Grid templateColumns={{ base: "1fr", lg: "1fr 1fr" }} gap={10}>
        {/* Product Image */}
        <Box>
          <Image
            src={product.image}
            alt={product.title}
            w="full"
            h="500px"
            objectFit="cover"
            borderRadius="lg"
            boxShadow="md"
          />
        </Box>

        {/* Product Info */}
        <VStack align="stretch" spacing={6}>
          <Box>
            <Badge colorScheme="purple" fontSize="sm" mb={2}>
              {product.category}
            </Badge>
            <Heading size="xl" mb={3}>
              {product.title}
            </Heading>
            <HStack spacing={2} mb={4}>
              <Icon as={FiStar} color="yellow.400" />
              <Text fontWeight="medium">{product.rating}</Text>
              <Text color="gray.500">(128 reviews)</Text>
            </HStack>
          </Box>

          <Text fontSize="3xl" fontWeight="bold" color="brand.600">
            {formatPrice(product.price)}
          </Text>

          <Text color="gray.700" lineHeight="tall">
            {product.description}
          </Text>

          <HStack
            spacing={2}
            color={product.stock > 0 ? "green.600" : "red.600"}
          >
            <Icon as={FiPackage} />
            <Text fontWeight="medium">
              {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
            </Text>
          </HStack>

          {product.stock > 0 && (
            <Box>
              <Text fontWeight="medium" mb={2}>
                Quantity
              </Text>
              <NumberInput
                value={quantity}
                min={1}
                max={product.stock}
                maxW="150px"
                onChange={(_, value) => setQuantity(value)}
              >
                <NumberInputField />
                <NumberInputStepper>
                  <NumberIncrementStepper />
                  <NumberDecrementStepper />
                </NumberInputStepper>
              </NumberInput>
            </Box>
          )}

          <HStack spacing={4}>
            <Button
              size="lg"
              colorScheme="brand"
              flex="1"
              isDisabled={product.stock === 0}
              onClick={handleAddToCart}
            >
              Add to Cart
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate("/cart")}
            >
              View Cart
            </Button>
          </HStack>

          <Box p={4} bg="blue.50" borderRadius="md">
            <Text fontSize="sm">
              ✓ Free shipping on orders over $50
              <br />
              ✓ 30-day easy returns
              <br />✓ 1-year warranty included
            </Text>
          </Box>
        </VStack>
      </Grid>
    </Container>
  );
};

export default ProductDetails;
