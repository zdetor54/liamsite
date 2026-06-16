import {
  Armchair,
  Eye,
  Keyboard,
  LampDesk,
  Monitor,
  Move3d,
  Ruler,
  type LucideIcon,
} from "lucide-react";

export type AnswerValue = "yes" | "partly" | "no" | "na";

export type AssessmentQuestion = {
  id: string;
  prompt: string;
  detail: string;
  weight: number;
  fix: string;
  allowNotApplicable?: boolean;
};

export type AssessmentSection = {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  icon: LucideIcon;
  questions: AssessmentQuestion[];
};

export type Answers = Record<string, AnswerValue>;

export const answerLabels: Record<AnswerValue, string> = {
  yes: "Yes",
  partly: "Partly",
  no: "No",
  na: "N/A",
};

export const answerScores: Record<AnswerValue, number | null> = {
  yes: 1,
  partly: 0.5,
  no: 0,
  na: null,
};

export const sections: AssessmentSection[] = [
  {
    id: "chair",
    title: "Chair and Lower Body Support",
    shortTitle: "Chair",
    description: "Check whether your seated position supports your spine, legs, and feet.",
    icon: Armchair,
    questions: [
      {
        id: "chair-feet",
        prompt: "Can your feet rest flat on the floor or on a stable footrest?",
        detail: "Your thighs should feel supported without pressure behind the knees.",
        weight: 3,
        fix: "Adjust chair height or add a footrest so your feet are supported and thighs sit roughly parallel to the floor.",
      },
      {
        id: "chair-back",
        prompt: "Does the chair support your lower back while you sit upright?",
        detail: "You should not need to perch forward to reach your keyboard or screen.",
        weight: 3,
        fix: "Use the backrest or add lumbar support so your lower back stays supported during normal work.",
      },
      {
        id: "chair-shoulders",
        prompt: "Are your shoulders relaxed with elbows close to your body?",
        detail: "Armrests should help without pushing your shoulders upward.",
        weight: 2,
        fix: "Lower armrests or move closer to the desk so elbows stay near your sides and shoulders can drop naturally.",
      },
    ],
  },
  {
    id: "desk",
    title: "Desk Height and Clearance",
    shortTitle: "Desk",
    description: "Make sure the desk allows a neutral seated posture and enough room to move.",
    icon: Ruler,
    questions: [
      {
        id: "desk-clearance",
        prompt: "Is there enough clear space under the desk for your legs and feet?",
        detail: "Stored items should not force twisting, reaching, or cramped leg positions.",
        weight: 2,
        fix: "Clear storage from under the desk so your legs fit comfortably and you can sit square to the workstation.",
      },
      {
        id: "desk-height",
        prompt: "Can your forearms sit around desk height without raising your shoulders?",
        detail: "The desk should not force shrugged shoulders or sharply bent wrists.",
        weight: 3,
        fix: "Adjust chair or desk height; use a footrest if the chair must be raised to match the desk.",
      },
      {
        id: "desk-edge",
        prompt: "Are hard desk edges kept away from prolonged wrist or forearm pressure?",
        detail: "Long contact with a sharp edge can create local pressure.",
        weight: 1,
        fix: "Move input devices back from the edge or add padding where wrists and forearms contact the desk.",
      },
    ],
  },
  {
    id: "monitor",
    title: "Monitor Height, Distance, and Alignment",
    shortTitle: "Monitor",
    description: "Check screen placement to reduce neck strain and eye fatigue.",
    icon: Monitor,
    questions: [
      {
        id: "monitor-height",
        prompt: "Is the top of your main screen at or slightly below eye level?",
        detail: "You should not need to tilt your head up or down for normal viewing.",
        weight: 3,
        fix: "Raise or lower the screen so the top edge is at or slightly below eye level.",
      },
      {
        id: "monitor-distance",
        prompt: "Is your monitor roughly an arm's length away?",
        detail: "A typical comfortable range is about 20 to 40 inches from your face.",
        weight: 2,
        fix: "Move the screen closer or farther away until text is readable without leaning or squinting.",
      },
      {
        id: "monitor-center",
        prompt: "Is your main screen centered directly in front of your keyboard and chair?",
        detail: "Your head and neck should stay aligned with your torso.",
        weight: 2,
        fix: "Center the primary screen behind the keyboard so your neck stays straight for most work.",
      },
      {
        id: "monitor-bifocals",
        prompt: "If you wear bifocals, is the monitor low enough for comfortable viewing?",
        detail: "Bifocal users often need the monitor slightly lower to avoid neck extension.",
        weight: 1,
        fix: "Lower the screen slightly so you can read through the correct lens area without tipping your head back.",
        allowNotApplicable: true,
      },
    ],
  },
  {
    id: "input",
    title: "Keyboard and Mouse Position",
    shortTitle: "Input",
    description: "Review hand, wrist, and pointer placement for neutral arm positions.",
    icon: Keyboard,
    questions: [
      {
        id: "input-keyboard",
        prompt: "Is your keyboard directly in front of you?",
        detail: "Your wrists and forearms should line up with the keys you use most.",
        weight: 3,
        fix: "Move the keyboard in front of your torso so both arms can work symmetrically.",
      },
      {
        id: "input-wrists",
        prompt: "Can you type with wrists straight and hands at or slightly below elbow level?",
        detail: "Avoid bent wrists, raised shoulders, or reaching forward to type.",
        weight: 3,
        fix: "Flatten keyboard tilt, adjust height, and bring the keyboard closer until wrists stay straight.",
      },
      {
        id: "input-mouse",
        prompt: "Is your mouse on the same surface and within easy reach?",
        detail: "The pointer should not require stretching, leaning, or shoulder tension.",
        weight: 2,
        fix: "Place the mouse beside the keyboard and adjust sensitivity so it works with a light touch.",
      },
      {
        id: "input-laptop",
        prompt: "If you use a laptop for long sessions, do you use an external keyboard and mouse?",
        detail: "A laptop stand plus separate input devices helps avoid a low screen and cramped posture.",
        weight: 2,
        fix: "For long desk sessions, add an external keyboard and mouse, then raise the laptop screen.",
        allowNotApplicable: true,
      },
    ],
  },
  {
    id: "environment",
    title: "Lighting, Glare, and Reach",
    shortTitle: "Environment",
    description: "Reduce visual strain and unnecessary reaching around the workstation.",
    icon: LampDesk,
    questions: [
      {
        id: "environment-glare",
        prompt: "Is your screen free from distracting glare or bright reflections?",
        detail: "Windows and strong lights should not reflect directly into the display.",
        weight: 2,
        fix: "Reposition the monitor, adjust blinds, or move task lighting until glare is controlled.",
      },
      {
        id: "environment-lighting",
        prompt: "Is the room lighting comfortable for reading the screen and nearby materials?",
        detail: "Lighting should be bright enough to work without causing screen washout.",
        weight: 1,
        fix: "Balance room and task lighting so you can read comfortably without squinting.",
      },
      {
        id: "environment-reach",
        prompt: "Are frequently used objects close enough to reach without leaning?",
        detail: "Phone, notebook, and other repeated-use items should sit inside your normal reach zone.",
        weight: 1,
        fix: "Move frequently used objects closer and stand up for anything outside easy reach.",
      },
    ],
  },
  {
    id: "movement",
    title: "Breaks, Movement, and Posture Variation",
    shortTitle: "Movement",
    description: "Even a well-adjusted workstation needs movement through the day.",
    icon: Move3d,
    questions: [
      {
        id: "movement-breaks",
        prompt: "Do you change posture or take short movement breaks during long work periods?",
        detail: "Staying in one position for hours can still create strain.",
        weight: 3,
        fix: "Add brief standing, walking, or stretch breaks during long focus blocks.",
      },
      {
        id: "movement-eyes",
        prompt: "Do you regularly look away from the screen to rest your eyes?",
        detail: "Frequent visual changes help reduce fatigue during display work.",
        weight: 1,
        fix: "Build in short eye breaks by looking away from the display throughout the day.",
      },
      {
        id: "movement-variation",
        prompt: "Can you alternate between seated and standing or otherwise vary posture?",
        detail: "Variation can be as simple as standing for calls or changing seated posture.",
        weight: 1,
        fix: "Create a few natural posture changes, such as standing for calls or moving between tasks.",
      },
    ],
  },
];

export const allQuestions = sections.flatMap((section) =>
  section.questions.map((question) => ({ ...question, sectionId: section.id })),
);

export function calculateScore(questions: AssessmentQuestion[], answers: Answers) {
  let earned = 0;
  let possible = 0;

  for (const question of questions) {
    const answer = answers[question.id];
    if (!answer) {
      continue;
    }

    const score = answerScores[answer];
    if (score === null) {
      continue;
    }

    possible += question.weight;
    earned += question.weight * score;
  }

  return possible === 0 ? null : Math.round((earned / possible) * 100);
}

export function scoreStatus(score: number | null) {
  if (score === null) {
    return "Not started";
  }
  if (score >= 85) {
    return "Good";
  }
  if (score >= 65) {
    return "Needs attention";
  }
  return "High priority";
}

export function getPriorityActions(answers: Answers) {
  return allQuestions
    .filter((question) => {
      const answer = answers[question.id];
      return answer === "no" || answer === "partly";
    })
    .sort((a, b) => {
      const answerA = answers[a.id];
      const answerB = answers[b.id];
      const answerPenaltyA = answerA === "no" ? 2 : 1;
      const answerPenaltyB = answerB === "no" ? 2 : 1;
      return b.weight * answerPenaltyB - a.weight * answerPenaltyA;
    })
    .slice(0, 8);
}
