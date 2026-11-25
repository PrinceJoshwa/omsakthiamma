
// "use client";

// import React, { useState } from "react";
// import PageTemplate from "@/components/PageTemplate";
// import { motion, AnimatePresence } from "framer-motion";
// import { Search, Clock, CalendarDays, MapPin, ArrowDownCircle, ArrowUpCircle } from "lucide-react";

// // Combined data from DOWN TRAINS and UP TRAINS documents
// const trainData = [
//   // --- DOWN TRAINS (Towards Villupuram/South) ---
//   { no: "16159", name: "MS-MAQ (Chennai Egmore - Mangalore)", via: "VRI", time: "00:35", days: "Daily", direction: "down" },
//   { no: "17655", name: "COA-PDY (Kakinada - Puducherry)", via: "VM", time: "07:40", days: "Sun, Tue, Fri", direction: "down" },
//   { no: "66051", name: "MS-PDY MEMU", via: "VM", time: "08:20", days: "Daily", direction: "down" },
//   { no: "17653", name: "KCG-PDY (Kacheguda - Puducherry)", via: "VM", time: "08:45", days: "Mon, Thu, Sat", direction: "down" },
//   { no: "22675", name: "MS-TPJ CHOLAN", via: "MV", time: "09:20", days: "Daily", direction: "down" },
//   { no: "16111", name: "TPDY-PDY-MEMU", via: "VM", time: "09:55", days: "Daily", direction: "down" },
//   { no: "66045", name: "TBM-VM-MEMU", via: "MTL", time: "11:10", days: "Daily", direction: "down" },
//   { no: "16127", name: "MS-GUV (Chennai - Guruvayur)", via: "VRI", time: "12:00", days: "Daily", direction: "down" },
//   { no: "06191", name: "TBM-TPJ SPL", via: "MV", time: "16:25", days: "Expt. Mon, Thu", direction: "down" },
//   { no: "12605", name: "MS-KKDI PALLAVAN", via: "VRI", time: "17:00", days: "Daily", direction: "down" },
//   { no: "20605", name: "MS-TCN CHENDUR", via: "MV", time: "17:20", days: "Daily", direction: "down" },
//   { no: "12633", name: "MS-CAPE KANNIYAKUMARI", via: "VRI", time: "18:40", days: "Daily", direction: "down" },
//   { no: "22661", name: "MS-RMM SETHU", via: "VRI", time: "19:15", days: "Daily", direction: "down" },
//   { no: "66055", name: "TBM-VM-MEMU", via: "MTL", time: "19:35", days: "Daily", direction: "down" },
//   { no: "16115", name: "MS-PDY (Chennai - Puducherry)", via: "VM", time: "19:48", days: "Daily", direction: "down" },
//   { no: "16351", name: "CSMT-NCJ (Mumbai - Nagercoil)", via: "VRI", time: "20:00", days: "Tue, Sat", direction: "down" },
//   { no: "12693", name: "MS-TN PEARLCITY", via: "VRI", time: "20:45", days: "Daily", direction: "down" },
//   { no: "20635", name: "MS-QLN ANANTAPURI", via: "VRI", time: "21:20", days: "Daily", direction: "down" },
//   { no: "12665", name: "HWH-CAPE (Howrah - Kanyakumari)", via: "VRI", time: "21:30", days: "Tue", direction: "down" },
//   { no: "20681", name: "TBM-SCT SILAMBU", via: "VRI", time: "21:45", days: "Wed, Fri, Sat", direction: "down" },
//   { no: "16751", name: "MS-RMM (Chennai - Rameswaram)", via: "VRI", time: "21:55", days: "Daily", direction: "down" },
//   { no: "12631", name: "MS-TEN NELLAI", via: "VRI", time: "22:10", days: "Daily", direction: "down" },
//   { no: "12663", name: "HWH-TPJ (Howrah - Trichy)", via: "VRI", time: "22:25", days: "Mon, Fri", direction: "down" },
//   { no: "16175", name: "MS-KIK (Chennai - Karaikal)", via: "MV", time: "22:25", days: "Daily", direction: "down" },

//   // --- UP TRAINS (Towards Chennai/Tambaram) ---
//   { no: "16160", name: "MAQ-MS (Mangalore - Chennai)", via: "TBM", time: "01:40", days: "Daily", direction: "up" },
//   { no: "22154", name: "SA-MS (Salem - Chennai)", via: "TBM", time: "01:50", days: "Daily", direction: "up" },
//   { no: "20636", name: "QLN-MS ANANTAPURI", via: "TBM", time: "03:40", days: "Daily", direction: "up" },
//   { no: "12634", name: "CAPE-MS (Kanyakumari - Chennai)", via: "TBM", time: "04:10", days: "Daily", direction: "up" },
//   { no: "12632", name: "TEN-MS NELLAI", via: "TBM", time: "04:40", days: "Daily", direction: "up" },
//   { no: "22662", name: "RMM-MS SETHU", via: "TBM", time: "04:50", days: "Daily", direction: "up" },
//   { no: "12694", name: "TN-MS PEARLCITY", via: "TBM", time: "05:10", days: "Daily", direction: "up" },
//   { no: "16752", name: "RMM-MS (Rameswaram - Chennai)", via: "TBM", time: "05:20", days: "Daily", direction: "up" },
//   { no: "66056", name: "VM-TBM MEMU", via: "SKL", time: "06:20", days: "Daily", direction: "up" },
//   { no: "16116", name: "PDY-MS (Puducherry - Chennai)", via: "TBM", time: "07:25", days: "Daily", direction: "up" },
//   { no: "20606", name: "TCN-MS (Tiruchendur - Chennai)", via: "TBM", time: "08:25", days: "Daily", direction: "up" },
//   { no: "12606", name: "KKDI-MS PALLAVAN", via: "TBM", time: "10:25", days: "Daily", direction: "up" },
//   { no: "06190", name: "TPJ-TBM", via: "SKL", time: "11:00", days: "Expt. Mon, Thu", direction: "up" },
//   { no: "17654", name: "PDY-KCG: KACHEGUDA", via: "MS", time: "14:35", days: "Sun, Tue, Fri", direction: "up" },
//   { no: "66046", name: "VM-MSB MEMU", via: "TBM", time: "14:40", days: "Daily", direction: "up" },
//   { no: "17656", name: "PDY-COA: CIRCAR", via: "MS", time: "15:10", days: "Mon, Thu, Sat", direction: "up" },
//   { no: "16112", name: "PDY-TPTY (Puducherry - Tirupati)", via: "CJ", time: "16:50", days: "Daily", direction: "up" },
//   { no: "12666", name: "CAPE-HWH (Kanyakumari - Howrah)", via: "MS", time: "17:10", days: "Sat", direction: "up" },
//   { no: "12664", name: "TPJ-HWH (Trichy - Howrah)", via: "MS", time: "17:10", days: "Tue, Fri", direction: "up" },
//   { no: "16352", name: "NCJ-CSMT (Nagercoil - Mumbai)", via: "CJ", time: "17:15", days: "Sun, Thu", direction: "up" },
//   { no: "22676", name: "TPJ-MS-CHOLAN", via: "TBM", time: "17:25", days: "Daily", direction: "up" },
//   { no: "66052", name: "PDY-MS MEMU", via: "TBM", time: "17:50", days: "Daily", direction: "up" },
//   { no: "16128", "name": "GUV-MS (Guruvayur - Chennai)", via: "TBM", time: "18:30", days: "Daily", direction: "up" },
// ];

// export default function TrainSchedulePage() {
//   const [searchTerm, setSearchTerm] = useState("");
//   const [activeTab, setActiveTab] = useState("all");

//   const filteredTrains = trainData.filter(train => {
//     const matchesSearch = train.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
//                           train.no.includes(searchTerm) ||
//                           train.via.toLowerCase().includes(searchTerm.toLowerCase());
//     const matchesTab = activeTab === "all" || train.direction === activeTab;
//     return matchesSearch && matchesTab;
//   });

//   return (
//     <PageTemplate
//       title="Train Schedule"
//       subtitle="Melmaruvathur Stoppages"
//       noTopPadding={true}
//       noContentTopPadding={true}
//       hideFooter={true}
//     >
//       <div className="min-h-screen bg-gray-50 pb-20">
        
//         {/* Header Banner */}
//         <div className="bg-blue-600 text-white px-4 py-12 text-center">
//           <div className="max-w-4xl mx-auto">
//             <h1 className="text-3xl font-bold mb-4">Melmaruvathur Train Timings</h1>
//             <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full mb-4 border border-white/30">
//               <CalendarDays className="w-4 h-4" />
//               <span className="text-sm font-bold">Updated: 06 Jan 2026</span>
//             </div>
//             <p className="text-blue-100 max-w-2xl mx-auto">
//               Complete arrival timings for Down (Southbound) and Up (Chennai-bound) trains at Melmaruvathur.
//             </p>
//           </div>
//         </div>

//         {/* Search and Filters */}
//         <div className="max-w-5xl mx-auto px-4 -mt-6 relative z-10">
//           <div className="bg-white p-2 rounded-2xl shadow-xl border border-gray-200">
//             <div className="flex items-center border-b border-gray-100 mb-2">
//               <div className="p-3 text-gray-400">
//                 <Search className="w-6 h-6" />
//               </div>
//               <input 
//                 type="text" 
//                 placeholder="Search train name, number or via (e.g. 'Nellai', '12631', 'VRI')..." 
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="w-full p-3 outline-none text-gray-700 font-medium bg-transparent"
//               />
//             </div>
            
//             <div className="flex flex-col md:flex-row gap-2 p-2">
//               <button 
//                 onClick={() => setActiveTab("all")}
//                 className={`flex-1 py-3 px-4 rounded-lg text-xs md:text-sm font-bold transition-colors ${activeTab === 'all' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
//               >
//                 All Trains
//               </button>
//               <button 
//                 onClick={() => setActiveTab("down")}
//                 className={`flex-1 py-3 px-4 rounded-lg text-xs md:text-sm font-bold flex flex-col md:flex-row items-center justify-center gap-1 transition-colors ${activeTab === 'down' ? 'bg-[#d81b11] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
//               >
//                 <div className="flex items-center gap-1">
//                    <ArrowDownCircle className="w-4 h-4" /> 
//                    <span>MLMR DOWN TRAINS</span>
//                 </div>
//                 <span className="text-[10px] md:text-xs font-normal opacity-90">(TOWARDS VILLUPURAM)</span>
//               </button>
//               <button 
//                 onClick={() => setActiveTab("up")}
//                 className={`flex-1 py-3 px-4 rounded-lg text-xs md:text-sm font-bold flex flex-col md:flex-row items-center justify-center gap-1 transition-colors ${activeTab === 'up' ? 'bg-gray-100 text-gray-600 border border-gray-300' : 'bg-gray-50 text-gray-500 hover:bg-gray-100'}`}
//               >
//                 <div className="flex items-center gap-1">
//                   <ArrowUpCircle className="w-4 h-4" /> 
//                   <span>MLMR UP TRAINS</span>
//                 </div>
//                 <span className="text-[10px] md:text-xs font-normal opacity-90">(TOWARDS CHENNAI)</span>
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Train List */}
//         <div className="max-w-5xl mx-auto px-4 mt-8">
//           <div className="grid md:grid-cols-2 gap-4">
//             <AnimatePresence mode="popLayout">
//               {filteredTrains.map((train) => (
//                 <motion.div
//                   key={`${train.direction}-${train.no}`}
//                   layout
//                   initial={{ opacity: 0, scale: 0.95 }}
//                   animate={{ opacity: 1, scale: 1 }}
//                   exit={{ opacity: 0, scale: 0.95 }}
//                   className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 hover:border-blue-300 transition-all group"
//                 >
//                   <div className="flex justify-between items-start mb-3">
//                     <div className="flex gap-2 items-center">
//                       <div className="bg-blue-50 text-blue-700 font-mono font-bold px-2 py-1 rounded text-sm">
//                         #{train.no}
//                       </div>
//                       <span className={`text-[10px] font-black px-2 py-1 rounded uppercase ${train.direction === 'down' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-600'}`}>
//                         {train.direction === 'down' ? 'Down' : 'Up'}
//                       </span>
//                     </div>
//                     <div className="flex items-center gap-1.5 text-[#a7150b] font-bold bg-red-50 px-2 py-1 rounded text-sm">
//                       <Clock className="w-3.5 h-3.5" />
//                       {train.time}
//                     </div>
//                   </div>
                  
//                   <h3 className="text-lg font-bold text-gray-800 mb-2 leading-tight">{train.name}</h3>
                  
//                   <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
//                     <div className="flex items-center gap-1">
//                       <MapPin className="w-4 h-4 text-gray-400" />
//                       <span>Via: <span className="font-bold text-gray-700">{train.via}</span></span>
//                     </div>
//                   </div>

//                   <div className="border-t border-gray-100 pt-3 flex justify-between items-center text-xs font-bold uppercase">
//                      <span className={train.days.toLowerCase().includes("daily") ? "text-green-600" : "text-orange-600"}>
//                         {train.days}
//                      </span>
//                      <span className="text-gray-400">Stop Service</span>
//                   </div>
//                 </motion.div>
//               ))}
//             </AnimatePresence>
//           </div>

//           {filteredTrains.length === 0 && (
//             <div className="text-center py-20 text-gray-400">
//               <p className="text-xl">No trains found matching "{searchTerm}"</p>
//             </div>
//           )}
//         </div>
//       </div>
//     </PageTemplate>
//   );
// }

"use client";

import React, { useState } from "react";
import PageTemplate from "@/components/PageTemplate";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Clock, CalendarDays, MapPin, ArrowDownCircle, ArrowUpCircle } from "lucide-react";

// Combined data from DOWN TRAINS, UP TRAINS, and MLMR Temporary Stoppage Circular (04.12.2026 - 31.12.2026 / Jan 2027)
const trainData = [
  // --- DOWN TRAINS (Towards Villupuram/South) ---
  { no: "16159", name: "MS-MAQ (Chennai Egmore - Mangalore)", via: "VRI", time: "00:35", days: "Daily", direction: "down" },
  { no: "17655", name: "COA-PDY (Kakinada - Puducherry)", via: "VM", time: "07:40", days: "Sun, Tue, Fri", direction: "down" },
  { no: "66051", name: "MS-PDY MEMU", via: "VM", time: "08:20", days: "Daily", direction: "down" },
  { no: "17653", name: "KCG-PDY (Kacheguda - Puducherry)", via: "VM", time: "08:45", days: "Mon, Thu, Sat", direction: "down" },
  { no: "22675", name: "MS-TPJ CHOLAN", via: "MV", time: "09:20", days: "Daily", direction: "down" },
  { no: "16111", name: "TPDY-PDY-MEMU", via: "VM", time: "09:55", days: "Daily", direction: "down" },
  { no: "66045", name: "TBM-VM-MEMU", via: "MTL", time: "11:10", days: "Daily", direction: "down" },
  { no: "16127", name: "MS-GUV (Chennai - Guruvayur)", via: "VRI", time: "12:00", days: "Daily", direction: "down" },
  { no: "06191", name: "TBM-TPJ SPL", via: "MV", time: "16:25", days: "Expt. Mon, Thu", direction: "down" },
  { no: "12605", name: "MS-KKDI PALLAVAN", via: "VRI", time: "17:00", days: "Daily", direction: "down" },
  { no: "20605", name: "MS-TCN CHENDUR", via: "MV", time: "17:20", days: "Daily", direction: "down" },
  { no: "12633", name: "MS-CAPE KANNIYAKUMARI", via: "VRI", time: "18:40", days: "Daily", direction: "down" },
  { no: "22661", name: "MS-RMM SETHU", via: "VRI", time: "19:15", days: "Daily", direction: "down" },
  { no: "66055", name: "TBM-VM-MEMU", via: "MTL", time: "19:35", days: "Daily", direction: "down" },
  { no: "16115", name: "MS-PDY (Chennai - Puducherry)", via: "VM", time: "19:48", days: "Daily", direction: "down" },
  { no: "16351", name: "CSMT-NCJ (Mumbai - Nagercoil)", via: "VRI", time: "20:00", days: "Tue, Sat", direction: "down" },
  { no: "12693", name: "MS-TN PEARLCITY", via: "VRI", time: "20:45", days: "Daily", direction: "down" },
  { no: "20635", name: "MS-QLN ANANTAPURI", via: "VRI", time: "21:20", days: "Daily", direction: "down" },
  { no: "12665", name: "HWH-CAPE (Howrah - Kanyakumari)", via: "VRI", time: "21:30", days: "Tue", direction: "down" },
  { no: "20681", name: "TBM-SCT SILAMBU", via: "VRI", time: "21:45", days: "Wed, Fri, Sat", direction: "down" },
  { no: "16751", name: "MS-RMM (Chennai - Rameswaram)", via: "VRI", time: "21:55", days: "Daily", direction: "down" },
  { no: "12631", name: "MS-TEN NELLAI", via: "VRI", time: "22:10", days: "Daily", direction: "down" },
  { no: "12663", name: "HWH-TPJ (Howrah - Trichy)", via: "VRI", time: "22:25", days: "Mon, Fri", direction: "down" },
  { no: "16175", name: "MS-KIK (Chennai - Karaikal)", via: "MV", time: "22:25", days: "Daily", direction: "down" },

  // --- MLMR TEMP STOPPAGE - DOWN TRAINS (04.12.2026 to 31.12.2026 & Jan 2027) ---
  { no: "12653", name: "MS-TPJ (Temp Stop MLMR)", via: "MLMR", time: "00:53/00:55", days: "04.12.26-31.12.26 (Jan: 01.01.27-21.01.27)", direction: "down" },
  { no: "12635", name: "MS-MDU (Temp Stop MLMR)", via: "MLMR", time: "14:33/14:35", days: "04.12.26-31.12.26 (Jan: 01.01.27-22.01.27)", direction: "down" },
  { no: "12637", name: "MS-MDU (Temp Stop MLMR)", via: "MLMR", time: "22:58/23:00", days: "04.12.26-31.12.26 (Jan: 01.01.27-22.01.27)", direction: "down" },
  { no: "12661", name: "MS-SCT (Temp Stop MLMR)", via: "MLMR", time: "20:53/20:55", days: "04.12.26-31.12.26 (Jan: 01.01.27-22.01.27)", direction: "down" },
  { no: "16179", name: "MS-MQ (Temp Stop MLMR)", via: "MLMR", time: "00:13/00:15", days: "04.12.26-31.12.26 (Jan: 01.01.27-22.01.27)", direction: "down" },
  { no: "16103", name: "TBM-RMM (Temp Stop MLMR)", via: "MLMR", time: "19:03/19:05", days: "04.12.26-31.12.26 (Jan: 01.01.27-22.01.27)", direction: "down" },
  { no: "20691", name: "TBM-NCJ (Temp Stop MLMR)", via: "MLMR", time: "23:33/23:35", days: "04.12.26-31.12.26 (Jan: 01.01.27-22.01.27)", direction: "down" },
  { no: "16101", name: "MS-QLN (Temp Stop MLMR)", via: "MLMR", time: "18:08/18:10", days: "04.12.26-31.12.26 (Jan: 01.01.27-22.01.27)", direction: "down" },
  { no: "16865", name: "MS-TJ (Temp Stop MLMR)", via: "MLMR", time: "23:48/23:50", days: "04.12.26-31.12.26 (Jan: 01.01.27-21.01.27)", direction: "down" },
  { no: "22153", name: "MS-SA (Temp Stop MLMR)", via: "MLMR", time: "01:13/01:15", days: "04.12.26-31.12.26 (Jan: 01.01.27-22.01.27)", direction: "down" },
  { no: "22536", name: "BNRS-RMM (Temp Stop MLMR)", via: "MLMR", time: "09:48/09:50", days: "Dec: 06,13,20,27 | Jan: 03,10,17.01.27", direction: "down" },
  { no: "20849", name: "BBS-RMM (Temp Stop MLMR)", via: "MLMR", time: "09:48/09:50", days: "Dec: 04,11,18,25 | Jan: 01,08,15.01.27", direction: "down" },
  { no: "11017", name: "LTT-KIK (Temp Stop MLMR)", via: "MLMR", time: "12:33/12:35", days: "Dec: 05,12,19,26 | Jan: 02,09,16.01.27", direction: "down" },
  { no: "22101", name: "LTT-MDU (Temp Stop MLMR)", via: "MLMR", time: "11:18/11:20", days: "Dec: 09,16,23,30 | Jan: 06,13,20.01.27", direction: "down" },
  { no: "12667", name: "MS-NCJ (Temp Stop MLMR)", via: "MLMR", time: "20:23/20:25", days: "Dec: 10,17,24,31 | Jan: 07,14,21.01.27", direction: "down" },
  { no: "20481", name: "JU-TPJ (Temp Stop MLMR)", via: "MLMR", time: "11:03/11:05", days: "Dec: 02,09,16,23,30 | Jan: 06,13,20.01.27", direction: "down" },
  { no: "22614", name: "AYC-RMM (Temp Stop MLMR)", via: "MLMR", time: "15:03/15:05", days: "Dec: 02,09,16,23,30 | Jan: 06,13,20.01.27", direction: "down" },
  { no: "20851", name: "BBS-PDY (Temp Stop MLMR)", via: "MLMR", time: "09:48/09:50", days: "Dec: 08,15,22,29 | Jan: 05,12,19.01.27", direction: "down" },
  { no: "20498", name: "FZR-RMM (Temp Stop MLMR)", via: "MLMR", time: "10:58/11:00", days: "Dec: 05,12,19,26 | Jan: 02,09,16.01.27", direction: "down" },
  { no: "22404", name: "NDLS-PDY (Temp Stop MLMR)", via: "MLMR", time: "10:58/11:00", days: "Dec: 06,13,20,27 | Jan: 03,10,17.01.27", direction: "down" },
  { no: "22632", name: "BKN-MDU (Temp Stop MLMR)", via: "MLMR", time: "11:18/11:20", days: "Dec: 06,13,20,27 | Jan: 03,10,17.01.27", direction: "down" },
  { no: "16368", name: "BNRS-CAPE (Temp Stop MLMR)", via: "MLMR", time: "07:18/07:20", days: "Dec: 06,13,20,27 | Jan: 03,10,17.01.27", direction: "down" },
  { no: "22673", name: "JU-MQ (Temp Stop MLMR)", via: "MLMR", time: "11:03/11:05", days: "Dec: 03,10,17,24,31 | Jan: 07,14.01.27", direction: "down" },
  { no: "12652", name: "NZM-MDU (Temp Stop MLMR)", via: "MLMR", time: "17:28/17:30", days: "Dec: 08,10,15,17,22,24,29,31 | Jan: 05,07,12,14,19,21.01.27", direction: "down" },
  { no: "12642", name: "NZM-CAPE (Temp Stop MLMR)", via: "MLMR", time: "17:28/17:30", days: "Dec: 05,07,12,14,19,21,26,28 | Jan: 02,04,09,11,16,18.01.27", direction: "down" },
  { no: "22623", name: "MS-MDU (Temp Stop MLMR)", via: "MLMR", time: "23:23/23:25", days: "Dec: 04,06,11,13,18,20,25,27 | Jan: 01,03,08,10,15,17.01.27", direction: "down" },
  { no: "22657", name: "TBM-NCJ (Temp Stop MLMR)", via: "MLMR", time: "20:23/20:25", days: "Dec: 06,07,09,13,14,16,20,21,23,27,28,30 | Jan: 03,04,06,10,11,13,17,18,20.01.27", direction: "down" },
  { no: "20683", name: "TBM-SCT (Temp Stop MLMR)", via: "MLMR", time: "21:43/21:45", days: "Dec: 06,08,10,13,15,17,20,22,24,27,29,31 | Jan: 03,04,06.01.27", direction: "down" },

  // --- UP TRAINS (Towards Chennai/Tambaram) ---
  { no: "16160", name: "MAQ-MS (Mangalore - Chennai)", via: "TBM", time: "01:40", days: "Daily", direction: "up" },
  { no: "22154", name: "SA-MS (Salem - Chennai)", via: "TBM", time: "01:50", days: "Daily", direction: "up" },
  { no: "20636", name: "QLN-MS ANANTAPURI", via: "TBM", time: "03:40", days: "Daily", direction: "up" },
  { no: "12634", name: "CAPE-MS (Kanyakumari - Chennai)", via: "TBM", time: "04:10", days: "Daily", direction: "up" },
  { no: "12632", name: "TEN-MS NELLAI", via: "TBM", time: "04:40", days: "Daily", direction: "up" },
  { no: "22662", name: "RMM-MS SETHU", via: "TBM", time: "04:50", days: "Daily", direction: "up" },
  { no: "12694", name: "TN-MS PEARLCITY", via: "TBM", time: "05:10", days: "Daily", direction: "up" },
  { no: "16752", name: "RMM-MS (Rameswaram - Chennai)", via: "TBM", time: "05:20", days: "Daily", direction: "up" },
  { no: "66056", name: "VM-TBM MEMU", via: "SKL", time: "06:20", days: "Daily", direction: "up" },
  { no: "16116", name: "PDY-MS (Puducherry - Chennai)", via: "TBM", time: "07:25", days: "Daily", direction: "up" },
  { no: "20606", name: "TCN-MS (Tiruchendur - Chennai)", via: "TBM", time: "08:25", days: "Daily", direction: "up" },
  { no: "12606", name: "KKDI-MS PALLAVAN", via: "TBM", time: "10:25", days: "Daily", direction: "up" },
  { no: "06190", name: "TPJ-TBM", via: "SKL", time: "11:00", days: "Expt. Mon, Thu", direction: "up" },
  { no: "17654", name: "PDY-KCG: KACHEGUDA", via: "MS", time: "14:35", days: "Sun, Tue, Fri", direction: "up" },
  { no: "66046", name: "VM-MSB MEMU", via: "TBM", time: "14:40", days: "Daily", direction: "up" },
  { no: "17656", name: "PDY-COA: CIRCAR", via: "MS", time: "15:10", days: "Mon, Thu, Sat", direction: "up" },
  { no: "16112", name: "PDY-TPTY (Puducherry - Tirupati)", via: "CJ", time: "16:50", days: "Daily", direction: "up" },
  { no: "12666", name: "CAPE-HWH (Kanyakumari - Howrah)", via: "MS", time: "17:10", days: "Sat", direction: "up" },
  { no: "12664", name: "TPJ-HWH (Trichy - Howrah)", via: "MS", time: "17:10", days: "Tue, Fri", direction: "up" },
  { no: "16352", name: "NCJ-CSMT (Nagercoil - Mumbai)", via: "CJ", time: "17:15", days: "Sun, Thu", direction: "up" },
  { no: "22676", name: "TPJ-MS-CHOLAN", via: "TBM", time: "17:25", days: "Daily", direction: "up" },
  { no: "66052", name: "PDY-MS MEMU", via: "TBM", time: "17:50", days: "Daily", direction: "up" },
  { no: "16128", name: "GUV-MS (Guruvayur - Chennai)", via: "TBM", time: "18:30", days: "Daily", direction: "up" },

  // --- MLMR TEMP STOPPAGE - UP TRAINS (03.12.2026 to 31.12.2026 & Jan/Feb 2027) ---
  { no: "12654", name: "TPJ-MS (Temp Stop MLMR)", via: "MLMR", time: "02:13/02:15", days: "03.12.26-31.12.26 (Jan: 01.01.27-22.01.27)", direction: "up" },
  { no: "12636", name: "MDU-MS (Temp Stop MLMR)", via: "MLMR", time: "12:18/12:20", days: "04.12.26-31.12.26 (Jan: 01.01.27-22.01.27)", direction: "up" },
  { no: "12638", name: "MDU-MS (Temp Stop MLMR)", via: "MLMR", time: "03:13/03:15", days: "03.12.26-31.12.26 (Jan: 01.01.27-22.01.27)", direction: "up" },
  { no: "12662", name: "SCT-MS (Temp Stop MLMR)", via: "MLMR", time: "03:43/03:45", days: "03.12.26-31.12.26 (Jan: 01.01.27-22.01.27)", direction: "up" },
  { no: "16180", name: "MQ-MS (Temp Stop MLMR)", via: "MLMR", time: "03:53/03:55", days: "03.12.26-31.12.26 (Jan: 01.01.27-22.01.27)", direction: "up" },
  { no: "16104", name: "RMM-TBM (Temp Stop MLMR)", via: "MLMR", time: "02:03/02:05", days: "03.12.26-31.12.26 (Jan: 01.01.27-22.01.27)", direction: "up" },
  { no: "20692", name: "NCJ-TBM (Temp Stop MLMR)", via: "MLMR", time: "03:23/03:25", days: "03.12.26-31.12.26 (Jan: 01.01.27-22.01.27)", direction: "up" },
  { no: "16102", name: "QLN-MS (Temp Stop MLMR)", via: "MLMR", time: "04:13/04:15", days: "03.12.26-31.12.26 (Jan: 01.01.27-22.01.27)", direction: "up" },
  { no: "16866", name: "TJ-MS (Temp Stop MLMR)", via: "MLMR", time: "02:33/02:35", days: "03.12.26-31.12.26 (Jan: 01.01.27-22.01.27)", direction: "up" },
  { no: "22535", name: "RMM-BNRS (Temp Stop MLMR)", via: "MLMR", time: "11:13/11:15", days: "Dec: 09,16,23,30 | Jan: 06,13,20.01.27", direction: "up" },
  { no: "20850", name: "RMM-BBS (Temp Stop MLMR)", via: "MLMR", time: "20:18/20:20", days: "Dec: 06,13,20,27 | Jan: 03,10,17.01.27", direction: "up" },
  { no: "11018", name: "KIK-LTT (Temp Stop MLMR)", via: "MLMR", time: "20:18/20:20", days: "Dec: 07,14,21,28 | Jan: 04,11,18.01.27", direction: "up" },
  { no: "22102", name: "MDU-LTT (Temp Stop MLMR)", via: "MLMR", time: "22:08/22:10", days: "Dec: 04,11,18,25 | Jan: 01,08,15,22.01.27", direction: "up" },
  { no: "12668", name: "NCJ-MS (Temp Stop MLMR)", via: "MLMR", time: "02:43/02:45", days: "Dec: 04,11,18,25 | Jan: 01,08,15,22.01.27", direction: "up" },
  { no: "20482", name: "TPJ-JU (Temp Stop MLMR)", via: "MLMR", time: "11:28/11:30", days: "Dec: 05,12,19,26 | Jan: 02,09,16.01.27", direction: "up" },
  { no: "22613", name: "RMM-AYC (Temp Stop MLMR)", via: "MLMR", time: "11:13/11:15", days: "Dec: 06,13,20,27 | Jan: 03,10,17.01.27", direction: "up" },
  { no: "20852", name: "PDY-BBS (Temp Stop MLMR)", via: "MLMR", time: "20:18/20:20", days: "Dec: 09,16,23,30 | Jan: 06,13,20.01.27", direction: "up" },
  { no: "20497", name: "RMM-FZR (Temp Stop MLMR)", via: "MLMR", time: "06:38/06:40", days: "Dec: 08,15,22,29 | Jan: 05,12,19.01.27", direction: "up" },
  { no: "22403", name: "PDY-NDLS (Temp Stop MLMR)", via: "MLMR", time: "11:28/11:30", days: "Dec: 09,16,23,30 | Jan: 06,13,20.01.27", direction: "up" },
  { no: "22631", name: "MDU-BKN (Temp Stop MLMR)", via: "MLMR", time: "17:53/17:55", days: "Dec: 10,17,24,31 | Jan: 07,14,21.01.27", direction: "up" },
  { no: "16367", name: "CAPE-BNRS (Temp Stop MLMR)", via: "MLMR", time: "09:08/09:10", days: "Dec: 10,17,24,31 | Jan: 07,14,21.01.27", direction: "up" },
  { no: "22674", name: "MQ-JU (Temp Stop MLMR)", via: "MLMR", time: "17:53/17:55", days: "Dec: 07,14,21,28 | Jan: 04,11,18.01.27", direction: "up" },
  { no: "12651", name: "MDU-NZM (Temp Stop MLMR)", via: "MLMR", time: "06:38/06:40", days: "Dec: 06,08,13,15,20,22,27,29 | Jan: 03,05,10,12,17,19.01.27", direction: "up" },
  { no: "12641", name: "CAPE-NZM (Temp Stop MLMR)", via: "MLMR", time: "06:38/06:40", days: "Dec: 04,09,11,16,18,23,25,30 | Jan: 01,06,08,13,15,20,22.01.27", direction: "up" },
  { no: "22624", name: "MDU-MS (Temp Stop MLMR)", via: "MLMR", time: "04:23/04:25", days: "Dec: 03,05,10,12,17,19,24,26,31 | Jan: 02,07,09,14,16,21.01.27", direction: "up" },
  { no: "22658", name: "NCJ-TBM (Temp Stop MLMR)", via: "MLMR", time: "02:43/02:45", days: "Dec: 03,07,08,10,14,15,17,21,22,24,28,29,31 | Jan: 04,05,07,11,12,14,18,19,21.01.27", direction: "up" },
  { no: "20684", name: "SCT-TBM (Temp Stop MLMR)", via: "MLMR", time: "06:13/06:15", days: "Dec: 04,07,09,11,14,16,18,21,23,25,28,30 | Jan: 01,04,06,08,11,13,15,18,20,22.01.27", direction: "up" },
  { no: "16176", name: "KIK-TBM (Temp Stop MLMR)", via: "MLMR", time: "03:13/03:15", days: "04.12.26-31.12.26 (Jan: 01.01.27-22.01.27)", direction: "up" },
  { no: "20682", name: "SCT-TBM (Temp Stop MLMR)", via: "MLMR", time: "02:53/02:55", days: "Dec: 05,06,10,12,13,17,19,20,24,26,27,31 | Jan/Feb: 02,03,07,09.01.27, 10,14,16,17,21.02.27", direction: "up" },
];

export default function TrainSchedulePage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("all");

  const filteredTrains = trainData.filter(train => {
    const matchesSearch = train.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          train.no.includes(searchTerm) ||
                          train.via.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTab = activeTab === "all" || train.direction === activeTab;
    return matchesSearch && matchesTab;
  });

  return (
    <PageTemplate
      title="Train Schedule"
      subtitle="Melmaruvathur Stoppages"
      noTopPadding={true}
      noContentTopPadding={true}
      hideFooter={true}
    >
      <div className="min-h-screen bg-gray-50 pb-20">
        
        {/* Header Banner */}
        <div className="bg-blue-600 text-white px-4 py-12 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-4">Melmaruvathur Train Timings</h1>
            <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full mb-4 border border-white/30">
              <CalendarDays className="w-4 h-4" />
              <span className="text-sm font-bold">Updated: 20 Nov 2026 (Irumudi / Thaipoosam Circular)</span>
            </div>
            <p className="text-blue-100 max-w-2xl mx-auto">
              Complete arrival timings and temporary Melmaruvathur (MLMR) festival stoppages for Down (Southbound) and Up (Chennai-bound) trains.
            </p>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="max-w-5xl mx-auto px-4 -mt-6 relative z-10">
          <div className="bg-white p-2 rounded-2xl shadow-xl border border-gray-200">
            <div className="flex items-center border-b border-gray-100 mb-2">
              <div className="p-3 text-gray-400">
                <Search className="w-6 h-6" />
              </div>
              <input 
                type="text" 
                placeholder="Search train name, number or via (e.g. 'Nellai', '12631', 'MLMR')..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full p-3 outline-none text-gray-700 font-medium bg-transparent"
              />
            </div>
            
            <div className="flex flex-col md:flex-row gap-2 p-2">
              <button 
                onClick={() => setActiveTab("all")}
                className={`flex-1 py-3 px-4 rounded-lg text-xs md:text-sm font-bold transition-colors ${activeTab === 'all' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                All Trains
              </button>
              <button 
                onClick={() => setActiveTab("down")}
                className={`flex-1 py-3 px-4 rounded-lg text-xs md:text-sm font-bold flex flex-col md:flex-row items-center justify-center gap-1 transition-colors ${activeTab === 'down' ? 'bg-[#d81b11] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                <div className="flex items-center gap-1">
                   <ArrowDownCircle className="w-4 h-4" /> 
                   <span>MLMR DOWN TRAINS</span>
                </div>
                <span className="text-[10px] md:text-xs font-normal opacity-90">(TOWARDS VILLUPURAM)</span>
              </button>
              <button 
                onClick={() => setActiveTab("up")}
                className={`flex-1 py-3 px-4 rounded-lg text-xs md:text-sm font-bold flex flex-col md:flex-row items-center justify-center gap-1 transition-colors ${activeTab === 'up' ? 'bg-gray-100 text-gray-600 border border-gray-300' : 'bg-gray-50 text-gray-500 hover:bg-gray-100'}`}
              >
                <div className="flex items-center gap-1">
                  <ArrowUpCircle className="w-4 h-4" /> 
                  <span>MLMR UP TRAINS</span>
                </div>
                <span className="text-[10px] md:text-xs font-normal opacity-90">(TOWARDS CHENNAI)</span>
              </button>
            </div>
          </div>
        </div>

        {/* Train List */}
        <div className="max-w-5xl mx-auto px-4 mt-8">
          <div className="grid md:grid-cols-2 gap-4">
            <AnimatePresence mode="popLayout">
              {filteredTrains.map((train) => (
                <motion.div
                  key={`${train.direction}-${train.no}-${train.name}`}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 hover:border-blue-300 transition-all group"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex gap-2 items-center">
                      <div className="bg-blue-50 text-blue-700 font-mono font-bold px-2 py-1 rounded text-sm">
                        #{train.no}
                      </div>
                      <span className={`text-[10px] font-black px-2 py-1 rounded uppercase ${train.direction === 'down' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-600'}`}>
                        {train.direction === 'down' ? 'Down' : 'Up'}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[#a7150b] font-bold bg-red-50 px-2 py-1 rounded text-sm">
                      <Clock className="w-3.5 h-3.5" />
                      {train.time}
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-bold text-gray-800 mb-2 leading-tight">{train.name}</h3>
                  
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <span>Via: <span className="font-bold text-gray-700">{train.via}</span></span>
                    </div>
                  </div>

                  <div className="border-t border-gray-100 pt-3 flex justify-between items-center text-xs font-bold uppercase gap-2">
                     <span className={train.days.toLowerCase().includes("daily") ? "text-green-600" : "text-orange-600"}>
                        {train.days}
                     </span>
                     <span className="text-gray-400 shrink-0">Stop Service</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {filteredTrains.length === 0 && (
            <div className="text-center py-20 text-gray-400">
              <p className="text-xl">No trains found matching "{searchTerm}"</p>
            </div>
          )}
        </div>
      </div>
    </PageTemplate>
  );
}