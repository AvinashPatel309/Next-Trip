import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  Image,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

export default function Index() {
  const [activeCategory, setActiveCategory] = useState('South America');
  const categories = ['Asia', 'Europe', 'South America', 'North America', 'India'];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greetingText}>Hello, Vanessa</Text>
          <Text style={styles.welcomeText}>Welcome to TripGlide</Text>
        </View>
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80' }}
          style={styles.avatar}
        />
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Ionicons name="search-outline" size={20} color="#1A1A1A" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search"
            placeholderTextColor="#8E8E93"
          />
        </View>
        <TouchableOpacity style={styles.filterButton}>
          <Ionicons name="options-outline" size={24} color="#FFF" />
        </TouchableOpacity>
      </View>

      {/* Categories */}
      <View style={styles.categoriesSection}>
        <Text style={styles.sectionTitle}>Select your next trip</Text>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          style={styles.categoriesList}
          contentContainerStyle={{ paddingRight: 48 }}
        >
          {categories.map((item) => (
            <TouchableOpacity
              key={item}
              style={[
                styles.categoryPill,
                activeCategory === item && styles.categoryPillActive
              ]}
              onPress={() => setActiveCategory(item)}
            >
              <Text
                style={[
                  styles.categoryText,
                  activeCategory === item && styles.categoryTextActive
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Main Card */}
      <View style={styles.cardContainer}>
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' }}
          style={styles.cardImage}
        />
        <View style={styles.cardOverlay} />
        
        {/* Heart Icon */}
        <TouchableOpacity style={styles.heartButton}>
          <Ionicons name="heart-outline" size={20} color="#FFF" />
        </TouchableOpacity>
        
        {/* Card Content */}
        <View style={styles.cardContent}>
          <Text style={styles.cardSubtitle}>Brazil</Text>
          <Text style={styles.cardTitle}>Rio de Janeiro</Text>
          
          <View style={styles.ratingContainer}>
            <View style={styles.starRow}>
              <Ionicons name="star" size={12} color="#FFF" />
              <Text style={styles.ratingText}>5.0</Text>
            </View>
            <Text style={styles.reviewsText}>143 reviews</Text>
          </View>
        </View>

        {/* See More Button inside Card */}
        <TouchableOpacity style={styles.seeMoreBlurButton} activeOpacity={0.8}>
            <View style={styles.seeMoreContent}>
              <Text style={styles.seeMoreText}>See more</Text>
              <View style={styles.seeMoreIconContainer}>
                <Ionicons name="chevron-forward" size={16} color="#000" />
              </View>
            </View>
        </TouchableOpacity>
      </View>

      {/* Bottom Navigation */}
      <View style={styles.bottomNavContainer}>
        <View style={styles.bottomNav}>
          <TouchableOpacity style={styles.navItemActive}>
            <Ionicons name="home-outline" size={20} color="#000" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
             <Ionicons name="reader-outline" size={24} color="#FFF" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
            <Ionicons name="heart-outline" size={24} color="#FFF" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
             <Ionicons name="grid-outline" size={24} color="#FFF" />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginTop: 20,
  },
  greetingText: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  welcomeText: {
    fontSize: 14,
    color: '#8E8E93',
    marginTop: 4,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  searchContainer: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    marginTop: 24,
    alignItems: 'center',
    gap: 12,
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    paddingHorizontal: 16,
    height: 52,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 2,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#1A1A1A',
  },
  filterButton: {
    width: 52,
    height: 52,
    backgroundColor: '#1C1C1E',
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoriesSection: {
    marginTop: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1A1A1A',
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  categoriesList: {
    paddingLeft: 24,
  },
  categoryPill: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    marginRight: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
  },
  categoryPillActive: {
    backgroundColor: '#1E1E1E',
  },
  categoryText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#8E8E93',
  },
  categoryTextActive: {
    color: '#FFFFFF',
  },
  cardContainer: {
    marginTop: 24,
    marginHorizontal: 24,
    height: 400,
    borderRadius: 32,
    overflow: 'hidden',
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  cardOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.15)',
  },
  heartButton: {
    position: 'absolute',
    top: 20,
    right: 20,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  cardContent: {
    position: 'absolute',
    bottom: 96,
    left: 20,
  },
  cardSubtitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 4,
  },
  cardTitle: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  starRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  ratingText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
  reviewsText: {
    color: '#FFFFFF',
    fontSize: 13,
    opacity: 0.9,
    fontWeight: '500',
  },
  seeMoreBlurButton: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    height: 56,
    backgroundColor: 'rgba(30, 30, 30, 0.85)',
    borderRadius: 28,
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  seeMoreContent: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  seeMoreText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
    flex: 1,
    textAlign: 'center',
    marginLeft: 36, // To offset the icon center position
  },
  seeMoreIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomNavContainer: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 30 : 20,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#1E1E1E',
    width: '85%',
    height: 68,
    borderRadius: 34,
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 8,
  },
  navItem: {
    width: 52,
    height: 52,
    justifyContent: 'center',
    alignItems: 'center',
  },
  navItemActive: {
    width: 52,
    height: 52,
    backgroundColor: '#FFFFFF',
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
  }
});
