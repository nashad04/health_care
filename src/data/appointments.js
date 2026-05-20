export const appointments = [
  { id: 1, patient: "Eleanor Hartman", doctor: "Dr. Sarah Chen", date: "2024-05-15", time: "09:00 AM", type: "Follow-up", status: "Confirmed", department: "Cardiology", avatar: "EH" },
  { id: 2, patient: "Marcus Rivera", doctor: "Dr. James Patel", date: "2024-05-15", time: "10:30 AM", type: "Consultation", status: "Pending", department: "Pulmonology", avatar: "MR" },
  { id: 3, patient: "David Okonkwo", doctor: "Dr. Elena Vasquez", date: "2024-05-15", time: "11:00 AM", type: "Emergency", status: "Confirmed", department: "Cardiology", avatar: "DO" },
  { id: 4, patient: "Priya Sharma", doctor: "Dr. James Patel", date: "2024-05-16", time: "02:00 PM", type: "Routine Check", status: "Confirmed", department: "General Medicine", avatar: "PS" },
  { id: 5, patient: "Thomas Whitfield", doctor: "Dr. Elena Vasquez", date: "2024-05-16", time: "03:30 PM", type: "Follow-up", status: "Cancelled", department: "Orthopedics", avatar: "TW" },
  { id: 6, patient: "Amara Osei", doctor: "Dr. Sarah Chen", date: "2024-05-17", time: "09:30 AM", type: "Consultation", status: "Confirmed", department: "General Medicine", avatar: "AO" },
  { id: 7, patient: "Isabella Torres", doctor: "Dr. Elena Vasquez", date: "2024-05-17", time: "11:30 AM", type: "Follow-up", status: "Pending", department: "Neurology", avatar: "IT" },
  { id: 8, patient: "Nathan Brooks", doctor: "Dr. Sarah Chen", date: "2024-05-18", time: "10:00 AM", type: "Emergency", status: "Confirmed", department: "Nephrology", avatar: "NB" },
  { id: 9, patient: "Robert Kim", doctor: "Dr. James Patel", date: "2024-05-19", time: "01:00 PM", type: "Routine Check", status: "Pending", department: "Gastroenterology", avatar: "RK" },
  { id: 10, patient: "Sophia Nguyen", doctor: "Dr. Sarah Chen", date: "2024-05-20", time: "04:00 PM", type: "Consultation", status: "Confirmed", department: "General Medicine", avatar: "SN" },
];

export const medicalRecords = [
  { id: 1, patient: "Eleanor Hartman", type: "Blood Test", date: "2024-05-10", doctor: "Dr. Sarah Chen", summary: "HbA1c: 7.2%, Blood Pressure: 138/88 mmHg. Diabetes management ongoing.", status: "Reviewed", avatar: "EH" },
  { id: 2, patient: "Marcus Rivera", type: "X-Ray", date: "2024-05-08", doctor: "Dr. James Patel", summary: "Chest X-ray shows mild hyperinflation consistent with asthma. No consolidation.", status: "Reviewed", avatar: "MR" },
  { id: 3, patient: "David Okonkwo", type: "ECG", date: "2024-05-12", doctor: "Dr. Elena Vasquez", summary: "ST-segment changes noted. Recommend urgent cardiology review.", status: "Urgent", avatar: "DO" },
  { id: 4, patient: "Priya Sharma", type: "Blood Test", date: "2024-05-09", doctor: "Dr. James Patel", summary: "Hemoglobin: 10.8 g/dL. Iron supplementation recommended.", status: "Reviewed", avatar: "PS" },
  { id: 5, patient: "Thomas Whitfield", type: "MRI", date: "2024-05-07", doctor: "Dr. Elena Vasquez", summary: "Moderate osteoarthritis in right knee. Physical therapy suggested.", status: "Pending", avatar: "TW" },
  { id: 6, patient: "Nathan Brooks", type: "Ultrasound", date: "2024-05-13", doctor: "Dr. Sarah Chen", summary: "Kidney echogenicity increased bilaterally. Stage 3 CKD confirmed.", status: "Urgent", avatar: "NB" },
];

export const labReports = [
  { id: 1, patient: "Eleanor Hartman", test: "Complete Blood Count", date: "2024-05-10", lab: "LabCorp", status: "Completed", result: "Normal", avatar: "EH", file: "CBC_Hartman_05102024.pdf" },
  { id: 2, patient: "Marcus Rivera", test: "Pulmonary Function Test", date: "2024-05-08", lab: "Quest Diagnostics", status: "Completed", result: "Abnormal", avatar: "MR", file: "PFT_Rivera_05082024.pdf" },
  { id: 3, patient: "David Okonkwo", test: "Cardiac Enzyme Panel", date: "2024-05-12", lab: "BioReference", status: "Pending", result: "—", avatar: "DO", file: null },
  { id: 4, patient: "Priya Sharma", test: "Iron Studies Panel", date: "2024-05-09", lab: "LabCorp", status: "Completed", result: "Abnormal", avatar: "PS", file: "Iron_Sharma_05092024.pdf" },
  { id: 5, patient: "Nathan Brooks", test: "Renal Function Panel", date: "2024-05-13", lab: "Quest Diagnostics", status: "Processing", result: "—", avatar: "NB", file: null },
  { id: 6, patient: "Isabella Torres", test: "Thyroid Panel", date: "2024-05-06", lab: "LabCorp", status: "Completed", result: "Normal", avatar: "IT", file: "Thyroid_Torres_05062024.pdf" },
];
