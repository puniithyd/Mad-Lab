// ✅ Existing static data (kept)
export let donations = [
  {
    id: "d1",
    hospital: "Apollo Hospital",
    patientName: "Ramesh Kumar",
    bloodGroup: "O-",
    date: "12 Apr 2026"
  },
  {
    id: "d2",
    hospital: "Manipal Hospital",
    patientName: "Anita Sharma",
    bloodGroup: "A+",
    date: "28 Mar 2026"
  },
  {
    id: "d3",
    hospital: "Fortis Hospital",
    patientName: "Rahul Verma",
    bloodGroup: "B+",
    date: "10 Feb 2026"
  }
];

// ✅ ADD THIS FUNCTION (IMPORTANT)
export const addDonation = (data) => {
  donations.unshift({
    id: Date.now().toString(),
    ...data,
    date: new Date().toDateString()
  });
};