import {
  Box,
  Image,
  Text,
  Button,
  Badge,
  Flex,
  HStack,
  Icon,
  useToast,
} from "@chakra-ui/react";
import { FiStar } from "react-icons/fi";
import { Link as RouterLink } from "react-router-dom";
import type { Product } from "../services/productService";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/formatPrice";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart, isInCart } = useCart();
  const toast = useToast();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product, 1);
    toast({
      title: "Added to cart",
      description: `${product.title} has been added to your cart.`,
      status: "success",
      duration: 2000,
      isClosable: true,
      position: "bottom-right",
    });
  };

  return (
    <Box
      as={RouterLink}
      to={`/product/${product.id}`}
      borderWidth="1px"
      borderRadius="lg"
      overflow="hidden"
      bg="white"
      transition="all 0.2s"
      _hover={{
        transform: "translateY(-4px)",
        shadow: "lg",
      }}
      display="flex"
      flexDirection="column"
      h="full"
    >
      <Image
        src={product.image}
        alt={product.title}
        h="200px"
        w="full"
        objectFit="cover"
      />

      <Box p={5} flex="1" display="flex" flexDirection="column">
        <Flex justify="space-between" align="start" mb={2}>
          <Badge colorScheme="purple" fontSize="xs">
            {product.category}
          </Badge>
          <HStack spacing={1}>
            <Icon as={FiStar} color="yellow.400" />
            <Text fontSize="sm" fontWeight="medium">
              {product.rating}
            </Text>
          </HStack>
        </Flex>

        <Text fontWeight="semibold" fontSize="lg" mb={2} noOfLines={2}>
          {product.title}
        </Text>

        <Text fontSize="sm" color="gray.600" mb={4} noOfLines={2} flex="1">
          {product.description}
        </Text>

        <Flex justify="space-between" align="center" mt="auto">
          <Text fontSize="2xl" fontWeight="bold" color="brand.600">
            {formatPrice(product.price)}
          </Text>

          {product.stock > 0 ? (
            <Button
              size="sm"
              colorScheme={isInCart(product.id) ? "green" : "brand"}
              onClick={handleAddToCart}
            >
              {isInCart(product.id) ? "In Cart" : "Add to Cart"}
            </Button>
          ) : (
            <Badge colorScheme="red">Out of Stock</Badge>
          )}
        </Flex>
      </Box>
    </Box>
  );
};

export default ProductCard;
