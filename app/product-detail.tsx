import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { Alert, StyleSheet, TouchableOpacity, View } from 'react-native';

interface Product {
  id: string;
  name: string;
  price: number;
  status: 'Chưa bán' | 'Đang bán' | 'Ngừng bán';
}

export default function ProductDetailScreen() {
  const params = useLocalSearchParams();
  let product: Product | null = null;
  try {
    product = params.product ? JSON.parse(params.product as string) : null;
  } catch {
    product = null;
  }

  if (!product) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText>Sản phẩm không tồn tại</ThemedText>
      </ThemedView>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Đang bán': return '#4CAF50';
      case 'Chưa bán': return '#FF9800';
      case 'Ngừng bán': return '#F44336';
      default: return '#757575';
    }
  };

  const handleEdit = () => {
    router.back();
  };

  const handleDelete = () => {
    Alert.alert(
      'Xác nhận xóa',
      `Bạn có chắc chắn muốn xóa sản phẩm "${product.name}"?`,
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: () => {
            router.back();
          },
        },
      ]
    );
  };

  return (
    <ThemedView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <IconSymbol name="chevron.left" size={24} color="#2196F3" />
        </TouchableOpacity>
        <ThemedText type="title" style={styles.title}>Chi tiết sản phẩm</ThemedText>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.content}>
        <View style={styles.productCard}>
          <View style={styles.productHeader}>
            <ThemedText type="title" style={styles.productName}>{product.name}</ThemedText>
            <View style={[styles.statusBadge, { backgroundColor: getStatusColor(product.status) }]}>
              <ThemedText style={styles.statusText}>{product.status}</ThemedText>
            </View>
          </View>

          <View style={styles.priceContainer}>
            <ThemedText style={styles.priceLabel}>Giá bán:</ThemedText>
            <ThemedText style={styles.priceValue}>{product.price.toLocaleString()} VNĐ</ThemedText>
          </View>

          <View style={styles.infoContainer}>
            <View style={styles.infoRow}>
              <IconSymbol name="tag" size={20} color="#666" />
              <ThemedText style={styles.infoLabel}>Mã sản phẩm:</ThemedText>
              <ThemedText style={styles.infoValue}>{product.id}</ThemedText>
            </View>

            <View style={styles.infoRow}>
              <IconSymbol name="calendar" size={20} color="#666" />
              <ThemedText style={styles.infoLabel}>Ngày tạo:</ThemedText>
              <ThemedText style={styles.infoValue}>
                {new Date(parseInt(product.id)).toLocaleDateString('vi-VN')}
              </ThemedText>
            </View>
          </View>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity style={[styles.actionButton, styles.editButton]} onPress={handleEdit}>
            <IconSymbol name="pencil" size={20} color="white" />
            <ThemedText style={styles.actionButtonText}>Chỉnh sửa</ThemedText>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.actionButton, styles.deleteButton]} onPress={handleDelete}>
            <IconSymbol name="trash" size={20} color="white" />
            <ThemedText style={styles.actionButtonText}>Xóa sản phẩm</ThemedText>
          </TouchableOpacity>
        </View>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  backButton: {
    padding: 8,
  },
  title: {
    flex: 1,
    textAlign: 'center',
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  productCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  productHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  productName: {
    flex: 1,
    marginRight: 12,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  statusText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  priceContainer: {
    backgroundColor: '#f8f9fa',
    padding: 16,
    borderRadius: 8,
    marginBottom: 20,
  },
  priceLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  priceValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2196F3',
  },
  infoContainer: {
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 16,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  infoLabel: {
    marginLeft: 8,
    marginRight: 8,
    color: '#666',
    fontSize: 14,
  },
  infoValue: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 8,
    marginHorizontal: 8,
  },
  editButton: {
    backgroundColor: '#2196F3',
  },
  deleteButton: {
    backgroundColor: '#F44336',
  },
  actionButtonText: {
    color: 'white',
    marginLeft: 8,
    fontSize: 16,
    fontWeight: 'bold',
  },
});
