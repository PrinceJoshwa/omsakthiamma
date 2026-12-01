// 'use client';

// import { motion, AnimatePresence } from 'framer-motion';
// import { Calendar, AlertCircle, Search, Phone } from 'lucide-react';
// import { useState } from 'react';

// // FULL DATA FROM IMAGE 1 (July 01 2026 - July 31 2026)
// const scheduleData = [
//   { date: '01.07.2026', day: 'Wednesday', reg: 'RNE-04 & RNE-12', mandram: 'நடராஜபுரம் & புது மாயக்குளம்', district: 'இராமநாதபுரம்' },
//   { date: '02.07.2026', day: 'Thursday', reg: 'DGN-09', mandram: 'இலட்சுமிபுரம்', district: 'திண்டுக்கல்' },
//   { date: '03.07.2026', day: 'Friday', reg: 'KUN-04', mandram: 'ஏந்தல்', district: 'கள்ளக்குறிச்சி' },
//   { date: '04.07.2026', day: 'Saturday', reg: 'CDN-17', mandram: 'திருவள்ளுவர் நகர்', district: 'கடலூர்' },
//   { date: '05.07.2026', day: 'Sunday', reg: 'TJS-62', mandram: 'எண்கண்', district: 'தஞ்சாவூர்' },
//   { date: '06.07.2026', day: 'Monday', reg: 'MDE-07', mandram: 'சர்வேயர் காலனி', district: 'மதுரை' },
//   { date: '07.07.2026', day: 'Tuesday', reg: 'TMCG', mandram: 'செங்கம் வட்ட மன்றங்கள்', district: 'திருவண்ணாமலை' },
//   { date: '08.07.2026', day: 'Wednesday', reg: 'MDW-14', mandram: 'T.கல்லுப்பட்டி', district: 'மதுரை' },
//   { date: '09.07.2026', day: 'Thursday', reg: 'KSW-24', mandram: 'அகரம் பஜனை கோவில்', district: 'கிருஷ்ணகிரி' },
//   { date: '10.07.2026', day: 'Friday', reg: 'VPN-01', mandram: 'செஞ்சி', district: 'விழுப்புரம்' },
//   { date: '11.07.2026', day: 'Saturday', reg: 'MCI-14', mandram: 'கோயம்பேடு', district: 'மத்திய சென்னை' },
//   { date: '12.07.2026', day: 'Sunday', reg: 'KA-158', mandram: 'Seshadri Puram', district: 'Karnataka' },
//   { date: '13.07.2026', day: 'Monday', reg: 'NKS-03', mandram: 'மோகனூர்', district: 'நாமக்கல்' },
//   { date: '14.07.2026', day: 'Tuesday', reg: 'SS-02, SS-03, SS-40', mandram: 'ஆனி அமாவாசை வேள்வி - பெருந்துறை, புன்செய் புளியம்பட்டி, கோபிசெட்டி பாளையம் சக்திபீடங்கள்', district: 'ஈரோடு மாவட்டம்' },
//   { date: '15.07.2026', day: 'Wednesday', reg: 'RPE-50 & RPE-55', mandram: 'கொடியூர் இராமபுரம் & கொண்ட குப்பம்', district: 'இராணிப்பேட்டை' },
//   { date: '16.07.2026', day: 'Thursday', reg: 'VRSK-08', mandram: 'சிவகாசி', district: 'விருதுநகர்' },
//   { date: '17.07.2026', day: 'Friday', reg: 'TNE-05', mandram: 'தாழையூத்து', district: 'திருநெல்வேலி' },
//   { date: '18.07.2026', day: 'Saturday', reg: 'KA-159', mandram: 'Vayali Kaval', district: 'Karnataka' },
//   { date: '19.07.2026', day: 'Sunday', reg: 'NEN-01', mandram: 'Saraswathi Nagar', district: 'Nellore' },
//   { date: '20.07.2026', day: 'Monday', reg: 'KA-109', mandram: 'Chamraj Pet', district: 'Karnataka' },
//   { date: '21.07.2026', day: 'Tuesday', reg: 'PDS-04', mandram: 'அரசர்குளம்', district: 'புதுக்கோட்டை' },
//   { date: '22.07.2026', day: 'Wednesday', reg: 'SLW-27', mandram: 'தொப்பூர்', district: 'சேலம்' },
//   { date: '23.07.2026', day: 'Thursday', reg: 'TTW-11', mandram: 'கழுகுமலை', district: 'தூத்துக்குடி' },
//   { date: '24.07.2026', day: 'Friday', reg: 'KUS-06 & KUS-32', mandram: 'அம்மையகரம் & தென் பொன்பரப்பி', district: 'கள்ளக்குறிச்சி' },
//   { date: '25.07.2026', day: 'Saturday', reg: 'MDW-02', mandram: 'சம்பந்தமூர்த்தி நகர்', district: 'மதுரை' },
//   { date: '26.07.2026', day: 'Sunday', reg: 'TKS-12', mandram: 'பூபாலசமுத்திரம்', district: 'தென்காசி' },
//   { date: '27.07.2026', day: 'Monday', reg: 'KA-190', mandram: 'TP Street', district: 'Karnataka' },
//   { date: '28.07.2026', day: 'Tuesday', reg: 'TPN-18', mandram: 'பொன்னுசாமி கவுண்டர் வீதி', district: 'திருப்பூர்' },
//   { date: '29.07.2026', day: 'Wednesday', reg: 'SS-08', mandram: 'ஆடி பௌர்ணமி விளக்கு பூசை - சேலம் சக்திபீடம்', district: 'சேலம் மாவட்டம்' },
//   { date: '30.07.2026', day: 'Thursday', reg: 'TPN-15', mandram: 'பாரதி நகர்', district: 'திருப்பூர்' },
//   { date: '31.07.2026', day: 'Friday', reg: 'DGS-15', mandram: 'அய்யம்பாளையம்', district: 'திண்டுக்கல்' },
// ];

// export default function SanctumSchedulePage() {
//   const [searchTerm, setSearchTerm] = useState('');

//   const filteredData = scheduleData.filter(item => 
//     item.district.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     item.mandram.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <main className="min-h-screen bg-gray-50 py-12 px-4 md:px-8">
//       <div className="max-w-7xl mx-auto">
        
//         {/* Header */}
//         <motion.div 
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="text-center mb-10"
//         >
//           <div className="inline-flex items-center gap-2 bg-red-100 text-[#a7150b] px-4 py-1.5 rounded-full font-bold text-sm uppercase tracking-wider mb-4">
//             <Calendar className="w-4 h-4" />
//             July 2026 Schedule
//           </div>
//           <h1 className="text-3xl md:text-4xl font-black text-[#1a1a1a] mb-2 font-tamil">
//             கருவறைப் பணி (Sanctum Service)
//           </h1>
//           <p className="text-gray-600">Detailed Schedule for July 01, 2026 - July 31, 2026</p>
//         </motion.div>

//         {/* Search */}
//         <div className="mb-8 max-w-md mx-auto relative">
//           <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
//           <input 
//             type="text"
//             placeholder="Search District or Mandram..."
//             className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#a7150b] shadow-sm"
//             onChange={(e) => setSearchTerm(e.target.value)}
//           />
//         </div>

//         {/* Table Card */}
//         <motion.div 
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.1 }}
//           className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 mb-12"
//         >
//           <div className="overflow-x-auto">
//             <table className="w-full text-left border-collapse">
//               <thead>
//                 <tr className="bg-[#a7150b] text-white text-sm uppercase tracking-wider">
//                   <th className="p-4 font-bold border-r border-red-800 whitespace-nowrap">Date & Day</th>
//                   <th className="p-4 font-bold border-r border-red-800 whitespace-nowrap">Reg No</th>
//                   <th className="p-4 font-bold border-r border-red-800">Mandram</th>
//                   <th className="p-4 font-bold">District</th>
//                 </tr>
//               </thead>
//               <tbody className="text-gray-700 text-sm md:text-base">
//                 {filteredData.map((row, idx) => (
//                   <tr key={idx} className="border-b border-gray-100 hover:bg-red-50 transition-colors">
//                     <td className="p-4 border-r border-gray-100 font-medium whitespace-nowrap">
//                       <div className="text-[#a7150b] font-bold">{row.date}</div>
//                       <div className="text-gray-500 text-xs uppercase">{row.day}</div>
//                     </td>
//                     <td className="p-4 border-r border-gray-100 font-mono text-xs font-bold">{row.reg}</td>
//                     <td className="p-4 border-r border-gray-100 font-medium font-tamil leading-relaxed">{row.mandram}</td>
//                     <td className="p-4 font-bold text-gray-800 font-tamil">{row.district}</td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//           {filteredData.length === 0 && (
//             <div className="p-8 text-center text-gray-500">No results found.</div>
//           )}
//         </motion.div>

//         {/* Instructions Card */}
//         <motion.div 
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.3 }}
//           className="bg-yellow-50 border-l-8 border-yellow-500 p-6 md:p-8 rounded-r-2xl shadow-sm"
//         >
//           <div className="flex items-center gap-3 mb-4">
//             <AlertCircle className="w-6 h-6 text-yellow-700" />
//             <h3 className="text-xl font-bold text-yellow-800 font-tamil">முக்கிய அறிவுரைகள் (Important Instructions)</h3>
//           </div>
          
//           <div className="grid md:grid-cols-2 gap-8 text-yellow-900/80 leading-relaxed font-tamil text-[15px]">
//             <ul className="space-y-4 list-disc ml-5">
//               <li>
//                 கருவறைப்பணிக்கு <strong>160 தொண்டர்களுக்கு</strong> குறையாமல் அனைத்து தொண்டர்களையும் மனமுவந்து செய்யக்கூடியவராக அழைத்து வரவும்.
//               </li>
//               <li>
//                 அந்தந்த மாவட்ட இணைச்செயலாளர் (வேள்வி) உடன் வரவேண்டும்.
//               </li>
//               <li>
//                 அனைவரும் புறப்படும் இடத்திலிருந்து <strong>முழு சீருடையில்</strong> (Full Uniform) வரவேண்டும். மகளிர் கைத்தறி நூல் ஆடை அணிந்தவர்களாக இருக்கவேண்டும்.
//               </li>
//               <li>
//                 மந்திர நூல் முழுமையாக படிக்கத் தெரிந்தவர்கள் <strong>10 பேராவது</strong> இருக்க வேண்டும்.
//               </li>
//             </ul>
//             <ul className="space-y-4 list-disc ml-5">
//               <li>
//                 முதல் நாள் மாலை <strong>3.30 மணிக்கு</strong> முன் சித்தர்பீடத்திற்கு வந்து விடவும். அன்னையின் ஆணைப்படி ஒவ்வொரு மன்றமும் அன்னதானத்தை சிறப்பாக செய்யவும்.
//               </li>
//               <li>
//                 <strong>2 சாக்கு (கோணிப்பை)</strong> அளவிற்கு வேப்பிலை கொண்டுவரவும்.
//               </li>
//               <li>
//                 ஊரிலிருந்து புறப்படும் முன் கீழ்க்காணும் எண்ணில் தகவல் சொல்லவும்.
//               </li>
//               <li className="font-bold text-red-600 bg-red-50 p-2 rounded">
//                 குறிப்பு: தவிர்க்க இயலாத நிலையில் குறிப்பிட்ட மன்றம் பணிக்கு வரமுடியாத நிலை ஏற்படும் போது, அந்த மாவட்டத்தலைவர் கருவறைப்பணிக்கு மாற்று மன்றத்தை ஏற்பாடு செய்து சித்தர்பீடத்திற்கு உடனே அனுப்பி வைக்க வேண்டும்.
//               </li>
//             </ul>
//           </div>

//           <div className="mt-8 pt-6 border-t border-yellow-200 flex flex-col md:flex-row justify-between items-center text-sm font-bold text-gray-600 font-tamil">
//              <p>பெறுநர்: தொடர்புடைய மாவட்டத்தலைவர்/சக்திபீடத்தலைவர்/மாவட்ட இணைச்செயலாளர் (வேள்வி)</p>
//              <p className="flex items-center gap-2 mt-2 md:mt-0 text-[#a7150b]">
//                <Phone className="w-4 h-4" /> 044 2752 9096 (Admin Office MASM)
//              </p>
//           </div>
//         </motion.div>

//       </div>
//     </main>
//   );
// }

'use client';

import { motion } from 'framer-motion';
import { Calendar, AlertCircle, Search, Phone } from 'lucide-react';
import { useState } from 'react';

// FULL DATA FROM IMAGE (August 01, 2026 - August 31, 2026)
const scheduleData = [
  { date: '01.12.2026', day: 'Tuesday', reg: 'TMCG', mandram: 'செங்கம் வட்ட மன்றங்கள்', district: 'திருவண்ணாமலை' },
  { date: '02.12.2026', day: 'Wednesday', reg: 'CU', mandram: 'Chittoor Urban District Mandrams', district: 'Chittoor Urban' },
  { date: '03.12.2026', day: 'Thursday', reg: 'VP', mandram: 'விழுப்புரம் மாவட்ட மன்றங்கள்', district: 'விழுப்புரம்' },
  { date: '04.12.2026', day: 'Friday', reg: 'KU', mandram: 'சங்கராபுரம்', district: 'கள்ளக்குறிச்சி' },
  { date: '05.12.2026', day: 'Saturday', reg: 'AR', mandram: 'அரியலூர் மாவட்ட மன்றங்கள்', district: 'அரியலூர்' },
  { date: '06.12.2026', day: 'Sunday', reg: 'TJW-06', mandram: 'பட்டுக்கோட்டை', district: 'தஞ்சாவூர்' },
  { date: '07.12.2026', day: 'Monday', reg: 'KR', mandram: 'கரூர் மாவட்ட மன்றங்கள்', district: 'கரூர்' },
  { date: '08.12.2026', day: 'Tuesday', reg: 'SS-41, SS-42, SS-43, SS-60', mandram: 'கார்த்திகை அமாவாசை - பண்ருட்டி, பெண்ணாடம், நெய்வேலி, சிதம்பரம் சக்திபீடங்கள், கடலூர் மாவட்டம்.', district: 'கடலூர்' },
  { date: '09.12.2026', day: 'Wednesday', reg: 'MNA-08', mandram: 'கொரட்டூர்', district: 'வடசென்னை' },
  { date: '10.12.2026', day: 'Thursday', reg: 'TTN-03', mandram: 'நாகலாபுரம்', district: 'தூத்துக்குடி' },
  { date: '11.12.2026', day: 'Friday', reg: 'SLS-02', mandram: 'சங்ககிரி', district: 'சேலம்' },
  { date: '12.12.2026', day: 'Saturday', reg: 'MCI-14', mandram: 'கோயம்பேடு', district: 'மத்திய சென்னை' },
  { date: '13.12.2026', day: 'Sunday', reg: 'RPS-40', mandram: 'சொரையூர்', district: 'இராணிப்பேட்டை' },
  { date: '14.12.2026', day: 'Monday', reg: 'EDW-09', mandram: 'துடுப்பதி', district: 'ஈரோடு' },
  { date: '15.12.2026', day: 'Tuesday', reg: 'PE', mandram: 'பெரம்பலூர்', district: 'பெரம்பலூர்' },
  { date: '16.12.2026', day: 'Wednesday', reg: 'KNBI, KNBII, KNBIII', mandram: 'கிருஷ்ணகிரி வடக்கு B1, B2, B3', district: 'கிருஷ்ணகிரி வடக்கு' },
  { date: '17.12.2026', day: 'Thursday', reg: 'CBN-09', mandram: 'ஸ்டேட் பேங்க் காலனி', district: 'கோயம்புத்தூர்' },
  { date: '18.12.2026', day: 'Friday', reg: 'TR', mandram: 'திருச்சி மாவட்ட மன்றங்கள்', district: 'திருச்சி' },
  { date: '19.12.2026', day: 'Saturday', reg: 'KPS-25', mandram: 'தாமல்வார் தெரு', district: 'காஞ்சிபுரம்' },
  { date: '20.12.2026', day: 'Sunday', reg: 'TKW-16', mandram: 'முத்துக்கிருஷ்ணாபுரம்', district: 'முத்துகிருஷ்ணாபுரம்' },
  { date: '21.12.2026', day: 'Monday', reg: 'KS', mandram: 'கிருஷ்ணகிரி தெற்கு', district: 'கிருஷ்ணகிரி தெற்கு' },
  { date: '22.12.2026', day: 'Tuesday', reg: 'TVS-39', mandram: 'வேப்பம்பட்டு', district: 'திருவள்ளூர்' },
  { date: '23.12.2026', day: 'Wednesday', reg: 'SS-47, SS-48, SS-59', mandram: 'மார்கழி பௌர்ணமி - கிழக்கு பாண்டி ரோடு, நாராயணன் நகர், மரக்காணம் சக்திபீடங்கள், விழுப்புரம் மாவட்டம்.', district: 'விழுப்புரம்' },
  { date: '24.12.2026', day: 'Thursday', reg: 'NKN-02', mandram: 'இராசிபுரம்', district: 'நாமக்கல்' },
  { date: '25.12.2026', day: 'Friday', reg: 'MNA-01', mandram: 'அம்பத்தூர் பொது', district: 'வடசென்னை' },
  { date: '26.12.2026', day: 'Saturday', reg: 'PDW-21', mandram: 'சண்முகா நகர்', district: 'புதுக்கோட்டை' },
  { date: '27.12.2026', day: 'Sunday', reg: 'RNW-08', mandram: 'மேலக்கொடுமலூர்', district: 'இராமநாதபுரம்' },
  { date: '28.12.2026', day: 'Monday', reg: 'TNN-09', mandram: 'கரிவலம்வந்தநல்லூர்', district: 'திருநெல்வேலி' },
  { date: '29.12.2026', day: 'Tuesday', reg: 'TTW-07', mandram: 'புது கிராமம் கோவில்பட்டி', district: 'தூத்துக்குடி' },
  { date: '30.12.2026', day: 'Wednesday', reg: 'TI', mandram: 'திருப்பத்தூர் மாவட்ட மன்றங்கள்', district: 'திருப்பத்தூர்' },
  { date: '31.12.2026', day: 'Thursday', reg: 'KA', mandram: 'English New Year Celebrations Karnataka State Mandrams', district: 'Karnataka' },
];

export default function SanctumSchedulePage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredData = scheduleData.filter(item => 
    item.district.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.mandram.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.reg.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 bg-red-100 text-[#a7150b] px-4 py-1.5 rounded-full font-bold text-sm uppercase tracking-wider mb-4">
            <Calendar className="w-4 h-4" />
            December 2026 Schedule
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-[#1a1a1a] mb-2 font-tamil">
            கருவறைப் பணி (Sanctum Service)
          </h1>
          <p className="text-gray-600">Detailed Schedule for December 01, 2026 - December 31, 2026</p>
        </motion.div>

        {/* Search */}
        <div className="mb-8 max-w-md mx-auto relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input 
            type="text"
            placeholder="Search District or Mandram..."
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#a7150b] shadow-sm"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Table Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 mb-12"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#a7150b] text-white text-sm uppercase tracking-wider">
                  <th className="p-4 font-bold border-r border-red-800 whitespace-nowrap">Date & Day</th>
                  <th className="p-4 font-bold border-r border-red-800 whitespace-nowrap">Reg No</th>
                  <th className="p-4 font-bold border-r border-red-800">Mandram</th>
                  <th className="p-4 font-bold">District</th>
                </tr>
              </thead>
              <tbody className="text-gray-700 text-sm md:text-base">
                {filteredData.map((row, idx) => (
                  <tr key={idx} className="border-b border-gray-100 hover:bg-red-50 transition-colors">
                    <td className="p-4 border-r border-gray-100 font-medium whitespace-nowrap">
                      <div className="text-[#a7150b] font-bold">{row.date}</div>
                      <div className="text-gray-500 text-xs uppercase">{row.day}</div>
                    </td>
                    <td className="p-4 border-r border-gray-100 font-mono text-xs font-bold">{row.reg}</td>
                    <td className="p-4 border-r border-gray-100 font-medium font-tamil leading-relaxed">{row.mandram}</td>
                    <td className="p-4 font-bold text-gray-800 font-tamil">{row.district}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filteredData.length === 0 && (
            <div className="p-8 text-center text-gray-500">No results found.</div>
          )}
        </motion.div>

        {/* Instructions Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-yellow-50 border-l-8 border-yellow-500 p-6 md:p-8 rounded-r-2xl shadow-sm"
        >
          <div className="flex items-center gap-3 mb-4">
            <AlertCircle className="w-6 h-6 text-yellow-700" />
            <h3 className="text-xl font-bold text-yellow-800 font-tamil">முக்கிய அறிவுரைகள் (Important Instructions)</h3>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 text-yellow-900/80 leading-relaxed font-tamil text-[15px]">
            <ul className="space-y-4 list-disc ml-5">
              <li>
                கருவறைப்பணிக்கு <strong>160 தொண்டர்களுக்கு</strong> குறையாமல் அனைத்து தொண்டர்களையும் மனமுவந்து செய்யக்கூடியவராக அழைத்து வரவும்.
              </li>
              <li>
                அந்தந்த மாவட்ட இணைச்செயலாளர் (வேள்வி) உடன் வரவேண்டும்.
              </li>
              <li>
                அனைவரும் புறப்படும் இடத்திலிருந்து <strong>முழு சீருடையில்</strong> (Full Uniform) வரவேண்டும். மகளிர் கைத்தறி நூல் ஆடை அணிந்தவர்களாக இருக்கவேண்டும்.
              </li>
              <li>
                மந்திர நூல் முழுமையாக படிக்கத் தெரிந்தவர்கள் <strong>10 பேராவது</strong> இருக்க வேண்டும்.
              </li>
            </ul>
            <ul className="space-y-4 list-disc ml-5">
              <li>
                முதல் நாள் மாலை <strong>3.30 மணிக்கு</strong> முன் சித்தர்பீடத்திற்கு வந்து விடவும். அன்னையின் ஆணைப்படி ஒவ்வொரு மன்றமும் அன்னதானத்தை சிறப்பாக செய்யவும்.
              </li>
              <li>
                <strong>2 சாக்கு (கோணிப்பை)</strong> அளவிற்கு வேப்பிலை கொண்டுவரவும்.
              </li>
              <li>
                ஊரிலிருந்து புறப்படும் முன் கீழ்க்காணும் எண்ணில் தகவல் சொல்லவும்.
              </li>
              <li className="font-bold text-red-600 bg-red-50 p-2 rounded">
                குறிப்பு: தவிர்க்க இயலாத நிலையில் குறிப்பிட்ட மன்றம் பணிக்கு வரமுடியாத நிலை ஏற்படும் போது, அந்த மாவட்டத்தலைவர் கருவறைப்பணிக்கு மாற்று மன்றத்தை ஏற்பாடு செய்து சித்தர்பீடத்திற்கு உடனே அனுப்பி வைக்க வேண்டும்.
              </li>
            </ul>
          </div>

          <div className="mt-8 pt-6 border-t border-yellow-200 flex flex-col md:flex-row justify-between items-center text-sm font-bold text-gray-600 font-tamil">
             <p>பெறுநர்: தொடர்புடைய மாவட்டத்தலைவர்/சக்திபீடத்தலைவர்/மாவட்ட இணைச்செயலாளர் (வேள்வி)</p>
             <p className="flex items-center gap-2 mt-2 md:mt-0 text-[#a7150b]">
               <Phone className="w-4 h-4" /> 044 2752 9096 (Admin Office MASM)
             </p>
          </div>
        </motion.div>

      </div>
    </main>
  );
}