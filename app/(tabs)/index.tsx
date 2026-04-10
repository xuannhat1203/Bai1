import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

interface Product {
  id: string;
  name: string;
  price: number;
  status: 'Chưa bán' | 'Đang bán' | 'Ngừng bán';
}

export default function HomeScreen() {
  const [products, setProducts] = useState<Product[]>([]);
  const [stats, setStats] = useState({
    total: 0,
    selling: 0,
    notSelling: 0,
    stopped: 0,
  });

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const storedProducts = await AsyncStorage.getItem('products');
      if (storedProducts) {
        const productsData = JSON.parse(storedProducts);
        if (!Array.isArray(productsData)) return;
        setProducts(productsData);
        
        const selling = productsData.filter((p: Product) => p.status === 'Đang bán').length;
        const notSelling = productsData.filter((p: Product) => p.status === 'Chưa bán').length;
        const stopped = productsData.filter((p: Product) => p.status === 'Ngừng bán').length;
        
        setStats({
          total: productsData.length,
          selling,
          notSelling,
          stopped,
        });
      }
    } catch (error) {
      console.error('Error loading products:', error);
    }
  };

  const StatCard = ({ title, value, color, icon }: { title: string; value: number; color: string; icon: string }) => (
    <View style={[styles.statCard, { borderLeftColor: color }]}>
      <View style={styles.statHeader}>
        <IconSymbol name={icon} size={24} color={color} />
        <ThemedText style={styles.statValue}>{value}</ThemedText>
      </View>
      <ThemedText style={styles.statTitle}>{title}</ThemedText>
    </View>
  );

  return (
    <ThemedView style={styles.container}>
      <View style={styles.header}>
        <ThemedText type="title" style={styles.title}>Trang chủ</ThemedText>
        <ThemedText style={styles.subtitle}>Quản lý sản phẩm của bạn</ThemedText>
      </View>

      <View style={styles.statsContainer}>
        <StatCard 
          title="Tổng sản phẩm" 
          value={stats.total} 
          color="#2196F3" 
          icon="bag.fill" 
        />
        <StatCard 
          title="Đang bán" 
          value={stats.selling} 
          color="#4CAF50" 
          icon="checkmark.circle.fill" 
        />
        <StatCard 
          title="Chưa bán" 
          value={stats.notSelling} 
          color="#FF9800" 
          icon="clock.fill" 
        />
        <StatCard 
          title="Ngừng bán" 
          value={stats.stopped} 
          color="#F44336" 
          icon="xmark.circle.fill" 
        />
      </View>

      <View style={styles.quickActions}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>Thao tác nhanh</ThemedText>
        
        <TouchableOpacity style={styles.actionButton}>
          <IconSymbol name="plus.circle.fill" size={32} color="#2196F3" />
          <ThemedText style={styles.actionText}>Thêm sản phẩm mới</ThemedText>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.actionButton}>
          <IconSymbol name="list.bullet" size={32} color="#4CAF50" />
          <ThemedText style={styles.actionText}>Xem danh sách sản phẩm</ThemedText>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.actionButton}>
          <IconSymbol name="chart.bar.fill" size={32} color="#FF9800" />
          <ThemedText style={styles.actionText}>Thống kê bán hàng</ThemedText>
        </TouchableOpacity>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    marginBottom: 8,
  },
  subtitle: {
    color: '#666',
    fontSize: 16,
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  statCard: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    width: '48%',
    marginBottom: 12,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  statTitle: {
    fontSize: 14,
    color: '#666',
  },
  quickActions: {
    flex: 1,
  },
  sectionTitle: {
    marginBottom: 16,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  actionText: {
    marginLeft: 16,
    fontSize: 16,
    flex: 1,
  },
});
