import { Text, ScrollView, Button, Alert } from 'react-native';
import Style from './Style';
import React, { useState, useEffect } from 'react';
import { TextInput } from 'react-native-paper';
export default function Product_Add() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [discountPercentage, setDiscountPercentage] = useState('');
  const [rating, setRating] = useState('');
  const [stock, setStock] = useState('');
  const [brand, setBrand] = useState('');
  const [category, setCategory] = useState('');
  const [images, setImages] = useState('');

  const handleSubmit = () => {
    fetch('https://dummyjson.com/products/add', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: title,
        description: description,
        price: price,
        discountPercentage: discountPercentage,
        rating: rating,
        stock: stock,
        brand: brand,
        category: category,
        images: [images],
      }),
    })
      .then((res) => res.json())
      .then(console.log);
    Alert.alert('Add sucessfull');
  };

  return (
    <ScrollView>
      <Text style={Style.title}>Add a Product</Text>
      <Text style={Style.labelField}>Title</Text>
      <TextInput
        placeholder="Enter title"
        value={title}
        onChangeText={setTitle}
        mode="outlined"
        activeOutlineColor="#2196F3"
        style={Style.input}
      />

      <Text style={Style.labelField}>Description</Text>
      <TextInput
        placeholder="Enter description"
        value={description}
        onChangeText={setDescription}
        mode="outlined"
        multiline
        activeOutlineColor="#2196F3"
        style={Style.input}
      />

      <Text style={Style.labelField}>Price</Text>
      <TextInput
        placeholder="Enter price"
        value={price}
        onChangeText={setPrice}
        keyboardType="numeric"
        mode="outlined"
        activeOutlineColor="#2196F3"
        style={Style.input}
      />

      <Text style={Style.labelField}>Discount Percentage</Text>
      <TextInput
        placeholder="Enter discount percentage"
        value={discountPercentage}
        onChangeText={setDiscountPercentage}
        keyboardType="numeric"
        mode="outlined"
        activeOutlineColor="#2196F3"
        style={Style.input}
      />

      <Text style={Style.labelField}>Rating</Text>
      <TextInput
        placeholder="Enter rating"
        value={rating}
        onChangeText={setRating}
        keyboardType="numeric"
        mode="outlined"
        activeOutlineColor="#2196F3"
        style={Style.input}
      />

      <Text style={Style.labelField}>Stock</Text>
      <TextInput
        placeholder="Enter stock"
        value={stock}
        onChangeText={setStock}
        keyboardType="numeric"
        mode="outlined"
        activeOutlineColor="#2196F3"
        style={Style.input}
      />

      <Text style={Style.labelField}>Brand</Text>
      <TextInput
        placeholder="Enter brand"
        value={brand}
        onChangeText={setBrand}
        mode="outlined"
        activeOutlineColor="#2196F3"
        style={Style.input}
      />

      <Text style={Style.labelField}>Category</Text>
      <TextInput
        placeholder="Enter category"
        value={category}
        onChangeText={setCategory}
        mode="outlined"
        activeOutlineColor="#2196F3"
        style={Style.input}
      />

      <Text style={Style.labelField}>Images</Text>
      <TextInput
        placeholder="Enter images URL(s)"
        value={images}
        onChangeText={setImages}
        mode="outlined"
        activeOutlineColor="#2196F3"
        style={Style.input}
      />

      <Button title="Submit" onPress = {handleSubmit}/>
    </ScrollView>
  );
}
