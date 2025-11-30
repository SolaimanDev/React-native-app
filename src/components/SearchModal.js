import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TextInput,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS } from '../config/theme';
import { useSearch } from '../hooks/useSearch';

export const SearchModal = ({ visible, onClose, onSelectLocation, title = 'Search Location' }) => {
  const [query, setQuery] = useState('');
  const { results, loading, search } = useSearch();

  const handleSearch = (text) => {
    setQuery(text);
    search(text);
  };

  const handleSelect = (item) => {
    onSelectLocation(item);
    setQuery('');
    onClose();
  };

  const renderItem = ({ item }) => {
    const getIcon = () => {
      switch (item.type) {
        case 'landmark': return 'business';
        case 'upazila': return 'location';
        case 'district': return 'map';
        default: return 'location-outline';
      }
    };

    return (
      <TouchableOpacity style={styles.resultItem} onPress={() => handleSelect(item)}>
        <View style={styles.resultIcon}>
          <Ionicons name={getIcon()} size={20} color={COLORS.primary} />
        </View>
        <View style={styles.resultText}>
          <Text style={styles.resultName}>{item.name}</Text>
          {item.address && <Text style={styles.resultAddress}>{item.address}</Text>}
          {item.bnName && <Text style={styles.resultBnName}>{item.bnName}</Text>}
        </View>
        <Ionicons name="chevron-forward" size={20} color={COLORS.gray[400]} />
      </TouchableOpacity>
    );
  };

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={COLORS.dark} />
          </TouchableOpacity>
          <Text style={styles.title}>{title}</Text>
          <View style={{ width: 40 }} />
        </View>

        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color={COLORS.gray[500]} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search for a location..."
            value={query}
            onChangeText={handleSearch}
            autoFocus
            placeholderTextColor={COLORS.gray[400]}
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => handleSearch('')}>
              <Ionicons name="close-circle" size={20} color={COLORS.gray[500]} />
            </TouchableOpacity>
          )}
        </View>

        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={COLORS.primary} />
          </View>
        ) : (
          <FlatList
            data={results}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.resultsList}
            ListEmptyComponent={
              query.length > 0 ? (
                <View style={styles.emptyContainer}>
                  <Ionicons name="search-outline" size={48} color={COLORS.gray[300]} />
                  <Text style={styles.emptyText}>No results found</Text>
                </View>
              ) : (
                <View style={styles.emptyContainer}>
                  <Ionicons name="location-outline" size={48} color={COLORS.gray[300]} />
                  <Text style={styles.emptyText}>Start typing to search</Text>
                </View>
              )
            }
          />
        )}
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.gray[100],
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SIZES.padding,
    backgroundColor: COLORS.white,
    ...SHADOWS.light,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: SIZES.h3,
    fontWeight: '600',
    color: COLORS.dark,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    margin: SIZES.padding,
    paddingHorizontal: SIZES.padding,
    borderRadius: SIZES.radius,
    ...SHADOWS.light,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    height: 50,
    fontSize: SIZES.body,
    color: COLORS.dark,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resultsList: {
    padding: SIZES.padding,
  },
  resultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: SIZES.padding,
    borderRadius: SIZES.radius,
    marginBottom: 8,
    ...SHADOWS.light,
  },
  resultIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: `${COLORS.primary}20`,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  resultText: {
    flex: 1,
  },
  resultName: {
    fontSize: SIZES.body,
    fontWeight: '600',
    color: COLORS.dark,
    marginBottom: 2,
  },
  resultAddress: {
    fontSize: SIZES.caption,
    color: COLORS.gray[600],
  },
  resultBnName: {
    fontSize: SIZES.caption,
    color: COLORS.gray[500],
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: SIZES.body,
    color: COLORS.gray[500],
    marginTop: 12,
  },
});

export default SearchModal;
