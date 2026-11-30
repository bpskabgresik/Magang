import { View, Text, StyleSheet } from 'react-native';
import AppIcon from './AppIcon';
import { colors } from '../theme/colors';
import { fonts, sizes } from '../theme/typography';

export default function StatCard({ label, value, badge, tone = 'info', icon }) {
const isSuccess = tone === 'success';

return (
<View style={styles.card}>
<View style={styles.header}>
<Text style={styles.label} numberOfLines={1}>{label}</Text>
{icon ? <AppIcon icon={icon} /> : null}
</View>
<Text style={styles.value} numberOfLines={1} adjustsFontSizeToFit>
{value}
</Text>
<View style={[styles.badge, { backgroundColor: isSuccess ? colors.successTint : colors.infoTint }]}>
<Text style={[styles.badgeText, { color: isSuccess ? colors.success : colors.primaryBlue }]}>
{badge}
</Text>
</View>
</View>
);
}

const styles = StyleSheet.create({
card: {
flex: 1,
height: 140,
backgroundColor: colors.white,
borderWidth: 0.5,
borderColor: colors.muted,
borderRadius: 20,
paddingTop: 13,
paddingBottom: 18,
paddingLeft: 14,
paddingRight: 18,
justifyContent: 'space-between',
shadowColor: colors.black,
shadowOpacity: 0.25,
shadowRadius: 1,
shadowOffset: { width: 0, height: 1 },
elevation: 2,
},
header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
label: { flexShrink: 1, fontFamily: fonts.bold, fontSize: sizes.bodySmall, color: colors.textSecondary },
value: { fontFamily: fonts.bold, fontSize: sizes.display, color: colors.black },
badge: { alignSelf: 'flex-start', padding: 5, borderRadius: 5 },
badgeText: { fontFamily: fonts.bold, fontSize: sizes.caption },
});