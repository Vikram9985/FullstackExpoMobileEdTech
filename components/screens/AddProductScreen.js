import { useState } from 'react';
import { View, TextInput, Button, Text } from 'react-native';
import { useDispatch } from 'react-redux';
import { addProduct } from '../redux/productSlice';

export default function AddProductScreen() {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [qty, setQty] = useState('');
  const [barcode, setBarcode] = useState('');

  const dispatch = useDispatch();

  const handleAdd = () => {
    if (!name || !price || !qty || !barcode) {
      alert("All fields required");
      return;
    }

    dispatch(addProduct({
      name,
      price: Number(price),
      quantity: Number(qty),
      barcode,
    }));

    alert("Product Added");
  };

  return (
    <View className="p-4">
      <TextInput placeholder="Name" onChangeText={setName} />
      <TextInput placeholder="Price" keyboardType="numeric" onChangeText={setPrice} />
      <TextInput placeholder="Quantity" keyboardType="numeric" onChangeText={setQty} />
      <TextInput placeholder="Barcode" onChangeText={setBarcode} />

      <Button title="Add Product" onPress={handleAdd} />
    </View>
  );
}