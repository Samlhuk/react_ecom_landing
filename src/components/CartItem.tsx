import {
  Flex,
  Box,
  Image,
  Text,
  IconButton,
  HStack,
  Button,
  NumberInput,
  NumberInputField,
  NumberInputStepper,
  NumberIncrementStepper,
  NumberDecrementStepper,
} from "@chakra-ui/react";
import { FiTrash2 } from "react-icons/fi";
import type { CartItem as CartItemType } from "../context/CartContext";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/formatPrice";

interface CartItemProps {
  item: CartItemType;
}

const CartItem = ({ item }: CartItemProps) => {
  const { updateQuantity, removeFromCart } = useCart();

  const handleQuantityChange = (valueString: string) => {
    const value = parseInt(valueString);
    if (value > 0 && value <= item.stock) {
      updateQuantity(item.id, value);
    }
  };

  return (
    <Flex
      p={4}
      borderWidth="1px"
      borderRadius="lg"
      bg="white"
      gap={4}
      align="center"
    >
      <Image
        src={item.image}
        alt={item.title}
        boxSize="100px"
        objectFit="cover"
        borderRadius="md"
      />

      <Box flex="1">
        <Text fontWeight="semibold" fontSize="lg" mb={1}>
          {item.title}
        </Text>
        <Text fontSize="sm" color="gray.600" mb={2}>
          {formatPrice(item.price)} each
        </Text>

        <HStack spacing={4}>
          <NumberInput
            size="sm"
            maxW="100px"
            value={item.quantity}
            min={1}
            max={item.stock}
            onChange={handleQuantityChange}
          >
            <NumberInputField />
            <NumberInputStepper>
              <NumberIncrementStepper />
              <NumberDecrementStepper />
            </NumberInputStepper>
          </NumberInput>

          <Text fontSize="sm" color="gray.500">
            {item.stock} in stock
          </Text>
        </HStack>
      </Box>

      <Flex direction="column" align="flex-end" gap={2}>
        <Text fontSize="xl" fontWeight="bold" color="brand.600">
          {formatPrice(item.price * item.quantity)}
        </Text>

        <IconButton
          icon={<FiTrash2 />}
          aria-label="Remove item"
          size="sm"
          colorScheme="red"
          variant="ghost"
          onClick={() => removeFromCart(item.id)}
        />
      </Flex>
    </Flex>
  );
};

export default CartItem;
