// // // 'use client';

// // // import { useState, useEffect } from 'react';
// // // import { motion, AnimatePresence } from 'framer-motion';
// // // import { 
// // //   X, 
// // //   Calendar, 
// // //   MapPin, 
// // //   Download, 
// // //   Sparkles, 
// // //   ArrowRight, 
// // //   TrainFront, 
// // //   Search, 
// // //   Clock, 
// // //   ExternalLink,
// // //   Droplet,
// // //   Globe,
// // //   FileText,
// // //   HeartHandshake,
// // //   Sun
// // // } from 'lucide-react';
// // // import Image from 'next/image';
// // // import Link from 'next/link';

// // // // --- UPDATED TRAIN DATA (From Document Schedules) ---
// // // const trainData = [
// // //   // DOWN TRAINS (Southbound)
// // //   { no: "16159", name: "MS-MAQ (Egmore - Mangalore)", time: "00:35", days: "DAILY" },
// // //   { no: "17655", name: "COA-PDY (Kakinada - Puducherry)", time: "07:40", days: "SUN, TUE, FRI" },
// // //   { no: "66051", name: "MS-PDY MEMU", time: "08:20", days: "DAILY" },
// // //   { no: "17653", name: "KCG-PDY (Kacheguda - Puducherry)", time: "08:45", days: "MON, THU, SAT" },
// // //   { no: "22675", name: "MS-TPJ CHOLAN", time: "09:20", days: "DAILY" },
// // //   { no: "16111", name: "TPDY-PDY-MEMU", time: "09:55", days: "DAILY" },
// // //   { no: "66045", name: "TBM-VM-MEMU", time: "11:10", days: "DAILY" },
// // //   { no: "16127", name: "MS-GUV (Chennai - Guruvayur)", time: "12:00", days: "DAILY" },
// // //   { no: "06191", name: "TBM-TPJ SPL", time: "16:25", days: "Expt. Mon, Thu" },
// // //   { no: "12605", name: "MS-KKDI PALLAVAN", time: "17:00", days: "DAILY" },
// // //   { no: "20605", name: "MS-TCN CHENDUR", time: "17:20", days: "DAILY" },
// // //   { no: "12633", name: "MS-CAPE KANNIYAKUMARI", time: "18:40", days: "DAILY" },
// // //   { no: "22661", name: "MS-RMM SETHU", time: "19:15", days: "DAILY" },
// // //   { no: "66055", name: "TBM-VM-MEMU", time: "19:35", days: "DAILY" },
// // //   { no: "16115", name: "MS-PDY (Chennai - Puducherry)", time: "19:48", days: "DAILY" },
// // //   { no: "16351", name: "CSMT-NCJ (Mumbai - Nagercoil)", time: "20:00", days: "TUE, SAT" },
// // //   { no: "12693", name: "MS-TN PEARLCITY", time: "20:45", days: "DAILY" },
// // //   { no: "20635", name: "MS-QLN ANANTAPURI", time: "21:20", days: "DAILY" },
// // //   { no: "12665", name: "HWH-CAPE (Howrah - Kanyakumari)", time: "21:30", days: "TUE" },
// // //   { no: "20681", name: "TBM-SCT SILAMBU", time: "21:45", days: "WED, FRI, SAT" },
// // //   { no: "16751", name: "MS-RMM (Chennai - Rameswaram)", time: "21:55", days: "DAILY" },
// // //   { no: "12631", name: "MS-TEN NELLAI", time: "22:10", days: "DAILY" },
// // //   { no: "12663", name: "HWH-TPJ (Howrah - Trichy)", time: "22:25", days: "MON, FRI" },
// // //   { no: "16175", name: "MS-KIK (Chennai - Karaikal)", time: "22:25", days: "DAILY" },
  
// // //   // UP TRAINS (Northbound)
// // //   { no: "16160", name: "MAQ-MS (Mangalore - Egmore)", time: "01:40", days: "DAILY" },
// // //   { no: "22154", name: "SA-MS (Salem - Egmore)", time: "01:50", days: "DAILY" },
// // //   { no: "20636", name: "QLN-MS ANANTAPURI", time: "03:40", days: "DAILY" },
// // //   { no: "12634", name: "CAPE-MS (Kanyakumari - Egmore)", time: "04:10", days: "DAILY" },
// // //   { no: "12632", name: "TEN-MS NELLAI", time: "04:40", days: "DAILY" },
// // //   { no: "22662", name: "RMM-MS SETHU", time: "04:50", days: "DAILY" },
// // //   { no: "12694", name: "TN-MS PEARLCITY", time: "05:10", days: "DAILY" },
// // //   { no: "16752", name: "RMM-MS (Rameswaram - Egmore)", time: "05:20", days: "DAILY" },
// // //   { no: "66056", name: "VM-TBM MEMU", time: "06:20", days: "DAILY" },
// // //   { no: "16116", name: "PDY-MS (Puducherry - Egmore)", time: "07:25", days: "DAILY" },
// // //   { no: "20606", name: "TCN-MS (Tiruchendur - Egmore)", time: "08:25", days: "DAILY" },
// // //   { no: "12606", name: "KKDI-MS PALLAVAN", time: "10:25", days: "DAILY" },
// // //   { no: "06190", name: "TPJ-TBM (Trichy - Tambaram)", time: "11:00", days: "Expt. Mon, Thu" },
// // //   { no: "17654", name: "PDY-KCG: KACHEGUDA", time: "14:35", days: "SUN, TUE, FRI" },
// // //   { no: "66046", name: "VM-MSB MEMU", time: "14:40", days: "DAILY" },
// // //   { no: "17656", name: "PDY-COA: CIRCAR", time: "15:10", days: "MON, THU, SAT" },
// // //   { no: "16112", name: "PDY-TPTY (Puducherry - Tirupati)", time: "16:50", days: "DAILY" },
// // //   { no: "12666", name: "CAPE-HWH (Kanyakumari - Howrah)", time: "17:10", days: "SAT" },
// // //   { no: "12664", name: "TPJ-HWH (Trichy - Howrah)", time: "17:10", days: "TUE, FRI" },
// // //   { no: "16352", name: "NCJ-CSMT (Nagercoil - Mumbai)", time: "17:15", days: "SUN, THU" },
// // //   { no: "22676", name: "TPJ-MS-CHOLAN", time: "17:25", days: "DAILY" },
// // //   { no: "66052", name: "PDY-MS MEMU", time: "17:50", days: "DAILY" },
// // //   { no: "16128", name: "GUV-MS (Guruvayur - Egmore)", time: "18:30", days: "DAILY" },
// // // ];

// // // // --- MASTER EVENT LIST (Preserved) ---
// // // const masterEventList = [
// // //   {
// // //     date: "31.01.2026",
// // //     titleEnglish: "Thaipoosa Jyothi Peruvizha",
// // //     titleTamil: "சித்தர் பீடத்தில் தைப்பூசஜோதி பெருவிழா",
// // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // //   },
// // //   {
// // //     date: "17.02.2026",
// // //     titleEnglish: "Ammavasai Velvi",
// // //     titleTamil: "அமாவாசை வேள்வி",
// // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg" 
// // //   },
// // //   {
// // //     date: "03.03.2026",
// // //     titleEnglish: "Amma's 86th Birthday",
// // //     titleTamil: "86வது அவதார திருநாள்",
// // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // //   },
// // //   {
// // //     date: "18.03.2026",
// // //     titleEnglish: "Ammavasai Velvi",
// // //     titleTamil: "அமாவாசை வேள்வி",
// // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // //   },
// // //   {
// // //     date: "19.03.2026",
// // //     titleEnglish: "Telugu New Year",
// // //     titleTamil: "தெலுங்கு வருடப்பிறப்பு",
// // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // //   },
// // //   {
// // //     date: "01.04.2026",
// // //     titleEnglish: "Pournami Pooja",
// // //     titleTamil: "பௌர்ணமி பூஜை",
// // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // //   },
// // //   {
// // //     date: "14.04.2026",
// // //     titleEnglish: "Tamil New Year",
// // //     titleTamil: "தமிழ் வருடப்பிறப்பு",
// // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // //   },
// // //   {
// // //     date: "17.04.2026",
// // //     titleEnglish: "Ammavasai Velvi",
// // //     titleTamil: "அமாவாசை வேள்வி",
// // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // //   },
// // //   // MAY
// // //   {
// // //     date: "01.05.2026",
// // //     titleEnglish: "Chitra Pournami Velvi",
// // //     titleTamil: "சித்திரை பௌர்ணமி வேள்வி",
// // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // //   },
// // //   {
// // //     date: "16.05.2026",
// // //     titleEnglish: "Ammavasai Velvi",
// // //     titleTamil: "அமாவாசை வேள்வி",
// // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // //   },
// // //   {
// // //     date: "31.05.2026",
// // //     titleEnglish: "Pournami Pooja",
// // //     titleTamil: "பௌர்ணமி பூஜை",
// // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // //   },

// // //   // JUNE
// // //   {
// // //     date: "14.06.2026",
// // //     titleEnglish: "Ammavasai Velvi",
// // //     titleTamil: "அமாவாசை வேள்வி",
// // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // //   },
// // //   {
// // //     date: "29.06.2026",
// // //     titleEnglish: "Pournami Pooja",
// // //     titleTamil: "பௌர்ணமி பூஜை",
// // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // //   },

// // //   // JULY
// // //   {
// // //     date: "14.07.2026",
// // //     titleEnglish: "Ammavasai Velvi",
// // //     titleTamil: "அமாவாசை வேள்வி",
// // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // //   },
// // //   {
// // //     date: "29.07.2026",
// // //     titleEnglish: "Pournami Pooja",
// // //     titleTamil: "பௌர்ணமி பூஜை",
// // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // //   },

// // //   // AUGUST
// // //   {
// // //     date: "12.08.2026",
// // //     titleEnglish: "Ammavasai Velvi",
// // //     titleTamil: "அமாவாசை வேள்வி",
// // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // //   },
// // //   {
// // //     date: "14.08.2026",
// // //     titleEnglish: "55th Aadipooram Festival",
// // //     titleTamil: "55வது ஆடிப்பூர பெருவிழா",
// // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // //   },
// // //   {
// // //     date: "15.08.2026",
// // //     titleEnglish: "Independence Day",
// // //     titleTamil: "சுதந்திரதினம்",
// // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // //   },
// // //   {
// // //     date: "26.08.2026",
// // //     titleEnglish: "Milad un Nabi",
// // //     titleTamil: "மீலாடி நபி",
// // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // //     image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
// // //   },
// // //   {
// // //     date: "27.08.2026",
// // //     titleEnglish: "Pournami Pooja",
// // //     titleTamil: "பௌர்ணமி பூஜை",
// // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // //     image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
// // //   },

// // //   // SEPTEMBER
// // //   {
// // //     date: "04.09.2026",
// // //     titleEnglish: "Amma's Wedding Anniversary",
// // //     titleTamil: "திருமண நாள்",
// // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // //     image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
// // //   },
// // //   {
// // //     date: "10.09.2026",
// // //     titleEnglish: "Ammavasai Velvi",
// // //     titleTamil: "அமாவாசை வேள்வி",
// // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // //     image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
// // //   },
// // //   {
// // //     date: "14.09.2026",
// // //     titleEnglish: "Vinayagar Chathurthi",
// // //     titleTamil: "விநாயகர் சதுர்த்தி",
// // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // //     image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
// // //   },
// // //   {
// // //     date: "26.09.2026",
// // //     titleEnglish: "Pournami Pooja",
// // //     titleTamil: "பௌர்ணமி பூஜை",
// // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // //     image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
// // //   },

// // //   // OCTOBER
// // //   {
// // //     date: "02.10.2026",
// // //     titleEnglish: "Gandhi Jayanthi",
// // //     titleTamil: "காந்தி ஜெயந்தி",
// // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // //     image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
// // //   },
// // //   {
// // //     date: "10.10.2026",
// // //     titleEnglish: "Ammavasai Velvi",
// // //     titleTamil: "அமாவாசை வேள்வி",
// // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // //     image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
// // //   },
// // //   {
// // //     date: "11.10.2026",
// // //     titleEnglish: "Navarathri Starts",
// // //     titleTamil: "நவராத்திரி ஆரம்பம்",
// // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // //     image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
// // //   },
// // //   {
// // //     date: "19.10.2026",
// // //     titleEnglish: "Mukthi Day / Saraswathi Pooja",
// // //     titleTamil: "முக்தி அடைந்தநாள்",
// // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // //     image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
// // //   },
// // //   {
// // //     date: "25.10.2026",
// // //     titleEnglish: "Pournami Pooja",
// // //     titleTamil: "பௌர்ணமி பூஜை",
// // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // //     image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
// // //   },

// // //   // NOVEMBER
// // //   {
// // //     date: "08.11.2026",
// // //     titleEnglish: "Deepavali / Ammavasai",
// // //     titleTamil: "தீபாவளி",
// // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // //     image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
// // //   },
// // //   {
// // //     date: "24.11.2026",
// // //     titleEnglish: "Pournami Pooja",
// // //     titleTamil: "பௌர்ணமி பூஜை",
// // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // //     image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
// // //   },

// // //   // DECEMBER
// // //   {
// // //     date: "23.12.2026",
// // //     titleEnglish: "Pournami Pooja",
// // //     titleTamil: "பௌர்ணமி பூஜை",
// // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // //     image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
// // //   },
// // //   {
// // //     date: "25.12.2026",
// // //     titleEnglish: "Christmas",
// // //     titleTamil: "கிறிஸ்துமஸ்",
// // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // //     image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
// // //   }
// // // ];

// // // const parseDate = (dateStr: string) => {
// // //   const [day, month, year] = dateStr.split('.').map(Number);
// // //   return new Date(year, month - 1, day);
// // // };

// // // export default function EventPopup() {
// // //   const [isOpen, setIsOpen] = useState(false);
// // //   const [activeTab, setActiveTab] = useState<'event' | 'train' | 'abhishekam'>('event');
// // //   const [searchTerm, setSearchTerm] = useState("");
// // //   const [daysToGo, setDaysToGo] = useState(0);
// // //   const [mainEvent, setMainEvent] = useState(masterEventList[0]);

// // //   const filteredTrains = trainData.filter(t => 
// // //     t.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
// // //     t.no.includes(searchTerm) || 
// // //     t.days.toLowerCase().includes(searchTerm.toLowerCase())
// // //   );

// // //   const upcomingEventsList = [
// // //     { date: "17.02.2026", title: "Ammavasai Velvi", tamil: "அமாவாசை வேள்வி" },
// // //     { date: "03.03.2026", title: "Amma's 86th Birthday", tamil: "86வது அவதார திருநாள்" },
// // //     { date: "18.03.2026", title: "Ammavasai Velvi", tamil: "அமாவாசை வேள்வி" },
// // //     { date: "19.03.2026", title: "Telugu New Year", tamil: "தெலுங்கு வருடப்பிறப்பு" },
// // //   ];

// // //   useEffect(() => {
// // //     const today = new Date();
// // //     today.setHours(0, 0, 0, 0);

// // //     const upcomingEvent = masterEventList.find(event => {
// // //       const eventDate = parseDate(event.date);
// // //       return eventDate >= today;
// // //     });

// // //     const targetEvent = upcomingEvent || masterEventList[masterEventList.length - 1];
// // //     setMainEvent(targetEvent);

// // //     const targetDateObj = parseDate(targetEvent.date);
// // //     const diffTime = targetDateObj.getTime() - today.getTime();
// // //     const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
// // //     setDaysToGo(diffDays);

// // //     const timer = setTimeout(() => {
// // //       setIsOpen(true);
// // //     }, 2000);

// // //     return () => clearTimeout(timer);
// // //   }, []);

// // //   if (!isOpen) return null;

// // //   return (
// // //     <AnimatePresence>
// // //       {isOpen && (
// // //         <div className="fixed inset-0 z-[9999] flex items-center justify-center px-4 py-4 md:py-8">
// // //           <motion.div
// // //             initial={{ opacity: 0 }}
// // //             animate={{ opacity: 1 }}
// // //             exit={{ opacity: 0 }}
// // //             onClick={() => setIsOpen(false)}
// // //             className="fixed inset-0 bg-black/80 backdrop-blur-md"
// // //           />

// // //           <motion.div
// // //             initial={{ opacity: 0, scale: 0.95, y: 20 }}
// // //             animate={{ opacity: 1, scale: 1, y: 0 }}
// // //             exit={{ opacity: 0, scale: 0.95, y: 20 }}
// // //             transition={{ type: "spring", bounce: 0.3 }}
// // //             className="relative w-full max-w-5xl h-[85vh] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row"
// // //           >
// // //             <button
// // //               onClick={() => setIsOpen(false)}
// // //               className="absolute top-4 right-4 z-20 p-2 bg-white/90 hover:bg-white rounded-full shadow-sm transition-all hover:rotate-90 text-gray-600 border border-gray-100"
// // //             >
// // //               <X className="w-5 h-5" />
// // //             </button>

// // //             {/* LEFT SIDE: IMAGE */}
// // //             <div className="relative hidden md:block w-2/5 h-full bg-red-900">
// // //               <Image
// // //                 src={mainEvent.image}
// // //                 alt="Event Banner"
// // //                 fill
// // //                 className="object-fill opacity-90"
// // //               />
// // //               <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
// // //               <div className="absolute bottom-0 left-0 w-full p-8 text-white">
// // //                 <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 bg-[#ffc107] text-[#a7150b] rounded-full text-xs font-bold uppercase tracking-wider">
// // //                   <Sparkles className="w-3 h-3" /> Upcoming Festival
// // //                 </div>
// // //                 <h2 className="text-3xl font-bold leading-tight mb-2">{mainEvent.titleEnglish}</h2>
// // //                 <p className="text-lg text-white/80 font-tamil mb-6">{mainEvent.titleTamil}</p>
// // //                 <div className="flex gap-4">
// // //                    <div className="bg-black/40 backdrop-blur-md p-3 rounded-xl border border-white/10 text-center min-w-[70px]">
// // //                       <div className="text-2xl font-bold">{daysToGo}</div>
// // //                       <div className="text-[10px] uppercase tracking-wider opacity-70">Days</div>
// // //                    </div>
// // //                    <div className="bg-black/40 backdrop-blur-md p-3 rounded-xl border border-white/10 flex-grow">
// // //                       <div className="text-sm opacity-70 uppercase mb-1">Event Date</div>
// // //                       <div className="text-xl font-bold text-[#ffc107]">{mainEvent.date}</div>
// // //                    </div>
// // //                 </div>
// // //               </div>
// // //             </div>

// // //             {/* RIGHT SIDE: CONTENT */}
// // //             <div className="w-full md:w-3/5 flex flex-col h-full bg-white">
// // //               <div className="flex-none flex border-b border-gray-200">
// // //                 <button onClick={() => setActiveTab('event')} className={`flex-1 py-3 md:py-5 text-[10px] md:text-xs font-bold uppercase tracking-wide transition-colors relative ${activeTab === 'event' ? 'text-[#a7150b] bg-red-50/30' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'}`}>
// // //                   <span className="flex flex-col md:flex-row items-center justify-center gap-1 md:gap-2"><Calendar className="w-4 h-4" /> <span>Festival</span></span>
// // //                   {activeTab === 'event' && <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 w-full h-1 bg-[#a7150b]" />}
// // //                 </button>
// // //                 <button onClick={() => setActiveTab('abhishekam')} className={`flex-1 py-3 md:py-5 text-[10px] md:text-xs font-bold uppercase tracking-wide transition-colors relative ${activeTab === 'abhishekam' ? 'text-amber-600 bg-amber-50/30' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'}`}>
// // //                   <span className="flex flex-col md:flex-row items-center justify-center gap-1 md:gap-2"><Droplet className="w-4 h-4" /> <span>பால் அபிஷேகம்</span></span>
// // //                   {activeTab === 'abhishekam' && <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 w-full h-1 bg-amber-500" />}
// // //                 </button>
// // //                 <button onClick={() => setActiveTab('train')} className={`flex-1 py-3 md:py-5 text-[10px] md:text-xs font-bold uppercase tracking-wide transition-colors relative ${activeTab === 'train' ? 'text-blue-600 bg-blue-50/30' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'}`}>
// // //                   <span className="flex flex-col md:flex-row items-center justify-center gap-1 md:gap-2"><TrainFront className="w-4 h-4" /> <span>Trains</span></span>
// // //                   {activeTab === 'train' && <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 w-full h-1 bg-blue-600" />}
// // //                 </button>
// // //               </div>

// // //               <div className="flex-grow overflow-y-auto p-6 bg-white relative">

// // //                 {/* --- EVENT TAB --- */}
// // //                 {activeTab === 'event' && (
// // //                   <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
// // //                      <div className="md:hidden relative h-48 rounded-xl overflow-hidden shadow-md">
// // //                         <Image src={mainEvent.image} alt="Event" fill className="object-cover" />
// // //                         <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4"><h2 className="text-white font-bold text-xl">{mainEvent.titleEnglish}</h2></div>
// // //                      </div>
// // //                      <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex gap-4 items-center">
// // //                         <div className="p-3 bg-red-50 text-[#a7150b] rounded-full"><MapPin className="w-6 h-6" /></div>
// // //                         <div><p className="text-xs font-bold text-gray-400 uppercase">Venue</p><p className="font-semibold text-gray-800 text-sm md:text-base">{mainEvent.location}</p></div>
// // //                      </div>
// // //                      <div className="space-y-2">
// // //                         <h3 className="font-bold text-gray-800 text-lg">About the Festival</h3>
// // //                         <p className="text-gray-600 leading-relaxed text-sm">Join us for the grand <strong>{mainEvent.titleEnglish}</strong>. Experience the divine light and seek Amma's blessings on this auspicious day. Thousands of devotees will gather to witness the holy occasion.</p>
// // //                      </div>
// // //                      <div className="pt-4 border-t border-gray-100">
// // //                          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">Upcoming Events</h3>
// // //                          <div className="space-y-3">
// // //                            {upcomingEventsList.map((evt, idx) => (
// // //                             <div key={idx} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 border border-gray-100">
// // //                               <div className="w-12 text-center shrink-0">
// // //                                 <div className="text-xs font-bold text-gray-400">{evt.date.split('.')[1]}</div>
// // //                                 <div className="text-sm font-bold text-[#a7150b]">{evt.date.split('.')[0]}</div>
// // //                               </div>
// // //                               <div><div className="text-sm font-bold text-gray-800">{evt.title}</div><div className="text-xs text-gray-500 font-tamil">{evt.tamil}</div></div>
// // //                             </div>
// // //                           ))}
// // //                         </div>
// // //                      </div>
// // //                   </motion.div>
// // //                 )}

// // //                 {/* --- ABHISHEKAM TAB (NEW CONTENT) --- */}
// // //                 {activeTab === 'abhishekam' && (
// // //                   <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 h-full flex flex-col pb-4 font-tamil">
                    
// // //                     <div className="text-center space-y-4 pt-2">
// // //                       <h2 className="text-[#a7150b] font-bold text-xl md:text-2xl leading-snug">
// // //                         ஆடிப்பூரப் பால் அபிஷேகத்தை <br/> உங்கள் சார்பாகச் செய்யுங்கள்
// // //                       </h2>
// // //                       <div className="bg-amber-50 text-amber-900 p-4 rounded-xl border border-amber-200 inline-block shadow-sm">
// // //                         <p className="text-sm md:text-base font-bold italic">
// // //                           "பக்திக்கு தூரம் ஒரு தடையில்லை;<br className="md:hidden" /> பக்தியின் தூய்மையே அம்மாவே சேர்ந்திடும்!"
// // //                         </p>
// // //                       </div>
// // //                     </div>

// // //                     <div className="text-gray-700 text-sm leading-relaxed space-y-4 text-justify px-1">
// // //                       <p>
// // //                         அருள்மிகு ஆதிபராசக்தி சித்தர் பீடத்தில் ஆடிப்பூரப் பெருவிழா என்பது அபரிமிதமான ஆன்மீக சக்தி நிறைந்த காலமாகும். உங்கள் சொந்தக் கைகளால் பால் அபிஷேகம் செய்வது எல்லையில்லா மகிழ்ச்சியைத் தரும் என்றாலும், சில நேரங்களில் தூரம், உடல்நலம் அல்லது வேலைப்பளு காரணமாக நம்மால் நேரில் வர முடிவதில்லை என்பதை நாங்கள் அறிவோம். <strong>உண்மையான பக்தி என்பது நேரில் இருப்பதை விட, இதயத்தின் தூய்மையால் அளவிடப்படுகிறது என்பதே அம்மா நமக்குக் கற்பிக்கும் பாடம்.</strong>
// // //                       </p>
// // //                       <p>
// // //                         எந்த ஒரு பக்தரும் இந்தப் புனிதமான வாய்ப்பைத் தவறவிடக் கூடாது என்பதற்காக, உங்கள் சார்பாகப் பால் அபிஷேகம் செய்யும் வசதியை நாங்கள் ஏற்படுத்தியுள்ளோம். காணிக்கை செலுத்துவதன் மூலம், மதிப்பிற்குரிய திருமதி. அம்மா உங்கள் சார்பாகச் சுயம்புவுக்கு அபிஷேகம் செய்வார்கள். <strong>உங்களின் பிரத்யேகப் பிரார்த்தனைகள் நேரடியாகக் கருவறைக்குக் கொண்டு செல்லப்படும்.</strong>
// // //                       </p>
// // //                     </div>

// // //                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
// // //                        {/* Step 1 */}
// // //                        <div className="bg-purple-50 p-4 rounded-xl border border-purple-100 flex gap-4 items-center hover:shadow-md transition-shadow">
// // //                           <div className="p-3 bg-purple-200 text-purple-700 rounded-full shrink-0"><Globe className="w-5 h-5"/></div>
// // //                           <div>
// // //                              <h4 className="font-bold text-purple-900 text-sm">பதிவு செய்க</h4>
// // //                              <p className="text-xs text-purple-800 mt-1">எங்களின் இணையதளத்திற்குச் செல்லவும்</p>
// // //                           </div>
// // //                        </div>
// // //                        {/* Step 2 */}
// // //                        <div className="bg-green-50 p-4 rounded-xl border border-green-100 flex gap-4 items-center hover:shadow-md transition-shadow">
// // //                           <div className="p-3 bg-green-200 text-green-700 rounded-full shrink-0"><FileText className="w-5 h-5"/></div>
// // //                           <div>
// // //                              <h4 className="font-bold text-green-900 text-sm">விவரங்கள்</h4>
// // //                              <p className="text-xs text-green-800 mt-1">உங்கள் பெயர், நட்சத்திரத்தை உள்ளிடவும்</p>
// // //                           </div>
// // //                        </div>
// // //                        {/* Step 3 */}
// // //                        <div className="bg-orange-50 p-4 rounded-xl border border-orange-100 flex gap-4 items-center hover:shadow-md transition-shadow">
// // //                           <div className="p-3 bg-orange-200 text-orange-700 rounded-full shrink-0"><HeartHandshake className="w-5 h-5"/></div>
// // //                           <div>
// // //                              <h4 className="font-bold text-orange-900 text-sm">பங்களிப்பு</h4>
// // //                              <p className="text-xs text-orange-800 mt-1">பால் காணிக்கைக்கான கட்டணத்தைச் செலுத்தவும்</p>
// // //                           </div>
// // //                        </div>
// // //                        {/* Step 4 */}
// // //                        <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex gap-4 items-center hover:shadow-md transition-shadow">
// // //                           <div className="p-3 bg-blue-200 text-blue-700 rounded-full shrink-0"><Sun className="w-5 h-5"/></div>
// // //                           <div>
// // //                              <h4 className="font-bold text-blue-900 text-sm">ஆசிர்வாதம்</h4>
// // //                              <p className="text-xs text-blue-800 mt-1">திருமதி அம்மா காணிக்கையை நிறைவேற்றுவார்கள்</p>
// // //                           </div>
// // //                        </div>
// // //                     </div>

// // //                     <div className="bg-gradient-to-r from-[#a7150b] to-[#8a0d08] p-5 rounded-xl text-center shadow-lg mt-4 text-white">
// // //                       <p className="font-bold text-lg mb-1">பக்தியால் தூரத்தைக் கடப்போம்.</p>
// // //                       <p className="text-sm text-white/90">அம்மாவின் அருள் உங்கள் வாழ்வில் நிறையட்டும்.</p>
// // //                       <p className="text-xs mt-3 opacity-75">- மேல்மருவத்தூர் ஆதிபராசக்தி ஆன்மீக இயக்கம்</p>
// // //                     </div>

// // //                   </motion.div>
// // //                 )}

// // //                 {/* --- TRAIN TAB --- */}
// // //                 {activeTab === 'train' && (
// // //                   <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4 h-full flex flex-col">
// // //                     <div className="sticky top-0 bg-white z-10 pb-2">
// // //                       <div className="bg-gray-50 p-2 rounded-xl border border-gray-200 flex items-center">
// // //                         <Search className="w-5 h-5 text-gray-400 ml-2" />
// // //                         <input type="text" placeholder="Search (e.g. Madurai, 12631)..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full p-2 outline-none text-sm bg-transparent" />
// // //                       </div>
// // //                       <div className="text-xs text-center text-gray-400 mt-2">{filteredTrains.length} trains stopping at Melmaruvathur</div>
// // //                     </div>
// // //                     <div className="flex-grow space-y-3 pb-2">
// // //                       {filteredTrains.length > 0 ? (
// // //                         filteredTrains.map((train, idx) => (
// // //                           <div key={idx} className="bg-white p-3 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all flex items-center justify-between group">
// // //                             <div className="flex items-center gap-3 overflow-hidden">
// // //                                <div className="bg-blue-50 text-blue-700 text-xs font-bold px-2 py-1.5 rounded shrink-0 font-mono">#{train.no}</div>
// // //                                <div className="min-w-0">
// // //                                  <h4 className="font-bold text-gray-800 text-sm truncate">{train.name}</h4>
// // //                                  <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-1"><Calendar className="w-3 h-3" /> {train.days}</p>
// // //                                </div>
// // //                             </div>
// // //                             <div className="text-right shrink-0 pl-2"><div className="flex items-center justify-end gap-1 text-[#a7150b] font-bold text-sm"><Clock className="w-3 h-3" /> {train.time}</div></div>
// // //                           </div>
// // //                         ))
// // //                       ) : (
// // //                         <div className="text-center py-10 opacity-50"><TrainFront className="w-12 h-12 mx-auto mb-2 text-gray-300" /><p className="text-sm font-medium text-gray-500">No trains match your search</p></div>
// // //                       )}
// // //                     </div>
// // //                   </motion.div>
// // //                 )}
// // //               </div>

// // //               {/* FOOTER */}
// // //               <div className="flex-none p-4 border-t border-gray-100 bg-gray-50">
// // //                   {activeTab === 'event' && (
// // //                     <div className="space-y-3">
// // //                       <Link href="/all-events" onClick={() => setIsOpen(false)} className="w-full py-3 bg-white border border-gray-200 text-gray-700 rounded-xl font-bold hover:bg-gray-100 transition-all flex items-center justify-center gap-2 text-sm">View All Events <ArrowRight className="w-4 h-4" /></Link>
// // //                       <a href="/event-pdf.pdf" target="_blank" rel="noopener noreferrer" className="w-full py-3 bg-gradient-to-r from-[#a7150b] to-[#8a0d08] text-white rounded-xl font-bold shadow-md hover:scale-[1.01] transition-all flex items-center justify-center gap-2 text-sm">Download PDF <Download className="w-4 h-4" /></a>
// // //                     </div>
// // //                   )}
// // //                   {activeTab === 'abhishekam' && (
// // //                     <a href="https://masm.omsakthiamma.in/donate-india/" target="_blank" rel="noopener noreferrer" className="w-full py-3 bg-gradient-to-r from-amber-600 to-amber-700 text-white rounded-xl font-bold shadow-md hover:scale-[1.01] transition-all flex items-center justify-center gap-2 text-sm">
// // //                       Proceed to Donation <ExternalLink className="w-4 h-4" />
// // //                     </a>
// // //                   )}
// // //                   {activeTab === 'train' && (
// // //                     <Link href="/train-schedule" onClick={() => setIsOpen(false)} className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-2 text-sm shadow-md">Open Full Schedule Page <ExternalLink className="w-4 h-4" /></Link>
// // //                   )}
// // //               </div>
// // //             </div>
// // //           </motion.div>
// // //         </div>
// // //       )}
// // //     </AnimatePresence>
// // //   );
// // // }

// // // // 'use client';

// // // // import { useState, useEffect } from 'react';
// // // // import { motion, AnimatePresence } from 'framer-motion';
// // // // import { 
// // // //   X, 
// // // //   Calendar, 
// // // //   MapPin, 
// // // //   Download, 
// // // //   Sparkles, 
// // // //   ArrowRight, 
// // // //   TrainFront, 
// // // //   Search, 
// // // //   Clock, 
// // // //   ExternalLink,
// // // //   Droplet,
// // // //   Globe,
// // // //   FileText,
// // // //   HeartHandshake,
// // // //   Sun
// // // // } from 'lucide-react';
// // // // import Image from 'next/image';
// // // // import Link from 'next/link';

// // // // // --- UPDATED TRAIN DATA (From Document Schedules) ---
// // // // const trainData = [
// // // //   // DOWN TRAINS (Southbound)
// // // //   { no: "16159", name: "MS-MAQ (Egmore - Mangalore)", time: "00:35", days: "DAILY" },
// // // //   { no: "17655", name: "COA-PDY (Kakinada - Puducherry)", time: "07:40", days: "SUN, TUE, FRI" },
// // // //   { no: "66051", name: "MS-PDY MEMU", time: "08:20", days: "DAILY" },
// // // //   { no: "17653", name: "KCG-PDY (Kacheguda - Puducherry)", time: "08:45", days: "MON, THU, SAT" },
// // // //   { no: "22675", name: "MS-TPJ CHOLAN", time: "09:20", days: "DAILY" },
// // // //   { no: "16111", name: "TPDY-PDY-MEMU", time: "09:55", days: "DAILY" },
// // // //   { no: "66045", name: "TBM-VM-MEMU", time: "11:10", days: "DAILY" },
// // // //   { no: "16127", name: "MS-GUV (Chennai - Guruvayur)", time: "12:00", days: "DAILY" },
// // // //   { no: "06191", name: "TBM-TPJ SPL", time: "16:25", days: "Expt. Mon, Thu" },
// // // //   { no: "12605", name: "MS-KKDI PALLAVAN", time: "17:00", days: "DAILY" },
// // // //   { no: "20605", name: "MS-TCN CHENDUR", time: "17:20", days: "DAILY" },
// // // //   { no: "12633", name: "MS-CAPE KANNIYAKUMARI", time: "18:40", days: "DAILY" },
// // // //   { no: "22661", name: "MS-RMM SETHU", time: "19:15", days: "DAILY" },
// // // //   { no: "66055", name: "TBM-VM-MEMU", time: "19:35", days: "DAILY" },
// // // //   { no: "16115", name: "MS-PDY (Chennai - Puducherry)", time: "19:48", days: "DAILY" },
// // // //   { no: "16351", name: "CSMT-NCJ (Mumbai - Nagercoil)", time: "20:00", days: "TUE, SAT" },
// // // //   { no: "12693", name: "MS-TN PEARLCITY", time: "20:45", days: "DAILY" },
// // // //   { no: "20635", name: "MS-QLN ANANTAPURI", time: "21:20", days: "DAILY" },
// // // //   { no: "12665", name: "HWH-CAPE (Howrah - Kanyakumari)", time: "21:30", days: "TUE" },
// // // //   { no: "20681", name: "TBM-SCT SILAMBU", time: "21:45", days: "WED, FRI, SAT" },
// // // //   { no: "16751", name: "MS-RMM (Chennai - Rameswaram)", time: "21:55", days: "DAILY" },
// // // //   { no: "12631", name: "MS-TEN NELLAI", time: "22:10", days: "DAILY" },
// // // //   { no: "12663", name: "HWH-TPJ (Howrah - Trichy)", time: "22:25", days: "MON, FRI" },
// // // //   { no: "16175", name: "MS-KIK (Chennai - Karaikal)", time: "22:25", days: "DAILY" },
  
// // // //   // UP TRAINS (Northbound)
// // // //   { no: "16160", name: "MAQ-MS (Mangalore - Egmore)", time: "01:40", days: "DAILY" },
// // // //   { no: "22154", name: "SA-MS (Salem - Egmore)", time: "01:50", days: "DAILY" },
// // // //   { no: "20636", name: "QLN-MS ANANTAPURI", time: "03:40", days: "DAILY" },
// // // //   { no: "12634", name: "CAPE-MS (Kanyakumari - Egmore)", time: "04:10", days: "DAILY" },
// // // //   { no: "12632", name: "TEN-MS NELLAI", time: "04:40", days: "DAILY" },
// // // //   { no: "22662", name: "RMM-MS SETHU", time: "04:50", days: "DAILY" },
// // // //   { no: "12694", name: "TN-MS PEARLCITY", time: "05:10", days: "DAILY" },
// // // //   { no: "16752", name: "RMM-MS (Rameswaram - Egmore)", time: "05:20", days: "DAILY" },
// // // //   { no: "66056", name: "VM-TBM MEMU", time: "06:20", days: "DAILY" },
// // // //   { no: "16116", name: "PDY-MS (Puducherry - Egmore)", time: "07:25", days: "DAILY" },
// // // //   { no: "20606", name: "TCN-MS (Tiruchendur - Egmore)", time: "08:25", days: "DAILY" },
// // // //   { no: "12606", name: "KKDI-MS PALLAVAN", time: "10:25", days: "DAILY" },
// // // //   { no: "06190", name: "TPJ-TBM (Trichy - Tambaram)", time: "11:00", days: "Expt. Mon, Thu" },
// // // //   { no: "17654", name: "PDY-KCG: KACHEGUDA", time: "14:35", days: "SUN, TUE, FRI" },
// // // //   { no: "66046", name: "VM-MSB MEMU", time: "14:40", days: "DAILY" },
// // // //   { no: "17656", name: "PDY-COA: CIRCAR", time: "15:10", days: "MON, THU, SAT" },
// // // //   { no: "16112", name: "PDY-TPTY (Puducherry - Tirupati)", time: "16:50", days: "DAILY" },
// // // //   { no: "12666", name: "CAPE-HWH (Kanyakumari - Howrah)", time: "17:10", days: "SAT" },
// // // //   { no: "12664", name: "TPJ-HWH (Trichy - Howrah)", time: "17:10", days: "TUE, FRI" },
// // // //   { no: "16352", name: "NCJ-CSMT (Nagercoil - Mumbai)", time: "17:15", days: "SUN, THU" },
// // // //   { no: "22676", name: "TPJ-MS-CHOLAN", time: "17:25", days: "DAILY" },
// // // //   { no: "66052", name: "PDY-MS MEMU", time: "17:50", days: "DAILY" },
// // // //   { no: "16128", name: "GUV-MS (Guruvayur - Egmore)", time: "18:30", days: "DAILY" },
// // // // ];

// // // // // --- MASTER EVENT LIST (Preserved) ---
// // // // const masterEventList = [
// // // //   {
// // // //     date: "31.01.2026",
// // // //     titleEnglish: "Thaipoosa Jyothi Peruvizha",
// // // //     titleTamil: "சித்தர் பீடத்தில் தைப்பூசஜோதி பெருவிழா",
// // // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // // //   },
// // // //   {
// // // //     date: "17.02.2026",
// // // //     titleEnglish: "Ammavasai Velvi",
// // // //     titleTamil: "அமாவாசை வேள்வி",
// // // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg" 
// // // //   },
// // // //   {
// // // //     date: "03.03.2026",
// // // //     titleEnglish: "Amma's 86th Birthday",
// // // //     titleTamil: "86வது அவதார திருநாள்",
// // // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // // //   },
// // // //   {
// // // //     date: "18.03.2026",
// // // //     titleEnglish: "Ammavasai Velvi",
// // // //     titleTamil: "அமாவாசை வேள்வி",
// // // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // // //   },
// // // //   {
// // // //     date: "19.03.2026",
// // // //     titleEnglish: "Telugu New Year",
// // // //     titleTamil: "தெலுங்கு வருடப்பிறப்பு",
// // // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // // //   },
// // // //   {
// // // //     date: "01.04.2026",
// // // //     titleEnglish: "Pournami Pooja",
// // // //     titleTamil: "பௌர்ணமி பூஜை",
// // // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // // //   },
// // // //   {
// // // //     date: "14.04.2026",
// // // //     titleEnglish: "Tamil New Year",
// // // //     titleTamil: "தமிழ் வருடப்பிறப்பு",
// // // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // // //   },
// // // //   {
// // // //     date: "17.04.2026",
// // // //     titleEnglish: "Ammavasai Velvi",
// // // //     titleTamil: "அமாவாசை வேள்வி",
// // // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // // //   },
// // // //   // MAY
// // // //   {
// // // //     date: "01.05.2026",
// // // //     titleEnglish: "Chitra Pournami Velvi",
// // // //     titleTamil: "சித்திரை பௌர்ணமி வேள்வி",
// // // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // // //   },
// // // //   {
// // // //     date: "16.05.2026",
// // // //     titleEnglish: "Ammavasai Velvi",
// // // //     titleTamil: "அமாவாசை வேள்வி",
// // // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // // //   },
// // // //   {
// // // //     date: "31.05.2026",
// // // //     titleEnglish: "Pournami Pooja",
// // // //     titleTamil: "பௌர்ணமி பூஜை",
// // // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // // //   },

// // // //   // JUNE
// // // //   {
// // // //     date: "14.06.2026",
// // // //     titleEnglish: "Ammavasai Velvi",
// // // //     titleTamil: "அமாவாசை வேள்வி",
// // // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // // //   },
// // // //   {
// // // //     date: "29.06.2026",
// // // //     titleEnglish: "Pournami Pooja",
// // // //     titleTamil: "பௌர்ணமி பூஜை",
// // // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // // //   },

// // // //   // JULY
// // // //   {
// // // //     date: "14.07.2026",
// // // //     titleEnglish: "Ammavasai Velvi",
// // // //     titleTamil: "அமாவாசை வேள்வி",
// // // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // // //   },
// // // //   {
// // // //     date: "29.07.2026",
// // // //     titleEnglish: "Pournami Pooja",
// // // //     titleTamil: "பௌர்ணமி பூஜை",
// // // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // // //   },

// // // //   // AUGUST
// // // //   {
// // // //     date: "12.08.2026",
// // // //     titleEnglish: "Ammavasai Velvi",
// // // //     titleTamil: "அமாவாசை வேள்வி",
// // // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // // //   },
// // // //   {
// // // //     date: "14.08.2026",
// // // //     titleEnglish: "55th Aadipooram Festival",
// // // //     titleTamil: "55வது ஆடிப்பூர பெருவிழா",
// // // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // // //   },
// // // //   {
// // // //     date: "15.08.2026",
// // // //     titleEnglish: "Independence Day",
// // // //     titleTamil: "சுதந்திரதினம்",
// // // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // // //   },
// // // //   {
// // // //     date: "26.08.2026",
// // // //     titleEnglish: "Milad un Nabi",
// // // //     titleTamil: "மீலாடி நபி",
// // // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // // //   },
// // // //   {
// // // //     date: "27.08.2026",
// // // //     titleEnglish: "Pournami Pooja",
// // // //     titleTamil: "பௌர்ணமி பூஜை",
// // // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // // //   },

// // // //   // SEPTEMBER
// // // //   {
// // // //     date: "04.09.2026",
// // // //     titleEnglish: "Amma's Wedding Anniversary",
// // // //     titleTamil: "திருமண நாள்",
// // // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // // //   },
// // // //   {
// // // //     date: "10.09.2026",
// // // //     titleEnglish: "Ammavasai Velvi",
// // // //     titleTamil: "அமாவாசை வேள்வி",
// // // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // // //   },
// // // //   {
// // // //     date: "14.09.2026",
// // // //     titleEnglish: "Vinayagar Chathurthi",
// // // //     titleTamil: "விநாயகர் சதுர்த்தி",
// // // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // // //   },
// // // //   {
// // // //     date: "26.09.2026",
// // // //     titleEnglish: "Pournami Pooja",
// // // //     titleTamil: "பௌர்ணமி பூஜை",
// // // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // // //   },

// // // //   // OCTOBER
// // // //   {
// // // //     date: "02.10.2026",
// // // //     titleEnglish: "Gandhi Jayanthi",
// // // //     titleTamil: "காந்தி ஜெயந்தி",
// // // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // // //   },
// // // //   {
// // // //     date: "10.10.2026",
// // // //     titleEnglish: "Ammavasai Velvi",
// // // //     titleTamil: "அமாவாசை வேள்வி",
// // // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // // //   },
// // // //   {
// // // //     date: "11.10.2026",
// // // //     titleEnglish: "Navarathri Starts",
// // // //     titleTamil: "நவராத்திரி ஆரம்பம்",
// // // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // // //   },
// // // //   {
// // // //     date: "19.10.2026",
// // // //     titleEnglish: "Mukthi Day / Saraswathi Pooja",
// // // //     titleTamil: "முக்தி அடைந்தநாள்",
// // // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // // //   },
// // // //   {
// // // //     date: "25.10.2026",
// // // //     titleEnglish: "Pournami Pooja",
// // // //     titleTamil: "பௌர்ணமி பூஜை",
// // // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // // //   },

// // // //   // NOVEMBER
// // // //   {
// // // //     date: "08.11.2026",
// // // //     titleEnglish: "Deepavali / Ammavasai",
// // // //     titleTamil: "தீபாவளி",
// // // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // // //   },
// // // //   {
// // // //     date: "24.11.2026",
// // // //     titleEnglish: "Pournami Pooja",
// // // //     titleTamil: "பௌர்ணமி பூஜை",
// // // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // // //   },

// // // //   // DECEMBER
// // // //   {
// // // //     date: "23.12.2026",
// // // //     titleEnglish: "Pournami Pooja",
// // // //     titleTamil: "பௌர்ணமி பூஜை",
// // // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // // //   },
// // // //   {
// // // //     date: "25.12.2026",
// // // //     titleEnglish: "Christmas",
// // // //     titleTamil: "கிறிஸ்துமஸ்",
// // // //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// // // //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// // // //   }
// // // // ];

// // // // const parseDate = (dateStr: string) => {
// // // //   const [day, month, year] = dateStr.split('.').map(Number);
// // // //   return new Date(year, month - 1, day);
// // // // };

// // // // export default function EventPopup() {
// // // //   const [isOpen, setIsOpen] = useState(false);
// // // //   const [activeTab, setActiveTab] = useState<'event' | 'train' | 'abhishekam'>('abhishekam');
// // // //   const [searchTerm, setSearchTerm] = useState("");
// // // //   const [daysToGo, setDaysToGo] = useState(0);
// // // //   const [mainEvent, setMainEvent] = useState(masterEventList[0]);

// // // //   const filteredTrains = trainData.filter(t => 
// // // //     t.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
// // // //     t.no.includes(searchTerm) || 
// // // //     t.days.toLowerCase().includes(searchTerm.toLowerCase())
// // // //   );

// // // //   const upcomingEventsList = [
// // // //     { date: "17.02.2026", title: "Ammavasai Velvi", tamil: "அமாவாசை வேள்வி" },
// // // //     { date: "03.03.2026", title: "Amma's 86th Birthday", tamil: "86வது அவதார திருநாள்" },
// // // //     { date: "18.03.2026", title: "Ammavasai Velvi", tamil: "அமாவாசை வேள்வி" },
// // // //     { date: "19.03.2026", title: "Telugu New Year", tamil: "தெலுங்கு வருடப்பிறப்பு" },
// // // //   ];

// // // //   useEffect(() => {
// // // //     const today = new Date();
// // // //     today.setHours(0, 0, 0, 0);

// // // //     const upcomingEvent = masterEventList.find(event => {
// // // //       const eventDate = parseDate(event.date);
// // // //       return eventDate >= today;
// // // //     });

// // // //     const targetEvent = upcomingEvent || masterEventList[masterEventList.length - 1];
// // // //     setMainEvent(targetEvent);

// // // //     const targetDateObj = parseDate(targetEvent.date);
// // // //     const diffTime = targetDateObj.getTime() - today.getTime();
// // // //     const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
// // // //     setDaysToGo(diffDays);

// // // //     const timer = setTimeout(() => {
// // // //       setIsOpen(true);
// // // //     }, 2000);

// // // //     return () => clearTimeout(timer);
// // // //   }, []);

// // // //   if (!isOpen) return null;

// // // //   return (
// // // //     <AnimatePresence>
// // // //       {isOpen && (
// // // //         <div className="fixed inset-0 z-[9999] flex items-center justify-center px-4 py-4 md:py-8">
// // // //           <motion.div
// // // //             initial={{ opacity: 0 }}
// // // //             animate={{ opacity: 1 }}
// // // //             exit={{ opacity: 0 }}
// // // //             onClick={() => setIsOpen(false)}
// // // //             className="fixed inset-0 bg-black/80 backdrop-blur-md"
// // // //           />

// // // //           <motion.div
// // // //             initial={{ opacity: 0, scale: 0.95, y: 20 }}
// // // //             animate={{ opacity: 1, scale: 1, y: 0 }}
// // // //             exit={{ opacity: 0, scale: 0.95, y: 20 }}
// // // //             transition={{ type: "spring", bounce: 0.3 }}
// // // //             className="relative w-full max-w-5xl h-[85vh] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row"
// // // //           >
// // // //             <button
// // // //               onClick={() => setIsOpen(false)}
// // // //               className="absolute top-4 right-4 z-20 p-2 bg-white/90 hover:bg-white rounded-full shadow-sm transition-all hover:rotate-90 text-gray-600 border border-gray-100"
// // // //             >
// // // //               <X className="w-5 h-5" />
// // // //             </button>

// // // //             {/* LEFT SIDE: IMAGE */}
// // // //             <div className="relative hidden md:block w-2/5 h-full bg-red-900">
// // // //               <Image
// // // //                 src={mainEvent.image}
// // // //                 alt="Event Banner"
// // // //                 fill
// // // //                 className="object-fill opacity-90"
// // // //               />
// // // //               <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
// // // //               <div className="absolute bottom-0 left-0 w-full p-8 text-white">
// // // //                 <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 bg-[#ffc107] text-[#a7150b] rounded-full text-xs font-bold uppercase tracking-wider">
// // // //                   <Sparkles className="w-3 h-3" /> Upcoming Festival
// // // //                 </div>
// // // //                 <h2 className="text-3xl font-bold leading-tight mb-2">{mainEvent.titleEnglish}</h2>
// // // //                 <p className="text-lg text-white/80 font-tamil mb-6">{mainEvent.titleTamil}</p>
// // // //                 <div className="flex gap-4">
// // // //                    <div className="bg-black/40 backdrop-blur-md p-3 rounded-xl border border-white/10 text-center min-w-[70px]">
// // // //                       <div className="text-2xl font-bold">{daysToGo}</div>
// // // //                       <div className="text-[10px] uppercase tracking-wider opacity-70">Days</div>
// // // //                    </div>
// // // //                    <div className="bg-black/40 backdrop-blur-md p-3 rounded-xl border border-white/10 flex-grow">
// // // //                       <div className="text-sm opacity-70 uppercase mb-1">Event Date</div>
// // // //                       <div className="text-xl font-bold text-[#ffc107]">{mainEvent.date}</div>
// // // //                    </div>
// // // //                 </div>
// // // //               </div>
// // // //             </div>

// // // //             {/* RIGHT SIDE: CONTENT */}
// // // //             <div className="w-full md:w-3/5 flex flex-col h-full bg-white">
              
// // // //               {/* REORDERED TABS: 1. Abhishekam, 2. Festival, 3. Trains */}
// // // //               <div className="flex-none flex border-b border-gray-200">
// // // //                 <button onClick={() => setActiveTab('abhishekam')} className={`flex-1 py-3 md:py-5 text-[10px] md:text-xs font-bold uppercase tracking-wide transition-colors relative ${activeTab === 'abhishekam' ? 'text-amber-600 bg-amber-50/30' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'}`}>
// // // //                   <span className="flex flex-col md:flex-row items-center justify-center gap-1 md:gap-2"><Droplet className="w-4 h-4" /> <span>பால் அபிஷேகம்</span></span>
// // // //                   {activeTab === 'abhishekam' && <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 w-full h-1 bg-amber-500" />}
// // // //                 </button>
// // // //                 <button onClick={() => setActiveTab('event')} className={`flex-1 py-3 md:py-5 text-[10px] md:text-xs font-bold uppercase tracking-wide transition-colors relative ${activeTab === 'event' ? 'text-[#a7150b] bg-red-50/30' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'}`}>
// // // //                   <span className="flex flex-col md:flex-row items-center justify-center gap-1 md:gap-2"><Calendar className="w-4 h-4" /> <span>Festival</span></span>
// // // //                   {activeTab === 'event' && <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 w-full h-1 bg-[#a7150b]" />}
// // // //                 </button>
// // // //                 <button onClick={() => setActiveTab('train')} className={`flex-1 py-3 md:py-5 text-[10px] md:text-xs font-bold uppercase tracking-wide transition-colors relative ${activeTab === 'train' ? 'text-blue-600 bg-blue-50/30' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'}`}>
// // // //                   <span className="flex flex-col md:flex-row items-center justify-center gap-1 md:gap-2"><TrainFront className="w-4 h-4" /> <span>Trains</span></span>
// // // //                   {activeTab === 'train' && <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 w-full h-1 bg-blue-600" />}
// // // //                 </button>
// // // //               </div>

// // // //               <div className="flex-grow overflow-y-auto p-6 bg-white relative">

// // // //                 {/* --- EVENT TAB --- */}
// // // //                 {activeTab === 'event' && (
// // // //                   <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
// // // //                      <div className="md:hidden relative h-48 rounded-xl overflow-hidden shadow-md">
// // // //                         <Image src={mainEvent.image} alt="Event" fill className="object-cover" />
// // // //                         <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4"><h2 className="text-white font-bold text-xl">{mainEvent.titleEnglish}</h2></div>
// // // //                      </div>
// // // //                      <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex gap-4 items-center">
// // // //                         <div className="p-3 bg-red-50 text-[#a7150b] rounded-full"><MapPin className="w-6 h-6" /></div>
// // // //                         <div><p className="text-xs font-bold text-gray-400 uppercase">Venue</p><p className="font-semibold text-gray-800 text-sm md:text-base">{mainEvent.location}</p></div>
// // // //                      </div>
// // // //                      <div className="space-y-2">
// // // //                         <h3 className="font-bold text-gray-800 text-lg">About the Festival</h3>
// // // //                         <p className="text-gray-600 leading-relaxed text-sm">Join us for the grand <strong>{mainEvent.titleEnglish}</strong>. Experience the divine light and seek Amma's blessings on this auspicious day. Thousands of devotees will gather to witness the holy occasion.</p>
// // // //                      </div>
// // // //                      <div className="pt-4 border-t border-gray-100">
// // // //                          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">Upcoming Events</h3>
// // // //                          <div className="space-y-3">
// // // //                            {upcomingEventsList.map((evt, idx) => (
// // // //                             <div key={idx} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 border border-gray-100">
// // // //                               <div className="w-12 text-center shrink-0">
// // // //                                 <div className="text-xs font-bold text-gray-400">{evt.date.split('.')[1]}</div>
// // // //                                 <div className="text-sm font-bold text-[#a7150b]">{evt.date.split('.')[0]}</div>
// // // //                               </div>
// // // //                               <div><div className="text-sm font-bold text-gray-800">{evt.title}</div><div className="text-xs text-gray-500 font-tamil">{evt.tamil}</div></div>
// // // //                             </div>
// // // //                           ))}
// // // //                         </div>
// // // //                      </div>
// // // //                   </motion.div>
// // // //                 )}

// // // //                 {/* --- ABHISHEKAM TAB (NEW CONTENT) --- */}
// // // //                 {activeTab === 'abhishekam' && (
// // // //                   <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 h-full flex flex-col pb-4 font-tamil">
                    
// // // //                     <div className="text-center space-y-4 pt-2">
// // // //                       <h2 className="text-[#a7150b] font-bold text-xl md:text-2xl leading-snug">
// // // //                         ஆடிப்பூரப் பால் அபிஷேகத்தை <br/> உங்கள் சார்பாகச் செய்யுங்கள்
// // // //                       </h2>
// // // //                       <div className="bg-amber-50 text-amber-900 p-4 rounded-xl border border-amber-200 inline-block shadow-sm">
// // // //                         <p className="text-sm md:text-base font-bold italic">
// // // //                           "பக்திக்கு தூரம் ஒரு தடையில்லை;<br className="md:hidden" /> பக்தியின் தூய்மையே அம்மாவே சேர்ந்திடும்!"
// // // //                         </p>
// // // //                       </div>
// // // //                     </div>

// // // //                     <div className="text-gray-700 text-sm leading-relaxed space-y-4 text-justify px-1">
// // // //                       <p>
// // // //                         அருள்மிகு ஆதிபராசக்தி சித்தர் பீடத்தில் ஆடிப்பூரப் பெருவிழா என்பது அபரிமிதமான ஆன்மீக சக்தி நிறைந்த காலமாகும். உங்கள் சொந்தக் கைகளால் பால் அபிஷேகம் செய்வது எல்லையில்லா மகிழ்ச்சியைத் தரும் என்றாலும், சில நேரங்களில் தூரம், உடல்நலம் அல்லது வேலைப்பளு காரணமாக நம்மால் நேரில் வர முடிவதில்லை என்பதை நாங்கள் அறிவோம். <strong>உண்மையான பக்தி என்பது நேரில் இருப்பதை விட, இதயத்தின் தூய்மையால் அளவிடப்படுகிறது என்பதே அம்மா நமக்குக் கற்பிக்கும் பாடம்.</strong>
// // // //                       </p>
// // // //                       <p>
// // // //                         எந்த ஒரு பக்தரும் இந்தப் புனிதமான வாய்ப்பைத் தவறவிடக் கூடாது என்பதற்காக, உங்கள் சார்பாகப் பால் அபிஷேகம் செய்யும் வசதியை நாங்கள் ஏற்படுத்தியுள்ளோம். காணிக்கை செலுத்துவதன் மூலம், மதிப்பிற்குரிய திருமதி. அம்மா உங்கள் சார்பாகச் சுயம்புவுக்கு அபிஷேகம் செய்வார்கள். <strong>உங்களின் பிரத்யேகப் பிரார்த்தனைகள் நேரடியாகக் கருவறைக்குக் கொண்டு செல்லப்படும்.</strong>
// // // //                       </p>
// // // //                     </div>

// // // //                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
// // // //                        {/* Step 1 */}
// // // //                        <div className="bg-purple-50 p-4 rounded-xl border border-purple-100 flex gap-4 items-center hover:shadow-md transition-shadow">
// // // //                           <div className="p-3 bg-purple-200 text-purple-700 rounded-full shrink-0"><Globe className="w-5 h-5"/></div>
// // // //                           <div>
// // // //                              <h4 className="font-bold text-purple-900 text-sm">பதிவு செய்க</h4>
// // // //                              <p className="text-xs text-purple-800 mt-1">எங்களின் இணையதளத்திற்குச் செல்லவும்</p>
// // // //                           </div>
// // // //                        </div>
// // // //                        {/* Step 2 */}
// // // //                        <div className="bg-green-50 p-4 rounded-xl border border-green-100 flex gap-4 items-center hover:shadow-md transition-shadow">
// // // //                           <div className="p-3 bg-green-200 text-green-700 rounded-full shrink-0"><FileText className="w-5 h-5"/></div>
// // // //                           <div>
// // // //                              <h4 className="font-bold text-green-900 text-sm">விவரங்கள்</h4>
// // // //                              <p className="text-xs text-green-800 mt-1">உங்கள் பெயர், நட்சத்திரத்தை உள்ளிடவும்</p>
// // // //                           </div>
// // // //                        </div>
// // // //                        {/* Step 3 */}
// // // //                        <div className="bg-orange-50 p-4 rounded-xl border border-orange-100 flex gap-4 items-center hover:shadow-md transition-shadow">
// // // //                           <div className="p-3 bg-orange-200 text-orange-700 rounded-full shrink-0"><HeartHandshake className="w-5 h-5"/></div>
// // // //                           <div>
// // // //                              <h4 className="font-bold text-orange-900 text-sm">பங்களிப்பு</h4>
// // // //                              <p className="text-xs text-orange-800 mt-1">குறைந்தபட்சம் 100 ரூபாய் முதல்</p>
// // // //                           </div>
// // // //                        </div>
// // // //                        {/* Step 4 */}
// // // //                        <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex gap-4 items-center hover:shadow-md transition-shadow">
// // // //                           <div className="p-3 bg-blue-200 text-blue-700 rounded-full shrink-0"><Sun className="w-5 h-5"/></div>
// // // //                           <div>
// // // //                              <h4 className="font-bold text-blue-900 text-sm">ஆசிர்வாதம்</h4>
// // // //                              <p className="text-xs text-blue-800 mt-1">திருமதி அம்மா காணிக்கையை நிறைவேற்றுவார்கள்</p>
// // // //                           </div>
// // // //                        </div>
// // // //                     </div>

// // // //                     <div className="bg-gradient-to-r from-[#a7150b] to-[#8a0d08] p-5 rounded-xl text-center shadow-lg mt-4 text-white">
// // // //                       <p className="font-bold text-lg mb-1">பக்தியால் தூரத்தைக் கடப்போம்.</p>
// // // //                       <p className="text-sm text-white/90">அம்மாவின் அருள் உங்கள் வாழ்வில் நிறையட்டும்.</p>
// // // //                       <p className="text-xs mt-3 opacity-75">- மேல்மருவத்தூர் ஆதிபராசக்தி ஆன்மீக இயக்கம்</p>
// // // //                     </div>

// // // //                   </motion.div>
// // // //                 )}

// // // //                 {/* --- TRAIN TAB --- */}
// // // //                 {activeTab === 'train' && (
// // // //                   <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4 h-full flex flex-col">
// // // //                     <div className="sticky top-0 bg-white z-10 pb-2">
// // // //                       <div className="bg-gray-50 p-2 rounded-xl border border-gray-200 flex items-center">
// // // //                         <Search className="w-5 h-5 text-gray-400 ml-2" />
// // // //                         <input type="text" placeholder="Search (e.g. Madurai, 12631)..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full p-2 outline-none text-sm bg-transparent" />
// // // //                       </div>
// // // //                       <div className="text-xs text-center text-gray-400 mt-2">{filteredTrains.length} trains stopping at Melmaruvathur</div>
// // // //                     </div>
// // // //                     <div className="flex-grow space-y-3 pb-2">
// // // //                       {filteredTrains.length > 0 ? (
// // // //                         filteredTrains.map((train, idx) => (
// // // //                           <div key={idx} className="bg-white p-3 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all flex items-center justify-between group">
// // // //                             <div className="flex items-center gap-3 overflow-hidden">
// // // //                                <div className="bg-blue-50 text-blue-700 text-xs font-bold px-2 py-1.5 rounded shrink-0 font-mono">#{train.no}</div>
// // // //                                <div className="min-w-0">
// // // //                                  <h4 className="font-bold text-gray-800 text-sm truncate">{train.name}</h4>
// // // //                                  <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-1"><Calendar className="w-3 h-3" /> {train.days}</p>
// // // //                                </div>
// // // //                             </div>
// // // //                             <div className="text-right shrink-0 pl-2"><div className="flex items-center justify-end gap-1 text-[#a7150b] font-bold text-sm"><Clock className="w-3 h-3" /> {train.time}</div></div>
// // // //                           </div>
// // // //                         ))
// // // //                       ) : (
// // // //                         <div className="text-center py-10 opacity-50"><TrainFront className="w-12 h-12 mx-auto mb-2 text-gray-300" /><p className="text-sm font-medium text-gray-500">No trains match your search</p></div>
// // // //                       )}
// // // //                     </div>
// // // //                   </motion.div>
// // // //                 )}
// // // //               </div>

// // // //               {/* FOOTER */}
// // // //               <div className="flex-none p-4 border-t border-gray-100 bg-gray-50">
// // // //                   {activeTab === 'event' && (
// // // //                     <div className="space-y-3">
// // // //                       <Link href="/all-events" onClick={() => setIsOpen(false)} className="w-full py-3 bg-white border border-gray-200 text-gray-700 rounded-xl font-bold hover:bg-gray-100 transition-all flex items-center justify-center gap-2 text-sm">View All Events <ArrowRight className="w-4 h-4" /></Link>
// // // //                       <a href="/event-pdf.pdf" target="_blank" rel="noopener noreferrer" className="w-full py-3 bg-gradient-to-r from-[#a7150b] to-[#8a0d08] text-white rounded-xl font-bold shadow-md hover:scale-[1.01] transition-all flex items-center justify-center gap-2 text-sm">Download PDF <Download className="w-4 h-4" /></a>
// // // //                     </div>
// // // //                   )}
// // // //                   {activeTab === 'abhishekam' && (
// // // //                     <a href="https://masm.omsakthiamma.in/donate/" target="_blank" rel="noopener noreferrer" className="w-full py-3 bg-gradient-to-r from-amber-600 to-amber-700 text-white rounded-xl font-bold shadow-md hover:scale-[1.01] transition-all flex items-center justify-center gap-2 text-sm">
// // // //                       Proceed to Donation <ExternalLink className="w-4 h-4" />
// // // //                     </a>
// // // //                   )}
// // // //                   {activeTab === 'train' && (
// // // //                     <Link href="/train-schedule" onClick={() => setIsOpen(false)} className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-2 text-sm shadow-md">Open Full Schedule Page <ExternalLink className="w-4 h-4" /></Link>
// // // //                   )}
// // // //               </div>
// // // //             </div>
// // // //           </motion.div>
// // // //         </div>
// // // //       )}
// // // //     </AnimatePresence>
// // // //   );
// // // // }

// // 'use client';

// // import { useState, useEffect } from 'react';
// // import { motion, AnimatePresence } from 'framer-motion';
// // import { 
// //   X, 
// //   Calendar, 
// //   MapPin, 
// //   Download, 
// //   Sparkles, 
// //   ArrowRight, 
// //   TrainFront, 
// //   Search, 
// //   Clock, 
// //   ExternalLink
// // } from 'lucide-react';
// // import Image from 'next/image';
// // import Link from 'next/link';

// // // --- UPDATED TRAIN DATA (From Document Schedules) ---
// // const trainData = [
// //   // DOWN TRAINS (Southbound)
// //   { no: "16159", name: "MS-MAQ (Egmore - Mangalore)", time: "00:35", days: "DAILY" },
// //   { no: "17655", name: "COA-PDY (Kakinada - Puducherry)", time: "07:40", days: "SUN, TUE, FRI" },
// //   { no: "66051", name: "MS-PDY MEMU", time: "08:20", days: "DAILY" },
// //   { no: "17653", name: "KCG-PDY (Kacheguda - Puducherry)", time: "08:45", days: "MON, THU, SAT" },
// //   { no: "22675", name: "MS-TPJ CHOLAN", time: "09:20", days: "DAILY" },
// //   { no: "16111", name: "TPDY-PDY-MEMU", time: "09:55", days: "DAILY" },
// //   { no: "66045", name: "TBM-VM-MEMU", time: "11:10", days: "DAILY" },
// //   { no: "16127", name: "MS-GUV (Chennai - Guruvayur)", time: "12:00", days: "DAILY" },
// //   { no: "06191", name: "TBM-TPJ SPL", time: "16:25", days: "Expt. Mon, Thu" },
// //   { no: "12605", name: "MS-KKDI PALLAVAN", time: "17:00", days: "DAILY" },
// //   { no: "20605", name: "MS-TCN CHENDUR", time: "17:20", days: "DAILY" },
// //   { no: "12633", name: "MS-CAPE KANNIYAKUMARI", time: "18:40", days: "DAILY" },
// //   { no: "22661", name: "MS-RMM SETHU", time: "19:15", days: "DAILY" },
// //   { no: "66055", name: "TBM-VM-MEMU", time: "19:35", days: "DAILY" },
// //   { no: "16115", name: "MS-PDY (Chennai - Puducherry)", time: "19:48", days: "DAILY" },
// //   { no: "16351", name: "CSMT-NCJ (Mumbai - Nagercoil)", time: "20:00", days: "TUE, SAT" },
// //   { no: "12693", name: "MS-TN PEARLCITY", time: "20:45", days: "DAILY" },
// //   { no: "20635", name: "MS-QLN ANANTAPURI", time: "21:20", days: "DAILY" },
// //   { no: "12665", name: "HWH-CAPE (Howrah - Kanyakumari)", time: "21:30", days: "TUE" },
// //   { no: "20681", name: "TBM-SCT SILAMBU", time: "21:45", days: "WED, FRI, SAT" },
// //   { no: "16751", name: "MS-RMM (Chennai - Rameswaram)", time: "21:55", days: "DAILY" },
// //   { no: "12631", name: "MS-TEN NELLAI", time: "22:10", days: "DAILY" },
// //   { no: "12663", name: "HWH-TPJ (Howrah - Trichy)", time: "22:25", days: "MON, FRI" },
// //   { no: "16175", name: "MS-KIK (Chennai - Karaikal)", time: "22:25", days: "DAILY" },
  
// //   // UP TRAINS (Northbound)
// //   { no: "16160", name: "MAQ-MS (Mangalore - Egmore)", time: "01:40", days: "DAILY" },
// //   { no: "22154", name: "SA-MS (Salem - Egmore)", time: "01:50", days: "DAILY" },
// //   { no: "20636", name: "QLN-MS ANANTAPURI", time: "03:40", days: "DAILY" },
// //   { no: "12634", name: "CAPE-MS (Kanyakumari - Egmore)", time: "04:10", days: "DAILY" },
// //   { no: "12632", name: "TEN-MS NELLAI", time: "04:40", days: "DAILY" },
// //   { no: "22662", name: "RMM-MS SETHU", time: "04:50", days: "DAILY" },
// //   { no: "12694", name: "TN-MS PEARLCITY", time: "05:10", days: "DAILY" },
// //   { no: "16752", name: "RMM-MS (Rameswaram - Egmore)", time: "05:20", days: "DAILY" },
// //   { no: "66056", name: "VM-TBM MEMU", time: "06:20", days: "DAILY" },
// //   { no: "16116", name: "PDY-MS (Puducherry - Egmore)", time: "07:25", days: "DAILY" },
// //   { no: "20606", name: "TCN-MS (Tiruchendur - Egmore)", time: "08:25", days: "DAILY" },
// //   { no: "12606", name: "KKDI-MS PALLAVAN", time: "10:25", days: "DAILY" },
// //   { no: "06190", name: "TPJ-TBM (Trichy - Tambaram)", time: "11:00", days: "Expt. Mon, Thu" },
// //   { no: "17654", name: "PDY-KCG: KACHEGUDA", time: "14:35", days: "SUN, TUE, FRI" },
// //   { no: "66046", name: "VM-MSB MEMU", time: "14:40", days: "DAILY" },
// //   { no: "17656", name: "PDY-COA: CIRCAR", time: "15:10", days: "MON, THU, SAT" },
// //   { no: "16112", name: "PDY-TPTY (Puducherry - Tirupati)", time: "16:50", days: "DAILY" },
// //   { no: "12666", name: "CAPE-HWH (Kanyakumari - Howrah)", time: "17:10", days: "SAT" },
// //   { no: "12664", name: "TPJ-HWH (Trichy - Howrah)", time: "17:10", days: "TUE, FRI" },
// //   { no: "16352", name: "NCJ-CSMT (Nagercoil - Mumbai)", time: "17:15", days: "SUN, THU" },
// //   { no: "22676", name: "TPJ-MS-CHOLAN", time: "17:25", days: "DAILY" },
// //   { no: "66052", name: "PDY-MS MEMU", time: "17:50", days: "DAILY" },
// //   { no: "16128", name: "GUV-MS (Guruvayur - Egmore)", time: "18:30", days: "DAILY" },
// // ];

// // // --- MASTER EVENT LIST (Preserved) ---
// // const masterEventList = [
// //   {
// //     date: "31.01.2026",
// //     titleEnglish: "Thaipoosa Jyothi Peruvizha",
// //     titleTamil: "சித்தர் பீடத்தில் தைப்பூசஜோதி பெருவிழா",
// //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// //   },
// //   {
// //     date: "17.02.2026",
// //     titleEnglish: "Ammavasai Velvi",
// //     titleTamil: "அமாவாசை வேள்வி",
// //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg" 
// //   },
// //   {
// //     date: "03.03.2026",
// //     titleEnglish: "Amma's 86th Birthday",
// //     titleTamil: "86வது அவதார திருநாள்",
// //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// //   },
// //   {
// //     date: "18.03.2026",
// //     titleEnglish: "Ammavasai Velvi",
// //     titleTamil: "அமாவாசை வேள்வி",
// //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// //   },
// //   {
// //     date: "19.03.2026",
// //     titleEnglish: "Telugu New Year",
// //     titleTamil: "தெலுங்கு வருடப்பிறப்பு",
// //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// //   },
// //   {
// //     date: "01.04.2026",
// //     titleEnglish: "Pournami Pooja",
// //     titleTamil: "பௌர்ணமி பூஜை",
// //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// //   },
// //   {
// //     date: "14.04.2026",
// //     titleEnglish: "Tamil New Year",
// //     titleTamil: "தமிழ் வருடப்பிறப்பு",
// //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// //   },
// //   {
// //     date: "17.04.2026",
// //     titleEnglish: "Ammavasai Velvi",
// //     titleTamil: "அமாவாசை வேள்வி",
// //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// //   },
// //   // MAY
// //   {
// //     date: "01.05.2026",
// //     titleEnglish: "Chitra Pournami Velvi",
// //     titleTamil: "சித்திரை பௌர்ணமி வேள்வி",
// //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// //   },
// //   {
// //     date: "16.05.2026",
// //     titleEnglish: "Ammavasai Velvi",
// //     titleTamil: "அமாவாசை வேள்வி",
// //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// //   },
// //   {
// //     date: "31.05.2026",
// //     titleEnglish: "Pournami Pooja",
// //     titleTamil: "பௌர்ணமி பூஜை",
// //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// //   },

// //   // JUNE
// //   {
// //     date: "14.06.2026",
// //     titleEnglish: "Ammavasai Velvi",
// //     titleTamil: "அமாவாசை வேள்வி",
// //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// //   },
// //   {
// //     date: "29.06.2026",
// //     titleEnglish: "Pournami Pooja",
// //     titleTamil: "பௌர்ணமி பூஜை",
// //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// //   },

// //   // JULY
// //   {
// //     date: "14.07.2026",
// //     titleEnglish: "Ammavasai Velvi",
// //     titleTamil: "அமாவாசை வேள்வி",
// //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// //   },
// //   {
// //     date: "29.07.2026",
// //     titleEnglish: "Pournami Pooja",
// //     titleTamil: "பௌர்ணமி பூஜை",
// //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// //   },

// //   // AUGUST
// //   {
// //     date: "12.08.2026",
// //     titleEnglish: "Ammavasai Velvi",
// //     titleTamil: "அமாவாசை வேள்வி",
// //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// //   },
// //   {
// //     date: "14.08.2026",
// //     titleEnglish: "55th Aadipooram Festival",
// //     titleTamil: "55வது ஆடிப்பூர பெருவிழா",
// //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// //   },
// //   {
// //     date: "15.08.2026",
// //     titleEnglish: "Independence Day",
// //     titleTamil: "சுதந்திரதினம்",
// //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// //     image: "https://res.cloudinary.com/dvd7o5nph/image/upload/v1785484011/WhatsApp_Image_2026-07-31_at_1.11.09_PM_qzferu.jpg"
// //   },
// //   {
// //     date: "26.08.2026",
// //     titleEnglish: "Milad un Nabi",
// //     titleTamil: "மீலாடி நபி",
// //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// //     image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
// //   },
// //   {
// //     date: "27.08.2026",
// //     titleEnglish: "Pournami Pooja",
// //     titleTamil: "பௌர்ணமி பூஜை",
// //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// //     image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
// //   },

// //   // SEPTEMBER
// //   {
// //     date: "04.09.2026",
// //     titleEnglish: "Amma's Wedding Anniversary",
// //     titleTamil: "திருமண நாள்",
// //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// //     image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
// //   },
// //   {
// //     date: "10.09.2026",
// //     titleEnglish: "Ammavasai Velvi",
// //     titleTamil: "அமாவாசை வேள்வி",
// //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// //     image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
// //   },
// //   {
// //     date: "14.09.2026",
// //     titleEnglish: "Vinayagar Chathurthi",
// //     titleTamil: "விநாயகர் சதுர்த்தி",
// //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// //     image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
// //   },
// //   {
// //     date: "26.09.2026",
// //     titleEnglish: "Pournami Pooja",
// //     titleTamil: "பௌர்ணமி பூஜை",
// //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// //     image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
// //   },

// //   // OCTOBER
// //   {
// //     date: "02.10.2026",
// //     titleEnglish: "Gandhi Jayanthi",
// //     titleTamil: "காந்தி ஜெயந்தி",
// //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// //     image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
// //   },
// //   {
// //     date: "10.10.2026",
// //     titleEnglish: "Ammavasai Velvi",
// //     titleTamil: "அமாவாசை வேள்வி",
// //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// //     image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
// //   },
// //   {
// //     date: "11.10.2026",
// //     titleEnglish: "Navarathri Starts",
// //     titleTamil: "நவராத்திரி ஆரம்பம்",
// //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// //     image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
// //   },
// //   {
// //     date: "19.10.2026",
// //     titleEnglish: "Mukthi Day / Saraswathi Pooja",
// //     titleTamil: "முக்தி அடைந்தநாள்",
// //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// //     image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
// //   },
// //   {
// //     date: "25.10.2026",
// //     titleEnglish: "Pournami Pooja",
// //     titleTamil: "பௌர்ணமி பூஜை",
// //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// //     image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
// //   },

// //   // NOVEMBER
// //   {
// //     date: "08.11.2026",
// //     titleEnglish: "Deepavali / Ammavasai",
// //     titleTamil: "தீபாவளி",
// //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// //     image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
// //   },
// //   {
// //     date: "24.11.2026",
// //     titleEnglish: "Pournami Pooja",
// //     titleTamil: "பௌர்ணமி பூஜை",
// //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// //     image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
// //   },

// //   // DECEMBER
// //   {
// //     date: "23.12.2026",
// //     titleEnglish: "Pournami Pooja",
// //     titleTamil: "பௌர்ணமி பூஜை",
// //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// //     image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
// //   },
// //   {
// //     date: "25.12.2026",
// //     titleEnglish: "Christmas",
// //     titleTamil: "கிறிஸ்துமஸ்",
// //     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
// //     image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
// //   }
// // ];

// // const parseDate = (dateStr: string) => {
// //   const [day, month, year] = dateStr.split('.').map(Number);
// //   return new Date(year, month - 1, day);
// // };

// // export default function EventPopup() {
// //   const [isOpen, setIsOpen] = useState(false);
// //   const [activeTab, setActiveTab] = useState<'event' | 'train'>('event');
// //   const [searchTerm, setSearchTerm] = useState("");
// //   const [daysToGo, setDaysToGo] = useState(0);
// //   const [mainEvent, setMainEvent] = useState(masterEventList[0]);

// //   const filteredTrains = trainData.filter(t => 
// //     t.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
// //     t.no.includes(searchTerm) || 
// //     t.days.toLowerCase().includes(searchTerm.toLowerCase())
// //   );

// //   const upcomingEventsList = [
// //     { date: "17.02.2026", title: "Ammavasai Velvi", tamil: "அமாவாசை வேள்வி" },
// //     { date: "03.03.2026", title: "Amma's 86th Birthday", tamil: "86வது அவதார திருநாள்" },
// //     { date: "18.03.2026", title: "Ammavasai Velvi", tamil: "அமாவாசை வேள்வி" },
// //     { date: "19.03.2026", title: "Telugu New Year", tamil: "தெலுங்கு வருடப்பிறப்பு" },
// //   ];

// //   useEffect(() => {
// //     const today = new Date();
// //     today.setHours(0, 0, 0, 0);

// //     const upcomingEvent = masterEventList.find(event => {
// //       const eventDate = parseDate(event.date);
// //       return eventDate >= today;
// //     });

// //     const targetEvent = upcomingEvent || masterEventList[masterEventList.length - 1];
// //     setMainEvent(targetEvent);

// //     const targetDateObj = parseDate(targetEvent.date);
// //     const diffTime = targetDateObj.getTime() - today.getTime();
// //     const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
// //     setDaysToGo(diffDays);

// //     const timer = setTimeout(() => {
// //       setIsOpen(true);
// //     }, 2000);

// //     return () => clearTimeout(timer);
// //   }, []);

// //   if (!isOpen) return null;

// //   return (
// //     <AnimatePresence>
// //       {isOpen && (
// //         <div className="fixed inset-0 z-[9999] flex items-center justify-center px-4 py-4 md:py-8">
// //           <motion.div
// //             initial={{ opacity: 0 }}
// //             animate={{ opacity: 1 }}
// //             exit={{ opacity: 0 }}
// //             onClick={() => setIsOpen(false)}
// //             className="fixed inset-0 bg-black/80 backdrop-blur-md"
// //           />

// //           <motion.div
// //             initial={{ opacity: 0, scale: 0.95, y: 20 }}
// //             animate={{ opacity: 1, scale: 1, y: 0 }}
// //             exit={{ opacity: 0, scale: 0.95, y: 20 }}
// //             transition={{ type: "spring", bounce: 0.3 }}
// //             className="relative w-full max-w-5xl h-[85vh] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row"
// //           >
// //             <button
// //               onClick={() => setIsOpen(false)}
// //               className="absolute top-4 right-4 z-20 p-2 bg-white/90 hover:bg-white rounded-full shadow-sm transition-all hover:rotate-90 text-gray-600 border border-gray-100"
// //             >
// //               <X className="w-5 h-5" />
// //             </button>

// //             {/* LEFT SIDE: IMAGE */}
// //             <div className="relative hidden md:block w-2/5 h-full bg-red-900">
// //               <Image
// //                 src={mainEvent.image}
// //                 alt="Event Banner"
// //                 fill
// //                 className="object-fill opacity-90"
// //               />
// //               <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
// //               <div className="absolute bottom-0 left-0 w-full p-8 text-white">
// //                 <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 bg-[#ffc107] text-[#a7150b] rounded-full text-xs font-bold uppercase tracking-wider">
// //                   <Sparkles className="w-3 h-3" /> Upcoming Festival
// //                 </div>
// //                 <h2 className="text-3xl font-bold leading-tight mb-2">{mainEvent.titleEnglish}</h2>
// //                 <p className="text-lg text-white/80 font-tamil mb-6">{mainEvent.titleTamil}</p>
// //                 <div className="flex gap-4">
// //                    <div className="bg-black/40 backdrop-blur-md p-3 rounded-xl border border-white/10 text-center min-w-[70px]">
// //                       <div className="text-2xl font-bold">{daysToGo}</div>
// //                       <div className="text-[10px] uppercase tracking-wider opacity-70">Days</div>
// //                    </div>
// //                    <div className="bg-black/40 backdrop-blur-md p-3 rounded-xl border border-white/10 flex-grow">
// //                       <div className="text-sm opacity-70 uppercase mb-1">Event Date</div>
// //                       <div className="text-xl font-bold text-[#ffc107]">{mainEvent.date}</div>
// //                    </div>
// //                 </div>
// //               </div>
// //             </div>

// //             {/* RIGHT SIDE: CONTENT */}
// //             <div className="w-full md:w-3/5 flex flex-col h-full bg-white">
// //               <div className="flex-none flex border-b border-gray-200">
// //                 <button onClick={() => setActiveTab('event')} className={`flex-1 py-3 md:py-5 text-xs md:text-sm font-bold uppercase tracking-wide transition-colors relative ${activeTab === 'event' ? 'text-[#a7150b] bg-red-50/30' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'}`}>
// //                   <span className="flex flex-col md:flex-row items-center justify-center gap-1 md:gap-2"><Calendar className="w-4 h-4" /> <span>Festival</span></span>
// //                   {activeTab === 'event' && <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 w-full h-1 bg-[#a7150b]" />}
// //                 </button>
// //                 <button onClick={() => setActiveTab('train')} className={`flex-1 py-3 md:py-5 text-xs md:text-sm font-bold uppercase tracking-wide transition-colors relative ${activeTab === 'train' ? 'text-blue-600 bg-blue-50/30' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'}`}>
// //                   <span className="flex flex-col md:flex-row items-center justify-center gap-1 md:gap-2"><TrainFront className="w-4 h-4" /> <span>Trains</span></span>
// //                   {activeTab === 'train' && <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 w-full h-1 bg-blue-600" />}
// //                 </button>
// //               </div>

// //               <div className="flex-grow overflow-y-auto p-6 bg-white relative">

// //                 {/* --- EVENT TAB --- */}
// //                 {activeTab === 'event' && (
// //                   <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
// //                      <div className="md:hidden relative h-48 rounded-xl overflow-hidden shadow-md">
// //                         <Image src={mainEvent.image} alt="Event" fill className="object-cover" />
// //                         <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4"><h2 className="text-white font-bold text-xl">{mainEvent.titleEnglish}</h2></div>
// //                      </div>
// //                      <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex gap-4 items-center">
// //                         <div className="p-3 bg-red-50 text-[#a7150b] rounded-full"><MapPin className="w-6 h-6" /></div>
// //                         <div><p className="text-xs font-bold text-gray-400 uppercase">Venue</p><p className="font-semibold text-gray-800 text-sm md:text-base">{mainEvent.location}</p></div>
// //                      </div>
// //                      <div className="space-y-2">
// //                         <h3 className="font-bold text-gray-800 text-lg">About the Festival</h3>
// //                         <p className="text-gray-600 leading-relaxed text-sm">Join us for the grand <strong>{mainEvent.titleEnglish}</strong>. Experience the divine light and seek Amma's blessings on this auspicious day. Thousands of devotees will gather to witness the holy occasion.</p>
// //                      </div>
// //                      <div className="pt-4 border-t border-gray-100">
// //                          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">Upcoming Events</h3>
// //                          <div className="space-y-3">
// //                            {upcomingEventsList.map((evt, idx) => (
// //                             <div key={idx} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 border border-gray-100">
// //                               <div className="w-12 text-center shrink-0">
// //                                 <div className="text-xs font-bold text-gray-400">{evt.date.split('.')[1]}</div>
// //                                 <div className="text-sm font-bold text-[#a7150b]">{evt.date.split('.')[0]}</div>
// //                               </div>
// //                               <div><div className="text-sm font-bold text-gray-800">{evt.title}</div><div className="text-xs text-gray-500 font-tamil">{evt.tamil}</div></div>
// //                             </div>
// //                           ))}
// //                         </div>
// //                      </div>
// //                   </motion.div>
// //                 )}

// //                 {/* --- TRAIN TAB --- */}
// //                 {activeTab === 'train' && (
// //                   <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4 h-full flex flex-col">
// //                     <div className="sticky top-0 bg-white z-10 pb-2">
// //                       <div className="bg-gray-50 p-2 rounded-xl border border-gray-200 flex items-center">
// //                         <Search className="w-5 h-5 text-gray-400 ml-2" />
// //                         <input type="text" placeholder="Search (e.g. Madurai, 12631)..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full p-2 outline-none text-sm bg-transparent" />
// //                       </div>
// //                       <div className="text-xs text-center text-gray-400 mt-2">{filteredTrains.length} trains stopping at Melmaruvathur</div>
// //                     </div>
// //                     <div className="flex-grow space-y-3 pb-2">
// //                       {filteredTrains.length > 0 ? (
// //                         filteredTrains.map((train, idx) => (
// //                           <div key={idx} className="bg-white p-3 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all flex items-center justify-between group">
// //                             <div className="flex items-center gap-3 overflow-hidden">
// //                                <div className="bg-blue-50 text-blue-700 text-xs font-bold px-2 py-1.5 rounded shrink-0 font-mono">#{train.no}</div>
// //                                <div className="min-w-0">
// //                                  <h4 className="font-bold text-gray-800 text-sm truncate">{train.name}</h4>
// //                                  <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-1"><Calendar className="w-3 h-3" /> {train.days}</p>
// //                                </div>
// //                             </div>
// //                             <div className="text-right shrink-0 pl-2"><div className="flex items-center justify-end gap-1 text-[#a7150b] font-bold text-sm"><Clock className="w-3 h-3" /> {train.time}</div></div>
// //                           </div>
// //                         ))
// //                       ) : (
// //                         <div className="text-center py-10 opacity-50"><TrainFront className="w-12 h-12 mx-auto mb-2 text-gray-300" /><p className="text-sm font-medium text-gray-500">No trains match your search</p></div>
// //                       )}
// //                     </div>
// //                   </motion.div>
// //                 )}
// //               </div>

// //               {/* FOOTER */}
// //               <div className="flex-none p-4 border-t border-gray-100 bg-gray-50">
// //                   {activeTab === 'event' && (
// //                     <div className="space-y-3">
// //                       <Link href="/all-events" onClick={() => setIsOpen(false)} className="w-full py-3 bg-white border border-gray-200 text-gray-700 rounded-xl font-bold hover:bg-gray-100 transition-all flex items-center justify-center gap-2 text-sm">View All Events <ArrowRight className="w-4 h-4" /></Link>
// //                       <a href="/event-pdf.pdf" target="_blank" rel="noopener noreferrer" className="w-full py-3 bg-gradient-to-r from-[#a7150b] to-[#8a0d08] text-white rounded-xl font-bold shadow-md hover:scale-[1.01] transition-all flex items-center justify-center gap-2 text-sm">Download PDF <Download className="w-4 h-4" /></a>
// //                     </div>
// //                   )}
// //                   {activeTab === 'train' && (
// //                     <Link href="/train-schedule" onClick={() => setIsOpen(false)} className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-2 text-sm shadow-md">Open Full Schedule Page <ExternalLink className="w-4 h-4" /></Link>
// //                   )}
// //               </div>
// //             </div>
// //           </motion.div>
// //         </div>
// //       )}
// //     </AnimatePresence>
// //   );
// // }

// 'use client';

// import { useState, useEffect } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { 
//   X, 
//   Calendar, 
//   MapPin, 
//   Download, 
//   Sparkles, 
//   ArrowRight, 
//   TrainFront, 
//   Search, 
//   Clock, 
//   ExternalLink,
//   Flame,
//   FileText
// } from 'lucide-react';
// import Image from 'next/image';
// import Link from 'next/link';

// // --- TRAIN DATA ---
// const trainData = [
//   // DOWN TRAINS (Southbound)
//   { no: "16159", name: "MS-MAQ (Egmore - Mangalore)", time: "00:35", days: "DAILY" },
//   { no: "17655", name: "COA-PDY (Kakinada - Puducherry)", time: "07:40", days: "SUN, TUE, FRI" },
//   { no: "66051", name: "MS-PDY MEMU", time: "08:20", days: "DAILY" },
//   { no: "17653", name: "KCG-PDY (Kacheguda - Puducherry)", time: "08:45", days: "MON, THU, SAT" },
//   { no: "22675", name: "MS-TPJ CHOLAN", time: "09:20", days: "DAILY" },
//   { no: "16111", name: "TPDY-PDY-MEMU", time: "09:55", days: "DAILY" },
//   { no: "66045", name: "TBM-VM-MEMU", time: "11:10", days: "DAILY" },
//   { no: "16127", name: "MS-GUV (Chennai - Guruvayur)", time: "12:00", days: "DAILY" },
//   { no: "06191", name: "TBM-TPJ SPL", time: "16:25", days: "Expt. Mon, Thu" },
//   { no: "12605", name: "MS-KKDI PALLAVAN", time: "17:00", days: "DAILY" },
//   { no: "20605", name: "MS-TCN CHENDUR", time: "17:20", days: "DAILY" },
//   { no: "12633", name: "MS-CAPE KANNIYAKUMARI", time: "18:40", days: "DAILY" },
//   { no: "22661", name: "MS-RMM SETHU", time: "19:15", days: "DAILY" },
//   { no: "66055", name: "TBM-VM-MEMU", time: "19:35", days: "DAILY" },
//   { no: "16115", name: "MS-PDY (Chennai - Puducherry)", time: "19:48", days: "DAILY" },
//   { no: "16351", name: "CSMT-NCJ (Mumbai - Nagercoil)", time: "20:00", days: "TUE, SAT" },
//   { no: "12693", name: "MS-TN PEARLCITY", time: "20:45", days: "DAILY" },
//   { no: "20635", name: "MS-QLN ANANTAPURI", time: "21:20", days: "DAILY" },
//   { no: "12665", name: "HWH-CAPE (Howrah - Kanyakumari)", time: "21:30", days: "TUE" },
//   { no: "20681", name: "TBM-SCT SILAMBU", time: "21:45", days: "WED, FRI, SAT" },
//   { no: "16751", name: "MS-RMM (Chennai - Rameswaram)", time: "21:55", days: "DAILY" },
//   { no: "12631", name: "MS-TEN NELLAI", time: "22:10", days: "DAILY" },
//   { no: "12663", name: "HWH-TPJ (Howrah - Trichy)", time: "22:25", days: "MON, FRI" },
//   { no: "16175", name: "MS-KIK (Chennai - Karaikal)", time: "22:25", days: "DAILY" },
  
//   // UP TRAINS (Northbound)
//   { no: "16160", name: "MAQ-MS (Mangalore - Egmore)", time: "01:40", days: "DAILY" },
//   { no: "22154", name: "SA-MS (Salem - Egmore)", time: "01:50", days: "DAILY" },
//   { no: "20636", name: "QLN-MS ANANTAPURI", time: "03:40", days: "DAILY" },
//   { no: "12634", name: "CAPE-MS (Kanyakumari - Egmore)", time: "04:10", days: "DAILY" },
//   { no: "12632", name: "TEN-MS NELLAI", time: "04:40", days: "DAILY" },
//   { no: "22662", name: "RMM-MS SETHU", time: "04:50", days: "DAILY" },
//   { no: "12694", name: "TN-MS PEARLCITY", time: "05:10", days: "DAILY" },
//   { no: "16752", name: "RMM-MS (Rameswaram - Egmore)", time: "05:20", days: "DAILY" },
//   { no: "66056", name: "VM-TBM MEMU", time: "06:20", days: "DAILY" },
//   { no: "16116", name: "PDY-MS (Puducherry - Egmore)", time: "07:25", days: "DAILY" },
//   { no: "20606", name: "TCN-MS (Tiruchendur - Egmore)", time: "08:25", days: "DAILY" },
//   { no: "12606", name: "KKDI-MS PALLAVAN", time: "10:25", days: "DAILY" },
//   { no: "06190", name: "TPJ-TBM (Trichy - Tambaram)", time: "11:00", days: "Expt. Mon, Thu" },
//   { no: "17654", name: "PDY-KCG: KACHEGUDA", time: "14:35", days: "SUN, TUE, FRI" },
//   { no: "66046", name: "VM-MSB MEMU", time: "14:40", days: "DAILY" },
//   { no: "17656", name: "PDY-COA: CIRCAR", time: "15:10", days: "MON, THU, SAT" },
//   { no: "16112", name: "PDY-TPTY (Puducherry - Tirupati)", time: "16:50", days: "DAILY" },
//   { no: "12666", name: "CAPE-HWH (Kanyakumari - Howrah)", time: "17:10", days: "SAT" },
//   { no: "12664", name: "TPJ-HWH (Trichy - Howrah)", time: "17:10", days: "TUE, FRI" },
//   { no: "16352", name: "NCJ-CSMT (Nagercoil - Mumbai)", time: "17:15", days: "SUN, THU" },
//   { no: "22676", name: "TPJ-MS-CHOLAN", time: "17:25", days: "DAILY" },
//   { no: "66052", name: "PDY-MS MEMU", time: "17:50", days: "DAILY" },
//   { no: "16128", name: "GUV-MS (Guruvayur - Egmore)", time: "18:30", days: "DAILY" },
// ];

// // --- MASTER EVENT LIST ---
// const masterEventList = [
//   {
//     date: "31.01.2026",
//     titleEnglish: "Thaipoosa Jyothi Peruvizha",
//     titleTamil: "சித்தர் பீடத்தில் தைப்பூசஜோதி பெருவிழா",
//     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
//     image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
//   },
//   {
//     date: "17.02.2026",
//     titleEnglish: "Ammavasai Velvi",
//     titleTamil: "அமாவாசை வேள்வி",
//     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
//     image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg" 
//   },
//   {
//     date: "03.03.2026",
//     titleEnglish: "Amma's 86th Birthday",
//     titleTamil: "86வது அவதார திருநாள்",
//     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
//     image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
//   },
//   {
//     date: "18.03.2026",
//     titleEnglish: "Ammavasai Velvi",
//     titleTamil: "அமாவாசை வேள்வி",
//     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
//     image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
//   },
//   {
//     date: "19.03.2026",
//     titleEnglish: "Telugu New Year",
//     titleTamil: "தெலுங்கு வருடப்பிறப்பு",
//     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
//     image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
//   },
//   {
//     date: "01.04.2026",
//     titleEnglish: "Pournami Pooja",
//     titleTamil: "பௌர்ணமி பூஜை",
//     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
//     image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
//   },
//   {
//     date: "14.04.2026",
//     titleEnglish: "Tamil New Year",
//     titleTamil: "தமிழ் வருடப்பிறப்பு",
//     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
//     image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
//   },
//   {
//     date: "17.04.2026",
//     titleEnglish: "Ammavasai Velvi",
//     titleTamil: "அமாவாசை வேள்வி",
//     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
//     image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
//   },
//   {
//     date: "30.04.2026",
//     titleEnglish: "Chitra Pournami Velvi",
//     titleTamil: "சித்திரை பௌர்ணமி வேள்வி",
//     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
//     image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
//   },
//   {
//     date: "01.05.2026",
//     titleEnglish: "Labour Day",
//     titleTamil: "தொழிலாளர் தினம்",
//     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
//     image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
//   },
//   {
//     date: "16.05.2026",
//     titleEnglish: "Ammavasai Velvi",
//     titleTamil: "அமாவாசை வேள்வி",
//     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
//     image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
//   },
//   {
//     date: "31.05.2026",
//     titleEnglish: "Pournami Pooja",
//     titleTamil: "பௌர்ணமி பூஜை",
//     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
//     image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
//   },
//   {
//     date: "14.06.2026",
//     titleEnglish: "Ammavasai Velvi",
//     titleTamil: "அமாவாசை வேள்வி",
//     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
//     image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
//   },
//   {
//     date: "29.06.2026",
//     titleEnglish: "Pournami Pooja",
//     titleTamil: "பௌர்ணமி பூஜை",
//     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
//     image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
//   },
//   {
//     date: "14.07.2026",
//     titleEnglish: "Ammavasai Velvi",
//     titleTamil: "அமாவாசை வேள்வி",
//     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
//     image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
//   },
//   {
//     date: "29.07.2026",
//     titleEnglish: "Pournami Pooja",
//     titleTamil: "பௌர்ணமி பூஜை",
//     location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
//     image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
//   }
// ];

// const parseDate = (dateStr: string) => {
//   const [day, month, year] = dateStr.split('.').map(Number);
//   return new Date(year, month - 1, day);
// };

// export default function EventPopup() {
//   const [isOpen, setIsOpen] = useState(false);
//   // Default active tab is now 'latcharchanai'
//   const [activeTab, setActiveTab] = useState<'latcharchanai' | 'event' | 'train'>('latcharchanai');
//   const [searchTerm, setSearchTerm] = useState("");
//   const [daysToGo, setDaysToGo] = useState(0);
//   const [mainEvent, setMainEvent] = useState(masterEventList[0]);

//   const filteredTrains = trainData.filter(t => 
//     t.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
//     t.no.includes(searchTerm) || 
//     t.days.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   const upcomingEventsList = [
//     { date: "17.02.2026", title: "Ammavasai Velvi", tamil: "அமாவாசை வேள்வி" },
//     { date: "03.03.2026", title: "Amma's 86th Birthday", tamil: "86வது அவதார திருநாள்" },
//     { date: "18.03.2026", title: "Ammavasai Velvi", tamil: "அமாவாசை வேள்வி" },
//     { date: "19.03.2026", title: "Telugu New Year", tamil: "தெலுங்கு வருடப்பிறப்பு" },
//   ];

//   useEffect(() => {
//     const today = new Date();
//     today.setHours(0, 0, 0, 0);

//     const upcomingEvent = masterEventList.find(event => {
//       const eventDate = parseDate(event.date);
//       return eventDate >= today;
//     });

//     const targetEvent = upcomingEvent || masterEventList[masterEventList.length - 1];
//     setMainEvent(targetEvent);

//     const targetDateObj = parseDate(targetEvent.date);
//     const diffTime = targetDateObj.getTime() - today.getTime();
//     const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
//     setDaysToGo(diffDays);

//     const timer = setTimeout(() => {
//       setIsOpen(true);
//     }, 2000);

//     return () => clearTimeout(timer);
//   }, []);

//   if (!isOpen) return null;

//   return (
//     <AnimatePresence>
//       {isOpen && (
//         <div className="fixed inset-0 z-[9999] flex items-center justify-center px-4 py-4 md:py-8">
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             onClick={() => setIsOpen(false)}
//             className="fixed inset-0 bg-black/80 backdrop-blur-md"
//           />

//           <motion.div
//             initial={{ opacity: 0, scale: 0.95, y: 20 }}
//             animate={{ opacity: 1, scale: 1, y: 0 }}
//             exit={{ opacity: 0, scale: 0.95, y: 20 }}
//             transition={{ type: "spring", bounce: 0.3 }}
//             className="relative w-full max-w-5xl h-[85vh] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row"
//           >
//             <button
//               onClick={() => setIsOpen(false)}
//               className="absolute top-4 right-4 z-20 p-2 bg-white/90 hover:bg-white rounded-full shadow-sm transition-all hover:rotate-90 text-gray-600 border border-gray-100"
//             >
//               <X className="w-5 h-5" />
//             </button>

//             {/* LEFT SIDE: IMAGE */}
//             <div className="relative hidden md:block w-2/5 h-full bg-red-900">
//               <Image
//                 src={mainEvent.image}
//                 alt="Event Banner"
//                 fill
//                 className="object-cover opacity-90"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
//               <div className="absolute bottom-0 left-0 w-full p-8 text-white">
//                 <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 bg-[#ffc107] text-[#a7150b] rounded-full text-xs font-bold uppercase tracking-wider">
//                   <Sparkles className="w-3 h-3" /> Upcoming Festival
//                 </div>
//                 <h2 className="text-3xl font-bold leading-tight mb-2">{mainEvent.titleEnglish}</h2>
//                 <p className="text-lg text-white/80 font-tamil mb-6">{mainEvent.titleTamil}</p>
//                 <div className="flex gap-4">
//                    <div className="bg-black/40 backdrop-blur-md p-3 rounded-xl border border-white/10 text-center min-w-[70px]">
//                       <div className="text-2xl font-bold">{daysToGo}</div>
//                       <div className="text-[10px] uppercase tracking-wider opacity-70">Days</div>
//                    </div>
//                    <div className="bg-black/40 backdrop-blur-md p-3 rounded-xl border border-white/10 flex-grow">
//                       <div className="text-sm opacity-70 uppercase mb-1">Event Date</div>
//                       <div className="text-xl font-bold text-[#ffc107]">{mainEvent.date}</div>
//                    </div>
//                 </div>
//               </div>
//             </div>

//             {/* RIGHT SIDE: CONTENT */}
//             <div className="w-full md:w-3/5 flex flex-col h-full bg-white">
//               <div className="flex-none flex border-b border-gray-200 overflow-x-auto">
//                 <button onClick={() => setActiveTab('latcharchanai')} className={`flex-1 py-5 px-3 text-xs md:text-sm font-bold uppercase tracking-wide transition-colors relative whitespace-nowrap ${activeTab === 'latcharchanai' ? 'text-red-700 bg-red-50/30' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'}`}>
//                   <span className="flex items-center justify-center gap-1.5"><Flame className="w-4 h-4" /> Latcharchanai</span>
//                   {activeTab === 'latcharchanai' && <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 w-full h-1 bg-red-700" />}
//                 </button>
//                 <button onClick={() => setActiveTab('event')} className={`flex-1 py-5 px-3 text-xs md:text-sm font-bold uppercase tracking-wide transition-colors relative whitespace-nowrap ${activeTab === 'event' ? 'text-[#a7150b] bg-red-50/30' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'}`}>
//                   <span className="flex items-center justify-center gap-1.5"><Calendar className="w-4 h-4" /> Festival</span>
//                   {activeTab === 'event' && <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 w-full h-1 bg-[#a7150b]" />}
//                 </button>
//                 <button onClick={() => setActiveTab('train')} className={`flex-1 py-5 px-3 text-xs md:text-sm font-bold uppercase tracking-wide transition-colors relative whitespace-nowrap ${activeTab === 'train' ? 'text-blue-600 bg-blue-50/30' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'}`}>
//                   <span className="flex items-center justify-center gap-1.5"><TrainFront className="w-4 h-4" /> Trains</span>
//                   {activeTab === 'train' && <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 w-full h-1 bg-blue-600" />}
//                 </button>
//               </div>

//               <div className="flex-grow overflow-y-auto p-6 bg-white relative">
                
//                 {/* --- LATCHARCHANAI TAB (ACTIVE BY DEFAULT) --- */}
//                 {activeTab === 'latcharchanai' && (
//                   <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
//                     <div className="text-center pt-2">
//                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-100 border border-red-200 text-[#a7150b] text-xs font-bold uppercase tracking-wider mb-4">
//                          <Sparkles className="w-3 h-3" /> நவராத்திரி சிறப்பு
//                        </div>
//                        <h2 className="text-2xl md:text-3xl font-extrabold text-[#1a1a1a] mb-2 font-tamil">
//                          மேல்மருவத்தூரில் நவராத்திரியில் நடைபெறும் லட்சார்ச்சனை
//                        </h2>
//                        <p className="text-sm text-gray-600 mb-6">உங்கள் பெயரில் ஆன்லைன் மூலமாக எளிதாக லட்சார்ச்சனை பதிவு செய்யுங்கள்.</p>
//                     </div>

//                     <div className="space-y-3">
//                        <div className="flex items-start gap-3 p-4 rounded-xl bg-red-50/50 border border-red-100">
//                           <span className="flex items-center justify-center w-7 h-7 bg-[#a7150b] text-white rounded-full font-bold text-xs shrink-0 mt-0.5">1</span>
//                           <p className="text-sm md:text-base font-semibold text-gray-800 font-tamil">உங்கள் குலதெய்வத்தின் பேரிலும் லட்சார்ச்சனை செய்யலாம்!</p>
//                        </div>

//                        <div className="flex items-start gap-3 p-4 rounded-xl bg-red-50/50 border border-red-100">
//                           <span className="flex items-center justify-center w-7 h-7 bg-[#a7150b] text-white rounded-full font-bold text-xs shrink-0 mt-0.5">2</span>
//                           <p className="text-sm md:text-base font-semibold text-gray-800 font-tamil">உங்கள் முன்னோர்களின் பெயர்களிலும் லட்சார்ச்சனை செய்யலாம்!</p>
//                        </div>

//                        <div className="flex items-start gap-3 p-4 rounded-xl bg-red-50/50 border border-red-100">
//                           <span className="flex items-center justify-center w-7 h-7 bg-[#a7150b] text-white rounded-full font-bold text-xs shrink-0 mt-0.5">3</span>
//                           <div>
//                             <p className="text-sm md:text-base font-semibold text-gray-800 font-tamil">உங்கள் சொத்துக்களின் பெயரிலும் லட்சார்ச்சனை செய்யலாம்!</p>
//                             <span className="text-xs text-gray-500 font-semibold">(பட்டா எண் குறிப்பிட்டு)</span>
//                           </div>
//                        </div>

//                        <div className="flex items-start gap-3 p-4 rounded-xl bg-red-50/50 border border-red-100">
//                           <span className="flex items-center justify-center w-7 h-7 bg-[#a7150b] text-white rounded-full font-bold text-xs shrink-0 mt-0.5">4</span>
//                           <div>
//                             <p className="text-sm md:text-base font-semibold text-gray-800 font-tamil">உங்களின் வாகனங்களின் பெயரிலும் லட்சார்ச்சனை செய்யலாம்!</p>
//                             <span className="text-xs text-gray-500 font-semibold">(பதிவு எண் குறிப்பிட்டு)</span>
//                           </div>
//                        </div>
//                     </div>
//                   </motion.div>
//                 )}

//                 {/* --- EVENT TAB --- */}
//                 {activeTab === 'event' && (
//                   <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
//                      <div className="md:hidden relative h-48 rounded-xl overflow-hidden shadow-md">
//                         <Image src={mainEvent.image} alt="Event" fill className="object-cover" />
//                         <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4"><h2 className="text-white font-bold text-xl">{mainEvent.titleEnglish}</h2></div>
//                      </div>
//                      <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex gap-4 items-center">
//                         <div className="p-3 bg-red-50 text-[#a7150b] rounded-full"><MapPin className="w-6 h-6" /></div>
//                         <div><p className="text-xs font-bold text-gray-400 uppercase">Venue</p><p className="font-semibold text-gray-800 text-sm md:text-base">{mainEvent.location}</p></div>
//                      </div>
//                      <div className="space-y-2">
//                         <h3 className="font-bold text-gray-800 text-lg">About the Festival</h3>
//                         <p className="text-gray-600 leading-relaxed text-sm">Join us for the grand <strong>{mainEvent.titleEnglish}</strong>. Experience the divine light and seek Amma's blessings on this auspicious day. Thousands of devotees will gather to witness the holy occasion.</p>
//                      </div>
//                      <div className="pt-4 border-t border-gray-100">
//                          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">Upcoming Events</h3>
//                          <div className="space-y-3">
//                            {upcomingEventsList.map((evt, idx) => (
//                             <div key={idx} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 border border-gray-100">
//                               <div className="w-12 text-center shrink-0">
//                                 <div className="text-xs font-bold text-gray-400">{evt.date.split('.')[1]}</div>
//                                 <div className="text-sm font-bold text-[#a7150b]">{evt.date.split('.')[0]}</div>
//                               </div>
//                               <div><div className="text-sm font-bold text-gray-800">{evt.title}</div><div className="text-xs text-gray-500 font-tamil">{evt.tamil}</div></div>
//                             </div>
//                           ))}
//                         </div>
//                      </div>
//                   </motion.div>
//                 )}

//                 {/* --- TRAIN TAB --- */}
//                 {activeTab === 'train' && (
//                   <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4 h-full flex flex-col">
//                     <div className="sticky top-0 bg-white z-10 pb-2">
//                       <div className="bg-gray-50 p-2 rounded-xl border border-gray-200 flex items-center">
//                         <Search className="w-5 h-5 text-gray-400 ml-2" />
//                         <input type="text" placeholder="Search (e.g. Madurai, 12631)..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full p-2 outline-none text-sm bg-transparent" />
//                       </div>
//                       <div className="text-xs text-center text-gray-400 mt-2">{filteredTrains.length} trains stopping at Melmaruvathur</div>
//                     </div>
//                     <div className="flex-grow space-y-3 pb-2">
//                       {filteredTrains.length > 0 ? (
//                         filteredTrains.map((train, idx) => (
//                           <div key={idx} className="bg-white p-3 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all flex items-center justify-between group">
//                             <div className="flex items-center gap-3 overflow-hidden">
//                                <div className="bg-blue-50 text-blue-700 text-xs font-bold px-2 py-1.5 rounded shrink-0 font-mono">#{train.no}</div>
//                                <div className="min-w-0">
//                                  <h4 className="font-bold text-gray-800 text-sm truncate">{train.name}</h4>
//                                  <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-1"><Calendar className="w-3 h-3" /> {train.days}</p>
//                                </div>
//                             </div>
//                             <div className="text-right shrink-0 pl-2"><div className="flex items-center justify-end gap-1 text-[#a7150b] font-bold text-sm"><Clock className="w-3 h-3" /> {train.time}</div></div>
//                           </div>
//                         ))
//                       ) : (
//                         <div className="text-center py-10 opacity-50"><TrainFront className="w-12 h-12 mx-auto mb-2 text-gray-300" /><p className="text-sm font-medium text-gray-500">No trains match your search</p></div>
//                       )}
//                     </div>
//                   </motion.div>
//                 )}

//               </div>

//               <div className="flex-none p-4 border-t border-gray-100 bg-gray-50">
//                   {activeTab === 'latcharchanai' && (
//                     <a href="https://masm.omsakthiamma.in/donate-laksh/" target="_blank" rel="noopener noreferrer" className="w-full py-3 bg-[#a7150b] text-white rounded-xl font-bold hover:bg-[#8a0d08] transition-all flex items-center justify-center gap-2 text-sm shadow-md">Donate Here <ExternalLink className="w-4 h-4" /></a>
//                   )}
//                   {activeTab === 'event' && (
//                     <div className="space-y-3">
//                       <Link href="/all-events" onClick={() => setIsOpen(false)} className="w-full py-3 bg-white border border-gray-200 text-gray-700 rounded-xl font-bold hover:bg-gray-100 transition-all flex items-center justify-center gap-2 text-sm">View All Events <ArrowRight className="w-4 h-4" /></Link>
//                       <a href="/event-pdf.pdf" target="_blank" rel="noopener noreferrer" className="w-full py-3 bg-gradient-to-r from-[#a7150b] to-[#8a0d08] text-white rounded-xl font-bold shadow-md hover:scale-[1.01] transition-all flex items-center justify-center gap-2 text-sm">Download PDF <Download className="w-4 h-4" /></a>
//                     </div>
//                   )}
//                   {activeTab === 'train' && (
//                     <Link href="/train-schedule" onClick={() => setIsOpen(false)} className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-2 text-sm shadow-md">Open Full Schedule Page <ExternalLink className="w-4 h-4" /></Link>
//                   )}
//               </div>
//             </div>
//           </motion.div>
//         </div>
//       )}
//     </AnimatePresence>
//   );
// }

'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  Calendar, 
  MapPin, 
  Download, 
  Sparkles, 
  ArrowRight, 
  TrainFront, 
  Search, 
  Clock, 
  ExternalLink
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

// --- TRAIN DATA ---
// const trainData = [
//   // DOWN TRAINS (Southbound)
//   { no: "16159", name: "MS-MAQ (Egmore - Mangalore)", time: "00:35", days: "DAILY" },
//   { no: "17655", name: "COA-PDY (Kakinada - Puducherry)", time: "07:40", days: "SUN, TUE, FRI" },
//   { no: "66051", name: "MS-PDY MEMU", time: "08:20", days: "DAILY" },
//   { no: "17653", name: "KCG-PDY (Kacheguda - Puducherry)", time: "08:45", days: "MON, THU, SAT" },
//   { no: "22675", name: "MS-TPJ CHOLAN", time: "09:20", days: "DAILY" },
//   { no: "16111", name: "TPDY-PDY-MEMU", time: "09:55", days: "DAILY" },
//   { no: "66045", name: "TBM-VM-MEMU", time: "11:10", days: "DAILY" },
//   { no: "16127", name: "MS-GUV (Chennai - Guruvayur)", time: "12:00", days: "DAILY" },
//   { no: "06191", name: "TBM-TPJ SPL", time: "16:25", days: "Expt. Mon, Thu" },
//   { no: "12605", name: "MS-KKDI PALLAVAN", time: "17:00", days: "DAILY" },
//   { no: "20605", name: "MS-TCN CHENDUR", time: "17:20", days: "DAILY" },
//   { no: "12633", name: "MS-CAPE KANNIYAKUMARI", time: "18:40", days: "DAILY" },
//   { no: "22661", name: "MS-RMM SETHU", time: "19:15", days: "DAILY" },
//   { no: "66055", name: "TBM-VM-MEMU", time: "19:35", days: "DAILY" },
//   { no: "16115", name: "MS-PDY (Chennai - Puducherry)", time: "19:48", days: "DAILY" },
//   { no: "16351", name: "CSMT-NCJ (Mumbai - Nagercoil)", time: "20:00", days: "TUE, SAT" },
//   { no: "12693", name: "MS-TN PEARLCITY", time: "20:45", days: "DAILY" },
//   { no: "20635", name: "MS-QLN ANANTAPURI", time: "21:20", days: "DAILY" },
//   { no: "12665", name: "HWH-CAPE (Howrah - Kanyakumari)", time: "21:30", days: "TUE" },
//   { no: "20681", name: "TBM-SCT SILAMBU", time: "21:45", days: "WED, FRI, SAT" },
//   { no: "16751", name: "MS-RMM (Chennai - Rameswaram)", time: "21:55", days: "DAILY" },
//   { no: "12631", name: "MS-TEN NELLAI", time: "22:10", days: "DAILY" },
//   { no: "12663", name: "HWH-TPJ (Howrah - Trichy)", time: "22:25", days: "MON, FRI" },
//   { no: "16175", name: "MS-KIK (Chennai - Karaikal)", time: "22:25", days: "DAILY" },
  
//   // UP TRAINS (Northbound)
//   { no: "16160", name: "MAQ-MS (Mangalore - Egmore)", time: "01:40", days: "DAILY" },
//   { no: "22154", name: "SA-MS (Salem - Egmore)", time: "01:50", days: "DAILY" },
//   { no: "20636", name: "QLN-MS ANANTAPURI", time: "03:40", days: "DAILY" },
//   { no: "12634", name: "CAPE-MS (Kanyakumari - Egmore)", time: "04:10", days: "DAILY" },
//   { no: "12632", name: "TEN-MS NELLAI", time: "04:40", days: "DAILY" },
//   { no: "22662", name: "RMM-MS SETHU", time: "04:50", days: "DAILY" },
//   { no: "12694", name: "TN-MS PEARLCITY", time: "05:10", days: "DAILY" },
//   { no: "16752", name: "RMM-MS (Rameswaram - Egmore)", time: "05:20", days: "DAILY" },
//   { no: "66056", name: "VM-TBM MEMU", time: "06:20", days: "DAILY" },
//   { no: "16116", name: "PDY-MS (Puducherry - Egmore)", time: "07:25", days: "DAILY" },
//   { no: "20606", name: "TCN-MS (Tiruchendur - Egmore)", time: "08:25", days: "DAILY" },
//   { no: "12606", name: "KKDI-MS PALLAVAN", time: "10:25", days: "DAILY" },
//   { no: "06190", name: "TPJ-TBM (Trichy - Tambaram)", time: "11:00", days: "Expt. Mon, Thu" },
//   { no: "17654", name: "PDY-KCG: KACHEGUDA", time: "14:35", days: "SUN, TUE, FRI" },
//   { no: "66046", name: "VM-MSB MEMU", time: "14:40", days: "DAILY" },
//   { no: "17656", name: "PDY-COA: CIRCAR", time: "15:10", days: "MON, THU, SAT" },
//   { no: "16112", name: "PDY-TPTY (Puducherry - Tirupati)", time: "16:50", days: "DAILY" },
//   { no: "12666", name: "CAPE-HWH (Kanyakumari - Howrah)", time: "17:10", days: "SAT" },
//   { no: "12664", name: "TPJ-HWH (Trichy - Howrah)", time: "17:10", days: "TUE, FRI" },
//   { no: "16352", name: "NCJ-CSMT (Nagercoil - Mumbai)", time: "17:15", days: "SUN, THU" },
//   { no: "22676", name: "TPJ-MS-CHOLAN", time: "17:25", days: "DAILY" },
//   { no: "66052", name: "PDY-MS MEMU", time: "17:50", days: "DAILY" },
//   { no: "16128", name: "GUV-MS (Guruvayur - Egmore)", time: "18:30", days: "DAILY" },
// ];

const trainData = [
  // ==========================================
  // REGULAR DOWN TRAINS (Southbound)
  // ==========================================
  { no: "16159", name: "MS-MAQ (Egmore - Mangalore)", time: "00:35", days: "DAILY" },
  { no: "17655", name: "COA-PDY (Kakinada - Puducherry)", time: "07:40", days: "SUN, TUE, FRI" },
  { no: "66051", name: "MS-PDY MEMU", time: "08:20", days: "DAILY" },
  { no: "17653", name: "KCG-PDY (Kacheguda - Puducherry)", time: "08:45", days: "MON, THU, SAT" },
  { no: "22675", name: "MS-TPJ CHOLAN", time: "09:20", days: "DAILY" },
  { no: "16111", name: "TPDY-PDY-MEMU", time: "09:55", days: "DAILY" },
  { no: "66045", name: "TBM-VM-MEMU", time: "11:10", days: "DAILY" },
  { no: "16127", name: "MS-GUV (Chennai - Guruvayur)", time: "12:00", days: "DAILY" },
  { no: "06191", name: "TBM-TPJ SPL", time: "16:25", days: "Expt. Mon, Thu" },
  { no: "12605", name: "MS-KKDI PALLAVAN", time: "17:00", days: "DAILY" },
  { no: "20605", name: "MS-TCN CHENDUR", time: "17:20", days: "DAILY" },
  { no: "12633", name: "MS-CAPE KANNIYAKUMARI", time: "18:40", days: "DAILY" },
  { no: "22661", name: "MS-RMM SETHU", time: "19:15", days: "DAILY" },
  { no: "66055", name: "TBM-VM-MEMU", time: "19:35", days: "DAILY" },
  { no: "16115", name: "MS-PDY (Chennai - Puducherry)", time: "19:48", days: "DAILY" },
  { no: "16351", name: "CSMT-NCJ (Mumbai - Nagercoil)", time: "20:00", days: "TUE, SAT" },
  { no: "12693", name: "MS-TN PEARLCITY", time: "20:45", days: "DAILY" },
  { no: "20635", name: "MS-QLN ANANTAPURI", time: "21:20", days: "DAILY" },
  { no: "12665", name: "HWH-CAPE (Howrah - Kanyakumari)", time: "21:30", days: "TUE" },
  { no: "20681", name: "TBM-SCT SILAMBU", time: "21:45", days: "WED, FRI, SAT" },
  { no: "16751", name: "MS-RMM (Chennai - Rameswaram)", time: "21:55", days: "DAILY" },
  { no: "12631", name: "MS-TEN NELLAI", time: "22:10", days: "DAILY" },
  { no: "12663", name: "HWH-TPJ (Howrah - Trichy)", time: "22:25", days: "MON, FRI" },
  { no: "16175", name: "MS-KIK (Chennai - Karaikal)", time: "22:25", days: "DAILY" },

  // ==========================================
  // TEMPORARY STOPPAGE AT MLMR - DOWN TRAINS
  // (Irumudi / Thaipoosam Festival: Dec 2026 - Jan 2027)
  // ==========================================
  {
    no: "12653",
    name: "MS-TPJ (Chennai Egmore - Tiruchchirappalli) [Temp Stop]",
    time: "00:53/00:55",
    days: "DAILY (04.12.26 - 31.12.26)",
    jcoDec2026: "04.12.2026 to 31.12.26",
    jcoJan2027: "01.01.2027 to 21.01.27 (Timings TBA)"
  },
  {
    no: "12635",
    name: "MS-MDU (Chennai Egmore - Madurai) [Temp Stop]",
    time: "14:33/14:35",
    days: "DAILY (04.12.26 - 31.12.26)",
    jcoDec2026: "04.12.2026 to 31.12.26",
    jcoJan2027: "01.01.2027 to 22.01.27 (Timings TBA)"
  },
  {
    no: "12637",
    name: "MS-MDU (Chennai Egmore - Madurai) [Temp Stop]",
    time: "22:58/23:00",
    days: "DAILY (04.12.26 - 31.12.26)",
    jcoDec2026: "04.12.2026 to 31.12.26",
    jcoJan2027: "01.01.2027 to 22.01.27 (Timings TBA)"
  },
  {
    no: "12661",
    name: "MS-SCT (Chennai Egmore - Sengottai) [Temp Stop]",
    time: "20:53/20:55",
    days: "DAILY (04.12.26 - 31.12.26)",
    jcoDec2026: "04.12.2026 to 31.12.26",
    jcoJan2027: "01.01.2027 to 22.01.27 (Timings TBA)"
  },
  {
    no: "16179",
    name: "MS-MQ (Chennai Egmore - Mannargudi) [Temp Stop]",
    time: "00:13/00:15",
    days: "DAILY (04.12.26 - 31.12.26)",
    jcoDec2026: "04.12.2026 to 31.12.26",
    jcoJan2027: "01.01.2027 to 22.01.27 (Timings TBA)"
  },
  {
    no: "16103",
    name: "TBM-RMM (Tambaram - Rameswaram) [Temp Stop]",
    time: "19:03/19:05",
    days: "DAILY (04.12.26 - 31.12.26)",
    jcoDec2026: "04.12.2026 to 31.12.26",
    jcoJan2027: "01.01.2027 to 22.01.27 (Timings TBA)"
  },
  {
    no: "20691",
    name: "TBM-NCJ (Tambaram - Nagercoil) [Temp Stop]",
    time: "23:33/23:35",
    days: "DAILY (04.12.26 - 31.12.26)",
    jcoDec2026: "04.12.2026 to 31.12.26",
    jcoJan2027: "01.01.2027 to 22.01.27 (Timings TBA)"
  },
  {
    no: "16101",
    name: "MS-QLN (Chennai Egmore - Kollam) [Temp Stop]",
    time: "18:08/18:10",
    days: "DAILY (04.12.26 - 31.12.26)",
    jcoDec2026: "04.12.2026 to 31.12.26",
    jcoJan2027: "01.01.2027 to 22.01.27 (Timings TBA)"
  },
  {
    no: "16865",
    name: "MS-TJ (Chennai Egmore - Thanjavur) [Temp Stop]",
    time: "23:48/23:50",
    days: "DAILY (04.12.26 - 31.12.26)",
    jcoDec2026: "04.12.2026 to 31.12.26",
    jcoJan2027: "01.01.2027 to 21.01.27 (Timings TBA)"
  },
  {
    no: "22153",
    name: "MS-SA (Chennai Egmore - Salem) [Temp Stop]",
    time: "01:13/01:15",
    days: "DAILY (04.12.26 - 31.12.26)",
    jcoDec2026: "04.12.2026 to 31.12.26",
    jcoJan2027: "01.01.2027 to 22.01.27 (Timings TBA)"
  },
  {
    no: "22536",
    name: "BNRS-RMM (Banaras - Rameswaram) [Temp Stop]",
    time: "09:48/09:50",
    days: "Specific Dates (JCO: Dec 6, 13, 20, 27)",
    jcoDec2026: "06.12.26, 13.12.26, 20.12.26, 27.12.26",
    jcoJan2027: "03.01.27, 10.01.27, 17.01.27 (Timings TBA)"
  },
  {
    no: "20849",
    name: "BBS-RMM (Bhubaneswar - Rameswaram) [Temp Stop]",
    time: "09:48/09:50",
    days: "Specific Dates (JCO: Dec 4, 11, 18, 25)",
    jcoDec2026: "04.12.26, 11.12.26, 18.12.26, 25.12.26",
    jcoJan2027: "01.01.27, 08.01.27, 15.01.27 (Timings TBA)"
  },
  {
    no: "11017",
    name: "LTT-KIK (Lokmanya Tilak - Karaikal) [Temp Stop]",
    time: "12:33/12:35",
    days: "Specific Dates (JCO: Dec 5, 12, 19, 26)",
    jcoDec2026: "05.12.26, 12.12.26, 19.12.26, 26.12.26",
    jcoJan2027: "02.01.27, 09.01.27, 16.01.27 (Timings TBA)"
  },
  {
    no: "22101",
    name: "LTT-MDU (Lokmanya Tilak - Madurai) [Temp Stop]",
    time: "11:18/11:20",
    days: "Specific Dates (JCO: Dec 9, 16, 23, 30)",
    jcoDec2026: "09.12.26, 16.12.26, 23.12.26, 30.12.26",
    jcoJan2027: "06.01.27, 13.01.27, 20.01.27 (Timings TBA)"
  },
  {
    no: "12667",
    name: "MS-NCJ (Chennai Egmore - Nagercoil) [Temp Stop]",
    time: "20:23/20:25",
    days: "Specific Dates (JCO: Dec 10, 17, 24, 31)",
    jcoDec2026: "10.12.26, 17.12.26, 24.12.26, 31.12.26",
    jcoJan2027: "07.01.27, 14.01.27, 21.01.27 (Timings TBA)"
  },
  {
    no: "20481",
    name: "JU-TPJ (Jodhpur - Tiruchchirappalli) [Temp Stop]",
    time: "11:03/11:05",
    days: "Specific Dates (JCO: Dec 2, 9, 16, 23, 30)",
    jcoDec2026: "02.12.2026, 09.12.26, 16.12.26, 23.12.26, 30.12.26",
    jcoJan2027: "06.01.27, 13.01.27, 20.01.27 (Timings TBA)"
  },
  {
    no: "22614",
    name: "AYC-RMM (Ayodhya Cantt - Rameswaram) [Temp Stop]",
    time: "15:03/15:05",
    days: "Specific Dates (JCO: Dec 2, 9, 16, 23, 30)",
    jcoDec2026: "02.12.2026, 09.12.26, 16.12.26, 23.12.26, 30.12.26",
    jcoJan2027: "06.01.27, 13.01.27, 20.01.27 (Timings TBA)"
  },
  {
    no: "20851",
    name: "BBS-PDY (Bhubaneswar - Puducherry) [Temp Stop]",
    time: "09:48/09:50",
    days: "Specific Dates (JCO: Dec 8, 15, 22, 29)",
    jcoDec2026: "08.12.26, 15.12.26, 22.12.26, 29.12.26",
    jcoJan2027: "05.01.27, 12.01.27, 19.01.27 (Timings TBA)"
  },
  {
    no: "20498",
    name: "FZR-RMM (Firozpur Cantt - Rameswaram) [Temp Stop]",
    time: "10:58/11:00",
    days: "Specific Dates (JCO: Dec 5, 12, 19, 26)",
    jcoDec2026: "05.12.26, 12.12.26, 19.12.26, 26.12.26",
    jcoJan2027: "02.01.27, 09.01.27, 16.01.27 (Timings TBA)"
  },
  {
    no: "22404",
    name: "NDLS-PDY (New Delhi - Puducherry) [Temp Stop]",
    time: "10:58/11:00",
    days: "Specific Dates (JCO: Dec 6, 13, 20, 27)",
    jcoDec2026: "06.12.26, 13.12.26, 20.12.26, 27.12.26",
    jcoJan2027: "03.01.27, 10.01.27, 17.01.27 (Timings TBA)"
  },
  {
    no: "22632",
    name: "BKN-MDU (Bikaner - Madurai) [Temp Stop]",
    time: "11:18/11:20",
    days: "Specific Dates (JCO: Dec 6, 13, 20, 27)",
    jcoDec2026: "06.12.26, 13.12.26, 20.12.26, 27.12.26",
    jcoJan2027: "03.01.27, 10.01.27, 17.01.27 (Timings TBA)"
  },
  {
    no: "16368",
    name: "BNRS-CAPE (Banaras - Kanniyakumari) [Temp Stop]",
    time: "07:18/07:20",
    days: "Specific Dates (JCO: Dec 6, 13, 20, 27)",
    jcoDec2026: "06.12.26, 13.12.26, 20.12.26, 27.12.26",
    jcoJan2027: "03.01.27, 10.01.27, 17.01.27 (Timings TBA)"
  },
  {
    no: "22673",
    name: "JU-MQ (Jodhpur - Mannargudi) [Temp Stop]",
    time: "11:03/11:05",
    days: "Specific Dates (JCO: Dec 3, 10, 17, 24, 31)",
    jcoDec2026: "03.12.26, 10.12.26, 17.12.26, 24.12.26, 31.12.26",
    jcoJan2027: "07.01.27, 14.01.27 (Timings TBA)"
  },
  {
    no: "12652",
    name: "NZM-MDU (Hazrat Nizamuddin - Madurai) [Temp Stop]",
    time: "17:28/17:30",
    days: "Specific Dates (JCO: Dec 8, 10, 15, 17, 22, 24, 29, 31)",
    jcoDec2026: "08.12.26, 10.12.26, 15.12.26, 17.12.26, 22.12.26, 24.12.26, 29.12.26, 31.12.26",
    jcoJan2027: "05.01.27, 07.01.27, 12.01.27, 14.01.27, 19.01.27, 21.01.27 (Timings TBA)"
  },
  {
    no: "12642",
    name: "NZM-CAPE (Hazrat Nizamuddin - Kanniyakumari) [Temp Stop]",
    time: "17:28/17:30",
    days: "Specific Dates (JCO: Dec 5, 7, 12, 14, 19, 21, 26, 28)",
    jcoDec2026: "05.12.26, 07.12.26, 12.12.26, 14.12.26, 19.12.26, 21.12.26, 26.12.26, 28.12.26",
    jcoJan2027: "02.01.27, 04.01.27, 09.01.27, 11.01.27, 16.01.27, 18.01.27 (Timings TBA)"
  },
  {
    no: "22623",
    name: "MS-MDU (Chennai Egmore - Madurai) [Temp Stop]",
    time: "23:23/23:25",
    days: "Specific Dates (JCO: Dec 4, 6, 11, 13, 18, 20, 25, 27)",
    jcoDec2026: "04.12.26, 06.12.26, 11.12.26, 13.12.26, 18.12.26, 20.12.26, 25.12.26, 27.12.26",
    jcoJan2027: "01.01.27, 03.01.27, 08.01.27, 10.01.27, 15.01.27, 17.01.27 (Timings TBA)"
  },
  {
    no: "22657",
    name: "TBM-NCJ (Tambaram - Nagercoil) [Temp Stop]",
    time: "20:23/20:25",
    days: "Specific Dates (JCO: Dec 6, 7, 9, 13, 14, 16, 20, 21, 23, 27, 28, 30)",
    jcoDec2026: "06.12.26, 07.12.26, 09.12.26, 13.12.26, 14.12.26, 16.12.26, 20.12.26, 21.12.26, 23.12.26, 27.12.26, 28.12.26, 30.12.26",
    jcoJan2027: "03.01.27, 04.01.27, 06.01.27, 10.01.27, 11.01.27, 13.01.27, 17.01.27, 18.01.27, 20.01.27 (Timings TBA)"
  },
  {
    no: "20683",
    name: "TBM-SCT (Tambaram - Sengottai) [Temp Stop]",
    time: "21:43/21:45",
    days: "Specific Dates (JCO: Dec 6, 8, 10, 13, 15, 17, 20, 22, 24, 27, 29, 31)",
    jcoDec2026: "06.12.26, 08.12.26, 10.12.26, 13.12.26, 15.12.26, 17.12.26, 20.12.26, 22.12.26, 24.12.26, 27.12.26, 29.12.26, 31.12.26",
    jcoJan2027: "03.01.27, 04.01.27, 06.01.27 (Timings TBA)"
  },

  // ==========================================
  // REGULAR UP TRAINS (Northbound)
  // ==========================================
  { no: "16160", name: "MAQ-MS (Mangalore - Egmore)", time: "01:40", days: "DAILY" },
  { no: "22154", name: "SA-MS (Salem - Egmore)", time: "01:50", days: "DAILY" },
  { no: "20636", name: "QLN-MS ANANTAPURI", time: "03:40", days: "DAILY" },
  { no: "12634", name: "CAPE-MS (Kanyakumari - Egmore)", time: "04:10", days: "DAILY" },
  { no: "12632", name: "TEN-MS NELLAI", time: "04:40", days: "DAILY" },
  { no: "22662", name: "RMM-MS SETHU", time: "04:50", days: "DAILY" },
  { no: "12694", name: "TN-MS PEARLCITY", time: "05:10", days: "DAILY" },
  { no: "16752", name: "RMM-MS (Rameswaram - Egmore)", time: "05:20", days: "DAILY" },
  { no: "66056", name: "VM-TBM MEMU", time: "06:20", days: "DAILY" },
  { no: "16116", name: "PDY-MS (Puducherry - Egmore)", time: "07:25", days: "DAILY" },
  { no: "20606", name: "TCN-MS (Tiruchendur - Egmore)", time: "08:25", days: "DAILY" },
  { no: "12606", name: "KKDI-MS PALLAVAN", time: "10:25", days: "DAILY" },
  { no: "06190", name: "TPJ-TBM (Trichy - Tambaram)", time: "11:00", days: "Expt. Mon, Thu" },
  { no: "17654", name: "PDY-KCG: KACHEGUDA", time: "14:35", days: "SUN, TUE, FRI" },
  { no: "66046", name: "VM-MSB MEMU", time: "14:40", days: "DAILY" },
  { no: "17656", name: "PDY-COA: CIRCAR", time: "15:10", days: "MON, THU, SAT" },
  { no: "16112", name: "PDY-TPTY (Puducherry - Tirupati)", time: "16:50", days: "DAILY" },
  { no: "12666", name: "CAPE-HWH (Kanyakumari - Howrah)", time: "17:10", days: "SAT" },
  { no: "12664", name: "TPJ-HWH (Trichy - Howrah)", time: "17:10", days: "TUE, FRI" },
  { no: "16352", name: "NCJ-CSMT (Nagercoil - Mumbai)", time: "17:15", days: "SUN, THU" },
  { no: "22676", name: "TPJ-MS-CHOLAN", time: "17:25", days: "DAILY" },
  { no: "66052", name: "PDY-MS MEMU", time: "17:50", days: "DAILY" },
  { no: "16128", name: "GUV-MS (Guruvayur - Egmore)", time: "18:30", days: "DAILY" },

  // ==========================================
  // TEMPORARY STOPPAGE AT MLMR - UP TRAINS
  // (Irumudi / Thaipoosam Festival: Dec 2026 - Jan/Feb 2027)
  // ==========================================
  {
    no: "12654",
    name: "TPJ-MS (Tiruchchirappalli - Chennai Egmore) [Temp Stop]",
    time: "02:13/02:15",
    days: "DAILY (03.12.26 - 31.12.26)",
    jcoDec2026: "03.12.2026 to 31.12.2026",
    jcoJan2027: "01.01.27 to 22.01.27 (Timings TBA)"
  },
  {
    no: "12636",
    name: "MDU-MS (Madurai - Chennai Egmore) [Temp Stop]",
    time: "12:18/12:20",
    days: "DAILY (04.12.26 - 31.12.26)",
    jcoDec2026: "04.12.2026 to 31.12.2026",
    jcoJan2027: "01.01.27 to 22.01.27 (Timings TBA)"
  },
  {
    no: "12638",
    name: "MDU-MS (Madurai - Chennai Egmore) [Temp Stop]",
    time: "03:13/03:15",
    days: "DAILY (03.12.26 - 31.12.26)",
    jcoDec2026: "03.12.2026 to 31.12.2026",
    jcoJan2027: "01.01.27 to 22.01.27 (Timings TBA)"
  },
  {
    no: "12662",
    name: "SCT-MS (Sengottai - Chennai Egmore) [Temp Stop]",
    time: "03:43/03:45",
    days: "DAILY (03.12.26 - 31.12.26)",
    jcoDec2026: "03.12.2026 to 31.12.2026",
    jcoJan2027: "01.01.27 to 22.01.27 (Timings TBA)"
  },
  {
    no: "16180",
    name: "MQ-MS (Mannargudi - Chennai Egmore) [Temp Stop]",
    time: "03:53/03:55",
    days: "DAILY (03.12.26 - 31.12.26)",
    jcoDec2026: "03.12.2026 to 31.12.2026",
    jcoJan2027: "01.01.27 to 22.01.27 (Timings TBA)"
  },
  {
    no: "16104",
    name: "RMM-TBM (Rameswaram - Tambaram) [Temp Stop]",
    time: "02:03/02:05",
    days: "DAILY (03.12.26 - 31.12.26)",
    jcoDec2026: "03.12.2026 to 31.12.2026",
    jcoJan2027: "01.01.27 to 22.01.27 (Timings TBA)"
  },
  {
    no: "20692",
    name: "NCJ-TBM (Nagercoil - Tambaram) [Temp Stop]",
    time: "03:23/03:25",
    days: "DAILY (03.12.26 - 31.12.26)",
    jcoDec2026: "03.12.2026 to 31.12.2026",
    jcoJan2027: "01.01.27 to 22.01.27 (Timings TBA)"
  },
  {
    no: "16102",
    name: "QLN-MS (Kollam - Chennai Egmore) [Temp Stop]",
    time: "04:13/04:15",
    days: "DAILY (03.12.26 - 31.12.26)",
    jcoDec2026: "03.12.2026 to 31.12.2026",
    jcoJan2027: "01.01.27 to 22.01.27 (Timings TBA)"
  },
  {
    no: "16866",
    name: "TJ-MS (Thanjavur - Chennai Egmore) [Temp Stop]",
    time: "02:33/02:35",
    days: "DAILY (03.12.26 - 31.12.26)",
    jcoDec2026: "03.12.2026 to 31.12.2026",
    jcoJan2027: "01.01.27 to 22.01.27 (Timings TBA)"
  },
  {
    no: "22535",
    name: "RMM-BNRS (Rameswaram - Banaras) [Temp Stop]",
    time: "11:13/11:15",
    days: "Specific Dates (JCO: Dec 9, 16, 23, 30)",
    jcoDec2026: "09.12.26, 16.12.26, 23.12.26, 30.12.26",
    jcoJan2027: "06.01.27, 13.01.27, 20.01.27 (Timings TBA)"
  },
  {
    no: "20850",
    name: "RMM-BBS (Rameswaram - Bhubaneswar) [Temp Stop]",
    time: "20:18/20:20",
    days: "Specific Dates (JCO: Dec 6, 13, 20, 27)",
    jcoDec2026: "06.12.26, 13.12.26, 20.12.26, 27.12.26",
    jcoJan2027: "03.01.27, 10.01.27, 17.01.27 (Timings TBA)"
  },
  {
    no: "11018",
    name: "KIK-LTT (Karaikal - Lokmanya Tilak) [Temp Stop]",
    time: "20:18/20:20",
    days: "Specific Dates (JCO: Dec 7, 14, 21, 28)",
    jcoDec2026: "07.12.26, 14.12.26, 21.12.26, 28.12.26",
    jcoJan2027: "04.01.27, 11.01.27, 18.01.27 (Timings TBA)"
  },
  {
    no: "22102",
    name: "MDU-LTT (Madurai - Lokmanya Tilak) [Temp Stop]",
    time: "22:08/22:10",
    days: "Specific Dates (JCO: Dec 4, 11, 18, 25)",
    jcoDec2026: "04.12.26, 11.12.26, 18.12.26, 25.12.26",
    jcoJan2027: "01.01.27, 08.01.27, 15.01.27, 22.01.27 (Timings TBA)"
  },
  {
    no: "12668",
    name: "NCJ-MS (Nagercoil - Chennai Egmore) [Temp Stop]",
    time: "02:43/02:45",
    days: "Specific Dates (JCO: Dec 4, 11, 18, 25)",
    jcoDec2026: "04.12.26, 11.12.26, 18.12.26, 25.12.26",
    jcoJan2027: "01.01.27, 08.01.27, 15.01.27, 22.01.27 (Timings TBA)"
  },
  {
    no: "20482",
    name: "TPJ-JU (Tiruchchirappalli - Jodhpur) [Temp Stop]",
    time: "11:28/11:30",
    days: "Specific Dates (JCO: Dec 5, 12, 19, 26)",
    jcoDec2026: "05.12.26, 12.12.26, 19.12.26, 26.12.26",
    jcoJan2027: "02.01.27, 09.01.27, 16.01.27 (Timings TBA)"
  },
  {
    no: "22613",
    name: "RMM-AYC (Rameswaram - Ayodhya Cantt) [Temp Stop]",
    time: "11:13/11:15",
    days: "Specific Dates (JCO: Dec 6, 13, 20, 27)",
    jcoDec2026: "06.12.26, 13.12.26, 20.12.26, 27.12.26",
    jcoJan2027: "03.01.27, 10.01.27, 17.01.27 (Timings TBA)"
  },
  {
    no: "20852",
    name: "PDY-BBS (Puducherry - Bhubaneswar) [Temp Stop]",
    time: "20:18/20:20",
    days: "Specific Dates (JCO: Dec 9, 16, 23, 30)",
    jcoDec2026: "09.12.26, 16.12.26, 23.12.26, 30.12.26",
    jcoJan2027: "06.01.27, 13.01.27, 20.01.27 (Timings TBA)"
  },
  {
    no: "20497",
    name: "RMM-FZR (Rameswaram - Firozpur Cantt) [Temp Stop]",
    time: "06:38/06:40",
    days: "Specific Dates (JCO: Dec 8, 15, 22, 29)",
    jcoDec2026: "08.12.26, 15.12.26, 22.12.26, 29.12.26",
    jcoJan2027: "05.01.27, 12.01.27, 19.01.27 (Timings TBA)"
  },
  {
    no: "22403",
    name: "PDY-NDLS (Puducherry - New Delhi) [Temp Stop]",
    time: "11:28/11:30",
    days: "Specific Dates (JCO: Dec 9, 16, 23, 30)",
    jcoDec2026: "09.12.26, 16.12.26, 23.12.26, 30.12.26",
    jcoJan2027: "06.01.27, 13.01.27, 20.01.27 (Timings TBA)"
  },
  {
    no: "22631",
    name: "MDU-BKN (Madurai - Bikaner) [Temp Stop]",
    time: "17:53/17:55",
    days: "Specific Dates (JCO: Dec 10, 17, 24, 31)",
    jcoDec2026: "10.12.26, 17.12.26, 24.12.26, 31.12.26",
    jcoJan2027: "07.01.27, 14.01.27, 21.01.27 (Timings TBA)"
  },
  {
    no: "16367",
    name: "CAPE-BNRS (Kanniyakumari - Banaras) [Temp Stop]",
    time: "09:08/09:10",
    days: "Specific Dates (JCO: Dec 10, 17, 24, 31)",
    jcoDec2026: "10.12.26, 17.12.26, 24.12.26, 31.12.26",
    jcoJan2027: "07.01.27, 14.01.27, 21.01.27 (Timings TBA)"
  },
  {
    no: "22674",
    name: "MQ-JU (Mannargudi - Jodhpur) [Temp Stop]",
    time: "17:53/17:55",
    days: "Specific Dates (JCO: Dec 7, 14, 21, 28)",
    jcoDec2026: "07.12.26, 14.12.26, 21.12.26, 28.12.26",
    jcoJan2027: "04.01.27, 11.01.27, 18.01.27 (Timings TBA)"
  },
  {
    no: "12651",
    name: "MDU-NZM (Madurai - Hazrat Nizamuddin) [Temp Stop]",
    time: "06:38/06:40",
    days: "Specific Dates (JCO: Dec 6, 8, 13, 15, 20, 22, 27, 29)",
    jcoDec2026: "06.12.26, 08.12.26, 13.12.26, 15.12.26, 20.12.26, 22.12.26, 27.12.26, 29.12.26",
    jcoJan2027: "03.01.27, 05.01.27, 10.01.27, 12.01.27, 17.01.27, 19.01.27 (Timings TBA)"
  },
  {
    no: "12641",
    name: "CAPE-NZM (Kanniyakumari - Hazrat Nizamuddin) [Temp Stop]",
    time: "06:38/06:40",
    days: "Specific Dates (JCO: Dec 4, 9, 11, 16, 18, 23, 25, 30)",
    jcoDec2026: "04.12.26, 09.12.26, 11.12.26, 16.12.26, 18.12.26, 23.12.26, 25.12.26, 30.12.26",
    jcoJan2027: "01.01.27, 06.01.27, 08.01.27, 13.01.27, 15.01.27, 20.01.27, 22.01.27 (Timings TBA)"
  },
  {
    no: "22624",
    name: "MDU-MS (Madurai - Chennai Egmore) [Temp Stop]",
    time: "04:23/04:25",
    days: "Specific Dates (JCO: Dec 3, 5, 10, 12, 17, 19, 24, 26, 31)",
    jcoDec2026: "03.12.26, 05.12.26, 10.12.26, 12.12.26, 17.12.26, 19.12.26, 24.12.26, 26.12.26, 31.12.26",
    jcoJan2027: "02.01.27, 07.01.27, 09.01.27, 14.01.27, 16.01.27, 21.01.27 (Timings TBA)"
  },
  {
    no: "22658",
    name: "NCJ-TBM (Nagercoil - Tambaram) [Temp Stop]",
    time: "02:43/02:45",
    days: "Specific Dates (JCO: Dec 3, 7, 8, 10, 14, 15, 17, 21, 22, 24, 28, 29, 31)",
    jcoDec2026: "03.12.26, 07.12.26, 08.12.26, 10.12.26, 14.12.26, 15.12.26, 17.12.26, 21.12.26, 22.12.26, 24.12.26, 28.12.26, 29.12.26, 31.12.26",
    jcoJan2027: "04.01.27, 05.01.27, 07.01.27, 11.01.27, 12.01.27, 14.01.27, 18.01.27, 19.01.27, 21.01.27 (Timings TBA)"
  },
  {
    no: "20684",
    name: "SCT-TBM (Sengottai - Tambaram) [Temp Stop]",
    time: "06:13/06:15",
    days: "Specific Dates (JCO: Dec 4, 7, 9, 11, 14, 16, 18, 21, 23, 25, 28, 30)",
    jcoDec2026: "04.12.26, 07.12.26, 09.12.26, 11.12.26, 14.12.26, 16.12.26, 18.12.26, 21.12.26, 23.12.26, 25.12.26, 28.12.26, 30.12.26",
    jcoJan2027: "01.01.27, 04.01.27, 06.01.27, 08.01.27, 11.01.27, 13.01.27, 15.01.27, 18.01.27, 20.01.27, 22.01.27 (Timings TBA)"
  },
  {
    no: "16176",
    name: "KIK-TBM (Karaikal - Tambaram) [Temp Stop]",
    time: "03:13/03:15",
    days: "DAILY (04.12.26 - 31.12.26)",
    jcoDec2026: "04.12.26 to 31.12.26",
    jcoJan2027: "01.01.27 to 22.01.27 (Timings TBA)"
  },
  {
    no: "20682",
    name: "SCT-TBM (Sengottai - Tambaram) [Temp Stop]",
    time: "02:53/02:55",
    days: "Specific Dates (JCO: Dec 5, 6, 10, 12, 13, 17, 19, 20, 24, 26, 27, 31)",
    jcoDec2026: "05.12.26, 06.12.26, 10.12.26, 12.12.26, 13.12.26, 17.12.26, 19.12.26, 20.12.26, 24.12.26, 26.12.26, 27.12.26, 31.12.26",
    jcoJan2027: "02.01.27, 03.01.27, 07.01.27, 09.01.27, 10.02.27, 14.02.27, 16.02.27, 17.02.27, 21.02.27 (Timings TBA)"
  }
];

// --- MASTER EVENT LIST ---
const masterEventList = [
  {
    date: "31.01.2026",
    titleEnglish: "Thaipoosa Jyothi Peruvizha",
    titleTamil: "சித்தர் பீடத்தில் தைப்பூசஜோதி பெருவிழா",
    location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
    image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
  },
  {
    date: "17.02.2026",
    titleEnglish: "Ammavasai Velvi",
    titleTamil: "அமாவாசை வேள்வி",
    location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
    image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg" 
  },
  {
    date: "03.03.2026",
    titleEnglish: "Amma's 86th Birthday",
    titleTamil: "86வது அவதார திருநாள்",
    location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
    image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
  },
  {
    date: "18.03.2026",
    titleEnglish: "Ammavasai Velvi",
    titleTamil: "அமாவாசை வேள்வி",
    location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
    image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
  },
  {
    date: "19.03.2026",
    titleEnglish: "Telugu New Year",
    titleTamil: "தெலுங்கு வருடப்பிறப்பு",
    location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
    image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
  },
  {
    date: "01.04.2026",
    titleEnglish: "Pournami Pooja",
    titleTamil: "பௌர்ணமி பூஜை",
    location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
    image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
  },
  {
    date: "14.04.2026",
    titleEnglish: "Tamil New Year",
    titleTamil: "தமிழ் வருடப்பிறப்பு",
    location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
    image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
  },
  {
    date: "17.04.2026",
    titleEnglish: "Ammavasai Velvi",
    titleTamil: "அமாவாசை வேள்வி",
    location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
    image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
  },
  {
    date: "30.04.2026",
    titleEnglish: "Chitra Pournami Velvi",
    titleTamil: "சித்திரை பௌர்ணமி வேள்வி",
    location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
    image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
  },
  {
    date: "01.05.2026",
    titleEnglish: "Labour Day",
    titleTamil: "தொழிலாளர் தினம்",
    location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
    image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
  },
  {
    date: "16.05.2026",
    titleEnglish: "Ammavasai Velvi",
    titleTamil: "அமாவாசை வேள்வி",
    location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
    image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
  },
  {
    date: "31.05.2026",
    titleEnglish: "Pournami Pooja",
    titleTamil: "பௌர்ணமி பூஜை",
    location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
    image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
  },
  {
    date: "14.06.2026",
    titleEnglish: "Ammavasai Velvi",
    titleTamil: "அமாவாசை வேள்வி",
    location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
    image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
  },
  {
    date: "29.06.2026",
    titleEnglish: "Pournami Pooja",
    titleTamil: "பௌர்ணமி பூஜை",
    location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
    image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
  },
  {
    date: "14.07.2026",
    titleEnglish: "Ammavasai Velvi",
    titleTamil: "அமாவாசை வேள்வி",
    location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
    image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
  },
  {
    date: "29.07.2026",
    titleEnglish: "Pournami Pooja",
    titleTamil: "பௌர்ணமி பூஜை",
    location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
    image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
  },
  {
    date: "08.11.2026",
    titleEnglish: "Deepavali / Ammavasai",
    titleTamil: "தீபாவளி",
    location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
    image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
  },
  {
    date: "24.11.2026",
    titleEnglish: "Pournami Pooja",
    titleTamil: "பௌர்ணமி பூஜை",
    location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
    image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
  },
  {
    date: "23.12.2026",
    titleEnglish: "Pournami Pooja",
    titleTamil: "பௌர்ணமி பூஜை",
    location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
    image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
  },
  {
    date: "25.12.2026",
    titleEnglish: "Christmas",
    titleTamil: "கிறிஸ்துமஸ்",
    location: "Adhiparasakthi Siddhar Peedam, Melmaruvathur",
    image: "https://res.cloudinary.com/dsj3kcbf4/image/upload/v1764939068/om4_pr5ffn.jpg"
  }
];

const parseDate = (dateStr: string) => {
  const [day, month, year] = dateStr.split('.').map(Number);
  return new Date(year, month - 1, day);
};

export default function EventPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'event' | 'train'>('event');
  const [searchTerm, setSearchTerm] = useState("");
  const [daysToGo, setDaysToGo] = useState(0);
  const [mainEvent, setMainEvent] = useState(masterEventList[0]);

  const filteredTrains = trainData.filter(t => 
    t.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    t.no.includes(searchTerm) || 
    t.days.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const upcomingEventsList = [
    // { date: "17.02.2026", title: "Ammavasai Velvi", tamil: "அமாவாசை வேள்வி" },
    // { date: "03.03.2026", title: "Amma's 86th Birthday", tamil: "86வது அவதார திருநாள்" },
    // { date: "18.03.2026", title: "Ammavasai Velvi", tamil: "அமாவாசை வேள்வி" },
    // { date: "19.03.2026", title: "Telugu New Year", tamil: "தெலுங்கு வருடப்பிறப்பு" },

      // NOVEMBER
  { date: "08-11-2026", day: "Sunday", title: "Deepavali / Ammavasai", tamil: "தீபாவளி" },
  { date: "24-11-2026", day: "Tuesday", title: "Pournami Pooja", tamil: "பௌர்ணமி பூஜை" },

  // DECEMBER
  // { date: "08-12-2026", day: "Tuesday", title: "Ammavasai Velvi", tamil: "அமாவாசை வேள்வி", type: "Ammavasai" },
  { date: "23-12-2026", day: "Wednesday", title: "Pournami Pooja", tamil: "பௌர்ணமி பூஜை"},
  { date: "25-12-2026", day: "Friday", title: "Christmas", tamil: "கிறிஸ்துமஸ்" },
  ];

  useEffect(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const upcomingEvent = masterEventList.find(event => {
      const eventDate = parseDate(event.date);
      return eventDate >= today;
    });

    const targetEvent = upcomingEvent || masterEventList[masterEventList.length - 1];
    setMainEvent(targetEvent);

    const targetDateObj = parseDate(targetEvent.date);
    const diffTime = targetDateObj.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
    setDaysToGo(diffDays);

    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center px-4 py-4 md:py-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", bounce: 0.3 }}
            className="relative w-full max-w-5xl h-[85vh] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row"
          >
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 z-20 p-2 bg-white/90 hover:bg-white rounded-full shadow-sm transition-all hover:rotate-90 text-gray-600 border border-gray-100"
            >
              <X className="w-5 h-5" />
            </button>

            {/* LEFT SIDE: IMAGE */}
            <div className="relative hidden md:block w-2/5 h-full bg-red-900">
              <Image
                src={mainEvent.image}
                alt="Event Banner"
                fill
                className="object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 w-full p-8 text-white">
                <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 bg-[#ffc107] text-[#a7150b] rounded-full text-xs font-bold uppercase tracking-wider">
                  <Sparkles className="w-3 h-3" /> Upcoming Festival
                </div>
                <h2 className="text-3xl font-bold leading-tight mb-2">{mainEvent.titleEnglish}</h2>
                <p className="text-lg text-white/80 font-tamil mb-6">{mainEvent.titleTamil}</p>
                <div className="flex gap-4">
                   <div className="bg-black/40 backdrop-blur-md p-3 rounded-xl border border-white/10 text-center min-w-[70px]">
                      <div className="text-2xl font-bold">{daysToGo}</div>
                      <div className="text-[10px] uppercase tracking-wider opacity-70">Days</div>
                   </div>
                   <div className="bg-black/40 backdrop-blur-md p-3 rounded-xl border border-white/10 flex-grow">
                      <div className="text-sm opacity-70 uppercase mb-1">Event Date</div>
                      <div className="text-xl font-bold text-[#ffc107]">{mainEvent.date}</div>
                   </div>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE: CONTENT */}
            <div className="w-full md:w-3/5 flex flex-col h-full bg-white">
              <div className="flex-none flex border-b border-gray-200 overflow-x-auto">
                <button onClick={() => setActiveTab('event')} className={`flex-1 py-5 px-3 text-xs md:text-sm font-bold uppercase tracking-wide transition-colors relative whitespace-nowrap ${activeTab === 'event' ? 'text-[#a7150b] bg-red-50/30' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'}`}>
                  <span className="flex items-center justify-center gap-1.5"><Calendar className="w-4 h-4" /> Festival</span>
                  {activeTab === 'event' && <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 w-full h-1 bg-[#a7150b]" />}
                </button>
                <button onClick={() => setActiveTab('train')} className={`flex-1 py-5 px-3 text-xs md:text-sm font-bold uppercase tracking-wide transition-colors relative whitespace-nowrap ${activeTab === 'train' ? 'text-blue-600 bg-blue-50/30' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'}`}>
                  <span className="flex items-center justify-center gap-1.5"><TrainFront className="w-4 h-4" /> Trains</span>
                  {activeTab === 'train' && <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 w-full h-1 bg-blue-600" />}
                </button>
              </div>

              <div className="flex-grow overflow-y-auto p-6 bg-white relative">
                
                {/* --- EVENT TAB --- */}
                {activeTab === 'event' && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                     <div className="md:hidden relative h-48 rounded-xl overflow-hidden shadow-md">
                        <Image src={mainEvent.image} alt="Event" fill className="object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4"><h2 className="text-white font-bold text-xl">{mainEvent.titleEnglish}</h2></div>
                     </div>
                     <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex gap-4 items-center">
                        <div className="p-3 bg-red-50 text-[#a7150b] rounded-full"><MapPin className="w-6 h-6" /></div>
                        <div><p className="text-xs font-bold text-gray-400 uppercase">Venue</p><p className="font-semibold text-gray-800 text-sm md:text-base">{mainEvent.location}</p></div>
                     </div>
                     <div className="space-y-2">
                        <h3 className="font-bold text-gray-800 text-lg">About the Festival</h3>
                        <p className="text-gray-600 leading-relaxed text-sm">Join us for the grand <strong>{mainEvent.titleEnglish}</strong>. Experience the divine light and seek Amma's blessings on this auspicious day. Thousands of devotees will gather to witness the holy occasion.</p>
                     </div>
                     <div className="pt-4 border-t border-gray-100">
                         <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">Upcoming Events</h3>
                         <div className="space-y-3">
                           {upcomingEventsList.map((evt, idx) => (
                            <div key={idx} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 border border-gray-100">
                              <div className="w-12 text-center shrink-0">
                                <div className="text-xs font-bold text-gray-400">{evt.date.split('.')[1]}</div>
                                <div className="text-sm font-bold text-[#a7150b]">{evt.date.split('.')[0]}</div>
                              </div>
                              <div><div className="text-sm font-bold text-gray-800">{evt.title}</div><div className="text-xs text-gray-500 font-tamil">{evt.tamil}</div></div>
                            </div>
                          ))}
                        </div>
                     </div>
                  </motion.div>
                )}

                {/* --- TRAIN TAB --- */}
                {activeTab === 'train' && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4 h-full flex flex-col">
                    <div className="sticky top-0 bg-white z-10 pb-2">
                      <div className="bg-gray-50 p-2 rounded-xl border border-gray-200 flex items-center">
                        <Search className="w-5 h-5 text-gray-400 ml-2" />
                        <input type="text" placeholder="Search (e.g. Madurai, 12631)..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full p-2 outline-none text-sm bg-transparent" />
                      </div>
                      <div className="text-xs text-center text-gray-400 mt-2">{filteredTrains.length} trains stopping at Melmaruvathur</div>
                    </div>
                    <div className="flex-grow space-y-3 pb-2">
                      {filteredTrains.length > 0 ? (
                        filteredTrains.map((train, idx) => (
                          <div key={idx} className="bg-white p-3 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all flex items-center justify-between group">
                            <div className="flex items-center gap-3 overflow-hidden">
                               <div className="bg-blue-50 text-blue-700 text-xs font-bold px-2 py-1.5 rounded shrink-0 font-mono">#{train.no}</div>
                               <div className="min-w-0">
                                 <h4 className="font-bold text-gray-800 text-sm truncate">{train.name}</h4>
                                 <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-1"><Calendar className="w-3 h-3" /> {train.days}</p>
                               </div>
                            </div>
                            <div className="text-right shrink-0 pl-2"><div className="flex items-center justify-end gap-1 text-[#a7150b] font-bold text-sm"><Clock className="w-3 h-3" /> {train.time}</div></div>
                          </div>
                        ))
                      ) : (
                        <div className="text-center py-10 opacity-50"><TrainFront className="w-12 h-12 mx-auto mb-2 text-gray-300" /><p className="text-sm font-medium text-gray-500">No trains match your search</p></div>
                      )}
                    </div>
                  </motion.div>
                )}

              </div>

              <div className="flex-none p-4 border-t border-gray-100 bg-gray-50">
                  {activeTab === 'event' && (
                    <div className="space-y-3">
                      <Link href="/all-events" onClick={() => setIsOpen(false)} className="w-full py-3 bg-white border border-gray-200 text-gray-700 rounded-xl font-bold hover:bg-gray-100 transition-all flex items-center justify-center gap-2 text-sm">View All Events <ArrowRight className="w-4 h-4" /></Link>
                      <a href="/event-pdf.pdf" target="_blank" rel="noopener noreferrer" className="w-full py-3 bg-gradient-to-r from-[#a7150b] to-[#8a0d08] text-white rounded-xl font-bold shadow-md hover:scale-[1.01] transition-all flex items-center justify-center gap-2 text-sm">Download PDF <Download className="w-4 h-4" /></a>
                    </div>
                  )}
                  {activeTab === 'train' && (
                    <Link href="/train-schedule" onClick={() => setIsOpen(false)} className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-2 text-sm shadow-md">Open Full Schedule Page <ExternalLink className="w-4 h-4" /></Link>
                  )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}