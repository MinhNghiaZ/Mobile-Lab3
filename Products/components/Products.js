import React, { useState, useEffect } from 'react';
import Style from './Style';
import { View, FlatList, Button } from 'react-native';
import { Card, Text } from 'react-native-paper';

export default function Products() {
  const [data, setData] = useState([]);
  const filePath = 'https://dummyjson.com/products/';
  useEffect(() => {
    fetch(filePath)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Error network response');
        }
        return response.json();
      })
      .then((d) => {
        setData(d.products);
      })
      .catch((error) => {
        console.log('error fetching data', error);
      });
  }, []);

  const renderItems = ({ item }) => (
    <Card>
      <View style={Style.row}>
        <View style={Style.colLeft}>
          <Card.Cover source={{ uri: item.images[0] }} style={Style.image} />
        </View>
        <View style={Style.colRight}>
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
          <Card.Actions style={Style.buttonRow}>
            <Button title="Detail"/>
            <Button title="Add"/>
            <Button title="Delete"/>
          </Card.Actions>
        </View>
      </View>
    </Card>
  );

  return (
    <View>
      <Text style={Style.title}>Product List</Text>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItems}
      />
    </View>
  );
}
