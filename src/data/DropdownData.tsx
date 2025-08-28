const bloodGroups=[
    {value: "A_POSITIVE", label: "A+"},
    {value: "A_NEGATIF", label: "A-"},
    {value: "B_POSITIVE", label: "B+"},
    {value: "B_NEGATIF", label: "B-"},
    {value: "O_POSITIVE", label: "O+"},
    {value: "O_NEGATIF", label: "O-"},
    {value: "AB_POSITIVE", label: "AB+"},
    {value: "AB_NEGATIF", label: "AB-"},
];
const bloodGroup: Record<string, string> = {
  A_POSITIVE: "A+",
  A_NEGATIF: "A-",
  B_POSITIVE: "B+",
  B_NEGATIF: "B-",
  O_POSITIVE: "O+",
  O_NEGATIF: "O-",
  AB_POSITIVE: "AB+",
  AB_NEGATIF: "AB-"
};

const doctorSpecializations=[
    "Cardiology",
    "Neurology",
    "Orthopedics",
    "Pediatrics",
    "Dermatology",
    "General surgery",
    "Psychiatry",
    "Radiology",
    "Gynecology",
    "Ophtalmology"
];
const doctorDepartments=[
    "Cardiology",
    "Neurology",
    "Orthopedics",
    "Pediatrics",
    "Dermatology",
    "Surgery",
    "Psychiatry",
    "Radiology",
    "Gynecology",
    "Ophtalmology",
    "ENT",
    "Anesthesiology",
    "Pathology",
    "Emergency Medicine"
];
const appointmentReasons = [
  "Routine Checkup",
  "Follow-up Visit",
  "New Symptoms",
  "Lab Test Review",
  "Prescription Renewal",
  "Vaccination",
  "Pre-surgery Consultation",
  "Post-surgery Follow-up",
  "Mental Health Evaluation",
  "Specialist Referral",
  "Diagnostic Imaging",
  "Chronic Condition Management",
  "Physical Therapy",
  "Emergency Consultation",
];
const symptoms=[
  "Shortness of Breath",
  "Chest Pain",
  "Nausea",
  "Vomiting",
  "Diarrhea",
  "Dizziness",
  "Muscle Pain",
  "Loss of Taste",
  "Loss of smell",
  "Abdominal Pain",
  "Back Pain",
  "Rash",
  "Joint Pain",
  "Chills",
  "Runny Nose"
];
const tests=[
  "Liver Function Test",
  "Kidney Function Test",
  "ECG",
  "MRI Scan",
  "CT Scan",
  "Thyroid Profile",
  "Lipid Profile",
  "Dengue Test",
  "COVID-19 PCR",
  "Malaria Test",
  "Stool Test",
  "Ultrasound",
  "Vitamin D Test",
  "Hemoglobin Test",
  "Allergy Test"
];
const dosageFrquencies=[
  "1-0-0",
  "0-1-0",
  "0-0-1",
  "1-1-0",
  "1-0-1",
  "0-1-1",
  "1-1-1",
  "0-0-0",
  "1-0-0.5",
  "1-0-0 (SOS)",
  "1-0-1 (Alt Day)",
]
export { bloodGroups, doctorSpecializations, doctorDepartments, bloodGroup,  appointmentReasons,symptoms, tests, dosageFrquencies}