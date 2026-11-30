use studentmanagement
db.students.insertMany([
  { name: "Aarav", branch: "CSE", email: "aarav@upes.ac.in" },
  { name: "Diya", branch: "ECE", email: "diya@upes.ac.in" },
  { name: "Rohan", branch: "IT", email: "rohan@upes.ac.in" }
])
db.students.find({ branch: "CSE" })
