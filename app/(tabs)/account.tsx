import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import React from 'react';
import { Alert, StyleSheet, TouchableOpacity, View } from 'react-native';

export default function AccountScreen() {
  const handleLogout = () => {
    Alert.alert(
      'Đăng xuất',
      'Bạn có chắc chắn muốn đăng xuất?',
      [
        { text: 'Hủy', style: 'cancel' },
        { text: 'Đăng xuất', style: 'destructive', onPress: () => {
          Alert.alert('Thông báo', 'Đã đăng xuất thành công');
        }}
      ]
    );
  };

  return (
    <ThemedView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <IconSymbol name="person.circle.fill" size={80} color="#2196F3" />
        </View>
        <ThemedText type="title" style={styles.userName}>Người dùng</ThemedText>
        <ThemedText style={styles.userEmail}>user@example.com</ThemedText>
      </View>

      <View style={styles.menuContainer}>
        <TouchableOpacity style={styles.menuItem}>
          <IconSymbol name="person" size={24} color="#666" />
          <ThemedText style={styles.menuText}>Thông tin cá nhân</ThemedText>
          <IconSymbol name="chevron.right" size={16} color="#ccc" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <IconSymbol name="gear" size={24} color="#666" />
          <ThemedText style={styles.menuText}>Cài đặt</ThemedText>
          <IconSymbol name="chevron.right" size={16} color="#ccc" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <IconSymbol name="questionmark.circle" size={24} color="#666" />
          <ThemedText style={styles.menuText}>Trợ giúp</ThemedText>
          <IconSymbol name="chevron.right" size={16} color="#ccc" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <IconSymbol name="info.circle" size={24} color="#666" />
          <ThemedText style={styles.menuText}>Về ứng dụng</ThemedText>
          <IconSymbol name="chevron.right" size={16} color="#ccc" />
        </TouchableOpacity>

        <TouchableOpacity style={[styles.menuItem, styles.logoutItem]} onPress={handleLogout}>
          <IconSymbol name="arrow.right.square" size={24} color="#F44336" />
          <ThemedText style={[styles.menuText, styles.logoutText]}>Đăng xuất</ThemedText>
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
    alignItems: 'center',
    paddingVertical: 30,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    marginBottom: 20,
  },
  avatarContainer: {
    marginBottom: 16,
  },
  userName: {
    marginBottom: 8,
  },
  userEmail: {
    color: '#666',
    fontSize: 16,
  },
  menuContainer: {
    flex: 1,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  menuText: {
    flex: 1,
    marginLeft: 16,
    fontSize: 16,
  },
  logoutItem: {
    borderBottomWidth: 0,
    marginTop: 20,
  },
  logoutText: {
    color: '#F44336',
  },
});
