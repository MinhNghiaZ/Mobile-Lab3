import { StyleSheet } from 'react-native';
import React, { useState } from 'react';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Provider as PaperProvider, BottomNavigation } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Products from './components/Products';
import Product_Add from './components/Product_Add';
import Product_Search from './components/Product_Search';
import Product_Detail from './components/Product_Detail';

export default function App() {
  const [index, setIndex] = useState(0);
  const [routes] = useState([
    { key: 'Products', title: 'Products', focusedIcon: 'format-list-bulleted' },
    { key: 'Product_Add', title: 'Add', focusedIcon: 'plus-box' },
    { key: 'Product_Search', title: 'Search', focusedIcon: 'magnify' },
    { key: 'Product_Detail', title: 'Detail', focusedIcon: 'information' },
  ]);

  const renderScene = BottomNavigation.SceneMap({
    Products,
    Product_Add,
    Product_Search,
    Product_Detail,
  });

  return (
    <PaperProvider>
      <SafeAreaProvider>
        <SafeAreaView style={styles.container}>
          <BottomNavigation
            navigationState={{ index, routes }}
            onIndexChange={setIndex}
            renderScene={renderScene}
            barStyle={{ backgroundColor: '#f3edf6' }}
            shifting={false}
            renderIcon={({ route, focused, color }) => (
              <MaterialCommunityIcons
                name={route.focusedIcon}
                size={24}
                color={color}
              />
            )}
          />
        </SafeAreaView>
      </SafeAreaProvider>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    backgroundColor: '#ecf0f1',
    padding: 8,
  },
});