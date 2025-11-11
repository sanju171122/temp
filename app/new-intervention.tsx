import { View, Text, ScrollView, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useState } from 'react';
import { router } from 'expo-router';

export default function NewInterventionScreen() {
  const [interventionType, setInterventionType] = useState('');
  const [medication, setMedication] = useState('');
  const [problem, setProblem] = useState('');
  const [patientInfo, setPatientInfo] = useState('');

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Log New Intervention</Text>
        <Text style={styles.subtitle}>Document a clinical intervention you performed.</Text>
      </View>

      <View style={styles.form}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Type of Intervention</Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={interventionType}
              onValueChange={setInterventionType}>
              <Picker.Item label="Select an intervention type" value="" />
              <Picker.Item label="Dose Adjustment" value="dose" />
              <Picker.Item label="Drug Interaction" value="interaction" />
              <Picker.Item label="Adherence Intervention" value="adherence" />
            </Picker>
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Medication(s) Involved</Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={medication}
              onValueChange={setMedication}>
              <Picker.Item label="Select medications (optional)" value="" />
              <Picker.Item label="Paracetamol (Panadol)" value="paracetamol" />
              <Picker.Item label="Ibuprofen (Nurofen)" value="ibuprofen" />
              <Picker.Item label="Amoxicillin" value="amoxicillin" />
            </Picker>
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Problem / Reason for Intervention</Text>
          <TextInput
            style={styles.textArea}
            value={problem}
            onChangeText={setProblem}
            placeholder="e.g., Patient experiencing side effects from high dose..."
            multiline
            numberOfLines={4}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Patient Information (Optional)</Text>
          <TextInput
            style={styles.textArea}
            value={patientInfo}
            onChangeText={setPatientInfo}
            placeholder="e.g., 65yo male with history of renal impairment..."
            multiline
            numberOfLines={4}
          />
          <Text style={styles.helperText}>Do not include any personally identifiable information.</Text>
        </View>

        <View style={styles.skillsSection}>
          <Text style={styles.label}>Skills Utilized</Text>
          <Text style={styles.helperText}>Select all skills that apply to this intervention.</Text>
          
          {['Dose calculation', 'Deprescribing review', 'Cost optimisation', 'Formulary navigation'].map(skill => (
            <TouchableOpacity key={skill} style={styles.checkbox}>
              <View style={styles.checkboxBox} />
              <Text style={styles.checkboxLabel}>{skill}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.submitButton} onPress={() => router.back()}>
          <Text style={styles.submitButtonText}>Log Intervention</Text>
        </TouchableOpacity>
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
  form: {
    padding: 16,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
    marginBottom: 8,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    backgroundColor: 'white',
  },
  textArea: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    padding: 12,
    backgroundColor: 'white',
    minHeight: 100,
    textAlignVertical: 'top',
  },
  helperText: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
  },
  skillsSection: {
    marginBottom: 20,
  },
  checkbox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  checkboxBox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    borderRadius: 4,
    marginRight: 8,
  },
  checkboxLabel: {
    fontSize: 16,
    color: '#111827',
  },
  submitButton: {
    backgroundColor: '#3B82F6',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  submitButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});