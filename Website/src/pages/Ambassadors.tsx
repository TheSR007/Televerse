import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';


// ── Data: university → ambassadors ─────────────────────────────────────────────
const universityAmbassadors: Record<string, string[]> = {
  'BUET': ['MD_Rafi_Ahmed', 'SHAZZADUL_ALAM'],
  'CUET': ['Md_Asif_Hasan'],
  'KUET': ['Indrajit_Gupta', 'Anika_Bushra', 'Sumaiya_Khan'],
  'RUET': ['Zubayer_Jahin', 'Md_Atique_Ashfak_Arib', 'Md_Adib_Hasan', 'Md_Sanzid_Alam_Sahil', 'Mahinoor_Zaman_Sayeda'],
  'IUT': ['Md_Irfan_Hakim_Bhuiyan', 'Sharar_Ayman_Yune'],
  'DU': ['Soumitra_Paul'],
  'KU': ['Pervez_Mosharf', 'Md_Robiul'],
  'MIST': ['Md_Ashiful_Islam'],
  'BRAC': ['Shahriar_Kabir_Ayon', 'Jarin_Subah'],
  'NSU': ['Swapnil_Barua', 'Md_Monirul_Hoque_Riyad'],
  'AUST': ['Ishruq_Ahmed', 'Nabila_Rahman_Goongoon', 'Soumic_Kundu_Paul'],
  'AIUB': ['Ittehad_Siddiquee', 'Adib'],
  'JAGANNATH': ['Muhammad_Naiymur_Rahman', 'Afrin_Akter_Rimpi'],
  'PREMIER': ['Mehedi_Hassan', 'Ahmed_Afeef_Murad'],
  'COMILLA': ['Md_Ridwanul_Islam'],
  'BGCTUB': ['Touhidul_Alam_Seyam'],
  'IIUC': ['Md_Saiful_Chowdhury'],
  'RAJSHAHI': ['MOHAMMAD_JAWADUL_ISLAM'],
  'EDU': ['Bijoy_Dey'],
  'SONARGAON': ['Md_Jonayed_Ahamed'],
  'DIU': ['MD_MUNTASIR_FAHIM'],
  'UIU': ['Md_Ashfaqur_Rahman'],
  'NSTU': ['Mehedy_Hasan_Naeem', 'Samia_Chowdhury', 'Md_Mofasel_Hossain'],
  'USTC': ['ASM_Arsad_Ahamed_Safone'],
  'EWU': ['Ibn_Alif'],
  'BUP': ['Shahed_Shahrier'],
  'BRUR': ['MD_SHAHADAT_HOSSAIN_HIMEL'],
  'SOUTHEAST': ['Shahira_Tishat'],
  'UAP': ['Mohammad_Arafat_Hossain'],
  'PCIU': ['Manik_Mia', 'Farhana_Mariyan_Tarannum']
};

// ── Single-carousel hook ──────────────────────────────────────────────────────
const useCarousel = (list: string[], interval = 4000) => {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % list.length), interval);
    return () => clearInterval(id);
  }, [list.length, interval]);
  return idx;
};

// ── Ambassador card ───────────────────────────────────────────────────────────
const AmbassadorCard = ({ name, color }: { name: string; color: string }) => (
  <div
    className={`inline-block rounded-2xl neon-border-${color} bg-white/5 
                backdrop-blur-sm shadow-lg overflow-hidden`}
  >
    <img
      src={`/ambassadors/${name}.webp`}
      alt={name}
      className={`h-44 md:h-56 w-auto object-contain drop-shadow-[0_0_12px_hsl(var(--${color}))]`}
    />
  </div>
);

// ── One university row ────────────────────────────────────────────────────────
const UniversityRow = ({
  university,
  ambassadors,
  color,
}: {
  university: string;
  ambassadors: string[];
  color: string;
}) => {
  const index = useCarousel(ambassadors);
  const showDots = ambassadors.length > 1;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mb-12 text-center"
    >
      <h3 className={`text-2xl md:text-3xl font-cyber mb-6 text-${color}`}>
        {university}
      </h3>

      <div className="max-w-xs sm:max-w-sm mx-auto relative h-44 md:h-56 flex items-center justify-center">
        <AnimatePresence initial={false} custom={index}>
          <motion.div
            key={`${university}-${index}`}
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <AmbassadorCard name={ambassadors[index]} color={color} />
          </motion.div>
        </AnimatePresence>

        {/* Dots indicator */}
        {showDots && (
          <div className="absolute bottom-0 left-0 right-0 flex justify-center gap-2 pb-2">
            {ambassadors.map((_, i) => (
              <div
                key={i}
                className={`h-2 w-2 rounded-full transition-opacity duration-300 ${
                  i === index ? `bg-${color}` : 'bg-white/40'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};

// ── Main component ────────────────────────────────────────────────────────────
export const Ambassadors = () => {
  const colors = ['accent', 'secondary', 'primary'];
  const entries = Object.entries(universityAmbassadors);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <section id="ambassadors" className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-pink-500/10 to-yellow-500/10 blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-cyber mb-4 neon-text-pink">
            CAMPUS AMBASSADORS
          </h2>
          <motion.div
            className="inline-block h-1 w-40"
            style={{
              background:
                'linear-gradient(90deg, hsl(var(--cyber-cyan)), hsl(var(--cyber-pink)))',
            }}
            animate={{ scaleX: [1, 1.5, 1] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          />
        </motion.div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-8">
          {entries.map(([uni, list], i) => (
            <UniversityRow
              key={uni}
              university={uni}
              ambassadors={list}
              color={colors[i % colors.length]}
            />
          ))}
        </div>
      </div>
    </section>
  );
};