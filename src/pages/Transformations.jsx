import { useEffect, useRef, useState } from 'react';
import SEO from '../components/SEO';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Heart, Clock, Target, Leaf, TrendingDown, ArrowRight, Quote,
} from 'lucide-react';

/* ── CountUp ─────────────────────────────────────────────────── */
const CountUp = ({ end, suffix = '', duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!inView) return;
    let start = null;
    const step = (ts) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(step);
      else setCount(end);
    };
    requestAnimationFrame(step);
  }, [inView, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

/* ── Data ────────────────────────────────────────────────────── */
const stats = [
  { icon: Heart,  end: 2500, suffix: '+', label: 'Patients Guided' },
  { icon: Clock,  end: 32,   suffix: '+', label: 'Years Experience' },
  { icon: Target, end: 89,   suffix: '%', label: 'Goal Achievement' },
  { icon: Leaf,   end: 95,   suffix: '%', label: 'Sustainable Results' },
];

const journeys = [
  {
    id: 1,
    name: 'Ramesh Bhupathy', age: 50,
    condition: 'Cholesterol & Heart Health',
    duration: '4 months',
    story: "Post-angioplasty, I was worried about my heart health and weight. Dr. Ambika Nair's clinical nutrition plan helped me achieve a sustainable lifestyle change that my cardiologist highly commended.",
    quote: "My LDL dropped from 122 to 54 mg/dL. I feel lighter, healthier, and more confident about my heart's future.",
    metrics: [
      { label: 'Weight',         before: '75 kg',    after: '68 kg',   change: '−7 kg' },
      { label: 'LDL Cholesterol', before: '122 mg/dL', after: '54 mg/dL',  change: '−55%' },
      { label: 'Body Fat',       before: '28%',       after: '24%',       change: '−4%' },
    ],
    highlights: [
      'Significant improvement in lipid profile',
      'Improved stamina and energy levels',
      'Sustainable home-cooked diet plan',
    ],
  },
  {
    id: 2,
    name: 'Madhuri Yenpure', age: 45,
    condition: 'Weight Management',
    duration: '4 months',
    story: 'Struggling with weight for years, I tried many diets but nothing stuck. The personalised approach here focused on what I could eat, rather than just restrictions. I lost 15kg without ever feeling like I was "on a diet".',
    quote: 'I lost 15kg in just 4 months following a simple, home-cooked food plan. It was truly life-changing.',
    metrics: [
      { label: 'Weight',         before: '82 kg',    after: '67 kg',   change: '−15 kg' },
      { label: 'BMI',            before: '31.2',      after: '25.5',      change: '−18%' },
      { label: 'Energy Levels',  before: '4/10',      after: '9/10',      change: '+125%' },
    ],
    highlights: [
      '15kg weight loss in 4 months',
      'No meal skipping or starvation',
      'Improved digestive health',
    ],
  },
  {
    id: 3,
    name: 'Kusum Ramraika', age: 52,
    condition: 'Weight Loss & Vitality',
    duration: '6 months',
    story: 'I never thought I could lose 12kg at my age while still enjoying my favorite foods. The guidance provided was scientific yet practical for my daily routine. My skin texture and energy have improved remarkably.',
    quote: 'The best part is that I always feel full. I never had to skip a meal to see these results.',
    metrics: [
      { label: 'Weight',         before: '74 kg',    after: '62 kg',   change: '−12 kg' },
      { label: 'Waist',          before: '36 in',    after: '31 in',   change: '−5 in' },
      { label: 'Vitality Score', before: 'Low',       after: 'High',      change: 'Optimized' },
    ],
    highlights: [
      '12kg weight loss achieved',
      'Significant improvement in skin texture',
      'Higher energy levels throughout the day',
    ],
  },
  {
    id: 4,
    name: 'Sadhana', age: 48,
    condition: 'Diabetes & Weight Management',
    duration: '7 months',
    story: 'Managing diabetes was a constant struggle until I started this program. My HbA1c levels were high, and I was on multiple medications. Today, my sugar levels are stable, and my doctor has reduced my meds.',
    quote: "My HbA1c dropped from 8.0 to 6.1. I've reclaimed control over my health and my life.",
    metrics: [
      { label: 'HbA1c',          before: '8.0%',      after: '6.1%',      change: '−24%' },
      { label: 'Weight',         before: '76 kg',    after: '69 kg',   change: '−7 kg' },
      { label: 'Medication',     before: 'High',      after: 'Reduced',   change: 'Significant' },
    ],
    highlights: [
      'Significant reduction in HbA1c',
      'Medication dosage lowered by doctor',
      'Stable blood sugar levels',
    ],
  },
];

const trustQuotes = [
  {
    name: 'Dr. Meera Joshi',
    role: 'Endocrinologist, Jupiter Hospital',
    quote: 'The collaborative approach with Sehat Plus has significantly improved outcomes for my patients with metabolic disorders. Evidence-based nutrition is the missing piece in chronic disease management.',
  },
  {
    name: 'Kavita R.',
    role: 'Patient, 3 years',
    quote: "This isn't just a diet programme. It's education that stays with you for life. I now understand why certain foods affect me the way they do.",
  },
  {
    name: 'Vikram P.',
    role: 'Family of 4, 18 months',
    quote: "Our entire family's health has transformed. The children now make better food choices naturally. It's become a lifestyle, not a temporary fix.",
  },
];

const beforeAfterImages = [
  {
    name: "Ramesh Bhupathy", subtitle: "Cholesterol Management",
    description: "Mr. Ramesh Bhupathy aged 50 yrs., consulted Dr Ambika Nair for a healthy heart diet and weight loss post angioplasty. His weight was 75 kgs, BMI 24.6, within a period of 4 months, his BMI reduced to 22.5 and weight was reduced to 68 kgs. His LDL dropped from 122 to 54, triglycerides and total cholesterol reduced significantly.",
    url: "https://www.sehatplus.in/wp-content/uploads/2024/06/ramesh.jpg",
    quote: "My LDL dropped from 122 to 54. I feel lighter, healthier, and more confident about my heart's future.",
    metrics: { label: "Weight", unit: "kg", direction: "down", points: [{ label: "Start", value: 75 }, { label: "2 Months", value: 71 }, { label: "4 Months", value: 68 }] },
  },
  {
    name: "Madhuri Yenpure", subtitle: "Lost 10 Kgs in 3 Months",
    description: "I started my weight loss journey with Sehat Plus. I have lost 12 kgs so far and gained a lot of energy. With the diet shared by Dr. Ambika, I could shed my weight and have got a remarkable difference in my skin texture. Her diet keeps us full entire day, no starving or skipping meals.",
    url: "https://www.sehatplus.in/wp-content/uploads/2024/06/madhuri.jpg",
    quote: "I lost 12 kgs and gained so much energy — no starving, no skipping meals.",
    metrics: { label: "Weight", unit: "kg", direction: "down", points: [{ label: "Start", value: 82 }, { label: "6 Weeks", value: 75 }, { label: "3 Months", value: 70 }] },
  },
  {
    name: "Kusum Ramraika", subtitle: "Relieved from Asthma",
    description: "She visited with Severe Asthma aged 69 yrs. We could relieve her asthma within 3 months with all dietary modifications and exercise guidelines. Her muscle mass improved from 32.8 to 34.5. She proved age is just a number — presently she is a healthy fit and fine lady.",
    url: "https://www.sehatplus.in/wp-content/uploads/2024/06/kusum.jpg",
    quote: "Age is just a number. Asthma relieved, muscle mass improved — I am fit and fine!",
    metrics: { label: "Muscle Mass", unit: "kg", direction: "up", points: [{ label: "Start", value: 32.8 }, { label: "6 Weeks", value: 33.7 }, { label: "3 Months", value: 34.5 }] },
  },
  {
    name: "Sadhana", subtitle: "Lost 12 Kgs in 3 Months",
    description: "With Ambika Madam's guidance, all my reports are now normal. Medicines have been stopped and I am living a healthy life. My weight reduced by 12 kgs in 3 months. Hormonal imbalance, thyroid, sugar levels and skin psoriasis — all improved remarkably.",
    url: "https://www.sehatplus.in/wp-content/uploads/2024/06/sadhana.jpg",
    quote: "All my reports are normal. Medicines stopped. I am living a truly healthy life.",
    metrics: { label: "Weight", unit: "kg", direction: "down", points: [{ label: "Start", value: 80 }, { label: "6 Weeks", value: 74 }, { label: "3 Months", value: 68 }] },
  },
  {
    name: "Neeta", subtitle: "Weight Gain & Low Haemoglobin",
    description: "38 yrs old consulted for weight gain and low hemoglobin. Within 3 months, a remarkable change in body fat percentage, muscle mass and hemoglobin levels was observed. Her weight improved to 58.2 kgs — one of her key targets achieved.",
    url: "https://www.sehatplus.in/wp-content/uploads/2024/06/neeta.jpg",
    quote: "Weight and hemoglobin both improved remarkably within 3 months.",
    metrics: { label: "Weight", unit: "kg", direction: "up", points: [{ label: "Start", value: 52 }, { label: "6 Weeks", value: 55 }, { label: "3 Months", value: 58.2 }] },
  },
  {
    name: "Pallavi", subtitle: "Skin & Hair Issues",
    description: "She visited to start her weight loss journey with underlying hair loss and skin issues. Her hair volume increased magnificently and a noticeable change in hair loss was observed. Skin texture improved with proper diet management — she achieved her goal within a month.",
    url: "https://www.sehatplus.in/wp-content/uploads/2024/06/pallavi.jpg",
    quote: "Hair volume increased magnificently. Skin texture improved. Goal achieved in one month!",
    metrics: { label: "Weight", unit: "kg", direction: "down", points: [{ label: "Start", value: 78 }, { label: "2 Weeks", value: 74 }, { label: "1 Month", value: 70 }] },
  },
  {
    name: "Vijaya", subtitle: "Lost 12 Kgs",
    description: "A young client who consulted for weight loss with complaints of low energy, acidity, allergy and skin issues. Starting at 84.9 kgs (BMI 30.1), she reached 72.7 kgs (BMI 25.8). Overall fat reduced by 4%, energy improved, allergy controlled and acidity cured.",
    url: "https://www.sehatplus.in/wp-content/uploads/2024/06/vijaya.jpg",
    quote: "From 84.9 kg to 72.7 kg. BMI 30.1 to 25.8. Energy improved, allergy controlled.",
    metrics: { label: "Weight", unit: "kg", direction: "down", points: [{ label: "Start", value: 84.9 }, { label: "Midway", value: 79 }, { label: "End", value: 72.7 }] },
  },
  {
    name: "Raju", subtitle: "Diabetes Management",
    description: "Visited Dr. Ambika for diabetes management and weight loss for Interstitial Lung Disease (ILD). Blood glucose improved, HbA1c came down to 5.2%. Cholesterol, triglycerides, LDL reduced and HDL improved within 3 months. Weight reduced by 6–7 kgs. Now walks 45 min at a stretch.",
    url: "https://www.sehatplus.in/wp-content/uploads/2024/07/raju2.jpg",
    quote: "HbA1c at 5.2%. I couldn't walk 5 min earlier — now I walk 45 min at a stretch.",
    metrics: { label: "HbA1c", unit: "%", direction: "down", points: [{ label: "Start", value: 10 }, { label: "6 Weeks", value: 7.5 }, { label: "3 Months", value: 5.2 }] },
  },
  {
    name: "Bhagyashree Deshpande", subtitle: "Lost 27 Kgs in 5 Months",
    description: "My journey started at 85 kgs. I not only lost extra kgs but also gained my confidence back. My sugar levels are well in control and I managed to reduce tablets from 3 (twice a day) to 2 (once a day). Dr. Ambika made my journey from 85kgs to 58 kgs so easy — all naturally.",
    url: "https://www.sehatplus.in/wp-content/uploads/2024/06/bhagyashree.jpg",
    quote: "From 85 kg to 58 kg. I didn't just lose weight — I gained my confidence back.",
    metrics: { label: "Weight", unit: "kg", direction: "down", points: [{ label: "Start", value: 85 }, { label: "2.5 Months", value: 71 }, { label: "5 Months", value: 58 }] },
  },
  {
    name: "Anirudh Kale", subtitle: "Lost 11 Kgs in 3 Months",
    description: "The best part of Dr. Ambika's diet chart is you don't feel a craving for food. I exercised daily for years but never lost weight — reached 88 kgs. The diet not only helped me reduce weight but improved my overall lifestyle and changed the way I look at food.",
    url: "https://www.sehatplus.in/wp-content/uploads/2024/06/kale.jpg",
    quote: "Exercised for years without losing weight. Dr. Ambika's plan changed everything.",
    metrics: { label: "Weight", unit: "kg", direction: "down", points: [{ label: "Start", value: 88 }, { label: "6 Weeks", value: 83 }, { label: "3 Months", value: 77 }] },
  },
  {
    name: "Rajesh Kumar", subtitle: "Lost 23 Kgs in 10 Months",
    description: "I was too obese with multiple health issues, almost opted for bariatric surgery. After consulting Dr. Ambika, there were positive results in just a few months. I lost 23 kgs in 10 months. My BP and diabetic medicines are reduced drastically.",
    url: "https://www.sehatplus.in/wp-content/uploads/2024/06/rajesh.jpg",
    quote: "Lost 23 kgs in 10 months. BP and diabetic medicines reduced drastically.",
    metrics: { label: "Weight", unit: "kg", direction: "down", points: [{ label: "Start", value: 103 }, { label: "5 Months", value: 91 }, { label: "10 Months", value: 80 }] },
  },
  {
    name: "Smita Kate", subtitle: "Lost 9 Kgs in 2 Months",
    description: "I started at around 86kgs and after two months I lost 9 kgs. My double chin is gone, skin complexion has become lighter, acne reduced and hair growth improved. Ambika Ma'am's diet plans use home cooked food without any fancy items.",
    url: "https://www.sehatplus.in/wp-content/uploads/2024/06/smita.jpg",
    quote: "Lost 9 kg in 2 months. Double chin gone, skin lighter, acne reduced, hair improved.",
    metrics: { label: "Weight", unit: "kg", direction: "down", points: [{ label: "Start", value: 86 }, { label: "1 Month", value: 81 }, { label: "2 Months", value: 77 }] },
  },
  {
    name: "Riya Bora", subtitle: "Lost 3 Kgs in 3 Months",
    description: "Hi, I am Reya Bora. I am 8 years old. I lost 3kgs in 3 months under Dr. Ambika Nair's guidance. She taught me portion control and how to follow a nice healthy diet. Now I can guide people what to eat and what not!",
    url: "https://www.sehatplus.in/wp-content/uploads/2024/06/riya-1.jpg",
    quote: "I am 8 years old and lost 3 kgs in 3 months. Now I guide others what to eat!",
    metrics: { label: "Weight", unit: "kg", direction: "down", points: [{ label: "Start", value: 25 }, { label: "6 Weeks", value: 23.5 }, { label: "3 Months", value: 22 }] },
  },
  {
    name: "Rajendra Kulkarni", subtitle: "Lost 14 Kgs in 4 Months",
    description: "My weight was 96 kgs with breathlessness and lack of energy. After consulting Dr. Ambika, my life changed completely. Her diet plan was simple and easy — I lost 14 kgs in 4 months. Breathing issues completely stopped. Digestion improved.",
    url: "https://www.sehatplus.in/wp-content/uploads/2024/06/rajendra-kulkarni.jpg",
    quote: "Lost 14 kg in 4 months. Breathlessness gone. Digestion improved. Very happy!",
    metrics: { label: "Weight", unit: "kg", direction: "down", points: [{ label: "Start", value: 96 }, { label: "2 Months", value: 89 }, { label: "4 Months", value: 82 }] },
  },
  {
    name: "Mohini Atre", subtitle: "Remarkable Health Improvement",
    description: "I have been with Ambika Madam for only 2 months. No fancy diet, no protein shakes — just home ingredients. Within 1.5 months my reports showed a difference. The right food at the right time with the right exercise — that is the secret she taught me.",
    url: "https://www.sehatplus.in/wp-content/uploads/2024/06/Onkar.jpg",
    quote: "No fancy diet, just home ingredients. Reports improved in just 1.5 months!",
    metrics: { label: "Blood Sugar", unit: "mg/dL", direction: "down", points: [{ label: "Start", value: 180 }, { label: "6 Weeks", value: 145 }, { label: "2 Months", value: 110 }] },
  },
  {
    name: "Archana Boundia", subtitle: "Lost 7 Kgs in 7 Months",
    description: "My weight was 76 kgs and now 69 kgs. Fat reduced, skin improved remarkably. Most importantly, my HbA1c dropped from 8.00 to 6.1 and medicines were reduced. People say I look like I did 13 years ago — before my wedding!",
    url: "https://www.sehatplus.in/wp-content/uploads/2024/06/pritam-768x547.jpg",
    quote: "HbA1c from 8.0 to 6.1. People say I look like I did 13 years ago!",
    metrics: { label: "HbA1c", unit: "%", direction: "down", points: [{ label: "Start", value: 8.0 }, { label: "3.5 Months", value: 7.1 }, { label: "7 Months", value: 6.1 }] },
  },
];

/* ── GraphOverlay ─────────────────────────────────────────────── */
const GraphOverlay = ({ metrics, quote }) => {
  const pts = metrics.points;
  const vals = pts.map(p => p.value);
  const minV = Math.min(...vals);
  const maxV = Math.max(...vals);
  const W = 280; const H = 150; const padX = 24; const padYT = 28; const padYB = 36;
  const chartH = H - padYT - padYB;
  const getX = (i) => padX + (i / (pts.length - 1)) * (W - padX * 2);
  const getY = (v) => padYT + (1 - (maxV === minV ? 0.5 : (v - minV) / (maxV - minV))) * chartH;
  const d = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${getX(i).toFixed(1)} ${getY(p.value).toFixed(1)}`).join(' ');
  const last = pts[pts.length - 1];
  const arrow = metrics.direction === 'down' ? '↘' : '↗';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="absolute inset-0 flex flex-col justify-between p-5"
      style={{ background: 'rgba(0,0,0,0.18)' }}
    >
      {/* Top metric */}
      <div>
        <div className="flex items-baseline gap-1.5">
          <span className="text-white font-bold" style={{ fontSize: '2rem', lineHeight: 1 }}>{last.value}</span>
          <span className="text-white/80 text-base">{metrics.unit}</span>
        </div>
        <div className="flex items-center gap-1 text-white/70 text-sm mt-0.5">
          <span>{metrics.label}</span>
          <span className="text-lg">{arrow}</span>
        </div>
      </div>

      {/* SVG chart */}
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ overflow: 'visible' }}>
        {/* Animated line */}
        <motion.path
          d={d} fill="none" stroke="white" strokeWidth="2"
          strokeLinecap="round" strokeLinejoin="round"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.15 }}
        />
        {pts.map((p, i) => (
          <g key={i}>
            <motion.circle cx={getX(i)} cy={getY(p.value)} r="5" fill="white"
              initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.4 + i * 0.18, duration: 0.25 }}
            />
            <motion.text
              x={getX(i)} y={H - 2}
              textAnchor={i === 0 ? 'start' : i === pts.length - 1 ? 'end' : 'middle'}
              fill="white" fontSize="11" opacity={0.85}
              initial={{ opacity: 0 }} animate={{ opacity: 0.85 }}
              transition={{ delay: 0.55 + i * 0.18 }}
            >
              {p.value} {metrics.unit}
            </motion.text>
          </g>
        ))}
      </svg>

      {/* Quote */}
      {quote && (
        <motion.p
          className="text-white text-xs leading-snug font-medium"
          initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.3 }}
        >
          {quote}
        </motion.p>
      )}
    </motion.div>
  );
};

/* ── GalleryCard ──────────────────────────────────────────────── */
const GalleryCard = ({ img, i }) => {
  const [active, setActive] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="bg-white rounded-2xl overflow-hidden shadow-sm border border-charcoal/5 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 cursor-pointer"
      onClick={() => setActive(v => !v)}
    >
      {/* Image + overlay */}
      <div className="aspect-[4/3] w-full relative bg-muted/30 overflow-hidden">
        <img
          src={img.url}
          alt={`${img.name} transformation`}
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out ${active ? 'scale-110 blur-sm brightness-50' : 'group-hover:scale-105'}`}
          loading="lazy"
        />
        {/* Hover hint */}
        {!active && (
          <div className="absolute inset-0 flex items-end justify-center pb-4 opacity-0 hover:opacity-100 transition-opacity duration-300">
            <span className="text-white text-xs bg-black/50 backdrop-blur-sm px-3 py-1.5 rounded-full font-medium">
              Tap to see analytics
            </span>
          </div>
        )}
        {/* Analytics overlay */}
        <AnimatePresence>
          {active && img.metrics && <GraphOverlay metrics={img.metrics} quote={img.quote} />}
        </AnimatePresence>
        {/* Close button */}
        {active && (
          <button
            className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white text-sm hover:bg-white/40 transition-colors"
            onClick={e => { e.stopPropagation(); setActive(false); }}
          >
            ✕
          </button>
        )}
      </div>
      {/* Text */}
      <div className="p-6 text-left">
        <h4 className="font-serif text-lg text-charcoal">{img.name}</h4>
        {img.subtitle && <p className="text-xs font-semibold text-primary uppercase tracking-wider mt-1 mb-2">{img.subtitle}</p>}
        {img.description && <p className="text-sm text-charcoal/60 leading-relaxed">{img.description}</p>}
      </div>
    </motion.div>
  );
};

/* ── Stats bar sub-component ─────────────────────────────────── */
const StatsBar = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <section ref={ref} className="py-12 border-y border-charcoal/10 bg-muted/20">
      <div className="w-full max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 15 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.1, ease: 'easeOut' }}
                className="text-center"
              >
                <Icon className="w-6 h-6 text-primary mx-auto mb-3" strokeWidth={1.5} />
                <p className="font-serif text-3xl md:text-4xl text-charcoal mb-1">
                  {inView && <CountUp end={s.end} suffix={s.suffix} />}
                </p>
                <p className="text-sm text-charcoal/60">{s.label}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

/* ── Page ────────────────────────────────────────────────────── */
const Transformations = () => {
  const navigate = useNavigate();

  return (
    <main className="min-h-screen bg-background">
      <SEO
        title="Patient Transformations"
        path="/transformations"
        description="Real patient transformation stories from Sehat Plus — weight loss, diabetes reversal, hormonal balance, and more. See how clinical nutrition changes lives."
      />

      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-gradient-to-b from-muted/50 to-background">
        <div className="w-full max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="text-center max-w-3xl mx-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-6"
            >
              <Heart className="w-4 h-4" strokeWidth={1.5} />
              <span className="text-sm font-medium tracking-wide">Real Results</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal mb-6"
            >
              Stories of Transformation
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg md:text-xl text-charcoal/60 leading-relaxed"
            >
              Not dramatic before-and-after photos — but meaningful, measurable shifts that change
              lives. Every journey is unique, guided by science, and built to last.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ── Stats bar ────────────────────────────────────── */}
      <StatsBar />

      {/* ── Patient Journeys ─────────────────────────────── */}
      <section className="py-20 md:py-28">
        <div className="w-full max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-3xl md:text-4xl text-charcoal mb-4">
              Patient Journeys
            </h2>
            <p className="text-charcoal/60 max-w-xl mx-auto">
              Each story represents a partnership between patient commitment and clinical guidance.
            </p>
          </motion.div>

          <div className="space-y-16">
            {journeys.map((j, i) => (
              <motion.div
                key={j.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, delay: i * 0.05, ease: 'easeOut' }}
                className="bg-background border border-charcoal/10 rounded-2xl overflow-hidden hover:border-primary/20 transition-all duration-500"
              >
                {/* Card top */}
                <div className="p-8 md:p-10 border-b border-charcoal/10">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                    <div>
                      <h3 className="font-serif text-2xl md:text-3xl text-charcoal mb-2">
                        {j.name}, {j.age}
                      </h3>
                      <div className="flex flex-wrap items-center gap-3 text-sm text-charcoal/60">
                        <span className="px-3 py-1 rounded-full bg-primary/10 text-primary font-medium text-xs">
                          {j.condition}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" strokeWidth={1.5} />
                          {j.duration} journey
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-charcoal/70 leading-relaxed mb-6 max-w-3xl">{j.story}</p>

                  {/* Quote */}
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                    className="flex items-start gap-3 p-4 bg-muted/30 rounded-xl"
                  >
                    <Quote className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                    <p className="font-serif text-charcoal/80 italic">"{j.quote}"</p>
                  </motion.div>
                </div>

                {/* Card bottom */}
                <div className="p-8 md:p-10 bg-muted/20">
                  <h4 className="text-sm font-medium text-charcoal/50 uppercase tracking-wider mb-6 flex items-center gap-2">
                    <TrendingDown className="w-4 h-4" />
                    Health Metrics Improvement
                  </h4>

                  {/* Metrics */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    {j.metrics.map((m, mi) => (
                      <motion.div
                        key={m.label}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.1 + mi * 0.1 }}
                        className="bg-background rounded-xl p-5 border border-charcoal/8 hover:border-primary/20 transition-colors duration-300"
                      >
                        <p className="text-xs font-medium text-charcoal/50 uppercase tracking-wider mb-3">
                          {m.label}
                        </p>
                        <div className="flex items-end justify-between gap-4">
                          <div>
                            <p className="text-sm text-charcoal/40 line-through">{m.before}</p>
                            <p className="font-serif text-2xl text-charcoal">{m.after}</p>
                          </div>
                          <div className="flex items-center gap-1 text-primary font-medium">
                            <TrendingDown className="w-4 h-4" strokeWidth={2} />
                            <span className="text-sm">{m.change}</span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Highlights */}
                  <div>
                    <h4 className="text-sm font-medium text-charcoal/50 uppercase tracking-wider mb-4">
                      Key Outcomes
                    </h4>
                    <ul className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {j.highlights.map((h, hi) => (
                        <motion.li
                          key={h}
                          initial={{ opacity: 0, x: -5 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: 0.1 + hi * 0.05 }}
                          className="flex items-center gap-2 text-sm text-charcoal/70"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                          {h}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Before & After Gallery ───────────────────────────── */}
      <section className="py-20 md:py-28 bg-muted/10">
        <div className="w-full max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-3xl md:text-4xl text-charcoal mb-4">
              Visual Transformations
            </h2>
            <p className="text-charcoal/60 max-w-xl mx-auto">
              A testament to the dedication of our patients and the power of clinical nutrition. 
              Real progress you can see.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {beforeAfterImages.map((img, i) => (
              <GalleryCard key={img.name} img={img} i={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Words of Trust ───────────────────────────────── */}
      <section className="py-20 md:py-28 bg-muted/30">
        <div className="w-full max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-3xl md:text-4xl text-charcoal mb-4">Words of Trust</h2>
            <p className="text-charcoal/60 max-w-xl mx-auto">
              From patients, families, and healthcare professionals.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {trustQuotes.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.1, ease: 'easeOut' }}
                className="bg-background border border-charcoal/10 rounded-xl p-8 hover:border-primary/20 transition-all duration-500 group"
              >
                <Quote
                  className="w-8 h-8 text-primary/30 mb-4 group-hover:text-primary/50 transition-colors duration-500"
                  strokeWidth={1}
                />
                <p className="text-charcoal/70 leading-relaxed mb-6">"{t.quote}"</p>
                <div>
                  <p className="font-medium text-charcoal">{t.name}</p>
                  <p className="text-sm text-charcoal/50">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Disclaimer ───────────────────────────────────── */}
      <div className="py-12 border-t border-charcoal/10">
        <p className="text-xs text-center text-charcoal/40 max-w-2xl mx-auto px-6 leading-relaxed">
          Individual results vary based on starting health status, adherence to recommendations, and
          underlying medical conditions. All patient stories shared with consent. Names may be
          changed to protect privacy. Sehat Plus provides nutritional guidance as part of
          comprehensive healthcare — not as a replacement for medical treatment.
        </p>
      </div>

      {/* ── CTA ──────────────────────────────────────────── */}
      <section className="py-20 bg-gradient-to-b from-background to-muted/30">
        <div className="w-full max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-serif text-3xl md:text-4xl text-charcoal mb-4">
              Begin Your Transformation
            </h2>
            <p className="text-charcoal/60 mb-8 max-w-xl mx-auto">
              Every journey starts with a single step. Let us understand your unique health needs
              and create a plan that works for your life.
            </p>
            <button
              onClick={() => navigate('/contact')}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary text-white text-sm font-medium hover:bg-primary/90 hover:-translate-y-0.5 hover:shadow-xl shadow-lg transition-all duration-500"
            >
              Book a Consultation
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>
      </section>

    </main>
  );
};

export default Transformations;
