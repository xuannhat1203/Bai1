import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    Alert,
    FlatList,
    Modal,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

interface Product {
  id: string;
  name: string;
  price: number;
  status: 'Chưa bán' | 'Đang bán' | 'Ngừng bán';
}

export default function ProductsScreen() {
  const [products, setProducts] = useState<Product[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [productName, setProductName] = useState('');
  const [productPrice, setProductPrice] = useState('');
  const [productStatus, setProductStatus] = useState<'Chưa bán' | 'Đang bán' | 'Ngừng bán'>('Chưa bán');
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);

  const statusOptions: ('Chưa bán' | 'Đang bán' | 'Ngừng bán')[] = ['Chưa bán', 'Đang bán', 'Ngừng bán'];

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const storedProducts = await AsyncStorage.getItem('products');
      if (storedProducts) {
        const parsed = JSON.parse(storedProducts);
        if (Array.isArray(parsed)) {
          setProducts(parsed);
        }
      }
    } catch (error) {
      console.error('Error loading products:', error);
    }
  };

  const saveProducts = async (newProducts: Product[]) => {
    try {
      await AsyncStorage.setItem('products', JSON.stringify(newProducts));
      setProducts(newProducts);
    } catch (error) {
      console.error('Error saving products:', error);
    }
  };

  const validateForm = () => {
    const trimmedName = productName.trim();
    if (!trimmedName) {
      Alert.alert('Lỗi', 'Tên sản phẩm không được để trống');
      return false;
    }

    if (trimmedName.length > 200) {
      Alert.alert('Lỗi', 'Tên sản phẩm không được vượt quá 200 ký tự');
      return false;
    }
    
    if (products.some(p => p.name.toLowerCase() === trimmedName.toLowerCase() && p.id !== editingProduct?.id)) {
      Alert.alert('Lỗi', 'Tên sản phẩm đã tồn tại');
      return false;
    }
    
    const price = parseFloat(productPrice);
    if (!productPrice.trim() || isNaN(price) || price <= 0) {
      Alert.alert('Lỗi', 'Giá tiền phải lớn hơn 0');
      return false;
    }

    if (price > 999_999_999_999) {
      Alert.alert('Lỗi', 'Giá tiền không được vượt quá 999,999,999,999');
      return false;
    }
    
    return true;
  };

  const handleAddProduct = () => {
    if (!validateForm()) return;
    
    const newProduct: Product = {
      id: `${Date.now()}-${Math.random().toString(36).substring(2, 11)}`,
      name: productName.trim(),
      price: parseFloat(productPrice),
      status: productStatus,
    };
    
    const updatedProducts = [...products, newProduct];
    saveProducts(updatedProducts);
    resetForm();
    setShowAddModal(false);
  };

  const handleEditProduct = () => {
    if (!validateForm() || !editingProduct) return;
    
    const updatedProducts = products.map(p => 
      p.id === editingProduct.id 
        ? { ...p, name: productName.trim(), price: parseFloat(productPrice), status: productStatus }
        : p
    );
    
    saveProducts(updatedProducts);
    resetForm();
    setShowEditModal(false);
    setEditingProduct(null);
  };

  const handleDeleteProduct = (product: Product) => {
    Alert.alert(
      'Xác nhận xóa',
      `Bạn có chắc chắn muốn xóa sản phẩm "${product.name}"?`,
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: () => {
            const updatedProducts = products.filter(p => p.id !== product.id);
            saveProducts(updatedProducts);
          },
        },
      ]
    );
  };

  const resetForm = () => {
    setProductName('');
    setProductPrice('');
    setProductStatus('Chưa bán');
  };

  const openEditModal = (product: Product) => {
    setEditingProduct(product);
    setProductName(product.name);
    setProductPrice(product.price.toString());
    setProductStatus(product.status);
    setShowEditModal(true);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Đang bán': return '#4CAF50';
      case 'Chưa bán': return '#FF9800';
      case 'Ngừng bán': return '#F44336';
      default: return '#757575';
    }
  };

  const handleViewProduct = (product: Product) => {
    router.push({
      pathname: '/product-detail',
      params: { product: JSON.stringify(product) }
    });
  };

  const renderProduct = ({ item }: { item: Product }) => (
    <TouchableOpacity 
      style={styles.productItem}
      onPress={() => handleViewProduct(item)}
    >
      <View style={styles.productInfo}>
        <Text style={styles.productName}>{item.name}</Text>
        <Text style={styles.productPrice}>{item.price.toLocaleString()} VNĐ</Text>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) }]}>
          <Text style={styles.statusText}>{item.status}</Text>
        </View>
      </View>
      <View style={styles.productActions}>
        <TouchableOpacity 
          style={styles.actionButton} 
          onPress={(e) => {
            e.stopPropagation();
            openEditModal(item);
          }}
        >
          <IconSymbol name="pencil" size={20} color="#2196F3" />
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.actionButton} 
          onPress={(e) => {
            e.stopPropagation();
            handleDeleteProduct(item);
          }}
        >
          <IconSymbol name="trash" size={20} color="#F44336" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  const renderModal = () => (
    <Modal visible={showAddModal || showEditModal} animationType="slide" transparent>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>
            {showAddModal ? 'Thêm sản phẩm mới' : 'Cập nhật sản phẩm'}
          </Text>
          
          <TextInput
            style={styles.input}
            placeholder="Tên sản phẩm"
            value={productName}
            onChangeText={setProductName}
          />
          
          <TextInput
            style={styles.input}
            placeholder="Giá tiền"
            value={productPrice}
            onChangeText={setProductPrice}
            keyboardType="numeric"
          />
          
          <TouchableOpacity 
            style={styles.statusButton}
            onPress={() => setShowStatusDropdown(!showStatusDropdown)}
          >
            <Text style={styles.statusButtonText}>{productStatus}</Text>
            <IconSymbol name="chevron.down" size={16} color="#666" />
          </TouchableOpacity>
          
          {showStatusDropdown && (
            <View style={styles.statusDropdown}>
              {statusOptions.map((status) => (
                <TouchableOpacity
                  key={status}
                  style={styles.statusOption}
                  onPress={() => {
                    setProductStatus(status);
                    setShowStatusDropdown(false);
                  }}
                >
                  <Text style={styles.statusOptionText}>{status}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
          
          <View style={styles.modalActions}>
            <TouchableOpacity 
              style={[styles.modalButton, styles.cancelButton]}
              onPress={() => {
                setShowAddModal(false);
                setShowEditModal(false);
                setEditingProduct(null);
                resetForm();
              }}
            >
              <Text style={styles.cancelButtonText}>Hủy</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.modalButton, styles.saveButton]}
              onPress={showAddModal ? handleAddProduct : handleEditProduct}
            >
              <Text style={styles.saveButtonText}>
                {showAddModal ? 'Thêm' : 'Cập nhật'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );

  return (
    <ThemedView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Quản lý sản phẩm</Text>
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => {
            resetForm();
            setShowAddModal(true);
          }}
        >
          <IconSymbol name="plus" size={24} color="white" />
        </TouchableOpacity>
      </View>
      
      <FlatList
        data={products}
        renderItem={renderProduct}
        keyExtractor={(item) => item.id}
        style={styles.productList}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <IconSymbol name="bag" size={64} color="#ccc" />
            <Text style={styles.emptyText}>Chưa có sản phẩm nào</Text>
          </View>
        }
      />
      
      {renderModal()}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  addButton: {
    backgroundColor: '#2196F3',
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  productList: {
    flex: 1,
  },
  productItem: {
    flexDirection: 'row',
    backgroundColor: 'white',
    padding: 16,
    marginBottom: 12,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  productPrice: {
    fontSize: 16,
    color: '#666',
    marginBottom: 8,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  productActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    padding: 8,
    marginLeft: 8,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    marginTop: 16,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    width: '90%',
    maxWidth: 400,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    fontSize: 16,
  },
  statusButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  statusButtonText: {
    fontSize: 16,
    color: '#333',
  },
  statusDropdown: {
    position: 'absolute',
    top: 100,
    left: 20,
    right: 20,
    backgroundColor: 'white',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    zIndex: 1000,
  },
  statusOption: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  statusOptionText: {
    fontSize: 16,
    color: '#333',
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  modalButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 8,
  },
  cancelButton: {
    backgroundColor: '#f5f5f5',
  },
  saveButton: {
    backgroundColor: '#2196F3',
  },
  cancelButtonText: {
    color: '#666',
    fontSize: 16,
    fontWeight: 'bold',
  },
  saveButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
