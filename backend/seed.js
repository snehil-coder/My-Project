/**
 * Firestore Seed Script — Realistic Data
 * Run: node seed.js
 * 
 * Seeds Firestore with:
 *  - 5 student users with varied profiles
 *  - 1 admin user
 *  - 15 real-world style internship & scholarship opportunities
 */

import dotenv from "dotenv";
dotenv.config();

import { db } from "./config/firebase.js";
import bcrypt from "bcryptjs";

// ─── USERS ───────────────────────────────────────────────────
const users = [
    {
        email: "arjun.mehta@gmail.com",
        password: "Arjun@2026",
        name: "Arjun Mehta",
        role: "student",
        onboarding: {
            opportunityType: "internship",
            field: "tech",
            subField: "Full-Stack Development",
            year: "3rd",
            cgpa: 8.7,
            skills: ["JavaScript", "React", "Node.js", "MongoDB", "Git"],
            careerGoal: "Become a full-stack engineer at a product startup",
            locationPrefs: { region: "Remote", city: "Bangalore" },
            profileCompletion: 95,
        },
    },
    {
        email: "priya.sharma@outlook.com",
        password: "Priya@2026",
        name: "Priya Sharma",
        role: "student",
        onboarding: {
            opportunityType: "scholarship",
            field: "research",
            subField: "Machine Learning",
            year: "4th",
            cgpa: 9.2,
            skills: ["Python", "TensorFlow", "PyTorch", "Data Analysis", "Research Writing"],
            careerGoal: "Pursue a PhD in AI/ML at a top university",
            locationPrefs: { region: "Bangalore", city: "Bangalore" },
            profileCompletion: 100,
        },
    },
    {
        email: "rohit.kumar@yahoo.com",
        password: "Rohit@2026",
        name: "Rohit Kumar",
        role: "student",
        onboarding: {
            opportunityType: "internship",
            field: "design",
            subField: "UI/UX Design",
            year: "2nd",
            cgpa: 7.5,
            skills: ["Figma", "Adobe XD", "Sketch", "Prototyping", "User Research"],
            careerGoal: "Work as a UX designer at a global tech company",
            locationPrefs: { region: "Mumbai", city: "Mumbai" },
            profileCompletion: 80,
        },
    },
    {
        email: "sneha.iyer@gmail.com",
        password: "Sneha@2026",
        name: "Sneha Iyer",
        role: "student",
        onboarding: {
            opportunityType: "internship",
            field: "business",
            subField: "Product Management",
            year: "3rd",
            cgpa: 8.1,
            skills: ["Market Research", "SQL", "Excel", "Communication", "Jira"],
            careerGoal: "Transition into product management at a SaaS company",
            locationPrefs: { region: "Hyderabad", city: "Hyderabad" },
            profileCompletion: 88,
        },
    },
    {
        email: "vikram.reddy@gmail.com",
        password: "Vikram@2026",
        name: "Vikram Reddy",
        role: "student",
        onboarding: {
            opportunityType: "internship",
            field: "tech",
            subField: "Data Science",
            year: "4th",
            cgpa: 8.9,
            skills: ["Python", "R", "SQL", "Tableau", "Machine Learning", "Pandas"],
            careerGoal: "Data scientist at a fintech company",
            locationPrefs: { region: "Remote", city: "Chennai" },
            profileCompletion: 92,
        },
    },
    {
        email: "admin@oppurtunest.com",
        password: "Admin@2026",
        name: "OppurtuNest Admin",
        role: "admin",
        onboarding: {
            opportunityType: "",
            field: "",
            subField: "",
            year: "",
            cgpa: 0,
            skills: [],
            careerGoal: "",
            locationPrefs: {},
            profileCompletion: 0,
        },
    },
];

// ─── OPPORTUNITIES ───────────────────────────────────────────
const opportunities = [
    // ── Tech Internships ──
    {
        title: "Software Engineering Intern — Razorpay",
        description: "Join Razorpay's payments platform team. Work on microservices architecture, build REST APIs, and contribute to one of India's leading fintech unicorns. You'll be paired with a senior engineer and ship production code within your first 2 weeks.",
        company: "Razorpay",
        type: "internship",
        field: "tech",
        skillsRequired: ["JavaScript", "Node.js", "React", "MongoDB", "Git"],
        eligibilityYear: "3rd",
        location: "Bangalore",
        stipend: 40000,
        duration: "3 months",
        deadline: new Date("2026-04-15"),
        sourceLink: "https://razorpay.com/careers",
        verified: true,
        credibility: { score: 95, status: "verified" },
    },
    {
        title: "Backend Developer Intern — Zerodha",
        description: "Work with Zerodha's Kite backend team. You'll build high-throughput trading systems using Go and PostgreSQL. Experience with concurrent programming is a plus. Mentorship from the CTO's engineering team.",
        company: "Zerodha",
        type: "internship",
        field: "tech",
        skillsRequired: ["Python", "SQL", "Git", "REST APIs"],
        eligibilityYear: "4th",
        location: "Bangalore",
        stipend: 50000,
        duration: "6 months",
        deadline: new Date("2026-05-01"),
        sourceLink: "https://zerodha.com/careers",
        verified: true,
        credibility: { score: 98, status: "verified" },
    },
    {
        title: "Frontend Engineering Intern — CRED",
        description: "Build premium user experiences for CRED's award-winning fintech app. Work on React-based dashboards, micro-animations, and component systems used by millions of users. Strong design sensibility preferred.",
        company: "CRED",
        type: "internship",
        field: "tech",
        skillsRequired: ["React", "JavaScript", "CSS", "Figma", "Git"],
        eligibilityYear: "3rd",
        location: "Bangalore",
        stipend: 45000,
        duration: "3 months",
        deadline: new Date("2026-03-30"),
        sourceLink: "https://careers.cred.club",
        verified: true,
        credibility: { score: 92, status: "verified" },
    },
    {
        title: "Data Science Intern — Flipkart",
        description: "Join Flipkart's data science team to work on recommendation engines, demand forecasting models, and customer segmentation. Use Python, PySpark, and internal ML tools on datasets at billion-row scale.",
        company: "Flipkart",
        type: "internship",
        field: "tech",
        skillsRequired: ["Python", "Machine Learning", "SQL", "Pandas", "Data Analysis"],
        eligibilityYear: "4th",
        location: "Bangalore",
        stipend: 60000,
        duration: "6 months",
        deadline: new Date("2026-04-20"),
        sourceLink: "https://www.flipkartcareers.com",
        verified: true,
        credibility: { score: 96, status: "verified" },
    },
    {
        title: "Cloud Infrastructure Intern — Google (STEP)",
        description: "Work on Google Cloud Platform tooling and infrastructure. Contribute to open-source Kubernetes ecosystem tools. Structured internship with mentorship, code reviews, and a capstone project presentation.",
        company: "Google",
        type: "internship",
        field: "tech",
        skillsRequired: ["Python", "Git", "Linux", "Cloud Computing"],
        eligibilityYear: "3rd",
        location: "Remote",
        stipend: 80000,
        duration: "3 months",
        deadline: new Date("2026-03-15"),
        sourceLink: "https://careers.google.com/students",
        verified: true,
        credibility: { score: 100, status: "verified" },
    },

    // ── Design Internships ──
    {
        title: "UX Design Intern — Swiggy",
        description: "Redesign key user flows in Swiggy's food delivery app. Conduct user research, create wireframes and prototypes, and present findings to the design leadership team. Strong Figma skills required.",
        company: "Swiggy",
        type: "internship",
        field: "design",
        skillsRequired: ["Figma", "User Research", "Prototyping", "Adobe XD"],
        eligibilityYear: "2nd",
        location: "Bangalore",
        stipend: 30000,
        duration: "3 months",
        deadline: new Date("2026-04-10"),
        sourceLink: "https://careers.swiggy.com",
        verified: true,
        credibility: { score: 88, status: "verified" },
    },
    {
        title: "Product Design Intern — Unacademy",
        description: "Help shape the learning experience for 60M+ users. Design interactive course interfaces, gamification elements, and accessibility improvements. Portfolio with case studies required.",
        company: "Unacademy",
        type: "internship",
        field: "design",
        skillsRequired: ["Figma", "Sketch", "Prototyping", "User Research", "Communication"],
        eligibilityYear: "3rd",
        location: "Bangalore",
        stipend: 25000,
        duration: "2 months",
        deadline: new Date("2026-05-15"),
        sourceLink: "https://unacademy.com/careers",
        verified: true,
        credibility: { score: 82, status: "verified" },
    },

    // ── Business / PM Internships ──
    {
        title: "Associate Product Manager Intern — Meesho",
        description: "Own a feature end-to-end in Meesho's social commerce platform. Define product requirements, work with engineering and design, analyze metrics, and present to the VP of Product. SQL and analytical skills are a must.",
        company: "Meesho",
        type: "internship",
        field: "business",
        skillsRequired: ["SQL", "Market Research", "Communication", "Jira", "Excel"],
        eligibilityYear: "3rd",
        location: "Bangalore",
        stipend: 35000,
        duration: "3 months",
        deadline: new Date("2026-04-25"),
        sourceLink: "https://meesho.io/careers",
        verified: true,
        credibility: { score: 85, status: "verified" },
    },
    {
        title: "Business Development Intern — Lenskart",
        description: "Drive B2B partnerships and retail expansion for Lenskart's franchise model. Conduct market analysis, pitch to retail partners, and track KPIs. Great for students interested in strategy and operations.",
        company: "Lenskart",
        type: "internship",
        field: "business",
        skillsRequired: ["Excel", "Communication", "Market Research", "Presentation"],
        eligibilityYear: "3rd",
        location: "Delhi",
        stipend: 20000,
        duration: "2 months",
        deadline: new Date("2026-06-01"),
        sourceLink: "https://lenskart.com/careers",
        verified: false,
        credibility: { score: 70, status: "review" },
    },

    // ── Research ──
    {
        title: "AI Research Intern — Microsoft Research India",
        description: "Conduct original research in natural language processing or computer vision under world-class researchers. Publish papers at top-tier conferences (ACL, CVPR, NeurIPS). Strong math and coding background required.",
        company: "Microsoft Research India",
        type: "internship",
        field: "research",
        skillsRequired: ["Python", "PyTorch", "TensorFlow", "Research Writing", "Data Analysis"],
        eligibilityYear: "4th",
        location: "Bangalore",
        stipend: 70000,
        duration: "6 months",
        deadline: new Date("2026-03-20"),
        sourceLink: "https://www.microsoft.com/en-us/research/lab/microsoft-research-india/",
        verified: true,
        credibility: { score: 99, status: "verified" },
    },

    // ── Scholarships ──
    {
        title: "AICTE Pragati Scholarship for Girls",
        description: "Government of India scholarship for girl students in AICTE-approved technical institutions. Covers tuition fees up to ₹30,000 and provides ₹2,000/month for incidental charges. Based on family income (< ₹8 LPA).",
        company: "AICTE / Govt. of India",
        type: "scholarship",
        field: "tech",
        skillsRequired: [],
        eligibilityYear: "1st",
        location: "Pan India",
        stipend: 54000,
        duration: "1 year (renewable)",
        deadline: new Date("2026-10-31"),
        sourceLink: "https://www.aicte-india.org/schemes/students-development-schemes",
        verified: true,
        credibility: { score: 100, status: "verified" },
    },
    {
        title: "Google Generation Scholarship (APAC)",
        description: "For students in computer science or related fields who demonstrate financial need, academic excellence, and leadership. Provides $2,500 USD and an opportunity to attend Google's retreat for scholars.",
        company: "Google",
        type: "scholarship",
        field: "tech",
        skillsRequired: ["Programming", "Community Leadership"],
        eligibilityYear: "3rd",
        location: "Remote",
        stipend: 200000,
        duration: "One-time award",
        deadline: new Date("2026-04-15"),
        sourceLink: "https://buildyourfuture.withgoogle.com/scholarships",
        verified: true,
        credibility: { score: 100, status: "verified" },
    },
    {
        title: "Tata Trusts Education Scholarship",
        description: "Need-based scholarship by Tata Trusts for meritorious students from low-income families pursuing professional courses. Covers up to 80% of tuition and hostel fees. Renewable annually based on academic performance.",
        company: "Tata Trusts",
        type: "scholarship",
        field: "research",
        skillsRequired: [],
        eligibilityYear: "2nd",
        location: "Pan India",
        stipend: 120000,
        duration: "1 year (renewable)",
        deadline: new Date("2026-08-15"),
        sourceLink: "https://www.tatatrusts.org/our-work/individual-grants-programme",
        verified: true,
        credibility: { score: 97, status: "verified" },
    },
    {
        title: "Adobe India Women-in-Technology Scholarship",
        description: "For outstanding women in CS/IT from Indian universities. Includes ₹1,00,000 scholarship, a dedicated Adobe mentor, and priority consideration for Adobe's internship program. Must demonstrate technical projects.",
        company: "Adobe",
        type: "scholarship",
        field: "tech",
        skillsRequired: ["Programming", "Data Structures"],
        eligibilityYear: "3rd",
        location: "Remote",
        stipend: 100000,
        duration: "One-time + mentorship",
        deadline: new Date("2026-09-30"),
        sourceLink: "https://research.adobe.com/scholarship",
        verified: true,
        credibility: { score: 95, status: "verified" },
    },
    {
        title: "KVPY Fellowship (DST, Govt. of India)",
        description: "Kishore Vaigyanik Protsahan Yojana — prestigious fellowship for students pursuing basic science research. Monthly fellowship of ₹5,000–₹7,000 plus annual contingency grant. Selection through national aptitude test.",
        company: "Dept. of Science & Technology, Govt. of India",
        type: "scholarship",
        field: "research",
        skillsRequired: ["Research Writing", "Data Analysis"],
        eligibilityYear: "1st",
        location: "Pan India",
        stipend: 84000,
        duration: "Until post-graduation",
        deadline: new Date("2026-07-31"),
        sourceLink: "http://kvpy.iisc.ernet.in",
        verified: true,
        credibility: { score: 100, status: "verified" },
    },
];

// ─── SEED FUNCTION ───────────────────────────────────────────
async function seed() {
    console.log("🌱 Starting Firestore seed...\n");

    // Seed Users
    console.log("👤 Seeding users...");
    const usersCollection = db.collection("users");
    for (const user of users) {
        const hashedPassword = await bcrypt.hash(user.password, 10);
        const docRef = usersCollection.doc(user.email);
        await docRef.set({
            email: user.email,
            password: hashedPassword,
            name: user.name,
            role: user.role,
            onboarding: user.onboarding,
            createdAt: new Date(),
        });
        console.log(`   ✅ ${user.name} (${user.role}) — ${user.email}`);
    }

    // Seed Opportunities
    console.log("\n📋 Seeding opportunities...");
    const oppsCollection = db.collection("opportunities");
    for (const opp of opportunities) {
        const docRef = oppsCollection.doc();
        await docRef.set({
            ...opp,
            createdAt: new Date(),
        });
        console.log(`   ✅ ${opp.title} [${opp.type}]`);
    }

    console.log(`\n🎉 Seed complete!`);
    console.log(`   • ${users.length} users added`);
    console.log(`   • ${opportunities.length} opportunities added`);
    console.log(`\n📌 Login credentials:`);
    for (const u of users) {
        console.log(`   ${u.email}  /  ${u.password}  (${u.role})`);
    }
}

seed().catch((err) => {
    console.error("❌ Seed failed:", err);
    process.exit(1);
});
