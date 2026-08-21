import { prisma } from "../lib/db";

async function main() {
  console.log("Seeding database...");

  await prisma.college.deleteMany({});
  await prisma.course.deleteMany({});
  await prisma.placement.deleteMany({});
  await prisma.review.deleteMany({});

  const collegesData = [
    {
      slug: "iit-bombay",
      name: "Indian Institute of Technology Bombay",
      location: "Mumbai, Maharashtra",
      city: "Mumbai",
      state: "Maharashtra",
      type: "public",
      fees: 250000,
      rating: 4.9,
      reviewCount: 450,
      established: 1958,
      description:
        "IIT Bombay is an institute of national importance and is widely recognized as the leader in the field of engineering education and research.",
      imageUrl: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80",
      website: "https://www.iitb.ac.in",
    },
    {
      slug: "iit-delhi",
      name: "Indian Institute of Technology Delhi",
      location: "New Delhi, Delhi",
      city: "New Delhi",
      state: "Delhi",
      type: "public",
      fees: 235000,
      rating: 4.8,
      reviewCount: 400,
      established: 1961,
      description:
        "IIT Delhi is a public technical and research university located in Hauz Khas in South Delhi, Delhi, India.",
      imageUrl: "https://images.unsplash.com/photo-1564981797816-1043664bf78d?w=800&q=80",
      website: "https://home.iitd.ac.in",
    },
    {
      slug: "bits-pilani",
      name: "Birla Institute of Technology and Science",
      location: "Pilani, Rajasthan",
      city: "Pilani",
      state: "Rajasthan",
      type: "private",
      fees: 550000,
      rating: 4.7,
      reviewCount: 350,
      established: 1964,
      description:
        "BITS Pilani is a private deemed university in Pilani, India. It focuses primarily on higher education and research in engineering and sciences.",
      imageUrl: "https://images.unsplash.com/photo-1591123120675-6f7f1aae0e5b?w=800&q=80",
      website: "https://www.bits-pilani.ac.in",
    },
    {
      slug: "nit-trichy",
      name: "National Institute of Technology Tiruchirappalli",
      location: "Tiruchirappalli, Tamil Nadu",
      city: "Tiruchirappalli",
      state: "Tamil Nadu",
      type: "public",
      fees: 150000,
      rating: 4.6,
      reviewCount: 320,
      established: 1964,
      description:
        "NIT Trichy is a public technical and research university near the city of Tiruchirappalli in Tamil Nadu, India.",
      imageUrl: "https://images.unsplash.com/photo-1576495199011-eb94736d05d6?w=800&q=80",
      website: "https://www.nitt.edu",
    },
    {
      slug: "iim-ahmedabad",
      name: "Indian Institute of Management Ahmedabad",
      location: "Ahmedabad, Gujarat",
      city: "Ahmedabad",
      state: "Gujarat",
      type: "public",
      fees: 2400000,
      rating: 4.9,
      reviewCount: 300,
      established: 1961,
      description:
        "IIM Ahmedabad is a business school located in Ahmedabad, Gujarat, India. The school has been accorded the status of an Institute of National Importance.",
      imageUrl: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&q=80",
      website: "https://www.iima.ac.in",
    },
    {
      slug: "iim-bangalore",
      name: "Indian Institute of Management Bangalore",
      location: "Bengaluru, Karnataka",
      city: "Bengaluru",
      state: "Karnataka",
      type: "public",
      fees: 2300000,
      rating: 4.8,
      reviewCount: 280,
      established: 1973,
      description:
        "IIM Bangalore is a public business school and Institute of National Importance located in Bangalore, India.",
      imageUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80",
      website: "https://www.iimb.ac.in",
    },
    {
      slug: "vit-vellore",
      name: "Vellore Institute of Technology",
      location: "Vellore, Tamil Nadu",
      city: "Vellore",
      state: "Tamil Nadu",
      type: "private",
      fees: 198000,
      rating: 4.2,
      reviewCount: 500,
      established: 1984,
      description:
        "VIT is a private research deemed university located in Katpadi in Vellore, India.",
      imageUrl: "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=800&q=80",
      website: "https://vit.ac.in",
    },
    {
      slug: "srm-chennai",
      name: "SRM Institute of Science and Technology",
      location: "Chennai, Tamil Nadu",
      city: "Chennai",
      state: "Tamil Nadu",
      type: "private",
      fees: 250000,
      rating: 4.1,
      reviewCount: 450,
      established: 1985,
      description:
        "SRM Institute of Science and Technology is a top-ranking deemed-to-be university located in Kattankulathur, Chennai.",
      imageUrl: "https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?w=800&q=80",
      website: "https://www.srmist.edu.in",
    },
    {
      slug: "manipal-university",
      name: "Manipal Academy of Higher Education",
      location: "Manipal, Karnataka",
      city: "Manipal",
      state: "Karnataka",
      type: "private",
      fees: 320000,
      rating: 4.3,
      reviewCount: 380,
      established: 1953,
      description:
        "MAHE is a private deemed university located in Manipal, India. It also has campuses in Mangaluru, Bengaluru, Jamshedpur, Malacca, and Dubai.",
      imageUrl: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=800&q=80",
      website: "https://manipal.edu",
    },
    {
      slug: "iit-madras",
      name: "Indian Institute of Technology Madras",
      location: "Chennai, Tamil Nadu",
      city: "Chennai",
      state: "Tamil Nadu",
      type: "public",
      fees: 220000,
      rating: 4.9,
      reviewCount: 420,
      established: 1959,
      description:
        "IIT Madras is a public technical and research university located in Chennai, Tamil Nadu. It is globally recognized for excellence in technical education.",
      imageUrl: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&q=80",
      website: "https://www.iitm.ac.in",
    },
    {
      slug: "iit-kanpur",
      name: "Indian Institute of Technology Kanpur",
      location: "Kanpur, Uttar Pradesh",
      city: "Kanpur",
      state: "Uttar Pradesh",
      type: "public",
      fees: 215000,
      rating: 4.8,
      reviewCount: 390,
      established: 1959,
      description:
        "IIT Kanpur is a public technical and research university located in Kanpur, Uttar Pradesh. It was one of the first Indian Institutes of Technology to be established.",
      imageUrl: "https://images.unsplash.com/photo-1593643946890-b5b85ade6451?w=800&q=80",
      website: "https://www.iitk.ac.in",
    },
    {
      slug: "iit-kharagpur",
      name: "Indian Institute of Technology Kharagpur",
      location: "Kharagpur, West Bengal",
      city: "Kharagpur",
      state: "West Bengal",
      type: "public",
      fees: 210000,
      rating: 4.8,
      reviewCount: 410,
      established: 1951,
      description:
        "IIT Kharagpur is a public institution established by the government of India. It was the first of the IITs to be established.",
      imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
      website: "https://www.iitkgp.ac.in",
    },
    {
      slug: "nit-surathkal",
      name: "National Institute of Technology Karnataka",
      location: "Surathkal, Karnataka",
      city: "Mangalore",
      state: "Karnataka",
      type: "public",
      fees: 145000,
      rating: 4.5,
      reviewCount: 310,
      established: 1960,
      description:
        "NITK Surathkal is a public technical university located in Surathkal, Karnataka. It is one of the premier engineering institutes in India.",
      imageUrl: "https://images.unsplash.com/photo-1568792923760-d70635a89fdc?w=800&q=80",
      website: "https://www.nitk.ac.in",
    },
    {
      slug: "nit-warangal",
      name: "National Institute of Technology Warangal",
      location: "Warangal, Telangana",
      city: "Warangal",
      state: "Telangana",
      type: "public",
      fees: 140000,
      rating: 4.5,
      reviewCount: 300,
      established: 1959,
      description:
        "NIT Warangal is a public technical and research university located in Warangal, Telangana. It is recognized as an Institute of National Importance.",
      imageUrl: "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?w=800&q=80",
      website: "https://www.nitw.ac.in",
    },
    {
      slug: "iiit-hyderabad",
      name: "International Institute of Information Technology",
      location: "Hyderabad, Telangana",
      city: "Hyderabad",
      state: "Telangana",
      type: "private",
      fees: 300000,
      rating: 4.7,
      reviewCount: 290,
      established: 1998,
      description:
        "IIIT Hyderabad is an autonomous university, founded as a not-for-profit public private partnership institution.",
      imageUrl: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&q=80",
      website: "https://www.iiit.ac.in",
    },
    {
      slug: "dtu-delhi",
      name: "Delhi Technological University",
      location: "New Delhi, Delhi",
      city: "New Delhi",
      state: "Delhi",
      type: "public",
      fees: 190000,
      rating: 4.4,
      reviewCount: 340,
      established: 1941,
      description:
        "DTU is a state university located in New Delhi, India. It is one of the oldest engineering colleges in India.",
      imageUrl: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80&sat=-50",
      website: "https://www.dtu.ac.in",
    },
    {
      slug: "nsut-delhi",
      name: "Netaji Subhas University of Technology",
      location: "New Delhi, Delhi",
      city: "New Delhi",
      state: "Delhi",
      type: "public",
      fees: 195000,
      rating: 4.3,
      reviewCount: 280,
      established: 1983,
      description:
        "NSUT is a state university located in Dwarka, New Delhi. It is an engineering college established by the Government of NCT of Delhi.",
      imageUrl: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=80",
      website: "https://www.nsut.ac.in",
    },
    {
      slug: "jadavpur-university",
      name: "Jadavpur University",
      location: "Kolkata, West Bengal",
      city: "Kolkata",
      state: "West Bengal",
      type: "public",
      fees: 15000,
      rating: 4.6,
      reviewCount: 360,
      established: 1955,
      description:
        "Jadavpur University is a public technical and research university located in Kolkata, West Bengal.",
      imageUrl: "https://images.unsplash.com/photo-1519452575417-564c1401ecc0?w=800&q=80",
      website: "https://jadavpuruniversity.in",
    },
    {
      slug: "anna-university",
      name: "Anna University",
      location: "Chennai, Tamil Nadu",
      city: "Chennai",
      state: "Tamil Nadu",
      type: "public",
      fees: 45000,
      rating: 4.2,
      reviewCount: 400,
      established: 1978,
      description:
        "Anna University is a state technical university in Tamil Nadu, India. The main campus is situated in Guindy, Chennai.",
      imageUrl: "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=800&q=80",
      website: "https://www.annauniv.edu",
    },
    {
      slug: "thapar-university",
      name: "Thapar Institute of Engineering and Technology",
      location: "Patiala, Punjab",
      city: "Patiala",
      state: "Punjab",
      type: "private",
      fees: 400000,
      rating: 4.2,
      reviewCount: 270,
      established: 1956,
      description:
        "TIET is a private deemed-to-be-university located in Patiala, India. It was founded by Karam Chand Thapar.",
      imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
      website: "https://www.thapar.edu",
    },
    {
      slug: "iim-calcutta",
      name: "Indian Institute of Management Calcutta",
      location: "Kolkata, West Bengal",
      city: "Kolkata",
      state: "West Bengal",
      type: "public",
      fees: 2300000,
      rating: 4.8,
      reviewCount: 260,
      established: 1961,
      description:
        "IIM Calcutta is a public business school located in Joka, Kolkata, West Bengal, India. It was the first IIM to be established.",
      imageUrl: "https://images.unsplash.com/photo-1564981797816-1043664bf78d?w=800&q=80&sat=20",
      website: "https://www.iimcal.ac.in",
    },
    {
      slug: "xlri-jamshedpur",
      name: "XLRI - Xavier School of Management",
      location: "Jamshedpur, Jharkhand",
      city: "Jamshedpur",
      state: "Jharkhand",
      type: "private",
      fees: 2360000,
      rating: 4.7,
      reviewCount: 240,
      established: 1949,
      description:
        "XLRI is a private business school run by the Society of Jesus (Jesuits) in Jamshedpur, Jharkhand, India.",
      imageUrl: "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=800&q=80&sat=10",
      website: "https://www.xlri.ac.in",
    },
    {
      slug: "fms-delhi",
      name: "Faculty of Management Studies",
      location: "New Delhi, Delhi",
      city: "New Delhi",
      state: "Delhi",
      type: "public",
      fees: 192000,
      rating: 4.8,
      reviewCount: 290,
      established: 1954,
      description:
        "FMS Delhi is a premier business school located in New Delhi. It is affiliated with the University of Delhi.",
      imageUrl: "https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?w=800&q=80&sat=10",
      website: "https://fms.edu",
    },
    {
      slug: "spjimr-mumbai",
      name: "S. P. Jain Institute of Management and Research",
      location: "Mumbai, Maharashtra",
      city: "Mumbai",
      state: "Maharashtra",
      type: "private",
      fees: 2040000,
      rating: 4.6,
      reviewCount: 220,
      established: 1981,
      description:
        "SPJIMR is a premier management institute located in Mumbai, India. It is a constituent of the Bharatiya Vidya Bhavan.",
      imageUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80&sat=10",
      website: "https://www.spjimr.org",
    },
    {
      slug: "mdi-gurgaon",
      name: "Management Development Institute",
      location: "Gurgaon, Haryana",
      city: "Gurgaon",
      state: "Haryana",
      type: "private",
      fees: 2350000,
      rating: 4.5,
      reviewCount: 210,
      established: 1973,
      description:
        "MDI Gurgaon is a private business school in India. It was established by the Industrial Finance Corporation of India.",
      imageUrl: "https://images.unsplash.com/photo-1576495199011-eb94736d05d6?w=800&q=80&sat=10",
      website: "https://www.mdi.ac.in",
    },
    {
      slug: "symbiosis-pune",
      name: "Symbiosis Institute of Business Management",
      location: "Pune, Maharashtra",
      city: "Pune",
      state: "Maharashtra",
      type: "private",
      fees: 2200000,
      rating: 4.4,
      reviewCount: 250,
      established: 1978,
      description:
        "SIBM Pune is a premier B-school of India recognized for its excellence in academics, high quality management programme.",
      imageUrl: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=800&q=80&sat=10",
      website: "https://www.sibm.edu",
    },
    {
      slug: "nmims-mumbai",
      name: "Narsee Monjee Institute of Management Studies",
      location: "Mumbai, Maharashtra",
      city: "Mumbai",
      state: "Maharashtra",
      type: "private",
      fees: 2190000,
      rating: 4.3,
      reviewCount: 300,
      established: 1981,
      description:
        "NMIMS is a private deemed university located in Mumbai. It has campuses across multiple cities in India.",
      imageUrl: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&q=80&sat=10",
      website: "https://www.nmims.edu",
    },
    {
      slug: "nift-delhi",
      name: "National Institute of Fashion Technology",
      location: "New Delhi, Delhi",
      city: "New Delhi",
      state: "Delhi",
      type: "public",
      fees: 270000,
      rating: 4.5,
      reviewCount: 180,
      established: 1986,
      description:
        "NIFT Delhi is a fashion institute in New Delhi, India. It was set up under the aegis of the Ministry of Textiles.",
      imageUrl: "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=800&q=80",
      website: "https://www.nift.ac.in/delhi",
    },
    {
      slug: "nid-ahmedabad",
      name: "National Institute of Design",
      location: "Ahmedabad, Gujarat",
      city: "Ahmedabad",
      state: "Gujarat",
      type: "public",
      fees: 350000,
      rating: 4.8,
      reviewCount: 150,
      established: 1961,
      description:
        "NID Ahmedabad is an internationally acclaimed as one of the finest educational and research institutions for Industrial, Communication, Textile and IT Integrated (Experiential) Design.",
      imageUrl: "https://images.unsplash.com/photo-1545042746-ec9e2d2aece5?w=800&q=80",
      website: "https://www.nid.edu",
    },
    {
      slug: "nlsiu-bangalore",
      name: "National Law School of India University",
      location: "Bengaluru, Karnataka",
      city: "Bengaluru",
      state: "Karnataka",
      type: "public",
      fees: 330000,
      rating: 4.9,
      reviewCount: 120,
      established: 1986,
      description:
        "NLSIU is a public law school and a National Law University located in Bangalore, India. It was the first National Law University to be established in India.",
      imageUrl: "https://images.unsplash.com/photo-1505664194779-8beaceb93744?w=800&q=80",
      website: "https://www.nls.ac.in",
    },
  ];

  for (const collegeData of collegesData) {
    const college = await prisma.college.create({
      data: collegeData,
    });

    const isEngg =
      college.name.includes("Technology") ||
      college.name.includes("Engineering") ||
      college.name.includes("Science");
    const isMgmt =
      college.name.includes("Management") ||
      college.name.includes("Business") ||
      college.slug === "xlri-jamshedpur";

    const courses = [];
    if (isEngg) {
      courses.push(
        {
          name: "B.Tech Computer Science",
          level: "UG",
          duration: "4 years",
          fees: college.fees,
          seats: 120,
          eligibility: "10+2 with Physics, Chemistry, Math",
        },
        {
          name: "B.Tech Electronics",
          level: "UG",
          duration: "4 years",
          fees: college.fees,
          seats: 90,
          eligibility: "10+2 with Physics, Chemistry, Math",
        },
        {
          name: "M.Tech Computer Science",
          level: "PG",
          duration: "2 years",
          fees: Math.floor(college.fees * 1.1),
          seats: 40,
          eligibility: "B.Tech/B.E in related field",
        },
        {
          name: "Ph.D in Engineering",
          level: "PhD",
          duration: "3-5 years",
          fees: Math.floor(college.fees * 0.5),
          seats: 20,
          eligibility: "M.Tech/M.E",
        },
      );
    } else if (isMgmt) {
      courses.push(
        {
          name: "MBA / PGDM",
          level: "PG",
          duration: "2 years",
          fees: college.fees,
          seats: 240,
          eligibility: "Bachelor's degree with 50% marks",
        },
        {
          name: "Executive MBA",
          level: "PG",
          duration: "1 year",
          fees: Math.floor(college.fees * 1.5),
          seats: 60,
          eligibility: "Bachelor's degree with 5 years experience",
        },
        {
          name: "Ph.D in Management",
          level: "PhD",
          duration: "3-5 years",
          fees: Math.floor(college.fees * 0.5),
          seats: 10,
          eligibility: "Master's degree",
        },
      );
    } else {
      courses.push(
        {
          name: "Undergraduate Program",
          level: "UG",
          duration: "4 years",
          fees: college.fees,
          seats: 100,
          eligibility: "10+2",
        },
        {
          name: "Postgraduate Program",
          level: "PG",
          duration: "2 years",
          fees: Math.floor(college.fees * 1.2),
          seats: 50,
          eligibility: "Bachelor's degree",
        },
      );
    }

    await prisma.course.createMany({
      data: courses.map((c) => ({ ...c, collegeId: college.id })),
    });

    const isTopTier = college.rating >= 4.7;
    const avgPkg = isTopTier
      ? isMgmt
        ? 3200000
        : 2500000
      : isMgmt
        ? 1500000
        : 800000;
    const highPkg = isTopTier
      ? isMgmt
        ? 8000000
        : 12000000
      : isMgmt
        ? 4000000
        : 2500000;
    const medPkg = Math.floor(avgPkg * 0.9);
    const placeRate = isTopTier ? 98.5 : 85.0;

    await prisma.placement.create({
      data: {
        collegeId: college.id,
        avgPackage: avgPkg,
        highestPackage: highPkg,
        medianPackage: medPkg,
        placementRate: placeRate,
        year: 2024,
        topRecruiters: JSON.stringify(
          isMgmt
            ? ["McKinsey", "BCG", "Bain", "Goldman Sachs", "Amazon"]
            : ["Google", "Microsoft", "Apple", "Amazon", "Meta"],
        ),
      },
    });

    const reviews = [
      {
        authorName: "Amit Kumar",
        rating: college.rating,
        title: "Excellent faculty and campus",
        body: `My experience at ${college.name} has been wonderful. The curriculum is rigorous and the professors are highly knowledgeable. Placements are top notch.`,
        batch: "2024",
      },
      {
        authorName: "Priya Sharma",
        rating: Math.max(1, college.rating - 0.5),
        title: "Good infrastructure but highly competitive",
        body: `The facilities are great, but the environment is extremely competitive. It can be stressful at times. Overall a great learning experience.`,
        batch: "2023",
      },
      {
        authorName: "Rahul Verma",
        rating: Math.min(5, college.rating + 0.2),
        title: "Best decision of my life",
        body: `The exposure and opportunities you get here are unparalleled. The alumni network is very strong and helpful.`,
        batch: "2022",
      },
    ];

    await prisma.review.createMany({
      data: reviews.map((r) => ({ ...r, collegeId: college.id })),
    });
  }

  console.log(
    `Seeded ${collegesData.length} colleges with courses, placements, and reviews.`,
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
