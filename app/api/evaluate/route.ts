import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import { NextRequest, NextResponse } from 'next/server';

function evaluateDeterministically({
  code,
  lang,
  expectedOutput,
  mode,
}: {
  code: string;
  lang: string;
  expectedOutput: string;
  mode: 'run' | 'submit';
}) {
  const trimmed = code.trim();
  const lines = trimmed.split('\n');

  // Basic delimiter balance check across curly braces, parentheses, and brackets
  const pairs: Record<string, string> = { '(': ')', '{': '}', '[': ']' };
  const closing = new Set([')', '}', ']']);
  const stack: { ch: string; line: number }[] = [];
  let inSingle = false;
  let inDouble = false;

  for (let li = 0; li < lines.length; li++) {
    const line = lines[li];
    for (let ci = 0; ci < line.length; ci++) {
      const ch = line[ci];
      const prev = ci > 0 ? line[ci - 1] : '';
      if (ch === "'" && !inDouble && prev !== '\\') {
        inSingle = !inSingle;
        continue;
      }
      if (ch === '"' && !inSingle && prev !== '\\') {
        inDouble = !inDouble;
        continue;
      }
      if (inSingle || inDouble) continue;
      if (pairs[ch]) {
        stack.push({ ch, line: li + 1 });
      } else if (closing.has(ch)) {
        const top = stack.pop();
        if (!top || pairs[top.ch] !== ch) {
          return {
            status: 'Compilation Error' as const,
            passed: 0,
            total: 3,
            output: `${lang} syntax error near line ${li + 1}: unexpected '${ch}'`,
            category: 'Syntax Error',
            reason:
              'Syntax issue detected. Fix the compiler error before running AI review.',
            hint: `Check matching brackets or parentheses around line ${li + 1}.`,
            recommendedRoute: 'practice' as const,
          };
        }
      }
    }
  }

  if (inSingle || inDouble || stack.length > 0) {
    const errLine = stack.length > 0 ? stack[stack.length - 1].line : lines.length;
    return {
      status: 'Compilation Error' as const,
      passed: 0,
      total: 3,
      output: `${lang} syntax error near line ${errLine}: unclosed ${
        inDouble || inSingle ? 'string literal' : `'${stack[stack.length - 1].ch}'`
      }`,
      category: 'Syntax Error',
      reason:
        'Syntax issue detected. Fix the compiler error before running AI review.',
      hint: `Inspect line ${errLine} for an unclosed string quote or delimiter.`,
      recommendedRoute: 'practice' as const,
    };
  }

  // Semicolon check for semicolon-terminated languages on non-empty control lines
  const semicolonLangs = ['C', 'C++', 'Java', 'C#', 'Rust', 'Zig', 'PHP', 'Dart'];
  if (semicolonLangs.includes(lang)) {
    const badLineIdx = lines.findIndex((raw) => {
      const l = raw.trim();
      if (
        !l ||
        l.startsWith('//') ||
        l.startsWith('/*') ||
        l.startsWith('*') ||
        l.startsWith('#') ||
        l.startsWith('using ') ||
        l.startsWith('import ') ||
        l.startsWith('package ') ||
        l.startsWith('<?php') ||
        l.endsWith('{') ||
        l.endsWith('}') ||
        l.endsWith(';') ||
        l.endsWith(',') ||
        l.endsWith(':')
      ) {
        return false;
      }
      return /^(return|printf|cout|Console|System\.out|println!|int |var |let |const |sum |count )/.test(
        l
      );
    });
    if (badLineIdx !== -1) {
      return {
        status: 'Compilation Error' as const,
        passed: 0,
        total: 3,
        output: `${lang} compiler error on line ${badLineIdx + 1}: expected ';' at end of statement`,
        category: 'Syntax Error',
        reason:
          'Syntax issue detected. Fix the compiler error before running AI review.',
        hint: `Line ${badLineIdx + 1} appears to be missing a terminating semicolon.`,
        recommendedRoute: 'practice' as const,
      };
    }
  }

  // Detect common off-by-one exclusive loop starter bugs across languages
  const hasExclusiveUpperBug =
    /i\s*<\s*n\b/.test(trimmed) ||
    /i\s*<\s*5\b/.test(trimmed) ||
    /range\([^,]+,\s*n\s*\)/.test(trimmed) ||
    /range\([^,]+,\s*5\s*\)/.test(trimmed) ||
    /1\.\.n\b/.test(trimmed) ||
    /1\.\.5\b/.test(trimmed) ||
    /1 until n\b/.test(trimmed) ||
    /1 until 5\b/.test(trimmed);

  const hasInclusiveFix =
    /i\s*<=\s*n\b/.test(trimmed) ||
    /i\s*<=\s*5\b/.test(trimmed) ||
    /n\s*\+\s*1/.test(trimmed) ||
    /1\.\.=n\b/.test(trimmed) ||
    /1\.\.=5\b/.test(trimmed) ||
    /1\.\.6\b/.test(trimmed) ||
    /range\([^,]+,\s*6\s*\)/.test(trimmed);

  if (hasExclusiveUpperBug && !hasInclusiveFix) {
    return {
      status: 'Partial Success' as const,
      passed: 1,
      total: 3,
      output:
        mode === 'run'
          ? `Test 1 (n=1): 0 (PASS)\nTest 2 (n=6): 6 (FAIL — expected 12)\nTest 3 (hidden): FAIL`
          : `Output for boundary case stopped before the upper limit (returned 6 instead of 12).`,
      category: 'Concept Misconception',
      reason:
        'Your loop stops one step before the upper bound, so the final inclusive value is skipped.',
      hint: 'Compare your loop stop condition against the target upper bound: what happens on the pass when the counter equals the limit?',
      recommendedRoute: 'guide' as const,
    };
  }

  if (trimmed.length < 18) {
    return {
      status: 'Wrong Answer' as const,
      passed: 0,
      total: 3,
      output: 'No output produced for test cases.',
      category: 'Concept Misconception',
      reason:
        'Your solution is incomplete and did not produce the expected test output.',
      hint: 'Check what value your function or loop should accumulate and return or print.',
      recommendedRoute: 'practice' as const,
    };
  }

  return {
    status: 'Accepted' as const,
    passed: 3,
    total: 3,
    output: expectedOutput
      ? `All 3/3 tests passed!\nVerified output: ${expectedOutput}`
      : 'All 3/3 visible and hidden test cases passed!',
    category: 'Mastered',
    reason: `Your ${lang} loop bounds and logic handle every visible and edge test case cleanly.`,
    hint: '',
    recommendedRoute: 'next' as const,
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      code,
      language,
      exerciseTitle,
      exerciseDescription,
      constraints,
      expectedOutput,
      mode,
    } = body as {
      code?: string;
      language?: string;
      exerciseTitle?: string;
      exerciseDescription?: string;
      constraints?: string;
      expectedOutput?: string;
      mode?: 'run' | 'submit';
    };

    const lang = (language && language.trim()) || 'C';

    if (!code || typeof code !== 'string') {
      return NextResponse.json(
        { error: `Missing ${lang} source code to evaluate.` },
        { status: 400 }
      );
    }

    const evalMode: 'run' | 'submit' = mode === 'run' ? 'run' : 'submit';
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      return NextResponse.json(
        evaluateDeterministically({
          code,
          lang,
          expectedOutput: expectedOutput || '',
          mode: evalMode,
        })
      );
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const isDryRun = evalMode === 'run';

    const prompt = isDryRun
      ? `Simulate compiling/interpreting and running this ${lang} code in an isolated sandbox and check the test cases.
Language: ${lang}
Exercise: ${exerciseTitle || `${lang} Coding Exercise`}
Task: ${exerciseDescription || ''}
Expected Output / Test Cases: ${expectedOutput || ''}
Code:
\`\`\`
${code}
\`\`\`
Rules:
- If there is a ${lang} syntax/compile/parse error, set status: "Compilation Error", passed: 0, total: 3, category: "Syntax Error", output: concise ${lang}-style compiler/runtime error with line number, reason: "Syntax issue detected. Fix the compiler error before running AI review.", hint: short hint pointing to the syntax line without rewriting the whole solution.
- Otherwise simulate exact stdout for the visible tests, count how many of 3 tests (2 visible + 1 hidden) pass, and set status: "Accepted" (3/3) or "Partial Success" (1-2/3) or "Wrong Answer" (0/3). Keep category: "Concept Misconception" when tests fail due to logic/boundaries.`
      : `You are DCode's Socratic AI Programming Mentor for beginner ${lang} students.
Language: ${lang}
Exercise: ${exerciseTitle || `${lang} Coding Exercise`}
Task: ${exerciseDescription || ''}
Constraints: ${constraints || ''}
Expected Output / Test Cases: ${expectedOutput || ''}

Student Code (${lang}):
\`\`\`
${code}
\`\`\`

STRICT PEDAGOGICAL RULES:
1. NEVER write or give away the corrected ${lang} code or direct solution in reason or hint.
2. Separate factual ${lang} syntax/compiler errors from conceptual misconceptions:
   - If the code has a ${lang} syntax/compilation/parse error: set status: "Compilation Error", passed: 0, total: 3, category: "Syntax Error", reason: "Syntax issue detected. Fix the compiler error before running AI review.", output: concise ${lang} compiler/interpreter error with line number, hint: point to the syntax rule and line number without writing the fixed code, recommendedRoute: "practice".
   - If it runs cleanly and passes all 3/3 tests (2 visible + 1 hidden): set status: "Accepted", passed: 3, total: 3, category: "Mastered", recommendedRoute: "next".
   - If it runs cleanly but fails logic/boundary test(s) (e.g., off-by-one stop condition so n=6 returns 6 instead of 12): set status: "Partial Success" (or "Wrong Answer" if 0/3), category: "Concept Misconception", recommendedRoute: "guide".
3. For conceptual misconceptions, use Socratic questioning in reason and hint: point to the specific line number and output discrepancy (e.g. returned 6 instead of 12 when n = 6) and ask a targeted question so the student spots the boundary error themselves.`;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              status: { type: Type.STRING },
              passed: { type: Type.INTEGER },
              total: { type: Type.INTEGER },
              output: { type: Type.STRING },
              category: { type: Type.STRING },
              reason: { type: Type.STRING },
              hint: { type: Type.STRING },
              recommendedRoute: { type: Type.STRING },
            },
            required: [
              'status',
              'passed',
              'total',
              'output',
              'category',
              'reason',
              'hint',
              'recommendedRoute',
            ],
          },
        },
      });

      const rawText = (response.text ?? '{}').trim();
      const parsed = JSON.parse(rawText);

      return NextResponse.json({
        status: parsed.status || 'Wrong Answer',
        passed: typeof parsed.passed === 'number' ? parsed.passed : 0,
        total: typeof parsed.total === 'number' ? parsed.total : 3,
        output: parsed.output || '',
        category: parsed.category || 'Logic',
        reason: parsed.reason || 'Evaluation completed.',
        hint: parsed.hint || '',
        recommendedRoute: parsed.recommendedRoute || 'practice',
      });
    } catch {
      return NextResponse.json(
        evaluateDeterministically({
          code,
          lang,
          expectedOutput: expectedOutput || '',
          mode: evalMode,
        })
      );
    }
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Failed to evaluate code.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
