import React, { useState, useEffect } from 'react';
import Style from './Style';
import { View, FlatList } from 'react-native';
import { Card, Text, TextInput, Button } from 'react-native-paper';

export default function Product_Detail() {
  const [data, setData] = useState(null);
  const filePath = 'https://dummyjson.com/products/2';

  useEffect(() => {
    fetch(filePath)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then((d) => {
        setData(d);
      })
      .catch((error) => {
        console.error('Error fetching data:', error);
      });
  }, []);

  if (!data) {
    return (
      <View style={Style.loadingContainer}>
        <Text variant="titleMedium">Loading product detail...</Text>
      </View>
    );
  }

  return (
    <View>
      <Text style={Style.title}>Product Detail</Text>
      <Card>
        <Card.Cover
          source={{ uri: data.images[0] }}
          style={[
            Style.image,
            { height: undefined, aspectRatio: 1, resizeMode: 'contain' },
          ]}
        />
        <Card.Content>
          <Text variant="titleLarge" style={Style.productTitle}>
            Title: {data.title}
          </Text>
          <Text variant="bodyMedium">Description: {data.description}</Text>
          <Text variant="bodyMedium">Price: {data.price}</Text>
          <Text variant="bodyMedium" style={Style.productDiscount}>
            Discount: {data.discountPercentage}%
          </Text>
          <Text variant="bodyMedium">Rating: {data.rating}</Text>
          <Text variant="bodyMedium">Stock: {data.stock}</Text>
          <Text variant="bodyMedium">Brand: {data.brand}</Text>
          <Text variant="bodyMedium">Category: {data.category}</Text>
        </Card.Content>
        <Card.Actions style={Style.buttonRow}>
          <Button mode="contained" style={{ boderadius: 50, margin: 8 }}>
            Delete
          </Button>
          <Button mode="contained" style={{ boderadius: 50, margin: 8 }}>
            Cancel
          </Button>
        </Card.Actions>
      </Card>
    </View>
  );
}
