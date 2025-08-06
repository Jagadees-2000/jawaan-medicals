const products = [
  {
    id: 1,
    name: "Wheelchair",
    price: 4500,
    image: "https://tse4.mm.bing.net/th/id/OIP.1spm8a3fwtI2C4YPUb29yQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
    description: "Comfortable and durable wheelchair with adjustable features",
    gallery: [
      "https://tse4.mm.bing.net/th/id/OIP.1spm8a3fwtI2C4YPUb29yQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
      "https://tse1.mm.bing.net/th/id/OIP.cRWomH6ack5y9aT9r_DmeQHaHa?pid=ImgDet&w=182&h=182&c=7&o=7&rm=3",
      "https://tse2.mm.bing.net/th/id/OIP.rrbDLWltsuzTWGQEAQFudQAAAA?pid=ImgDet&w=182&h=173&c=7&o=7&rm=3"
    ],
    offer: {
      discount: 10, // 10% discount
      code: "WHEEL10"
    },
    delivery: "3-5 days"
  },
  {
    id: 2,
    name: "Pulse Oximeter",
    price: 1500,
    image: "https://www.jitron.com/images/jitron-pulse-oximeter.png",
    description: "Accurate pulse oximeter for monitoring blood oxygen levels",
    gallery: [
      "https://www.jitron.com/images/jitron-pulse-oximeter.png",
      "https://tse4.mm.bing.net/th/id/OIP.wrnu03xSHfXpKkyawAcCNwAAAA?pid=ImgDet&w=203&h=203&c=7&o=7&rm=3",
      "https://tse1.mm.bing.net/th/id/OIP.SbzfvjCZDLEUJzB_7gw3BQAAAA?pid=ImgDet&w=203&h=171&c=7&o=7&rm=3"
    ],
    offer: {
      discount: 15, // 15% discount
      code: "PULSE15"
    },
    delivery: "2-4 days"
  },
  {
    id: 3,
    name: "Glucometer",
    price: 1200,
    image: "https://thumbs.dreamstime.com/z/blood-glucose-meter-glucometer-diabetes-blood-glucose-test-isolated-vector-79254876.jpg?w=768",
    description: "Easy-to-use glucometer for blood glucose monitoring",
    gallery: [
      "https://thumbs.dreamstime.com/z/blood-glucose-meter-glucometer-diabetes-blood-glucose-test-isolated-vector-79254876.jpg?w=768",
      "https://img.freepik.com/premium-photo/glucometer-white-background_608297-35515.jpg",
      "https://tse3.mm.bing.net/th/id/OIP.AoaMYPrMYWGPPAA0UNdqVAHaHa?w=1024&h=1024&rs=1&pid=ImgDetMain&o=7&rm=3"
    ],
    offer: {
      discount: 12, // 12% discount
      code: "GLUCO12"
    },
    delivery: "2-3 days"
  },
  {
    id: 4,
    name: "Nebulizer",
    price: 1800,
    image: "https://imdkmedical.com/wp-content/uploads/2022/08/nebulizer-img-6.jpg",
    description: "Efficient nebulizer for respiratory treatments",
    gallery: [
      "https://imdkmedical.com/wp-content/uploads/2022/08/nebulizer-img-6.jpg",
      "https://tse2.mm.bing.net/th/id/OIP.vPBWl781Zj8wK3g25JdD8AHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
      "https://www.topsellerbest.com/wp-content/uploads/2020/08/3.-MGLIFMLY-Mini-Handheld-Nebuliser-Portable-Steam-Inhalers-for-Travel-or-Home-Daily-Use-Compact-Nebuliser-Cool-Mist-768x768.jpg"
    ],
    offer: {
      discount: 8, // 8% discount
      code: "NEBU8"
    },
    delivery: "3-4 days"
  },
  {
    id: 5,
    name: "Hospital Bed",
    price: 25000,
    image: "https://images.pexels.com/photos/236380/pexels-photo-236380.jpeg?cs=srgb&dl=pexels-pixabay-236380.jpg&fm=jpg",
    description: "Adjustable hospital bed with side rails",
    gallery: [
      "https://images.pexels.com/photos/236380/pexels-photo-236380.jpeg?cs=srgb&dl=pexels-pixabay-236380.jpg&fm=jpg",
      "https://www.shelterfirstresponder.com/wp-content/uploads/2020/03/coronavirus-field-hospital.jpg",
      "https://p0.pikist.com/photos/750/108/hospital-bed-doctor-surgery.jpg"
    ],
    offer: {
      discount: 5, // 5% discount
      code: "BED5"
    },
    delivery: "5-7 days"
  },
  {
    id: 6,
    name: "Blood Pressure Monitor",
    price: 2200,
    image: "https://thumbs.dreamstime.com/b/blood-pressure-machine-white-new-arm-background-117273241.jpg",
    description: "Digital blood pressure monitor with memory function",
    gallery: [
      "https://thumbs.dreamstime.com/b/blood-pressure-machine-white-new-arm-background-117273241.jpg",
      "https://thumbs.dreamstime.com/b/blood-pressure-measuring-tonometer-65818372.jpg",
      "https://thumbs.dreamstime.com/b/mercury-pressure-gauge-stethoscope-classical-blood-pressure-gauge-traditional-pressure-gauge-close-up-medical-mercury-265437118.jpg"
    ],
    offer: {
      discount: 18, // 18% discount
      code: "BP18"
    },
    delivery: "2-4 days"
  }
];

export default products;