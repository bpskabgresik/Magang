import { useState } from 'react';
import { Alert, Linking, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Image } from 'expo-image';
import { StatusBar } from 'expo-status-bar';
import { useIsFocused } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { newsArchive, newsCategories, newsItems } from '../data/berita';
import { colors } from '../theme/colors';
import { fonts } from '../theme/typography';

const icons = {
  calendar: [require('../../assets/berita/calendar.svg'), 11.25, 12.5],
  badge: [require('../../assets/berita/verified.svg'), 13.75, 13.13],
  document: [require('../../assets/berita/document.svg'), 10.67, 13.33],
  arrow: [require('../../assets/berita/arrow.svg'), 13.33, 13.33],
  announcement: [require('../../assets/berita/announcement.svg'), 11.67, 9.33],
  deadline: [require('../../assets/berita/deadline.svg'), 13.33, 16.67],
  register: [require('../../assets/berita/register.svg'), 15, 12.3],
  announcementArrow: [require('../../assets/berita/announcement-arrow.svg'), 13.33, 13.33],
  archive: [require('../../assets/berita/archive.svg'), 13.33, 13.33],
  notification: [require('../../assets/publikasi/notification.svg'), 24, 24],
  search: [require('../../assets/data-strategis/search.svg'), 24, 24],
  microphone: [require('../../assets/data-strategis/microphone.svg'), 24, 24],
  filter: [require('../../assets/data-strategis/filter.svg'), 18, 16],
};

function Icon({ name }) {
  const [source, width, height] = icons[name];
  return <Image source={source} style={{ width, height }} contentFit="contain" />;
}

async function openNewsArchive() {
  try {
    await Linking.openURL(newsArchive);
  } catch {
    Alert.alert('Arsip belum bisa dibuka', 'Periksa koneksi internet dan coba lagi.');
  }
}

function IconButton({ icon, label, onPress, style, expanded }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={expanded === undefined ? undefined : { expanded }}
      onPress={onPress}
      style={[styles.iconButton, style]}
    >
      <Icon name={icon} />
    </Pressable>
  );
}

function NewsAction({ announcement, onPress }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={[styles.between, styles.action]}>
      <View style={styles.inline}>
        {announcement && <Icon name="register" />}
        <Text style={styles.blueBold}>{announcement ? 'Lihat detail pengumuman' : 'Baca berita'}</Text>
        {!announcement && <Icon name="document" />}
      </View>
      <View style={styles.arrow}>
        <Icon name={announcement ? 'announcementArrow' : 'arrow'} />
      </View>
    </Pressable>
  );
}

function ActivityCard({ item, onOpen }) {
  return (
    <View style={styles.card}>
      <Pressable accessibilityRole="button" accessibilityLabel={item.title} onPress={onOpen}>
        <Image source={item.image} contentFit="cover"
          style={[styles.cover, { aspectRatio: item.preferredAspect }]} />
        <View style={styles.coverBadge}><Text style={styles.whiteBold}>{item.tag}</Text></View>
      </Pressable>
      <View style={styles.cardContent}>
        <View style={styles.meta}>
          <View style={styles.inline}>
            <Icon name="calendar" />
            <Text style={styles.caption}>{item.date}</Text>
          </View>
          <View style={styles.inline}>
            <Icon name="badge" />
            <Text style={styles.blueBold}>Contoh desain</Text>
          </View>
        </View>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.body}>{item.summary}</Text>
        <NewsAction onPress={onOpen} />
      </View>
    </View>
  );
}

function AnnouncementCard({ item, onOpen }) {
  return (
    <View style={[styles.card, styles.cardContent]}>
      <View style={styles.between}>
        <View style={[styles.inline, styles.badge]}>
          <Icon name="announcement" />
          <Text style={styles.blueBold}>{item.tag}</Text>
        </View>
        <Text style={styles.caption}>{item.date}</Text>
      </View>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.body}>{item.summary}</Text>
      <View style={[styles.between, styles.deadline]}>
        <View style={[styles.inline, styles.fill]}>
          <Icon name="deadline" />
          <View style={styles.fill}>
            <Text style={styles.caption}>Contoh tenggat di Figma</Text>
            <Text style={styles.orangeBold}>{item.deadline}</Text>
          </View>
        </View>
        <Text style={[styles.badge, styles.blueBold]}>SOBAT BPS</Text>
      </View>
      <NewsAction announcement onPress={onOpen} />
    </View>
  );
}

export default function BeritaScreen({ navigation }) {
  const focused = useIsFocused();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Semua');
  const [showFilters, setShowFilters] = useState(true);
  const term = query.trim().toLowerCase();
  const results = newsItems.filter((item) =>
    (category === 'Semua' || item.category === category) &&
    [item.title, item.summary, item.tag].join(' ').toLowerCase().includes(term),
  );

  function openDetails(newsId) {
    navigation.navigate('DetailBerita', { newsId });
  }

  function resetFilters() {
    setQuery('');
    setCategory('Semua');
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      {focused && <StatusBar style="dark" />}
      <View style={styles.header}>
        <Image source={require('../../assets/publikasi/logo.svg')}
          style={styles.logo} contentFit="contain" accessibilityLabel="GresStat" />
        <IconButton icon="notification" label="Notifikasi"
          onPress={() => Alert.alert('Notifikasi', 'Layar notifikasi belum tersedia pada tahap ini.')} />
      </View>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.searchSection}>
          <View style={styles.searchBar}>
            <Icon name="search" />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Cari Berita Terkini dan Info..."
              placeholderTextColor={colors.textDark}
              accessibilityLabel="Cari berita"
              returnKeyType="search"
              style={styles.input}
            />
            <IconButton icon="microphone" label="Pencarian suara"
              onPress={() => Alert.alert('Pencarian suara', 'Ketik kata kunci pada kolom pencarian.')} />
            <IconButton icon="filter" label="Filter kategori" expanded={showFilters}
              onPress={() => setShowFilters((visible) => !visible)} />
          </View>
          {showFilters && (
            <ScrollView horizontal showsHorizontalScrollIndicator={false}
              keyboardShouldPersistTaps="handled" contentContainerStyle={styles.filters}>
              {newsCategories.map((label) => {
                const selected = label === category;
                return (
                  <Pressable key={label} accessibilityRole="button" accessibilityState={{ selected }}
                    onPress={() => setCategory(label)} style={[styles.chip, selected && styles.selected]}>
                    <Text style={selected ? styles.whiteBold : styles.body}>{label}</Text>
                  </Pressable>
                );
              })}
            </ScrollView>
          )}
        </View>

        <Text style={styles.caption}>Contoh konten Figma · rilis resmi tersedia di arsip BPS.</Text>
        {results.map((item) => item.image
          ? <ActivityCard key={item.id} item={item} onOpen={() => openDetails(item.id)} />
          : <AnnouncementCard key={item.id} item={item} onOpen={() => openDetails(item.id)} />)}

        {results.length === 0 && (
          <View style={[styles.card, styles.cardContent]}>
            <Text style={styles.title}>{term ? 'Berita tidak ditemukan' : 'Belum ada contoh di kategori ini'}</Text>
            <Pressable accessibilityRole="button" onPress={resetFilters}>
              <Text style={styles.blueBold}>Tampilkan semua berita</Text>
            </Pressable>
          </View>
        )}

        <Pressable accessibilityRole="button" onPress={openNewsArchive} style={styles.archive}>
          <Icon name="archive" />
          <Text style={styles.archiveLabel}>Buka Arsip Berita BPS</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 24, paddingBottom: 10 },
  logo: { width: 88, height: 39 },
  iconButton: { minHeight: 44, width: 36, alignItems: 'center', justifyContent: 'center' },
  content: { paddingHorizontal: 24, paddingTop: 12, paddingBottom: 26, gap: 16 },
  searchSection: { gap: 8 },
  searchBar: { minHeight: 54, borderRadius: 28, backgroundColor: colors.chipInactive, flexDirection: 'row', alignItems: 'center', paddingLeft: 15, paddingRight: 9, gap: 4 },
  input: { flex: 1, minWidth: 0, padding: 8, fontFamily: fonts.regular, fontSize: 16, color: colors.black },
  filters: { gap: 8 },
  chip: { minHeight: 36, justifyContent: 'center', borderRadius: 20, backgroundColor: colors.chipInactive, paddingVertical: 8, paddingHorizontal: 18 },
  selected: { backgroundColor: colors.primaryBlue },
  card: { backgroundColor: colors.white, borderRadius: 16, overflow: 'hidden' },
  cardContent: { padding: 16, gap: 8 },
  cover: { backgroundColor: colors.chipInactive, width: '100%' },
  coverBadge: { position: 'absolute', top: 12, left: 12, borderRadius: 20, paddingVertical: 4, paddingHorizontal: 10, backgroundColor: colors.primaryBlue },
  inline: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  between: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  meta: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  title: { fontFamily: fonts.bold, fontSize: 16, color: colors.black },
  body: { fontFamily: fonts.regular, fontSize: 14, color: colors.textDark },
  caption: { fontFamily: fonts.regular, fontSize: 12, color: colors.textDark },
  blueBold: { color: colors.primaryBlue, fontFamily: fonts.bold, fontSize: 12 },
  whiteBold: { color: colors.white, fontFamily: fonts.bold, fontSize: 14 },
  orangeBold: { color: colors.accent, fontFamily: fonts.bold, fontSize: 12 },
  action: { minHeight: 44, marginTop: 4 },
  arrow: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.chipInactive, alignItems: 'center', justifyContent: 'center' },
  badge: { alignSelf: 'flex-start', paddingHorizontal: 7, paddingVertical: 4, borderRadius: 8, backgroundColor: colors.infoTint },
  fill: { flex: 1 },
  deadline: { borderRadius: 9, padding: 10, backgroundColor: colors.background },
  archive: { flexDirection: 'row', gap: 8, minHeight: 46, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.white, borderRadius: 12 },
  archiveLabel: { fontFamily: fonts.bold, color: colors.primaryBlue, fontSize: 16 },
});
