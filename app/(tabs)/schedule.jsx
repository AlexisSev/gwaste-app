import { ChevronRight } from 'lucide-react-native';
import React, { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ThemedView } from '../../components/ThemedView';
import PrimaryButton from '../../components/ui/PrimaryButton';
import { Colors } from '../../constants/Colors';

const weekDays = [
  { label: 'Mon', date: 10 },
  { label: 'Tue', date: 11 },
  { label: 'Wed', date: 12 },
  { label: 'Thu', date: 13 },
  { label: 'Fri', date: 14 },
  { label: 'Sat', date: 15 },
  { label: 'Sun', date: 16 },
];

const scheduleData = {
  12: [
    {
      time: '7:00 AM',
      location: 'Barangay Sambag',
      trashType: 'MALATA',
    },
    {
      time: '8:30 AM',
      location: 'Barangay Gairan',
      trashType: 'MALATA',
    },
    {
      time: '9:30 AM',
      location: 'Barangay Nailon',
      trashType: 'MALATA',
    },
    {
      time: '10:30 AM',
      location: 'Barangay Siocon',
      trashType: 'MALATA',
    },
  ],
  // Add more mock data for other days if needed
};

export default function ScheduleScreen() {
  const [selectedDay, setSelectedDay] = useState(12);
  const [weekStart, setWeekStart] = useState(0); // for arrow navigation
  const [selectedScheduleIdx, setSelectedScheduleIdx] = useState(0);

  const handlePrev = () => {
    if (weekStart > 0) setWeekStart(weekStart - 1);
  };
  const handleNext = () => {
    if (weekStart < weekDays.length - 7) setWeekStart(weekStart + 1);
  };

  const todaySchedule = scheduleData[selectedDay] || [{}, {}, {}, {}];

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.headerSafeArea}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.date}>July 12, 2025</Text>
          <Text style={styles.day}>Tuesday</Text>
        </View>
        {/* Week Selector */}
        <View style={styles.weekSelector}>
          <PrimaryButton onPress={handlePrev} style={styles.arrowBtn}>
            <Text style={styles.arrow}>{'<'}</Text>
          </PrimaryButton>
          {weekDays.map((d) => (
            <TouchableOpacity
              key={d.date}
              style={styles.dayBtn}
              onPress={() => setSelectedDay(d.date)}
              activeOpacity={0.7}
            >
              <Text style={[styles.dayLabel, selectedDay === d.date && styles.selectedDayLabel]}>{d.label}</Text>
              <Text style={[styles.dayDate, selectedDay === d.date && styles.selectedDayDate]}>{d.date}</Text>
              {selectedDay === d.date && <View style={styles.selectedDot} />}
            </TouchableOpacity>
          ))}
          <PrimaryButton onPress={handleNext} style={styles.arrowBtn}>
            <Text style={styles.arrow}>{'>'}</Text>
          </PrimaryButton>
        </View>
      </SafeAreaView>
      {/* Timeline */}
      <ScrollView style={styles.timeline} contentContainerStyle={{ paddingBottom: 32 }}>
        {todaySchedule.map((item, idx) => (
          <View key={idx} style={[styles.timelineRow, idx === 0 && styles.timelineRowFirst]}>
            {/* Timeline column with vertical line and dot */}
            <View style={styles.timelineCol}>
              {/* Continuous vertical line */}
              <View style={styles.timelineFullLine} />
              <View style={[
                styles.timelineDot,
                selectedScheduleIdx === idx && styles.timelineDotActive
              ]} />
              <Text style={styles.timelineTime}>{item.time}</Text>
            </View>
            {/* Card column */}
            <View style={styles.timelineCardCol}>
              {item.location ? (
                <TouchableOpacity activeOpacity={0.85} onPress={() => setSelectedScheduleIdx(idx)}>
                  <ThemedView style={[
                    selectedScheduleIdx === idx ? styles.cardActive : styles.cardInactive
                  ]}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <Text style={[
                          styles.cardIcon,
                          selectedScheduleIdx === idx ? styles.cardIconActive : styles.cardIconInactive
                        ]}>📍</Text>
                        <View>
                          <Text style={[
                            styles.cardLocation,
                            selectedScheduleIdx === idx ? styles.cardLocationActive : styles.cardLocationInactive
                          ]}>{item.location}</Text>
                          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Text style={[
                              styles.trashTypeIcon,
                              selectedScheduleIdx === idx ? styles.trashTypeIconActive : styles.trashTypeIconInactive
                            ]}>♻️</Text>
                            <Text style={[
                              styles.cardTrashType,
                              selectedScheduleIdx === idx ? styles.cardTrashTypeActive : styles.cardTrashTypeInactive
                            ]}>Type of Trash: {item.trashType}</Text>
                          </View>
                        </View>
                      </View>
                      <TouchableOpacity style={[
                        styles.cardArrowButton,
                        selectedScheduleIdx === idx ? styles.cardArrowButtonActive : styles.cardArrowButtonInactive
                      ]}>
                        <ChevronRight size={20} color={selectedScheduleIdx === idx ? '#fff' : Colors.light.primary} />
                      </TouchableOpacity>
                    </View>
                  </ThemedView>
                </TouchableOpacity>
              ) : (
                <ThemedView style={styles.cardEmpty} />
              )}
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  headerSafeArea: {
    backgroundColor: Colors.light.accent,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 16,
    backgroundColor: Colors.light.accent,
    alignItems: 'flex-start',
  },
  date: {
    color: Colors.light.inputBorder,
    fontSize: 15,
    marginBottom: 2,
  },
  day: {
    color: Colors.light.primary,
    fontSize: 32,
    fontWeight: 'bold',
  },
  weekSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    paddingVertical: 10,
    backgroundColor: Colors.light.accent,
    marginVertical: 0,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  arrowBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#e9f7d0',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 2,
    padding: 0,
  },
  arrow: {
    fontSize: 18,
    color: Colors.light.primary,
    fontWeight: 'bold',
  },
  dayBtn: {
    alignItems: 'center',
    marginHorizontal: 4,
    minWidth: 36,
  },
  dayLabel: {
    color: Colors.light.inputBorder,
    fontSize: 13,
  },
  dayDate: {
    color: Colors.light.inputBorder,
    fontSize: 15,
    fontWeight: 'bold',
  },
  selectedDayLabel: {
    color: Colors.light.primary,
    fontWeight: 'bold',
  },
  selectedDayDate: {
    color: Colors.light.primary,
    fontWeight: 'bold',
  },
  selectedDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.light.primary,
    marginTop: 2,
  },
  timeline: {
    flex: 1,
    backgroundColor: '#F4F8EC',
    paddingHorizontal: 0,
  },
  timelineRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginVertical: 10,
    marginLeft: 24,
  },
  timelineRowFirst: {
    marginTop: 20,
  },
  timelineCol: {
    alignItems: 'center',
    width: 60,
    position: 'relative',
  },
  timelineFullLine: {
    position: 'absolute',
    left: 27,
    top: 0,
    width: 4,
    height: '100%',
    backgroundColor: Colors.light.primary,
    zIndex: 0,
  },
  timelineDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#fff',
    borderWidth: 3,
    borderColor: Colors.light.primary,
    marginBottom: 4,
    zIndex: 2,
  },
  timelineDotActive: {
    backgroundColor: Colors.light.primary,
    borderColor: Colors.light.primary,
  },
  timelineTime: {
    fontSize: 13,
    color: Colors.light.inputBorder,
    marginTop: 2,
  },
  timelineCardCol: {
    flex: 1,
    paddingRight: 24,
  },
  card: {
    backgroundColor: Colors.light.primary,
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  cardActive: {
    backgroundColor: Colors.light.primary,
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  cardInactive: {
    backgroundColor: Colors.light.accent,
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  cardIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  cardIconActive: {
    color: '#fff',
  },
  cardIconInactive: {
    color: Colors.light.primary,
  },
  cardLocation: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  cardLocationActive: {
    color: '#fff',
  },
  cardLocationInactive: {
    color: Colors.light.primary,
  },
  trashTypeIcon: {
    fontSize: 14,
    marginRight: 4,
  },
  trashTypeIconActive: {
    color: '#fff',
  },
  trashTypeIconInactive: {
    color: Colors.light.primary,
  },
  cardTrashType: {
    fontSize: 14,
  },
  cardTrashTypeActive: {
    color: '#fff',
  },
  cardTrashTypeInactive: {
    color: Colors.light.primary,
  },
  cardArrow: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  cardArrowActive: {
    color: '#fff',
  },
  cardArrowInactive: {
    color: Colors.light.primary,
  },
  cardEmpty: {
    backgroundColor: '#f3f7e7',
    borderRadius: 12,
    height: 60,
    marginBottom: 8,
  },
  cardArrowButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 2,
  },
  cardArrowButtonActive: {
    backgroundColor: 'rgba(255,255,255,0.18)',
  },
  cardArrowButtonInactive: {
    backgroundColor: Colors.light.background,
  },
}); 