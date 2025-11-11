import { View, Text, ScrollView, StyleSheet } from 'react-native';

export default function DashboardScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Admin Dashboard</Text>
        <Text style={styles.subtitle}>System-wide overview of all activity</Text>
      </View>
      
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>8</Text>
            <Text style={styles.statLabel}>Total Pharmacists</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>118</Text>
            <Text style={styles.statLabel}>Total Interventions</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>69.5%</Text>
            <Text style={styles.statLabel}>Acceptance Rate</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>18</Text>
            <Text style={styles.statLabel}>High-Risk</Text>
          </View>
        </View>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Chart Placeholder 1</Text>
        <View style={styles.chartPlaceholder}>
          <Text style={styles.placeholder}>Graph1 - System Activity Chart</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Chart Placeholder 2</Text>
        <View style={styles.chartPlaceholder}>
          <Text style={styles.placeholder}>Graph2 - Outcomes Pie Chart</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Table Placeholder</Text>
        <View style={styles.tablePlaceholder}>
          <Text style={styles.placeholder}>Table1 - Data will appear here</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    backgroundColor: 'white',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111827',
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    marginTop: 4,
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 10,
  },
  statCard: {
    backgroundColor: 'white',
    padding: 16,
    margin: 5,
    borderRadius: 12,
    width: '47%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  statValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#111827',
  },
  statLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  card: {
    backgroundColor: 'white',
    margin: 16,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  chartPlaceholder: {
    height: 200,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
  },
  tablePlaceholder: {
    height: 150,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
  },
  placeholder: {
    color: '#9CA3AF',
    fontSize: 14,
  },
});