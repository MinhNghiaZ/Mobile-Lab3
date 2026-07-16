import React, { useState, useEffect } from 'react';
import Style from './Style';
import { View, FlatList, Button } from 'react-native';
import { Card, Text, TextInput } from 'react-native-paper';

export default function Product_Search() {
  const [data, setData] = useState([]);
  const [value, setValue] = useState('');
  let filePath = 'https://dummyjson.com/products';

  const searchProduct = () => {
    if (value != '')
      filePath = 'https://dummyjson.com/products/search?q=' + value;
    fetch(filePath)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then((d) => {
        setData(d.products);
      })
      .catch((error) => {
        console.error('Error fetching data:', error);
      });
  };

  const renderItems = ({ item }) => {
    return(
      <Card>
      <Card.Title title="Product Detail"/>
      <Card.Cover source={{ uri: item.images[0] }} style={Style.image} />
      <Card.Content>
        <Text variant="titleLarge" style={Style.productTitle}>
          Title: {item.title}
        </Text>
        <Text variant="bodyMedium">Description: {item.description}</Text>
        <Text variant="bodyMedium">Price: {item.price}</Text>
        <Text variant="bodyMedium" style={Style.productDiscount}>
          Discount: {item.discountPercentage}
        </Text>
        <Text variant="bodyMedium">Rating: {item.rating}</Text>
        <Text variant="bodyMedium">Stock: {item.stock}</Text>
        <Text variant="bodyMedium">Brand: {item.brand}</Text>
        <Text variant="bodyMedium">Category: {item.category}</Text>
      </Card.Content>
    </Card>
    )
  };

  return (
    <View>
      <Text style={Style.title}>Search Product</Text>
      <TextInput
      label="Enter product name..."
        value={value}
        onChangeText={setValue}
        mode="outlined"
        style={Style.input}
      />
      <Button title="Search" onPress={searchProduct}/>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItems}
      />
    </View>
  );
}
