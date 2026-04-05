import { BarCodeScanner } from 'expo-barcode-scanner';
import { useState, useEffect } from 'react';
import { View, Text } from 'react-native';
import { useSelector } from 'react-redux';

export default function ScanScreen() {
  const [scanned, setScanned] = useState(false);
  const products = useSelector(state => state.products.products);

  const handleScan = ({ data }) => {
    setScanned(true);

    const product = products.find(p => p.barcode === data);

    if (product) {
      alert(`Product: ${product.name} | Price: ${product.price}`);
    } else {
      alert("Invalid Barcode ❌");
    }
  };

  return (
    <View className="flex-1">
      <BarCodeScanner
        onBarCodeScanned={scanned ? undefined : handleScan}
        style={{ flex: 1 }}
      />
    </View>
  );
}