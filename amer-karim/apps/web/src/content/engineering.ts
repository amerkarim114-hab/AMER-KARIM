export interface Concept {
  termEn: string;
  termAr: string;
  definitionEn: string;
  definitionAr: string;
}

export interface Topic {
  slug: string;
  titleEn: string;
  titleAr: string;
  summaryEn: string;
  summaryAr: string;
  level: 1 | 2 | 3;
  concepts: Concept[];
  calculator?: 'ohms-law' | 'projectile' | 'beam-deflection' | 'gear-ratio';
  resources: { title: string; url: string; kind: 'article' | 'video' | 'tool' }[];
}

export const topics: Topic[] = [
  {
    slug: 'circuits',
    titleEn: 'DC circuits',
    titleAr: 'الدوائر الكهربائية المستمرة',
    summaryEn: 'Voltage, current and resistance in series and parallel networks, and where the power goes.',
    summaryAr: 'الجهد والتيار والمقاومة في التوصيل على التوالي والتوازي، وأين تذهب القدرة.',
    level: 1,
    calculator: 'ohms-law',
    concepts: [
      { termEn: 'Ohm’s law', termAr: 'قانون أوم', definitionEn: 'The current through a conductor is proportional to the voltage across it, with resistance as the constant.', definitionAr: 'التيار المار في موصل يتناسب طرديًا مع الجهد عبره، والمقاومة هي ثابت التناسب.' },
      { termEn: 'Series', termAr: 'توالي', definitionEn: 'One path: the same current flows through every element and the voltages add.', definitionAr: 'مسار واحد: نفس التيار يمر في كل عنصر والجهود تتجمع.' },
      { termEn: 'Parallel', termAr: 'توازي', definitionEn: 'Several paths: the voltage is the same across each branch and the currents add.', definitionAr: 'مسارات متعددة: الجهد واحد على كل فرع والتيارات تتجمع.' },
    ],
    resources: [
      { title: 'All About Circuits — DC volume', url: 'https://www.allaboutcircuits.com/textbook/direct-current/', kind: 'article' },
      { title: 'Falstad circuit simulator', url: 'https://www.falstad.com/circuit/', kind: 'tool' },
    ],
  },
  {
    slug: 'mechanics',
    titleEn: 'Motion and forces',
    titleAr: 'الحركة والقوى',
    summaryEn: 'Kinematics, Newton’s laws and projectiles, with the equations that connect them.',
    summaryAr: 'علم الحركة وقوانين نيوتن والمقذوفات، مع المعادلات التي تربطها.',
    level: 1,
    calculator: 'projectile',
    concepts: [
      { termEn: 'Acceleration', termAr: 'التسارع', definitionEn: 'The rate at which velocity changes; constant acceleration keeps the equations simple.', definitionAr: 'معدل تغير السرعة، والتسارع الثابت يبقي المعادلات بسيطة.' },
      { termEn: 'Inertia', termAr: 'القصور الذاتي', definitionEn: 'A body keeps its velocity unless a net external force acts on it.', definitionAr: 'الجسم يحتفظ بسرعته ما لم تؤثر عليه قوة خارجية محصلة.' },
    ],
    resources: [{ title: 'HyperPhysics — mechanics', url: 'http://hyperphysics.phy-astr.gsu.edu/hbase/hframe.html', kind: 'article' }],
  },
  {
    slug: 'structures',
    titleEn: 'Beams and structures',
    titleAr: 'الكمرات والمنشآت',
    summaryEn: 'Bending, deflection and how a section resists load.',
    summaryAr: 'الانحناء والترخيم وكيف تقاوم القطاعات الأحمال.',
    level: 2,
    calculator: 'beam-deflection',
    concepts: [
      { termEn: 'Second moment of area', termAr: 'عزم القصور الذاتي للقطاع', definitionEn: 'A section property that measures how far material sits from the neutral axis, and therefore how stiff the beam is.', definitionAr: 'خاصية للقطاع تقيس بُعد المادة عن المحور المتعادل، وبالتالي صلابة الكمرة.' },
      { termEn: 'Deflection', termAr: 'الترخيم', definitionEn: 'The displacement of a beam under load; for a simply supported beam it grows with the cube of the span.', definitionAr: 'إزاحة الكمرة تحت الحمل، وتزيد مع مكعب البحر للكمرة البسيطة.' },
    ],
    resources: [{ title: 'Engineering ToolBox — beam formulas', url: 'https://www.engineeringtoolbox.com/beam-stress-deflection-d_1312.html', kind: 'article' }],
  },
  {
    slug: 'machines',
    titleEn: 'Gears and machines',
    titleAr: 'التروس والآلات',
    summaryEn: 'Ratios, torque and speed in geared systems.',
    summaryAr: 'النسب والعزم والسرعة في الأنظمة المسننة.',
    level: 2,
    calculator: 'gear-ratio',
    concepts: [
      { termEn: 'Gear ratio', termAr: 'نسبة التعشيق', definitionEn: 'The ratio of teeth between two meshing gears; it trades speed for torque.', definitionAr: 'نسبة عدد الأسنان بين ترسين متعشقين، وتقايض السرعة بالعزم.' },
      { termEn: 'Torque', termAr: 'العزم', definitionEn: 'A force applied at a distance from an axis, measured in newton-metres.', definitionAr: 'قوة مؤثرة على مسافة من محور، وتُقاس بالنيوتن متر.' },
    ],
    resources: [{ title: 'MIT OpenCourseWare — kinematics of mechanisms', url: 'https://ocw.mit.edu/courses/2-001-mechanics-materials-i-fall-2006/', kind: 'article' }],
  },
];

export function findTopic(slug: string): Topic | undefined {
  return topics.find((topic) => topic.slug === slug);
}
