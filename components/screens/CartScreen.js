import { View, Text, Button } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { clearCart } from '../redux/cartSlice';

export default function CartScreen() {
  const cart = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <View className="p-4">
      {cart.map((item, i) => (
        <Text key={i}>{item.name} - ₹{item.price}</Text>
      ))}

      <Text>Total: ₹{total}</Text>

      <Button title="Checkout" onPress={() => dispatch(clearCart())} />
    </View>
  );
}