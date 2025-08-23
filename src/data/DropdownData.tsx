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
]
export { bloodGroups, doctorSpecializations, doctorDepartments, bloodGroup}