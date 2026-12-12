import {
  LANGUAGE_TRACKS,
  LANGUAGE_CATEGORIES,
  getLanguageTrack,
  type LanguageTrack,
  type LanguageCategory,
} from './dcode-languages';
import {
  getConceptsForLanguage,
  getExercisesForLanguage as getFullExercisesForLanguage,
  getSyntaxProfile,
  getTrackStats,
  type LanguageConcept,
  type LessonAlignedExercise,
  type LanguageSyntaxProfile,
} from './dcode-curriculum';

export {
  LANGUAGE_TRACKS,
  LANGUAGE_CATEGORIES,
  getLanguageTrack,
  getConceptsForLanguage,
  getSyntaxProfile,
  getTrackStats,
  type LanguageTrack,
  type LanguageCategory,
  type LanguageConcept,
  type LessonAlignedExercise,
  type LanguageSyntaxProfile,
};

export interface DiagnosticQuestion {
  id: string;
  topic: string;
  islandId: string;
  prompt: string;
  code: string;
  options: string[];
  correct: number;
  explain: string;
}

export interface IslandLesson {
  id: string;
  title: string;
  duration: string;
}

export interface Island {
  id: string;
  title: string;
  topic: string;
  subtitle: string;
  masteryPct: number;
  statusLabel: string;
  colorClass: string;
  badgeClass: string;
  iconName: 'terminal' | 'package' | 'git-branch' | 'repeat' | 'columns' | 'cog';
  symbol: string;
  theme: string;
  guideEnv: 'loops' | 'variables' | 'conditions' | 'arrays';
  lessons: IslandLesson[];
}

export interface LessonChapter {
  title: string;
  objectives: string[];
  prereq: string;
  intro?: string;
  body: string;
  syntax?: string;
  annotations?: { code: string; desc: string }[];
  code?: string;
  output?: string;
  traceTable?: { pass: string; i: string; cond: string; action: string }[];
  mistakes?: { title: string; bad: string; good: string; note: string }[];
  callout?: { tone: 'info' | 'success'; text: string };
  checkpoint?: {
    question: string;
    code: string;
    options: string[];
    correct: number;
    explain: string;
  };
}

export interface Exercise {
  id: string;
  number?: number;
  topic: string;
  islandId: string;
  lessonId?: string;
  concept?: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Hard';
  title: string;
  description: string;
  constraints: string;
  inputFormat: string;
  outputFormat: string;
  sampleExplain: string;
  starter: string;
  hints: string[];
}

export function getIslandsForLanguage(languageId?: string): Island[] {
  const track = getLanguageTrack(languageId);
  const profile = getSyntaxProfile(track.id);
  if (track.id === 'c') return ISLANDS;

  return ISLANDS.map((isl) => {
    if (isl.id === 'intro-c') {
      return {
        ...isl,
        title: `${track.name} Foundations`,
        topic: `${track.name} Foundations`,
        theme: `Strong baseline in ${track.name} entry structure and standard console output.`,
        lessons: [
          {
            id: 'first-program',
            title: `Your first ${track.name} program`,
            duration: '8 min',
          },
          {
            id: 'program-structure',
            title: `${track.name} program structure`,
            duration: '10 min',
          },
          {
            id: 'input-output',
            title: `Input and output in ${track.name}`,
            duration: '12 min',
          },
        ],
      };
    }
    if (isl.id === 'loops') {
      return {
        ...isl,
        symbol: track.fixedOpLabel.replace(/\s*\(.*?\)/, ''),
        lessons: isl.lessons.map((l) =>
          l.id === 'for-loops'
            ? {
                ...l,
                title: `Understanding Loop Boundaries in ${track.name}`,
              }
            : l
        ),
      };
    }
    if (isl.id === 'arrays') {
      return {
        ...isl,
        title: profile.arraysLabel,
        topic: profile.arraysLabel,
        theme: `Combine ${track.name} loop boundaries with collections and indexing.`,
      };
    }
    if (isl.id === 'functions') {
      return {
        ...isl,
        theme: `Package boundary loops into reusable ${track.name} functions.`,
      };
    }
    return isl;
  });
}

export const ONBOARDING_QUESTIONS = [
  {
    key: 'goal' as const,
    title: 'What brings you to DCode?',
    opts: [
      'University computer science coursework',
      'Learning C programming from scratch',
      'Fixing logic gaps and preparing for coding exams',
      'Preparing for programming competitions (Huawei ICT)',
    ],
  },
  {
    key: 'experience' as const,
    title: 'What is your current coding experience?',
    opts: [
      'No programming experience',
      'Know basic syntax but struggle with logic',
      'Some independent coding experience',
    ],
  },
  {
    key: 'preference' as const,
    title: 'How do you learn best?',
    opts: [
      'Step-by-step visual execution',
      'Short concept modules with examples',
      'Socratic AI hints instead of spoilers',
      'A balanced 5-stage adaptive cycle',
    ],
  },
  {
    key: 'availability' as const,
    title: 'How much time can you study each session?',
    opts: ['5-minute quick check', '15 minutes', '30 minutes or more'],
  },
  {
    key: 'difficulty' as const,
    title: 'Which part feels hardest right now?',
    opts: [
      'Understanding loop stop boundaries (< vs <=)',
      'Tracing variable values step by step',
      'Translating word problems into C logic',
      'Debugging failing test cases',
      'Bridging theory to independent coding',
    ],
  },
];

export const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  {
    id: 'q1',
    topic: 'C Foundations',
    islandId: 'intro-c',
    prompt: 'What will this C program print to the console?',
    code: `#include <stdio.h>\nint main() {\n    printf("Ready to code!");\n    return 0;\n}`,
    options: [
      'Ready to code!',
      'printf("Ready to code!");',
      '0',
      'Nothing prints because of return 0',
    ],
    correct: 0,
    explain:
      'printf() writes the string inside quotes to stdout before return 0 exits main().',
  },
  {
    id: 'q2',
    topic: 'Variables & Types',
    islandId: 'variables',
    prompt: 'What is the final value of score after these two lines execute?',
    code: `int score = 10;\nscore = score + 5;`,
    options: ['10', '5', '15', 'Error: score is already declared'],
    correct: 2,
    explain:
      'Assignment reads score (10), computes 10 + 5, and stores 15 back into score.',
  },
  {
    id: 'q3',
    topic: 'Conditionals',
    islandId: 'conditions',
    prompt: 'Which message is printed when temp is 18?',
    code: `int temp = 18;\nif (temp >= 25) {\n    printf("Warm");\n} else {\n    printf("Cool");\n}`,
    options: ['Warm', 'Cool', 'WarmCool', 'Nothing'],
    correct: 1,
    explain:
      'Because 18 >= 25 is false, C skips the if block and executes the else block.',
  },
  {
    id: 'q4',
    topic: 'For Loops & Boundaries',
    islandId: 'loops',
    prompt: 'How many times will "Hello" print?',
    code: `for (int i = 1; i < 5; i++) {\n    printf("Hello\\n");\n}`,
    options: ['3 times', '4 times', '5 times', 'Infinite loop'],
    correct: 1,
    explain:
      'i starts at 1 and increments while i < 5 (1, 2, 3, 4) — stopping right before 5, so Hello prints 4 times.',
  },
  {
    id: 'q5',
    topic: 'Arrays & Strings',
    islandId: 'arrays',
    prompt: 'Which expression reads the value 30 from this array?',
    code: `int nums[4] = {10, 20, 30, 40};`,
    options: ['nums[3]', 'nums[2]', 'nums(2)', 'nums[30]'],
    correct: 1,
    explain:
      'C arrays start at index 0: nums[0] is 10, nums[1] is 20, and nums[2] is 30.',
  },
  {
    id: 'q6',
    topic: 'Functions',
    islandId: 'functions',
    prompt: 'What value does doubleNum(6) return?',
    code: `int doubleNum(int n) {\n    return n * 2;\n}`,
    options: ['6', '8', '12', 'n * 2'],
    correct: 2,
    explain:
      'Calling doubleNum(6) binds 6 to parameter n and returns 6 * 2 = 12.',
  },
];

export const ISLANDS: Island[] = [
  {
    id: 'intro-c',
    title: 'C Foundations',
    topic: 'C Foundations',
    subtitle: 'Mastered · 96%',
    masteryPct: 96,
    statusLabel: 'Mastered',
    colorClass: 'bg-success-light border-success text-light-on-surface',
    badgeClass: 'bg-success text-light-on-primary',
    iconName: 'terminal',
    symbol: 'main()',
    theme:
      'Strong baseline in C entry structure, headers, and standard console output.',
    guideEnv: 'variables',
    lessons: [
      { id: 'first-program', title: 'Your first C program', duration: '8 min' },
      {
        id: 'program-structure',
        title: 'Program structure & main()',
        duration: '10 min',
      },
      {
        id: 'input-output',
        title: 'Input and output with printf',
        duration: '12 min',
      },
    ],
  },
  {
    id: 'variables',
    title: 'Variables & Types',
    topic: 'Variables & Types',
    subtitle: 'Mastered · 92%',
    masteryPct: 92,
    statusLabel: 'Mastered',
    colorClass: 'bg-gold-light border-gold text-light-on-surface',
    badgeClass: 'bg-warning text-light-on-primary',
    iconName: 'package',
    symbol: 'int x = 5;',
    theme:
      'Mastered typed memory storage boxes, assignments, and arithmetic updates.',
    guideEnv: 'variables',
    lessons: [
      {
        id: 'vars-constants',
        title: 'Variables and constants',
        duration: '10 min',
      },
      {
        id: 'data-types',
        title: 'Data types (int, float, char)',
        duration: '12 min',
      },
      { id: 'arithmetic', title: 'Arithmetic operators', duration: '10 min' },
    ],
  },
  {
    id: 'conditions',
    title: 'Conditionals',
    topic: 'Conditionals',
    subtitle: 'Mastered · 85%',
    masteryPct: 85,
    statusLabel: 'Mastered',
    colorClass:
      'bg-light-primary-container border-light-primary text-light-on-surface',
    badgeClass: 'bg-light-primary text-light-on-primary',
    iconName: 'git-branch',
    symbol: 'if (x >= 50)',
    theme:
      'Solid grasp of boolean expressions, relational comparisons, and if-else paths.',
    guideEnv: 'conditions',
    lessons: [
      { id: 'if-statements', title: 'If statements', duration: '10 min' },
      { id: 'if-else', title: 'If-else branching', duration: '12 min' },
      {
        id: 'logical-ops',
        title: 'Logical operators (&&, ||)',
        duration: '14 min',
      },
    ],
  },
  {
    id: 'loops',
    title: 'For Loops & Boundaries',
    topic: 'For Loops & Boundaries',
    subtitle: 'Recommended · 62%',
    masteryPct: 62,
    statusLabel: 'Current Focus',
    colorClass:
      'bg-light-secondary-container border-light-secondary text-light-on-surface',
    badgeClass: 'bg-light-secondary text-light-on-secondary',
    iconName: 'repeat',
    symbol: 'i <= n',
    theme:
      'Recommended next module: fix off-by-one stop conditions (< vs <=) across counting and accumulator loops.',
    guideEnv: 'loops',
    lessons: [
      {
        id: 'for-loops',
        title: 'Understanding for Loop Boundaries in C',
        duration: '15 min',
      },
      { id: 'while-loops', title: 'While loops', duration: '14 min' },
      { id: 'nested-loops', title: 'Nested loops', duration: '16 min' },
    ],
  },
  {
    id: 'arrays',
    title: 'Arrays & Strings',
    topic: 'Arrays & Strings',
    subtitle: 'Not Started · 30%',
    masteryPct: 30,
    statusLabel: 'Locked / Up Next',
    colorClass: 'bg-bloo-sky-light border-bloo-sky text-light-on-surface',
    badgeClass: 'bg-light-primary text-light-on-primary',
    iconName: 'columns',
    symbol: 'arr[0..4]',
    theme:
      'Combine loop boundaries with zero-indexed arrays once For Loops & Boundaries is mastered.',
    guideEnv: 'arrays',
    lessons: [
      { id: 'array-basics', title: 'Array fundamentals', duration: '12 min' },
      {
        id: 'access-elements',
        title: 'Accessing elements by index',
        duration: '10 min',
      },
      {
        id: 'traverse-arrays',
        title: 'Traversing arrays with loops',
        duration: '15 min',
      },
    ],
  },
  {
    id: 'functions',
    title: 'Functions',
    topic: 'Functions',
    subtitle: 'Up Next · 48%',
    masteryPct: 48,
    statusLabel: 'Up Next',
    colorClass:
      'bg-light-tertiary-container border-light-tertiary text-light-on-surface',
    badgeClass: 'bg-light-tertiary text-light-on-tertiary',
    iconName: 'cog',
    symbol: 'return sum;',
    theme:
      'Package boundary loops into reusable C functions like sum_evens(int n).',
    guideEnv: 'loops',
    lessons: [
      { id: 'defining-fns', title: 'Defining functions', duration: '12 min' },
      {
        id: 'params-args',
        title: 'Parameters and arguments',
        duration: '14 min',
      },
      { id: 'return-values', title: 'Return values', duration: '12 min' },
    ],
  },
];

export const FOR_LOOP_CHAPTERS: LessonChapter[] = [
  {
    title: '1. Why Loop Boundaries Matter',
    objectives: [
      'Distinguish initialization, stop condition, and update',
      'Spot why < 5 stops right before 5 while <= 5 includes 5',
    ],
    prereq: 'Variables & Conditionals',
    intro:
      'Most beginner loop bugs are not syntax errors—your program compiles and runs, yet stops one step too early or one step too late.',
    body: 'In C, a for loop controls every pass using three parts: initialization (int i = 1), stop condition (i < 5 vs. i <= 5), and increment (i++). Understanding that stop boundary lets you predict exact output before pressing Run.',
    callout: {
      tone: 'info',
      text: 'Key boundary rule: < 5 stops right before 5 (last value is 4), whereas <= 5 includes 5 (last value is 5).',
    },
  },
  {
    title: '2. Anatomy of a C For Loop',
    objectives: [
      'Read initialization, stop condition, and increment cleanly',
      'Connect each control expression to its role at runtime',
    ],
    prereq: 'Chapter 1',
    intro:
      'C places all three loop controls inside parentheses right after the for keyword:',
    body: 'Read each slot left to right in plain English:',
    syntax: `for (int i = 1; i <= 5; i++) {\n    printf("%d\\n", i);\n}`,
    annotations: [
      {
        code: 'int i = 1;',
        desc: 'Initialization — runs once at the start, setting counter i to 1.',
      },
      {
        code: 'i <= 5;',
        desc: 'Stop Condition — tested before every pass. When false, the loop exits.',
      },
      {
        code: 'i++',
        desc: 'Increment — runs after each body pass to advance i by 1.',
      },
    ],
  },
  {
    title: '3. Execution Order & Step Trace',
    objectives: ['Trace the exact order C checks boundaries'],
    prereq: 'Chapter 2',
    intro:
      'Many learners assume i++ happens before the first printf(), or that the stop check happens at the end of the body.',
    body: 'Initialization runs once. Then every pass follows one fixed cycle: Check Condition -> Run Body -> Increment i++. When i reaches 6, 6 <= 5 is false, so execution jumps past the closing brace.',
    code: `for (int i = 1; i <= 5; i++) {\n    printf("%d\\n", i);\n}`,
    output: '1\n2\n3\n4\n5',
  },
  {
    title: '4. Comparing < 5 vs. <= 5',
    objectives: ['Predict iteration counts for strict vs. inclusive bounds'],
    prereq: 'Chapter 3',
    intro:
      'Starting at int i = 1 changes what < 5 and <= 5 produce. Always check both the start value and comparison symbol together.',
    body: 'With int i = 1: using i < 5 prints 1, 2, 3, 4 (stops right before 5). Using i <= 5 prints 1, 2, 3, 4, 5 (includes 5).',
    callout: {
      tone: 'success',
      text: 'Diagnostic check insight: if a problem says "from 1 through 5" or "up to and including n", you almost always want <=.',
    },
  },
  {
    title: '5. Tracing Loop Boundaries (Sum 1–5)',
    objectives: [
      'Combine an inclusive boundary (<=) with an accumulator',
      'Trace every variable change row by row',
    ],
    prereq: 'Chapters 1–4',
    intro:
      'Watch how i <= 5 ensures the final value 5 is included in the running total:',
    body: 'This C program sums integers from 1 through 5 and prints Sum = 15:',
    code: `#include <stdio.h>\n\nint main() {\n    int sum = 0;\n    for (int i = 1; i <= 5; i++) {\n        sum = sum + i;\n    }\n    printf("Sum = %d\\n", sum);\n    return 0;\n}`,
    output: 'Sum = 15',
    traceTable: [
      { pass: 'Start', i: '—', cond: '—', action: 'sum = 0' },
      { pass: 'Pass 1', i: '1', cond: '1 <= 5 (true)', action: 'sum = 0 + 1 = 1' },
      { pass: 'Pass 2', i: '2', cond: '2 <= 5 (true)', action: 'sum = 1 + 2 = 3' },
      { pass: 'Pass 3', i: '3', cond: '3 <= 5 (true)', action: 'sum = 3 + 3 = 6' },
      { pass: 'Pass 4', i: '4', cond: '4 <= 5 (true)', action: 'sum = 6 + 4 = 10' },
      { pass: 'Pass 5', i: '5', cond: '5 <= 5 (true)', action: 'sum = 10 + 5 = 15' },
      { pass: 'Exit', i: '6', cond: '6 <= 5 (false)', action: 'Exit loop (sum = 15)' },
    ],
  },
  {
    title: '6. Step Sizes: Counting Even Numbers',
    objectives: [
      'Advance counters by 2 using i += 2',
      'Combine step-2 increments with inclusive stop bounds',
    ],
    prereq: 'Chapter 5',
    intro:
      'You can step across even numbers directly by starting at 2 and incrementing by 2 each pass.',
    body: 'When summing even numbers from 2 up to and including n, remember that n itself might be even—so i <= n matters!',
    code: `for (int i = 2; i <= 6; i += 2) {\n    printf("%d ", i);\n}`,
    output: '2 4 6',
  },
  {
    title: '7. Common Mistake: Off-by-One Boundaries',
    objectives: ['Diagnose and fix < versus <= boundary misconceptions'],
    prereq: 'Chapter 4',
    intro:
      'Off-by-one misconceptions happen when your code stops one iteration early (<) or runs one iteration extra (<=).',
    body: 'Compare the starter bug vs. inclusive boundary below:',
    mistakes: [
      {
        title: 'Using < 5 when you need 1 through 5',
        bad: 'for (int i = 1; i < 5; i++)  // stops at 4!',
        good: 'for (int i = 1; i <= 5; i++) // includes 5',
        note: '< 5 stops right before 5, whereas <= 5 includes 5 on the final pass.',
      },
    ],
  },
  {
    title: '8. Syntax vs. Conceptual Misconceptions',
    objectives: [
      'Separate compiler syntax bugs from boundary logic gaps',
      'Spot trailing semicolons after a for header',
    ],
    prereq: 'Chapter 7',
    intro:
      'DCode separates factual syntax errors (reported by the C compiler) from conceptual logic errors explored via Socratic questions.',
    body: 'Watch out for placing a semicolon right after the for (...) header—it compiles without error, yet makes the loop body empty:',
    mistakes: [
      {
        title: 'Trailing semicolon after loop header',
        bad: 'for (int i = 1; i <= 5; i++);\n    printf("%d\\n", i);',
        good: 'for (int i = 1; i <= 5; i++) {\n    printf("%d\\n", i);\n}',
        note: 'Always check braces and semicolons when output appears only once.',
      },
    ],
  },
  {
    title: '9. Bridge to Guided & Independent Coding',
    objectives: ['Prepare for Stage 3 Guided Practice and Stage 4 Independent Lab'],
    prereq: 'Chapters 1–8',
    intro:
      'Now that you understand initialization, stop conditions, and increments, you are ready to fix a real boundary bug interactively.',
    body: 'In Stage 3 (Guided Practice), you will trace "Print Numbers 1 Through 5" step by step, spot why < 5 stops at 4, and adjust the boundary condition.',
    callout: {
      tone: 'info',
      text: 'Up next: Stage 3 Guided Practice — Print Numbers 1 Through 5 with tiered Socratic hints.',
    },
  },
  {
    title: '10. Boundary Checkpoint & Summary',
    objectives: ['Verify your < vs <= boundary prediction before Guided Practice'],
    prereq: 'Chapters 1–9',
    intro:
      'Answer one final boundary question to unlock Stage 3 Guided Practice.',
    body: 'Trace both initialization and stop condition carefully:',
    checkpoint: {
      question: 'What is the last number printed by this C loop?',
      code: `for (int i = 1; i < 5; i++) {\n    printf("%d ", i);\n}`,
      options: ['3', '4', '5', '6'],
      correct: 1,
      explain:
        'Because i < 5 becomes false when i reaches 5, the loop stops right before 5 and prints 4 as its last number.',
    },
  },
];

export function getChaptersForLesson(
  islandId: string,
  lessonId: string,
  languageId?: string
): LessonChapter[] {
  const track = getLanguageTrack(languageId);
  const profile = getSyntaxProfile(track.id);

  if (lessonId === 'for-loops' || islandId === 'loops') {
    if (lessonId === 'while-loops') {
      return [
        {
          title: '1. Condition-Driven Repetition',
          objectives: [
            `Understand when a condition-driven loop fits better in ${track.name}`,
            'Identify entry-checked loop behavior',
          ],
          prereq: 'For loops and boolean expressions',
          intro:
            'Condition-driven loops repeat as long as a condition stays true—even when you do not know the exact number of iterations beforehand.',
          body: `Before each pass, ${track.name} evaluates the stop condition. Make sure a counter updates inside the loop body so it terminates cleanly.`,
          code: profile.whileCode,
          output: 'Step! Step! Step!',
          callout: {
            tone: 'info',
            text: 'Always ensure something inside the loop moves the condition closer to false, or the loop will run forever.',
          },
        },
        {
          title: '2. Knowledge Checkpoint',
          objectives: ['Predict loop termination count'],
          prereq: 'Chapter 1',
          body: 'Trace the counter carefully:',
          checkpoint: {
            question: 'How many times does this decrementing loop run?',
            code: profile.whileCode,
            options: ['2 times', '3 times', '4 times', 'Infinite'],
            correct: 1,
            explain:
              'Starting at energy = 3 and decrementing by 1 until 0 executes 3 iterations (3, 2, 1).',
          },
        },
      ];
    }
    if (lessonId === 'nested-loops') {
      return [
        {
          title: '1. Loops Inside Loops',
          objectives: [
            'Understand outer row loops and inner column loops',
            'Predict total iterations of a 2D loop pair',
          ],
          prereq: 'For loops',
          intro:
            'Whenever you work with grids, tables, or matrices, placing one loop inside another lets you visit every row and column.',
          body: `For each single pass of the outer loop in ${track.name}, the inner loop runs completely from start to finish.`,
          code: profile.nestedCode,
          output: '(0,0) (0,1) (0,2)\n(1,0) (1,1) (1,2)',
        },
        {
          title: '2. Knowledge Checkpoint',
          objectives: ['Calculate total inner-body executions'],
          prereq: 'Chapter 1',
          body: 'Multiply outer iterations by inner iterations:',
          checkpoint: {
            question: 'How many cells are visited in a 2-row by 3-column loop?',
            code: profile.nestedCode,
            options: ['5 cells', '6 cells', '3 cells', '2 cells'],
            correct: 1,
            explain: '2 outer rows × 3 inner columns = 6 cells visited.',
          },
        },
      ];
    }
    if (track.id === 'c') {
      return FOR_LOOP_CHAPTERS;
    }
    return FOR_LOOP_CHAPTERS.map((ch, idx) => {
      if (idx === 1) {
        return {
          ...ch,
          intro: `${track.name} uses this loop syntax for bounded iteration:`,
          syntax: track.moduleSyntax,
        };
      }
      if (idx === 2) {
        return {
          ...ch,
          body: `In ${track.name}, trace the stop condition carefully before each pass so the final bound is handled cleanly:`,
          code: track.moduleSyntax,
        };
      }
      if (idx === 5) {
        return {
          ...ch,
          code: track.moduleExampleCode,
        };
      }
      if (idx === 6) {
        return {
          ...ch,
          mistakes: [
            {
              title: `Off-by-one boundary in ${track.name}`,
              bad: track.mistakeBad,
              good: track.mistakeGood,
              note: track.mistakeNote,
            },
          ],
        };
      }
      if (idx === 9) {
        return {
          ...ch,
          checkpoint: ch.checkpoint
            ? {
                ...ch.checkpoint,
                question: `What is the last number printed by this ${track.name} loop?`,
                code: track.guideStarterLines.join('\n'),
              }
            : undefined,
        };
      }
      return ch;
    });
  }

  const islands = getIslandsForLanguage(track.id);
  const island = islands.find((i) => i.id === islandId) || islands[0];
  const lesson =
    island.lessons.find((l) => l.id === lessonId) || island.lessons[0];

  const templates: Record<string, LessonChapter[]> = {
    'intro-c': [
      {
        title: `1. Exploring ${lesson.title}`,
        objectives: [
          `Understand basic ${track.name} program structure`,
          `Display formatted text in ${track.name}`,
        ],
        prereq: 'No prior coding experience required',
        intro: `Every ${track.name} program starts from a clear entry point or top-level statement and prints output to the console.`,
        body: `Run the starter snippet below to see how ${track.name} prints standard output:`,
        code: profile.foundationsCode,
        output: profile.foundationsOutput,
        callout: {
          tone: 'info',
          text: profile.foundationsCallout,
        },
      },
      {
        title: '2. Knowledge Checkpoint',
        objectives: [`Verify basic ${track.name} output syntax`],
        prereq: 'Chapter 1',
        body: 'Check what this snippet outputs to the console:',
        checkpoint: {
          question: `What will this ${track.name} snippet output?`,
          code: track.diagHelloCode,
          options: ['Ready to code!', 'Nothing', '0', 'Syntax Error'],
          correct: 0,
          explain: `The output statement prints the literal string "Ready to code!" cleanly.`,
        },
      },
    ],
    variables: [
      {
        title: `1. ${lesson.title}`,
        objectives: [
          `Declare and update variables in ${track.name}`,
          'Distinguish arithmetic expressions from assignments',
        ],
        prereq: `${track.name} Foundations`,
        intro: `Variables are labeled storage containers. In ${track.name}, assignment updates the stored value cleanly.`,
        body: `Trace how score starts at 10, reads bonus (5), and stores 15 back into score:`,
        code: profile.variablesCode,
        output: profile.variablesOutput,
      },
      {
        title: '2. Knowledge Checkpoint',
        objectives: ['Trace variable reassignment'],
        prereq: 'Chapter 1',
        body: 'Trace each line in order:',
        checkpoint: {
          question: `What value does score hold at the end in ${track.name}?`,
          code: track.diagVarsCode,
          options: ['10', '5', '15', 'Error'],
          correct: 2,
          explain: 'score starts at 10 and updates to 10 + 5 = 15.',
        },
      },
    ],
    conditions: [
      {
        title: `1. ${lesson.title}`,
        objectives: [
          `Write conditional branches in ${track.name}`,
          'Evaluate relational operators (>=, ==, !=)',
        ],
        prereq: 'Variables & Types',
        intro:
          'Programs make decisions by testing conditions that evaluate to true or false.',
        body: `When the condition is true, ${track.name} takes the first branch; otherwise it takes the fallback branch:`,
        code: profile.conditionsCode,
        output: profile.conditionsOutput,
      },
      {
        title: '2. Knowledge Checkpoint',
        objectives: ['Predict branch outcome'],
        prereq: 'Chapter 1',
        body: 'Evaluate the condition below:',
        checkpoint: {
          question: `What outputs when temp is 18 in ${track.name}?`,
          code: track.diagCondCode,
          options: ['Warm', 'Cool', 'WarmCool', 'Nothing'],
          correct: 1,
          explain: '18 >= 25 is false, so execution enters the else branch ("Cool").',
        },
      },
    ],
    arrays: [
      {
        title: `1. ${lesson.title}`,
        objectives: [
          `Store and access collections in ${track.name}`,
          'Accumulate elements safely without going out of bounds',
        ],
        prereq: 'For Loops & Boundaries',
        intro: `Ordered collections in ${track.name} group related elements under one name so loops can process them safely.`,
        body: `Watch how ${track.name} traverses [10, 20, 30, 40, 50] and sums every element:`,
        code: profile.arraysCode,
        output: profile.arraysOutput,
      },
      {
        title: '2. Knowledge Checkpoint',
        objectives: ['Read collection elements accurately'],
        prereq: 'Chapter 1',
        body: 'Inspect the collection declaration below:',
        checkpoint: {
          question: `What is the 3rd value (30) inside this ${track.name} collection?`,
          code: track.diagArrCode,
          options: ['10', '20', '30', '40'],
          correct: 2,
          explain: 'The 3rd element in {10, 20, 30, 40} is 30.',
        },
      },
    ],
    functions: [
      {
        title: `1. ${lesson.title}`,
        objectives: [
          `Package reusable logic into ${track.name} functions`,
          'Pass arguments and return computed values',
        ],
        prereq: 'For Loops & Boundaries',
        intro:
          'Functions are reusable building blocks: you pass input arguments, run focused logic, and return a computed result.',
        body: `Here is how ${track.name} expresses sum_evens(n) with an inclusive boundary:`,
        code: profile.functionsCode,
        output: profile.functionsOutput,
      },
      {
        title: '2. Knowledge Checkpoint',
        objectives: ['Trace function return values'],
        prereq: 'Chapter 1',
        body: 'Follow the argument passed into doubleNum:',
        checkpoint: {
          question: `What does calling the function with 6 return in ${track.name}?`,
          code: track.diagFnCode,
          options: ['2', '6', '12', '8'],
          correct: 2,
          explain: 'Passing 6 into parameter n computes 6 * 2 = 12.',
        },
      },
    ],
  };

  return templates[islandId] || FOR_LOOP_CHAPTERS;
}

export const EXERCISES: Exercise[] = [
  {
    id: 'sum-evens',
    topic: 'For Loops & Boundaries',
    islandId: 'loops',
    difficulty: 'Beginner',
    title: 'Sum of Even Numbers',
    description:
      'Write a C function sum_evens(int n) that returns the sum of all even numbers from 2 up to and including n.',
    constraints:
      'Use a for loop starting at 2 with an inclusive stop boundary when n is even.',
    inputFormat: 'Visible tests: sum_evens(6) -> 12, sum_evens(1) -> 0 · 1 hidden case locked until submission',
    outputFormat: '12 (for n = 6) · 0 (for n = 1)',
    sampleExplain:
      'For n = 6, the even numbers from 2 up to and including 6 are 2 + 4 + 6 = 12. For n = 1, there are no even numbers >= 2, so the sum is 0.',
    starter: `#include <stdio.h>\n\nint sum_evens(int n) {\n    int sum = 0;\n    for (int i = 2; i < n; i += 2) {\n        sum += i;\n    }\n    return sum;\n}\n\nint main() {\n    printf("n=6 -> %d\\n", sum_evens(6));\n    printf("n=1 -> %d\\n", sum_evens(1));\n    return 0;\n}`,
    hints: [
      'Run Tests first: look at what sum_evens(6) prints compared to the expected 12.',
      'Check your loop stop condition i < n—does 6 satisfy i < 6 on the final iteration?',
    ],
  },
  {
    id: 'count-n',
    topic: 'For Loops & Boundaries',
    islandId: 'loops',
    difficulty: 'Intermediate',
    title: 'Print Numbers 1 Through N',
    description:
      'Write a C program that prints the integers from 1 up to and including N (N = 5) on a single line, separated by spaces.',
    constraints: 'Use a for loop with counter i starting at 1.',
    inputFormat: 'Visible tests: N = 5 -> 1 2 3 4 5 · N = 1 -> 1 · 1 hidden case locked',
    outputFormat: '1 2 3 4 5',
    sampleExplain:
      'Starting at 1 and incrementing by 1 while i <= 5 prints 1, 2, 3, 4, and 5.',
    starter: `#include <stdio.h>\n\nint main() {\n    for (int i = 1; i <= 5; i++) {\n        // Print i followed by a space\n    }\n    return 0;\n}`,
    hints: [
      'Use printf("%d ", i); inside the loop braces to print each integer.',
      'Check your condition: i <= 5 ensures 5 is printed before the loop stops.',
    ],
  },
  {
    id: 'prime-check',
    topic: 'For Loops & Boundaries',
    islandId: 'loops',
    difficulty: 'Hard',
    title: 'Prime Number Check',
    description:
      'Determine whether n = 17 is a prime number by testing divisors from 2 to n - 1, then print "Prime" or "Not Prime".',
    constraints:
      'Use a flag variable int isPrime = 1; and the modulo operator (n % i == 0).',
    inputFormat: 'Visible tests: n = 17 -> Prime · n = 9 -> Not Prime · 1 hidden case locked',
    outputFormat: 'Prime',
    sampleExplain:
      'Since no integer between 2 and 16 divides 17 evenly, isPrime remains 1 and prints "Prime".',
    starter: `#include <stdio.h>\n\nint main() {\n    int n = 17;\n    int isPrime = 1;\n    for (int i = 2; i < n; i++) {\n        if (n % i == 0) {\n            isPrime = 0;\n        }\n    }\n    // Print Prime or Not Prime\n    return 0;\n}`,
    hints: [
      'After the loop finishes, check if isPrime is true and print "Prime", else "Not Prime".',
      'Do not print inside the loop—wait until all candidate divisors have been tested.',
    ],
  },
];

export function getDiagnosticQuestions(
  languageId?: string
): DiagnosticQuestion[] {
  const track = getLanguageTrack(languageId);
  if (track.id === 'c') return DIAGNOSTIC_QUESTIONS;

  return DIAGNOSTIC_QUESTIONS.map((q) => {
    if (q.id === 'q1') {
      return {
        ...q,
        prompt: `What will this ${track.name} snippet output?`,
        code: track.diagHelloCode,
      };
    }
    if (q.id === 'q2') {
      return { ...q, code: track.diagVarsCode };
    }
    if (q.id === 'q3') {
      return { ...q, code: track.diagCondCode };
    }
    if (q.id === 'q4') {
      return {
        ...q,
        code: track.diagLoopCode,
        explain: track.diagLoopExplain,
      };
    }
    if (q.id === 'q5') {
      return {
        ...q,
        code: track.diagArrCode,
        explain: `Reading the 3rd element (30) in ${track.name}: remember indexing starts at 0 in most languages (or 1 in SQL/R/Lua).`,
      };
    }
    if (q.id === 'q6') {
      return { ...q, code: track.diagFnCode };
    }
    return q;
  });
}

export function getExercisesForLanguage(
  languageId?: string
): LessonAlignedExercise[] {
  return getFullExercisesForLanguage(languageId);
}
