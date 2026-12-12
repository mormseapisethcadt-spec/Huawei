import { LANGUAGE_TRACKS, getLanguageTrack } from './dcode-languages';

export interface LanguageConcept {
  id: string;
  title: string;
  islandId: string;
  lessonId: string;
  tier: 'Core' | 'Intermediate' | 'Idiomatic';
  summary: string;
}

export interface LanguageSyntaxProfile {
  foundationsCode: string;
  foundationsOutput: string;
  foundationsCallout: string;
  variablesLines: string[];
  variablesCode: string;
  variablesOutput: string;
  conditionsLines: (energy: number) => string[];
  conditionsCode: string;
  conditionsOutput: string;
  whileCode: string;
  nestedCode: string;
  arraysLabel: string;
  arraysLines: string[];
  arraysCode: string;
  arraysOutput: string;
  functionsCode: string;
  functionsOutput: string;
  /** Generates valid starter code in this language for any exercise template */
  makeStarter: (spec: {
    fnName: string;
    title: string;
    description: string;
    sampleOutput: string;
    islandId: string;
  }) => string;
}

const PROFILES: Record<string, LanguageSyntaxProfile> = {
  c: {
    foundationsCode: `#include <stdio.h>\n\nint main() {\n    printf("Hello, DCode!\\n");\n    return 0;\n}`,
    foundationsOutput: 'Hello, DCode!',
    foundationsCallout:
      'Every statement in C ends with a semicolon (;). Returning 0 from main() tells the system the program finished cleanly.',
    variablesLines: [
      'int score = 10;',
      'int lives = 3;',
      'int bonus = 5;',
      'score = score + bonus;',
    ],
    variablesCode: `#include <stdio.h>\n\nint main() {\n    int score = 10;\n    int bonus = 5;\n    score = score + bonus;\n    printf("Score: %d\\n", score);\n    return 0;\n}`,
    variablesOutput: 'Score: 15',
    conditionsLines: (energy) => [
      `int energy = ${energy};`,
      'if (energy >= 50) {',
      '    printf("Boost Ready!");',
      '} else {',
      '    printf("Recharge Needed");',
      '}',
    ],
    conditionsCode: `#include <stdio.h>\n\nint main() {\n    int energy = 70;\n    if (energy >= 50) {\n        printf("Boost Ready!\\n");\n    } else {\n        printf("Recharge Needed\\n");\n    }\n    return 0;\n}`,
    conditionsOutput: 'Boost Ready!',
    whileCode: `int energy = 3;\nwhile (energy > 0) {\n    printf("Step! ");\n    energy--;\n}`,
    nestedCode: `for (int r = 0; r < 2; r++) {\n    for (int c = 0; c < 3; c++) {\n        printf("(%d,%d) ", r, c);\n    }\n    printf("\\n");\n}`,
    arraysLabel: 'Arrays & Strings',
    arraysLines: [
      'int arr[5] = {10, 20, 30, 40, 50};',
      'int sum = 0;',
      'for (int i = 0; i < 5; i++) {',
      '    sum += arr[i];',
      '}',
    ],
    arraysCode: `#include <stdio.h>\n\nint main() {\n    int arr[5] = {10, 20, 30, 40, 50};\n    int sum = 0;\n    for (int i = 0; i < 5; i++) {\n        sum += arr[i];\n    }\n    printf("Sum = %d\\n", sum);\n    return 0;\n}`,
    arraysOutput: 'Sum = 150',
    functionsCode: `#include <stdio.h>\n\nint sum_evens(int n) {\n    int sum = 0;\n    for (int i = 2; i <= n; i += 2) {\n        sum += i;\n    }\n    return sum;\n}\n\nint main() {\n    printf("%d\\n", sum_evens(6));\n    return 0;\n}`,
    functionsOutput: '12',
    makeStarter: ({ fnName, title, sampleOutput }) =>
      `#include <stdio.h>\n\n// Exercise: ${title}\nint ${fnName}(int n) {\n    // Write your C logic here\n    return 0;\n}\n\nint main() {\n    // Expected: ${sampleOutput}\n    printf("%d\\n", ${fnName}(5));\n    return 0;\n}`,
  },
  python: {
    foundationsCode: `def main():\n    print("Hello, DCode!")\n\nif __name__ == "__main__":\n    main()`,
    foundationsOutput: 'Hello, DCode!',
    foundationsCallout:
      'Python uses indentation (4 spaces) instead of braces {} to group blocks of code.',
    variablesLines: ['score = 10', 'lives = 3', 'bonus = 5', 'score = score + bonus'],
    variablesCode: `score = 10\nbonus = 5\nscore = score + bonus\nprint(f"Score: {score}")`,
    variablesOutput: 'Score: 15',
    conditionsLines: (energy) => [
      `energy = ${energy}`,
      'if energy >= 50:',
      '    print("Boost Ready!")',
      'else:',
      '    print("Recharge Needed")',
    ],
    conditionsCode: `energy = 70\nif energy >= 50:\n    print("Boost Ready!")\nelse:\n    print("Recharge Needed")`,
    conditionsOutput: 'Boost Ready!',
    whileCode: `energy = 3\nwhile energy > 0:\n    print("Step!", end=" ")\n    energy -= 1`,
    nestedCode: `for r in range(2):\n    for c in range(3):\n        print(f"({r},{c})", end=" ")\n    print()`,
    arraysLabel: 'Lists & Strings',
    arraysLines: [
      'arr = [10, 20, 30, 40, 50]',
      'total = 0',
      'for i in range(len(arr)):',
      '    total += arr[i]',
    ],
    arraysCode: `arr = [10, 20, 30, 40, 50]\ntotal = 0\nfor item in arr:\n    total += item\nprint(f"Sum = {total}")`,
    arraysOutput: 'Sum = 150',
    functionsCode: `def sum_evens(n: int) -> int:\n    total = 0\n    for i in range(2, n + 1, 2):\n        total += i\n    return total\n\nprint(sum_evens(6))`,
    functionsOutput: '12',
    makeStarter: ({ fnName, title, sampleOutput }) =>
      `# Exercise: ${title}\ndef ${fnName}(n):\n    # Expected: ${sampleOutput}\n    pass\n\nprint(${fnName}(5))`,
  },
  javascript: {
    foundationsCode: `function main() {\n  console.log("Hello, DCode!");\n}\n\nmain();`,
    foundationsOutput: 'Hello, DCode!',
    foundationsCallout:
      'JavaScript runs inside the browser or Node.js runtime and writes output via console.log().',
    variablesLines: [
      'let score = 10;',
      'const lives = 3;',
      'const bonus = 5;',
      'score = score + bonus;',
    ],
    variablesCode: `let score = 10;\nconst bonus = 5;\nscore = score + bonus;\nconsole.log(\`Score: \${score}\`);`,
    variablesOutput: 'Score: 15',
    conditionsLines: (energy) => [
      `const energy = ${energy};`,
      'if (energy >= 50) {',
      '  console.log("Boost Ready!");',
      '} else {',
      '  console.log("Recharge Needed");',
      '}',
    ],
    conditionsCode: `const energy = 70;\nif (energy >= 50) {\n  console.log("Boost Ready!");\n} else {\n  console.log("Recharge Needed");\n}`,
    conditionsOutput: 'Boost Ready!',
    whileCode: `let energy = 3;\nwhile (energy > 0) {\n  console.log("Step!");\n  energy--;\n}`,
    nestedCode: `for (let r = 0; r < 2; r++) {\n  let row = "";\n  for (let c = 0; c < 3; c++) row += \`(\${r},\${c}) \`;\n  console.log(row);\n}`,
    arraysLabel: 'Arrays & Strings',
    arraysLines: [
      'const arr = [10, 20, 30, 40, 50];',
      'let sum = 0;',
      'for (let i = 0; i < arr.length; i++) {',
      '  sum += arr[i];',
      '}',
    ],
    arraysCode: `const arr = [10, 20, 30, 40, 50];\nlet sum = 0;\nfor (let i = 0; i < arr.length; i++) {\n  sum += arr[i];\n}\nconsole.log(\`Sum = \${sum}\`);`,
    arraysOutput: 'Sum = 150',
    functionsCode: `function sumEvens(n) {\n  let sum = 0;\n  for (let i = 2; i <= n; i += 2) {\n    sum += i;\n  }\n  return sum;\n}\n\nconsole.log(sumEvens(6));`,
    functionsOutput: '12',
    makeStarter: ({ fnName, title, sampleOutput }) =>
      `// Exercise: ${title}\nfunction ${toCamel(fnName)}(n) {\n  // Expected: ${sampleOutput}\n  return 0;\n}\n\nconsole.log(${toCamel(fnName)}(5));`,
  },
  typescript: {
    foundationsCode: `function main(): void {\n  console.log("Hello, DCode!");\n}\n\nmain();`,
    foundationsOutput: 'Hello, DCode!',
    foundationsCallout:
      'TypeScript checks variable and return types at compile time before running JavaScript.',
    variablesLines: [
      'let score: number = 10;',
      'const lives: number = 3;',
      'const bonus: number = 5;',
      'score = score + bonus;',
    ],
    variablesCode: `let score: number = 10;\nconst bonus: number = 5;\nscore = score + bonus;\nconsole.log(\`Score: \${score}\`);`,
    variablesOutput: 'Score: 15',
    conditionsLines: (energy) => [
      `const energy: number = ${energy};`,
      'if (energy >= 50) {',
      '  console.log("Boost Ready!");',
      '} else {',
      '  console.log("Recharge Needed");',
      '}',
    ],
    conditionsCode: `const energy: number = 70;\nif (energy >= 50) {\n  console.log("Boost Ready!");\n} else {\n  console.log("Recharge Needed");\n}`,
    conditionsOutput: 'Boost Ready!',
    whileCode: `let energy: number = 3;\nwhile (energy > 0) {\n  console.log("Step!");\n  energy--;\n}`,
    nestedCode: `for (let r = 0; r < 2; r++) {\n  let row = "";\n  for (let c = 0; c < 3; c++) row += \`(\${r},\${c}) \`;\n  console.log(row);\n}`,
    arraysLabel: 'Typed Arrays & Strings',
    arraysLines: [
      'const arr: number[] = [10, 20, 30, 40, 50];',
      'let sum: number = 0;',
      'for (let i = 0; i < arr.length; i++) {',
      '  sum += arr[i];',
      '}',
    ],
    arraysCode: `const arr: number[] = [10, 20, 30, 40, 50];\nlet sum = 0;\nfor (const item of arr) sum += item;\nconsole.log(\`Sum = \${sum}\`);`,
    arraysOutput: 'Sum = 150',
    functionsCode: `function sumEvens(n: number): number {\n  let sum = 0;\n  for (let i = 2; i <= n; i += 2) sum += i;\n  return sum;\n}\n\nconsole.log(sumEvens(6));`,
    functionsOutput: '12',
    makeStarter: ({ fnName, title, sampleOutput }) =>
      `// Exercise: ${title}\nfunction ${toCamel(fnName)}(n: number): number {\n  // Expected: ${sampleOutput}\n  return 0;\n}\n\nconsole.log(${toCamel(fnName)}(5));`,
  },
  java: {
    foundationsCode: `public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, DCode!");\n    }\n}`,
    foundationsOutput: 'Hello, DCode!',
    foundationsCallout:
      'Every Java application executes inside a public static void main(String[] args) entry method.',
    variablesLines: [
      'int score = 10;',
      'int lives = 3;',
      'int bonus = 5;',
      'score = score + bonus;',
    ],
    variablesCode: `public class Main {\n    public static void main(String[] args) {\n        int score = 10, bonus = 5;\n        score = score + bonus;\n        System.out.println("Score: " + score);\n    }\n}`,
    variablesOutput: 'Score: 15',
    conditionsLines: (energy) => [
      `int energy = ${energy};`,
      'if (energy >= 50) {',
      '    System.out.println("Boost Ready!");',
      '} else {',
      '    System.out.println("Recharge Needed");',
      '}',
    ],
    conditionsCode: `int energy = 70;\nif (energy >= 50) {\n    System.out.println("Boost Ready!");\n} else {\n    System.out.println("Recharge Needed");\n}`,
    conditionsOutput: 'Boost Ready!',
    whileCode: `int energy = 3;\nwhile (energy > 0) {\n    System.out.print("Step! ");\n    energy--;\n}`,
    nestedCode: `for (int r = 0; r < 2; r++) {\n    for (int c = 0; c < 3; c++) {\n        System.out.print("(" + r + "," + c + ") ");\n    }\n    System.out.println();\n}`,
    arraysLabel: 'Arrays & Strings',
    arraysLines: [
      'int[] arr = {10, 20, 30, 40, 50};',
      'int sum = 0;',
      'for (int i = 0; i < arr.length; i++) {',
      '    sum += arr[i];',
      '}',
    ],
    arraysCode: `int[] arr = {10, 20, 30, 40, 50};\nint sum = 0;\nfor (int x : arr) sum += x;\nSystem.out.println("Sum = " + sum);`,
    arraysOutput: 'Sum = 150',
    functionsCode: `static int sumEvens(int n) {\n    int sum = 0;\n    for (int i = 2; i <= n; i += 2) sum += i;\n    return sum;\n}`,
    functionsOutput: '12',
    makeStarter: ({ fnName, title, sampleOutput }) =>
      `// Exercise: ${title}\npublic class Main {\n    static int ${toCamel(fnName)}(int n) {\n        // Expected: ${sampleOutput}\n        return 0;\n    }\n    public static void main(String[] args) {\n        System.out.println(${toCamel(fnName)}(5));\n    }\n}`,
  },
  cpp: {
    foundationsCode: `#include <iostream>\n\nint main() {\n    std::cout << "Hello, DCode!\\n";\n    return 0;\n}`,
    foundationsOutput: 'Hello, DCode!',
    foundationsCallout:
      'C++ includes <iostream> for standard streams like std::cout and begins inside main().',
    variablesLines: [
      'int score = 10;',
      'int lives = 3;',
      'int bonus = 5;',
      'score = score + bonus;',
    ],
    variablesCode: `#include <iostream>\nint main() {\n    int score = 10, bonus = 5;\n    score = score + bonus;\n    std::cout << "Score: " << score << "\\n";\n}`,
    variablesOutput: 'Score: 15',
    conditionsLines: (energy) => [
      `int energy = ${energy};`,
      'if (energy >= 50) {',
      '    std::cout << "Boost Ready!";',
      '} else {',
      '    std::cout << "Recharge Needed";',
      '}',
    ],
    conditionsCode: `int energy = 70;\nif (energy >= 50) std::cout << "Boost Ready!";\nelse std::cout << "Recharge Needed";`,
    conditionsOutput: 'Boost Ready!',
    whileCode: `int energy = 3;\nwhile (energy > 0) {\n    std::cout << "Step! ";\n    energy--;\n}`,
    nestedCode: `for (int r = 0; r < 2; r++) {\n    for (int c = 0; c < 3; c++) std::cout << "(" << r << "," << c << ") ";\n    std::cout << "\\n";\n}`,
    arraysLabel: 'Arrays & Vectors',
    arraysLines: [
      'int arr[5] = {10, 20, 30, 40, 50};',
      'int sum = 0;',
      'for (int i = 0; i < 5; i++) {',
      '    sum += arr[i];',
      '}',
    ],
    arraysCode: `#include <iostream>\nint main() {\n    int arr[5] = {10, 20, 30, 40, 50};\n    int sum = 0;\n    for (int x : arr) sum += x;\n    std::cout << "Sum = " << sum << "\\n";\n}`,
    arraysOutput: 'Sum = 150',
    functionsCode: `int sum_evens(int n) {\n    int sum = 0;\n    for (int i = 2; i <= n; i += 2) sum += i;\n    return sum;\n}`,
    functionsOutput: '12',
    makeStarter: ({ fnName, title, sampleOutput }) =>
      `#include <iostream>\n\n// Exercise: ${title}\nint ${fnName}(int n) {\n    // Expected: ${sampleOutput}\n    return 0;\n}\n\nint main() {\n    std::cout << ${fnName}(5) << "\\n";\n    return 0;\n}`,
  },
  csharp: {
    foundationsCode: `using System;\n\nclass Program {\n    static void Main() {\n        Console.WriteLine("Hello, DCode!");\n    }\n}`,
    foundationsOutput: 'Hello, DCode!',
    foundationsCallout:
      'C# programs organize methods inside classes and use Console.WriteLine() for output.',
    variablesLines: [
      'int score = 10;',
      'int lives = 3;',
      'int bonus = 5;',
      'score = score + bonus;',
    ],
    variablesCode: `int score = 10, bonus = 5;\nscore = score + bonus;\nConsole.WriteLine($"Score: {score}");`,
    variablesOutput: 'Score: 15',
    conditionsLines: (energy) => [
      `int energy = ${energy};`,
      'if (energy >= 50) {',
      '    Console.WriteLine("Boost Ready!");',
      '} else {',
      '    Console.WriteLine("Recharge Needed");',
      '}',
    ],
    conditionsCode: `int energy = 70;\nConsole.WriteLine(energy >= 50 ? "Boost Ready!" : "Recharge Needed");`,
    conditionsOutput: 'Boost Ready!',
    whileCode: `int energy = 3;\nwhile (energy > 0) { Console.Write("Step! "); energy--; }`,
    nestedCode: `for (int r = 0; r < 2; r++) {\n    for (int c = 0; c < 3; c++) Console.Write($"({r},{c}) ");\n    Console.WriteLine();\n}`,
    arraysLabel: 'Arrays & Lists',
    arraysLines: [
      'int[] arr = {10, 20, 30, 40, 50};',
      'int sum = 0;',
      'for (int i = 0; i < arr.Length; i++) {',
      '    sum += arr[i];',
      '}',
    ],
    arraysCode: `int[] arr = {10, 20, 30, 40, 50};\nint sum = 0;\nforeach (int x in arr) sum += x;\nConsole.WriteLine($"Sum = {sum}");`,
    arraysOutput: 'Sum = 150',
    functionsCode: `static int SumEvens(int n) {\n    int sum = 0;\n    for (int i = 2; i <= n; i += 2) sum += i;\n    return sum;\n}`,
    functionsOutput: '12',
    makeStarter: ({ fnName, title, sampleOutput }) =>
      `using System;\n\n// Exercise: ${title}\nclass Program {\n    static int ${toPascal(fnName)}(int n) {\n        // Expected: ${sampleOutput}\n        return 0;\n    }\n    static void Main() {\n        Console.WriteLine(${toPascal(fnName)}(5));\n    }\n}`,
  },
  go: {
    foundationsCode: `package main\nimport "fmt"\n\nfunc main() {\n    fmt.Println("Hello, DCode!")\n}`,
    foundationsOutput: 'Hello, DCode!',
    foundationsCallout:
      'Go files declare a package (package main), import standard packages like "fmt", and run func main().',
    variablesLines: [
      'score := 10',
      'lives := 3',
      'bonus := 5',
      'score = score + bonus',
    ],
    variablesCode: `score := 10\nbonus := 5\nscore = score + bonus\nfmt.Printf("Score: %d\\n", score)`,
    variablesOutput: 'Score: 15',
    conditionsLines: (energy) => [
      `energy := ${energy}`,
      'if energy >= 50 {',
      '    fmt.Println("Boost Ready!")',
      '} else {',
      '    fmt.Println("Recharge Needed")',
      '}',
    ],
    conditionsCode: `energy := 70\nif energy >= 50 {\n    fmt.Println("Boost Ready!")\n} else {\n    fmt.Println("Recharge Needed")\n}`,
    conditionsOutput: 'Boost Ready!',
    whileCode: `energy := 3\nfor energy > 0 {\n    fmt.Print("Step! ")\n    energy--\n}`,
    nestedCode: `for r := 0; r < 2; r++ {\n    for c := 0; c < 3; c++ {\n        fmt.Printf("(%d,%d) ", r, c)\n    }\n    fmt.Println()\n}`,
    arraysLabel: 'Slices & Strings',
    arraysLines: [
      'arr := []int{10, 20, 30, 40, 50}',
      'sum := 0',
      'for i := 0; i < len(arr); i++ {',
      '    sum += arr[i]',
      '}',
    ],
    arraysCode: `arr := []int{10, 20, 30, 40, 50}\nsum := 0\nfor _, v := range arr { sum += v }\nfmt.Printf("Sum = %d\\n", sum)`,
    arraysOutput: 'Sum = 150',
    functionsCode: `func sumEvens(n int) int {\n    sum := 0\n    for i := 2; i <= n; i += 2 {\n        sum += i\n    }\n    return sum\n}`,
    functionsOutput: '12',
    makeStarter: ({ fnName, title, sampleOutput }) =>
      `package main\nimport "fmt"\n\n// Exercise: ${title}\nfunc ${toCamel(fnName)}(n int) int {\n    // Expected: ${sampleOutput}\n    return 0\n}\n\nfunc main() {\n    fmt.Println(${toCamel(fnName)}(5))\n}`,
  },
  rust: {
    foundationsCode: `fn main() {\n    println!("Hello, DCode!");\n}`,
    foundationsOutput: 'Hello, DCode!',
    foundationsCallout:
      'Rust binds variables immutably by default—add mut when a value needs to change across iterations.',
    variablesLines: [
      'let mut score = 10;',
      'let lives = 3;',
      'let bonus = 5;',
      'score = score + bonus;',
    ],
    variablesCode: `fn main() {\n    let mut score = 10;\n    let bonus = 5;\n    score = score + bonus;\n    println!("Score: {}", score);\n}`,
    variablesOutput: 'Score: 15',
    conditionsLines: (energy) => [
      `let energy = ${energy};`,
      'if energy >= 50 {',
      '    println!("Boost Ready!");',
      '} else {',
      '    println!("Recharge Needed");',
      '}',
    ],
    conditionsCode: `let energy = 70;\nif energy >= 50 {\n    println!("Boost Ready!");\n} else {\n    println!("Recharge Needed");\n}`,
    conditionsOutput: 'Boost Ready!',
    whileCode: `let mut energy = 3;\nwhile energy > 0 {\n    print!("Step! ");\n    energy -= 1;\n}`,
    nestedCode: `for r in 0..2 {\n    for c in 0..3 { print!("({},{}) ", r, c); }\n    println!();\n}`,
    arraysLabel: 'Arrays, Vec & Slices',
    arraysLines: [
      'let arr = [10, 20, 30, 40, 50];',
      'let mut sum = 0;',
      'for i in 0..arr.len() {',
      '    sum += arr[i];',
      '}',
    ],
    arraysCode: `fn main() {\n    let arr = [10, 20, 30, 40, 50];\n    let sum: i32 = arr.iter().sum();\n    println!("Sum = {}", sum);\n}`,
    arraysOutput: 'Sum = 150',
    functionsCode: `fn sum_evens(n: i32) -> i32 {\n    (2..=n).step_by(2).sum()\n}`,
    functionsOutput: '12',
    makeStarter: ({ fnName, title, sampleOutput }) =>
      `// Exercise: ${title}\nfn ${fnName}(n: i32) -> i32 {\n    // Expected: ${sampleOutput}\n    0\n}\n\nfn main() {\n    println!("{}", ${fnName}(5));\n}`,
  },
  ruby: {
    foundationsCode: `puts "Hello, DCode!"`,
    foundationsOutput: 'Hello, DCode!',
    foundationsCallout:
      'Ruby prioritizes clean, English-like readability with minimal punctuation and blocks.',
    variablesLines: ['score = 10', 'lives = 3', 'bonus = 5', 'score = score + bonus'],
    variablesCode: `score = 10\nbonus = 5\nscore += bonus\nputs "Score: #{score}"`,
    variablesOutput: 'Score: 15',
    conditionsLines: (energy) => [
      `energy = ${energy}`,
      'if energy >= 50',
      '  puts "Boost Ready!"',
      'else',
      '  puts "Recharge Needed"',
      'end',
    ],
    conditionsCode: `energy = 70\nputs(energy >= 50 ? "Boost Ready!" : "Recharge Needed")`,
    conditionsOutput: 'Boost Ready!',
    whileCode: `energy = 3\nwhile energy > 0\n  print "Step! "\n  energy -= 1\nend`,
    nestedCode: `(0...2).each do |r|\n  (0...3).each { |c| print "(#{r},#{c}) " }\n  puts\nend`,
    arraysLabel: 'Arrays & Ranges',
    arraysLines: [
      'arr = [10, 20, 30, 40, 50]',
      'sum = 0',
      'arr.each do |val|',
      '  sum += val',
      'end',
    ],
    arraysCode: `arr = [10, 20, 30, 40, 50]\nputs "Sum = #{arr.sum}"`,
    arraysOutput: 'Sum = 150',
    functionsCode: `def sum_evens(n)\n  (2..n).step(2).sum\nend`,
    functionsOutput: '12',
    makeStarter: ({ fnName, title, sampleOutput }) =>
      `# Exercise: ${title}\ndef ${fnName}(n)\n  # Expected: ${sampleOutput}\n  0\nend\n\nputs ${fnName}(5)`,
  },
  swift: {
    foundationsCode: `print("Hello, DCode!")`,
    foundationsOutput: 'Hello, DCode!',
    foundationsCallout:
      'Swift distinguishes constants (let) from mutable variables (var) to prevent accidental mutations.',
    variablesLines: [
      'var score = 10',
      'let lives = 3',
      'let bonus = 5',
      'score = score + bonus',
    ],
    variablesCode: `var score = 10\nlet bonus = 5\nscore += bonus\nprint("Score: \\(score)")`,
    variablesOutput: 'Score: 15',
    conditionsLines: (energy) => [
      `let energy = ${energy}`,
      'if energy >= 50 {',
      '    print("Boost Ready!")',
      '} else {',
      '    print("Recharge Needed")',
      '}',
    ],
    conditionsCode: `let energy = 70\nprint(energy >= 50 ? "Boost Ready!" : "Recharge Needed")`,
    conditionsOutput: 'Boost Ready!',
    whileCode: `var energy = 3\nwhile energy > 0 {\n    print("Step! ", terminator: "")\n    energy -= 1\n}`,
    nestedCode: `for r in 0..<2 {\n    for c in 0..<3 { print("(\\(r),\\(c)) ", terminator: "") }\n    print("")\n}`,
    arraysLabel: 'Arrays & Strings',
    arraysLines: [
      'let arr = [10, 20, 30, 40, 50]',
      'var sum = 0',
      'for i in 0..<arr.count {',
      '    sum += arr[i]',
      '}',
    ],
    arraysCode: `let arr = [10, 20, 30, 40, 50]\nprint("Sum = \\(arr.reduce(0, +))")`,
    arraysOutput: 'Sum = 150',
    functionsCode: `func sumEvens(_ n: Int) -> Int {\n    var sum = 0\n    for i in stride(from: 2, through: n, by: 2) { sum += i }\n    return sum\n}`,
    functionsOutput: '12',
    makeStarter: ({ fnName, title, sampleOutput }) =>
      `// Exercise: ${title}\nfunc ${toCamel(fnName)}(_ n: Int) -> Int {\n    // Expected: ${sampleOutput}\n    return 0\n}\n\nprint(${toCamel(fnName)}(5))`,
  },
  kotlin: {
    foundationsCode: `fun main() {\n    println("Hello, DCode!")\n}`,
    foundationsOutput: 'Hello, DCode!',
    foundationsCallout:
      'Kotlin distinguishes read-only references (val) from mutable variables (var).',
    variablesLines: [
      'var score = 10',
      'val lives = 3',
      'val bonus = 5',
      'score = score + bonus',
    ],
    variablesCode: `fun main() {\n    var score = 10\n    val bonus = 5\n    score += bonus\n    println("Score: $score")\n}`,
    variablesOutput: 'Score: 15',
    conditionsLines: (energy) => [
      `val energy = ${energy}`,
      'if (energy >= 50) {',
      '    println("Boost Ready!")',
      '} else {',
      '    println("Recharge Needed")',
      '}',
    ],
    conditionsCode: `val energy = 70\nprintln(if (energy >= 50) "Boost Ready!" else "Recharge Needed")`,
    conditionsOutput: 'Boost Ready!',
    whileCode: `var energy = 3\nwhile (energy > 0) {\n    print("Step! ")\n    energy--\n}`,
    nestedCode: `for (r in 0 until 2) {\n    for (c in 0 until 3) print("($r,$c) ")\n    println()\n}`,
    arraysLabel: 'Arrays & Lists',
    arraysLines: [
      'val arr = listOf(10, 20, 30, 40, 50)',
      'var sum = 0',
      'for (i in arr.indices) {',
      '    sum += arr[i]',
      '}',
    ],
    arraysCode: `val arr = listOf(10, 20, 30, 40, 50)\nprintln("Sum = \${arr.sum()}")`,
    arraysOutput: 'Sum = 150',
    functionsCode: `fun sumEvens(n: Int): Int {\n    var sum = 0\n    for (i in 2..n step 2) sum += i\n    return sum\n}`,
    functionsOutput: '12',
    makeStarter: ({ fnName, title, sampleOutput }) =>
      `// Exercise: ${title}\nfun ${toCamel(fnName)}(n: Int): Int {\n    // Expected: ${sampleOutput}\n    return 0\n}\n\nfun main() {\n    println(${toCamel(fnName)}(5))\n}`,
  },
  php: {
    foundationsCode: `<?php\necho "Hello, DCode!\\n";`,
    foundationsOutput: 'Hello, DCode!',
    foundationsCallout:
      'PHP variables always start with a dollar sign ($) and statements end with semicolons.',
    variablesLines: [
      '$score = 10;',
      '$lives = 3;',
      '$bonus = 5;',
      '$score = $score + $bonus;',
    ],
    variablesCode: `<?php\n$score = 10;\n$bonus = 5;\n$score += $bonus;\necho "Score: $score\\n";`,
    variablesOutput: 'Score: 15',
    conditionsLines: (energy) => [
      `$energy = ${energy};`,
      'if ($energy >= 50) {',
      '    echo "Boost Ready!";',
      '} else {',
      '    echo "Recharge Needed";',
      '}',
    ],
    conditionsCode: `<?php\n$energy = 70;\necho ($energy >= 50) ? "Boost Ready!" : "Recharge Needed";`,
    conditionsOutput: 'Boost Ready!',
    whileCode: `<?php\n$energy = 3;\nwhile ($energy > 0) { echo "Step! "; $energy--; }`,
    nestedCode: `<?php\nfor ($r = 0; $r < 2; $r++) {\n    for ($c = 0; $c < 3; $c++) echo "($r,$c) ";\n    echo "\\n";\n}`,
    arraysLabel: 'Arrays & Strings',
    arraysLines: [
      '$arr = [10, 20, 30, 40, 50];',
      '$sum = 0;',
      'for ($i = 0; $i < count($arr); $i++) {',
      '    $sum += $arr[$i];',
      '}',
    ],
    arraysCode: `<?php\n$arr = [10, 20, 30, 40, 50];\necho "Sum = " . array_sum($arr) . "\\n";`,
    arraysOutput: 'Sum = 150',
    functionsCode: `<?php\nfunction sum_evens(int $n): int {\n    $sum = 0;\n    for ($i = 2; $i <= $n; $i += 2) $sum += $i;\n    return $sum;\n}`,
    functionsOutput: '12',
    makeStarter: ({ fnName, title, sampleOutput }) =>
      `<?php\n// Exercise: ${title}\nfunction ${fnName}(int $n): int {\n    // Expected: ${sampleOutput}\n    return 0;\n}\n\necho ${fnName}(5) . "\\n";`,
  },
  sql: {
    foundationsCode: `SELECT 'Hello, DCode!' AS greeting;`,
    foundationsOutput: 'Hello, DCode!',
    foundationsCallout:
      'SQL describes what result set you want declaratively using SELECT, FROM, and WHERE clauses.',
    variablesLines: [
      'WITH stats AS (SELECT 10 AS score, 3 AS lives, 5 AS bonus)',
      'SELECT score + bonus AS updated_score',
      'FROM stats;',
      '-- Result: 15',
    ],
    variablesCode: `WITH stats AS (\n  SELECT 10 AS score, 5 AS bonus\n)\nSELECT 'Score: ' || (score + bonus) AS result FROM stats;`,
    variablesOutput: 'Score: 15',
    conditionsLines: (energy) => [
      `SELECT CASE`,
      `  WHEN ${energy} >= 50 THEN 'Boost Ready!'`,
      `  ELSE 'Recharge Needed'`,
      `END AS status;`,
    ],
    conditionsCode: `SELECT CASE\n  WHEN 70 >= 50 THEN 'Boost Ready!'\n  ELSE 'Recharge Needed'\nEND AS status;`,
    conditionsOutput: 'Boost Ready!',
    whileCode: `WITH RECURSIVE steps(n) AS (\n  SELECT 3 UNION ALL SELECT n - 1 FROM steps WHERE n > 1\n)\nSELECT 'Step!' FROM steps;`,
    nestedCode: `SELECT r, c\nFROM generate_series(0, 1) AS r\nCROSS JOIN generate_series(0, 2) AS c;`,
    arraysLabel: 'Sets & Arrays',
    arraysLines: [
      'SELECT SUM(val) AS total',
      'FROM unnest(ARRAY[10, 20, 30, 40, 50]) AS val;',
      '-- Aggregates every element without off-by-one indexing',
    ],
    arraysCode: `SELECT 'Sum = ' || SUM(val) AS total\nFROM unnest(ARRAY[10, 20, 30, 40, 50]) AS val;`,
    arraysOutput: 'Sum = 150',
    functionsCode: `SELECT COALESCE(SUM(i), 0) AS sum_evens\nFROM generate_series(2, 6, 2) AS i;`,
    functionsOutput: '12',
    makeStarter: ({ fnName, title, sampleOutput }) =>
      `-- Exercise: ${title} (${fnName})\n-- Expected: ${sampleOutput}\nSELECT 0 AS result;`,
  },
  bash: {
    foundationsCode: `#!/usr/bin/env bash\necho "Hello, DCode!"`,
    foundationsOutput: 'Hello, DCode!',
    foundationsCallout:
      'Bash scripts start with a shebang (#!/usr/bin/env bash) and write output with echo or printf.',
    variablesLines: [
      'score=10',
      'lives=3',
      'bonus=5',
      'score=$((score + bonus))',
    ],
    variablesCode: `score=10\nbonus=5\nscore=$((score + bonus))\necho "Score: $score"`,
    variablesOutput: 'Score: 15',
    conditionsLines: (energy) => [
      `energy=${energy}`,
      'if [ "$energy" -ge 50 ]; then',
      '  echo "Boost Ready!"',
      'else',
      '  echo "Recharge Needed"',
      'fi',
    ],
    conditionsCode: `energy=70\nif [ "$energy" -ge 50 ]; then echo "Boost Ready!"; else echo "Recharge Needed"; fi`,
    conditionsOutput: 'Boost Ready!',
    whileCode: `energy=3\nwhile [ "$energy" -gt 0 ]; do\n  printf "Step! "\n  energy=$((energy - 1))\ndone`,
    nestedCode: `for ((r=0; r<2; r++)); do\n  for ((c=0; c<3; c++)); do printf "(%d,%d) " "$r" "$c"; done\n  echo ""\ndone`,
    arraysLabel: 'Arrays & Pipelines',
    arraysLines: [
      'arr=(10 20 30 40 50)',
      'sum=0',
      'for val in "${arr[@]}"; do',
      '  sum=$((sum + val))',
      'done',
    ],
    arraysCode: `arr=(10 20 30 40 50)\nsum=0\nfor v in "\${arr[@]}"; do sum=$((sum + v)); done\necho "Sum = $sum"`,
    arraysOutput: 'Sum = 150',
    functionsCode: `sum_evens() {\n  local n=$1 sum=0\n  for ((i=2; i<=n; i+=2)); do sum=$((sum + i)); done\n  echo "$sum"\n}\nsum_evens 6`,
    functionsOutput: '12',
    makeStarter: ({ fnName, title, sampleOutput }) =>
      `#!/usr/bin/env bash\n# Exercise: ${title}\n${fnName}() {\n  local n=$1\n  # Expected: ${sampleOutput}\n  echo 0\n}\n\n${fnName} 5`,
  },
  dart: {
    foundationsCode: `void main() {\n  print("Hello, DCode!");\n}`,
    foundationsOutput: 'Hello, DCode!',
    foundationsCallout:
      'Dart compiles ahead-of-time for mobile/desktop and enforces sound null safety.',
    variablesLines: [
      'int score = 10;',
      'int lives = 3;',
      'int bonus = 5;',
      'score = score + bonus;',
    ],
    variablesCode: `void main() {\n  int score = 10, bonus = 5;\n  score += bonus;\n  print("Score: $score");\n}`,
    variablesOutput: 'Score: 15',
    conditionsLines: (energy) => [
      `int energy = ${energy};`,
      'if (energy >= 50) {',
      '  print("Boost Ready!");',
      '} else {',
      '  print("Recharge Needed");',
      '}',
    ],
    conditionsCode: `int energy = 70;\nprint(energy >= 50 ? "Boost Ready!" : "Recharge Needed");`,
    conditionsOutput: 'Boost Ready!',
    whileCode: `int energy = 3;\nwhile (energy > 0) { print("Step!"); energy--; }`,
    nestedCode: `for (int r = 0; r < 2; r++) {\n  for (int c = 0; c < 3; c++) print("($r,$c)");\n}`,
    arraysLabel: 'Lists & Strings',
    arraysLines: [
      'var arr = [10, 20, 30, 40, 50];',
      'int sum = 0;',
      'for (int i = 0; i < arr.length; i++) {',
      '  sum += arr[i];',
      '}',
    ],
    arraysCode: `var arr = [10, 20, 30, 40, 50];\nint sum = arr.reduce((a, b) => a + b);\nprint("Sum = $sum");`,
    arraysOutput: 'Sum = 150',
    functionsCode: `int sumEvens(int n) {\n  int sum = 0;\n  for (int i = 2; i <= n; i += 2) sum += i;\n  return sum;\n}`,
    functionsOutput: '12',
    makeStarter: ({ fnName, title, sampleOutput }) =>
      `// Exercise: ${title}\nint ${toCamel(fnName)}(int n) {\n  // Expected: ${sampleOutput}\n  return 0;\n}\n\nvoid main() {\n  print(${toCamel(fnName)}(5));\n}`,
  },
  scala: {
    foundationsCode: `object Main extends App {\n  println("Hello, DCode!")\n}`,
    foundationsOutput: 'Hello, DCode!',
    foundationsCallout:
      'Scala blends object-oriented and functional programming on the JVM using immutable val by default.',
    variablesLines: [
      'var score = 10',
      'val lives = 3',
      'val bonus = 5',
      'score = score + bonus',
    ],
    variablesCode: `var score = 10; val bonus = 5\nscore += bonus\nprintln(s"Score: $score")`,
    variablesOutput: 'Score: 15',
    conditionsLines: (energy) => [
      `val energy = ${energy}`,
      'if (energy >= 50) {',
      '  println("Boost Ready!")',
      '} else {',
      '  println("Recharge Needed")',
      '}',
    ],
    conditionsCode: `val energy = 70\nprintln(if (energy >= 50) "Boost Ready!" else "Recharge Needed")`,
    conditionsOutput: 'Boost Ready!',
    whileCode: `var energy = 3\nwhile (energy > 0) { print("Step! "); energy -= 1 }`,
    nestedCode: `for (r <- 0 until 2; c <- 0 until 3) print(s"($r,$c) ")`,
    arraysLabel: 'Sequences & Collections',
    arraysLines: [
      'val arr = List(10, 20, 30, 40, 50)',
      'val sum = arr.sum',
      'println(s"Sum = $sum")',
    ],
    arraysCode: `val arr = List(10, 20, 30, 40, 50)\nprintln(s"Sum = \${arr.sum}")`,
    arraysOutput: 'Sum = 150',
    functionsCode: `def sumEvens(n: Int): Int = (2 to n by 2).sum`,
    functionsOutput: '12',
    makeStarter: ({ fnName, title, sampleOutput }) =>
      `// Exercise: ${title}\nobject Main extends App {\n  def ${toCamel(fnName)}(n: Int): Int = {\n    // Expected: ${sampleOutput}\n    0\n  }\n  println(${toCamel(fnName)}(5))\n}`,
  },
  elixir: {
    foundationsCode: `IO.puts("Hello, DCode!")`,
    foundationsOutput: 'Hello, DCode!',
    foundationsCallout:
      'In Elixir all data is immutable—transform values cleanly with the pipe operator |> instead of mutating state.',
    variablesLines: [
      'score = 10',
      'lives = 3',
      'bonus = 5',
      'score = score + bonus',
    ],
    variablesCode: `score = 10\nbonus = 5\nscore = score + bonus\nIO.puts("Score: #{score}")`,
    variablesOutput: 'Score: 15',
    conditionsLines: (energy) => [
      `energy = ${energy}`,
      'if energy >= 50 do',
      '  IO.puts("Boost Ready!")',
      'else',
      '  IO.puts("Recharge Needed")',
      'end',
    ],
    conditionsCode: `energy = 70\nIO.puts(if energy >= 50, do: "Boost Ready!", else: "Recharge Needed")`,
    conditionsOutput: 'Boost Ready!',
    whileCode: `Enum.each(1..3, fn _ -> IO.write("Step! ") end)`,
    nestedCode: `for r <- 0..1, c <- 0..2, do: IO.write("(#{r},#{c}) ")`,
    arraysLabel: 'Lists & Enumerables',
    arraysLines: [
      'arr = [10, 20, 30, 40, 50]',
      'sum = Enum.sum(arr)',
      'IO.puts("Sum = #{sum}")',
    ],
    arraysCode: `arr = [10, 20, 30, 40, 50]\nIO.puts("Sum = #{Enum.sum(arr)}")`,
    arraysOutput: 'Sum = 150',
    functionsCode: `defmodule Math do\n  def sum_evens(n) when n < 2, do: 0\n  def sum_evens(n), do: 2..n//2 |> Enum.sum()\nend`,
    functionsOutput: '12',
    makeStarter: ({ fnName, title, sampleOutput }) =>
      `# Exercise: ${title}\ndefmodule Solution do\n  def ${fnName}(n) do\n    # Expected: ${sampleOutput}\n    0\n  end\nend\n\nIO.puts(Solution.${fnName}(5))`,
  },
  haskell: {
    foundationsCode: `main :: IO ()\nmain = putStrLn "Hello, DCode!"`,
    foundationsOutput: 'Hello, DCode!',
    foundationsCallout:
      'Haskell functions are pure and lazy: expressions describe immutable transformations.',
    variablesLines: [
      'let score = 10',
      'let lives = 3',
      'let bonus = 5',
      'let updated = score + bonus',
    ],
    variablesCode: `main = do\n  let score = 10 + 5\n  putStrLn ("Score: " ++ show score)`,
    variablesOutput: 'Score: 15',
    conditionsLines: (energy) => [
      `let energy = ${energy}`,
      'if energy >= 50',
      '  then putStrLn "Boost Ready!"',
      '  else putStrLn "Recharge Needed"',
    ],
    conditionsCode: `main = putStrLn (if 70 >= 50 then "Boost Ready!" else "Recharge Needed")`,
    conditionsOutput: 'Boost Ready!',
    whileCode: `main = mapM_ (\\_ -> putStr "Step! ") [1..3]`,
    nestedCode: `coords = [(r, c) | r <- [0..1], c <- [0..2]]`,
    arraysLabel: 'Lists & Ranges',
    arraysLines: [
      'let arr = [10, 20, 30, 40, 50]',
      'let total = sum arr',
      'putStrLn ("Sum = " ++ show total)',
    ],
    arraysCode: `main = putStrLn ("Sum = " ++ show (sum [10, 20, 30, 40, 50]))`,
    arraysOutput: 'Sum = 150',
    functionsCode: `sumEvens :: Int -> Int\nsumEvens n = sum [2,4..n]`,
    functionsOutput: '12',
    makeStarter: ({ fnName, title, sampleOutput }) =>
      `-- Exercise: ${title}\n${toCamel(fnName)} :: Int -> Int\n${toCamel(fnName)} n = 0 -- Expected: ${sampleOutput}\n\nmain :: IO ()\nmain = print (${toCamel(fnName)} 5)`,
  },
  r: {
    foundationsCode: `cat("Hello, DCode!\\n")`,
    foundationsOutput: 'Hello, DCode!',
    foundationsCallout:
      'R uses <- for assignment and 1-based indexing across vectors and data frames.',
    variablesLines: ['score <- 10', 'lives <- 3', 'bonus <- 5', 'score <- score + bonus'],
    variablesCode: `score <- 10\nbonus <- 5\nscore <- score + bonus\ncat("Score:", score, "\\n")`,
    variablesOutput: 'Score: 15',
    conditionsLines: (energy) => [
      `energy <- ${energy}`,
      'if (energy >= 50) {',
      '  cat("Boost Ready!\\n")',
      '} else {',
      '  cat("Recharge Needed\\n")',
      '}',
    ],
    conditionsCode: `energy <- 70\ncat(ifelse(energy >= 50, "Boost Ready!", "Recharge Needed"), "\\n")`,
    conditionsOutput: 'Boost Ready!',
    whileCode: `energy <- 3\nwhile (energy > 0) { cat("Step! "); energy <- energy - 1 }`,
    nestedCode: `for (r in 0:1) for (c in 0:2) cat(sprintf("(%d,%d) ", r, c))`,
    arraysLabel: 'Vectors & Sequences',
    arraysLines: [
      'arr <- c(10, 20, 30, 40, 50)',
      'total <- sum(arr)',
      'cat("Sum =", total, "\\n")',
    ],
    arraysCode: `arr <- c(10, 20, 30, 40, 50)\ncat("Sum =", sum(arr), "\\n")`,
    arraysOutput: 'Sum = 150',
    functionsCode: `sum_evens <- function(n) {\n  if (n < 2) return(0)\n  sum(seq(2, n, by = 2))\n}`,
    functionsOutput: '12',
    makeStarter: ({ fnName, title, sampleOutput }) =>
      `# Exercise: ${title}\n${fnName} <- function(n) {\n  # Expected: ${sampleOutput}\n  return(0)\n}\n\ncat(${fnName}(5), "\\n")`,
  },
  julia: {
    foundationsCode: `println("Hello, DCode!")`,
    foundationsOutput: 'Hello, DCode!',
    foundationsCallout:
      'Julia combines Python-like syntax with JIT-compiled C-like speed and inclusive 1:n ranges.',
    variablesLines: ['score = 10', 'lives = 3', 'bonus = 5', 'score = score + bonus'],
    variablesCode: `score = 10; bonus = 5\nscore += bonus\nprintln("Score: $score")`,
    variablesOutput: 'Score: 15',
    conditionsLines: (energy) => [
      `energy = ${energy}`,
      'if energy >= 50',
      '    println("Boost Ready!")',
      'else',
      '    println("Recharge Needed")',
      'end',
    ],
    conditionsCode: `energy = 70\nprintln(energy >= 50 ? "Boost Ready!" : "Recharge Needed")`,
    conditionsOutput: 'Boost Ready!',
    whileCode: `energy = 3\nwhile energy > 0; print("Step! "); global energy -= 1; end`,
    nestedCode: `for r in 0:1, c in 0:2; print("($r,$c) "); end`,
    arraysLabel: 'Vectors & Ranges',
    arraysLines: [
      'arr = [10, 20, 30, 40, 50]',
      'total = sum(arr)',
      'println("Sum = $total")',
    ],
    arraysCode: `arr = [10, 20, 30, 40, 50]\nprintln("Sum = $(sum(arr))")`,
    arraysOutput: 'Sum = 150',
    functionsCode: `sum_evens(n) = n < 2 ? 0 : sum(2:2:n)`,
    functionsOutput: '12',
    makeStarter: ({ fnName, title, sampleOutput }) =>
      `# Exercise: ${title}\nfunction ${fnName}(n::Int)\n    # Expected: ${sampleOutput}\n    return 0\nend\n\nprintln(${fnName}(5))`,
  },
  lua: {
    foundationsCode: `print("Hello, DCode!")`,
    foundationsOutput: 'Hello, DCode!',
    foundationsCallout:
      'Lua uses tables for arrays/maps (starting at index 1) and inclusive bounds on numeric for loops.',
    variablesLines: [
      'local score = 10',
      'local lives = 3',
      'local bonus = 5',
      'score = score + bonus',
    ],
    variablesCode: `local score = 10\nlocal bonus = 5\nscore = score + bonus\nprint("Score: " .. score)`,
    variablesOutput: 'Score: 15',
    conditionsLines: (energy) => [
      `local energy = ${energy}`,
      'if energy >= 50 then',
      '  print("Boost Ready!")',
      'else',
      '  print("Recharge Needed")',
      'end',
    ],
    conditionsCode: `local energy = 70\nprint(energy >= 50 and "Boost Ready!" or "Recharge Needed")`,
    conditionsOutput: 'Boost Ready!',
    whileCode: `local energy = 3\nwhile energy > 0 do io.write("Step! "); energy = energy - 1 end`,
    nestedCode: `for r = 0, 1 do\n  for c = 0, 2 do io.write(string.format("(%d,%d) ", r, c)) end\n  print()\nend`,
    arraysLabel: 'Tables & Lists',
    arraysLines: [
      'local arr = {10, 20, 30, 40, 50}',
      'local sum = 0',
      'for i = 1, #arr do',
      '  sum = sum + arr[i]',
      'end',
    ],
    arraysCode: `local arr = {10, 20, 30, 40, 50}\nlocal sum = 0\nfor i = 1, #arr do sum = sum + arr[i] end\nprint("Sum = " .. sum)`,
    arraysOutput: 'Sum = 150',
    functionsCode: `local function sum_evens(n)\n  local sum = 0\n  for i = 2, n, 2 do sum = sum + i end\n  return sum\nend`,
    functionsOutput: '12',
    makeStarter: ({ fnName, title, sampleOutput }) =>
      `-- Exercise: ${title}\nlocal function ${fnName}(n)\n  -- Expected: ${sampleOutput}\n  return 0\nend\n\nprint(${fnName}(5))`,
  },
  perl: {
    foundationsCode: `use strict;\nuse warnings;\nprint "Hello, DCode!\\n";`,
    foundationsOutput: 'Hello, DCode!',
    foundationsCallout:
      'Perl uses sigils: $ for scalars, @ for arrays, and my for lexical scoping.',
    variablesLines: [
      'my $score = 10;',
      'my $lives = 3;',
      'my $bonus = 5;',
      '$score = $score + $bonus;',
    ],
    variablesCode: `my $score = 10;\nmy $bonus = 5;\n$score += $bonus;\nprint "Score: $score\\n";`,
    variablesOutput: 'Score: 15',
    conditionsLines: (energy) => [
      `my $energy = ${energy};`,
      'if ($energy >= 50) {',
      '    print "Boost Ready!\\n";',
      '} else {',
      '    print "Recharge Needed\\n";',
      '}',
    ],
    conditionsCode: `my $energy = 70;\nprint $energy >= 50 ? "Boost Ready!\\n" : "Recharge Needed\\n";`,
    conditionsOutput: 'Boost Ready!',
    whileCode: `my $energy = 3;\nwhile ($energy > 0) { print "Step! "; $energy--; }`,
    nestedCode: `for my $r (0..1) { for my $c (0..2) { print "($r,$c) "; } print "\\n"; }`,
    arraysLabel: 'Arrays & Hashes',
    arraysLines: [
      'my @arr = (10, 20, 30, 40, 50);',
      'my $sum = 0;',
      'for my $val (@arr) {',
      '    $sum += $val;',
      '}',
    ],
    arraysCode: `my @arr = (10, 20, 30, 40, 50);\nmy $sum = 0;\n$sum += $_ for @arr;\nprint "Sum = $sum\\n";`,
    arraysOutput: 'Sum = 150',
    functionsCode: `sub sum_evens {\n    my ($n) = @_;\n    my $sum = 0;\n    for (my $i = 2; $i <= $n; $i += 2) { $sum += $i; }\n    return $sum;\n}`,
    functionsOutput: '12',
    makeStarter: ({ fnName, title, sampleOutput }) =>
      `use strict;\nuse warnings;\n# Exercise: ${title}\nsub ${fnName} {\n    my ($n) = @_;\n    # Expected: ${sampleOutput}\n    return 0;\n}\n\nprint ${fnName}(5) . "\\n";`,
  },
  zig: {
    foundationsCode: `const std = @import("std");\npub fn main() void {\n    std.debug.print("Hello, DCode!\\n", .{});\n}`,
    foundationsOutput: 'Hello, DCode!',
    foundationsCallout:
      'Zig makes memory behavior and integer bounds explicit with zero hidden allocations.',
    variablesLines: [
      'var score: i32 = 10;',
      'const lives: i32 = 3;',
      'const bonus: i32 = 5;',
      'score = score + bonus;',
    ],
    variablesCode: `var score: i32 = 10;\nconst bonus: i32 = 5;\nscore += bonus;\nstd.debug.print("Score: {d}\\n", .{score});`,
    variablesOutput: 'Score: 15',
    conditionsLines: (energy) => [
      `const energy: i32 = ${energy};`,
      'if (energy >= 50) {',
      '    std.debug.print("Boost Ready!\\n", .{});',
      '} else {',
      '    std.debug.print("Recharge Needed\\n", .{});',
      '}',
    ],
    conditionsCode: `const energy: i32 = 70;\nconst msg = if (energy >= 50) "Boost Ready!" else "Recharge Needed";\nstd.debug.print("{s}\\n", .{msg});`,
    conditionsOutput: 'Boost Ready!',
    whileCode: `var energy: i32 = 3;\nwhile (energy > 0) : (energy -= 1) {\n    std.debug.print("Step! ", .{});\n}`,
    nestedCode: `for (0..2) |r| {\n    for (0..3) |c| std.debug.print("({d},{d}) ", .{r, c});\n}`,
    arraysLabel: 'Arrays & Slices',
    arraysLines: [
      'const arr = [_]i32{10, 20, 30, 40, 50};',
      'var sum: i32 = 0;',
      'for (arr) |item| {',
      '    sum += item;',
      '}',
    ],
    arraysCode: `const arr = [_]i32{ 10, 20, 30, 40, 50 };\nvar sum: i32 = 0;\nfor (arr) |v| sum += v;\nstd.debug.print("Sum = {d}\\n", .{sum});`,
    arraysOutput: 'Sum = 150',
    functionsCode: `fn sumEvens(n: i32) i32 {\n    var sum: i32 = 0;\n    var i: i32 = 2;\n    while (i <= n) : (i += 2) sum += i;\n    return sum;\n}`,
    functionsOutput: '12',
    makeStarter: ({ fnName, title, sampleOutput }) =>
      `const std = @import("std");\n\n// Exercise: ${title}\nfn ${toCamel(fnName)}(n: i32) i32 {\n    // Expected: ${sampleOutput}\n    return 0;\n}\n\npub fn main() void {\n    std.debug.print("{d}\\n", .{${toCamel(fnName)}(5)});\n}`,
  },
};

function toCamel(snake: string): string {
  return snake.replace(/_([a-z])/g, (_, ch: string) => ch.toUpperCase());
}

function toPascal(snake: string): string {
  const c = toCamel(snake);
  return c.charAt(0).toUpperCase() + c.slice(1);
}

export function getSyntaxProfile(languageId?: string): LanguageSyntaxProfile {
  const track = getLanguageTrack(languageId);
  return PROFILES[track.id] || PROFILES.c;
}

const CORE_CONCEPTS: Omit<LanguageConcept, 'summary'>[] = [
  { id: 'c-basics', title: 'Program Entry & Output', islandId: 'intro-c', lessonId: 'first-program', tier: 'Core' },
  { id: 'c-vars', title: 'Variables & Mutability', islandId: 'variables', lessonId: 'vars-constants', tier: 'Core' },
  { id: 'c-types', title: 'Primitive Data Types', islandId: 'variables', lessonId: 'data-types', tier: 'Core' },
  { id: 'c-arith', title: 'Arithmetic & Modulo', islandId: 'variables', lessonId: 'arithmetic', tier: 'Core' },
  { id: 'c-if', title: 'Conditionals & Branching', islandId: 'conditions', lessonId: 'if-statements', tier: 'Core' },
  { id: 'c-bool', title: 'Boolean & Logical Operators', islandId: 'conditions', lessonId: 'logical-ops', tier: 'Core' },
  { id: 'c-for', title: 'For Loops & Stop Boundaries', islandId: 'loops', lessonId: 'for-loops', tier: 'Core' },
  { id: 'c-while', title: 'Condition-Driven Loops', islandId: 'loops', lessonId: 'while-loops', tier: 'Core' },
  { id: 'c-nested', title: 'Nested Loops & Grids', islandId: 'loops', lessonId: 'nested-loops', tier: 'Intermediate' },
  { id: 'c-arr', title: 'Collections & Indexing', islandId: 'arrays', lessonId: 'array-basics', tier: 'Intermediate' },
  { id: 'c-fn', title: 'Functions & Parameters', islandId: 'functions', lessonId: 'defining-fns', tier: 'Intermediate' },
  { id: 'c-ret', title: 'Return Values & Composition', islandId: 'functions', lessonId: 'return-values', tier: 'Intermediate' },
];

const TRACK_EXTRA_CONCEPTS: Record<string, { title: string; islandId: string; lessonId: string; summary: string }[]> = {
  c: [
    { title: 'Pointers & Memory Addresses', islandId: 'variables', lessonId: 'data-types', summary: 'Reference addresses with & and dereference values with *.' },
    { title: 'Pointer Arithmetic & Arrays', islandId: 'arrays', lessonId: 'traverse-arrays', summary: 'Step across contiguous memory blocks safely.' },
    { title: 'Null-Terminated Strings', islandId: 'arrays', lessonId: 'access-elements', summary: 'Handle char[] buffers and trailing \\0 sentinels.' },
    { title: 'Structs & Compound Records', islandId: 'variables', lessonId: 'vars-constants', summary: 'Group related fields into custom struct layouts.' },
    { title: 'Heap Allocation (malloc/free)', islandId: 'functions', lessonId: 'return-values', summary: 'Manage dynamic buffers and prevent memory leaks.' },
    { title: 'Bitwise Flags & Masks', islandId: 'conditions', lessonId: 'logical-ops', summary: 'Manipulate bits cleanly using &, |, ^, <<, and >>.' },
  ],
  python: [
    { title: 'range() Start, Stop & Step', islandId: 'loops', lessonId: 'for-loops', summary: 'Predict exclusive stop boundaries in range(a, b, step).' },
    { title: 'List Slicing & Negative Indexing', islandId: 'arrays', lessonId: 'access-elements', summary: 'Extract sublists with [start:stop:step] and [-1].' },
    { title: 'List Comprehensions', islandId: 'arrays', lessonId: 'traverse-arrays', summary: 'Build transformed and filtered lists in a single expression.' },
    { title: 'Dictionaries & Hash Maps', islandId: 'arrays', lessonId: 'array-basics', summary: 'Store key-value pairs with O(1) lookup.' },
    { title: 'Sets & Membership Checks', islandId: 'conditions', lessonId: 'logical-ops', summary: 'Deduplicate collections and test membership cleanly.' },
    { title: 'Tuples & Sequence Unpacking', islandId: 'variables', lessonId: 'vars-constants', summary: 'Swap variables and return multiple values cleanly.' },
    { title: 'String Formatting (f-strings)', islandId: 'intro-c', lessonId: 'input-output', summary: 'Interpolate expressions directly inside formatted output.' },
    { title: 'Default & Keyword Arguments', islandId: 'functions', lessonId: 'params-args', summary: 'Design flexible function signatures.' },
    { title: 'Lambda, map & filter', islandId: 'functions', lessonId: 'defining-fns', summary: 'Pass lightweight inline transformations.' },
    { title: 'Generators & yield', islandId: 'loops', lessonId: 'while-loops', summary: 'Stream large sequences lazily without extra memory.' },
    { title: 'Exceptions & try/except', islandId: 'conditions', lessonId: 'if-else', summary: 'Recover cleanly from runtime boundary errors.' },
    { title: 'Classes, Objects & __init__', islandId: 'functions', lessonId: 'return-values', summary: 'Bundle state and methods into Python classes.' },
  ],
  javascript: [
    { title: 'let vs const Scoping', islandId: 'variables', lessonId: 'vars-constants', summary: 'Avoid block-scope surprises and accidental reassignment.' },
    { title: 'Strict Equality (=== vs ==)', islandId: 'conditions', lessonId: 'if-statements', summary: 'Prevent implicit type coercion bugs.' },
    { title: 'Array map, filter & reduce', islandId: 'arrays', lessonId: 'traverse-arrays', summary: 'Transform collections declaratively without mutation.' },
    { title: 'Arrow Functions & Lexicals', islandId: 'functions', lessonId: 'defining-fns', summary: 'Write concise callbacks with lexical this binding.' },
    { title: 'Closures & Scope Chains', islandId: 'functions', lessonId: 'return-values', summary: 'Capture outer variables inside returned functions.' },
    { title: 'Objects & Destructuring', islandId: 'arrays', lessonId: 'access-elements', summary: 'Extract nested properties cleanly.' },
    { title: 'Template Literals', islandId: 'intro-c', lessonId: 'input-output', summary: 'Format multi-line and interpolated strings.' },
    { title: 'Spread & Rest Operators', islandId: 'functions', lessonId: 'params-args', summary: 'Clone arrays and accept variadic arguments.' },
    { title: 'Promises & async/await', islandId: 'loops', lessonId: 'while-loops', summary: 'Coordinate asynchronous operations cleanly.' },
    { title: 'Maps & Sets', islandId: 'arrays', lessonId: 'array-basics', summary: 'Use modern keyed and unique collections.' },
  ],
  typescript: [
    { title: 'Type Inference & Annotations', islandId: 'variables', lessonId: 'data-types', summary: 'Catch type mismatches before code runs.' },
    { title: 'Interfaces & Type Aliases', islandId: 'arrays', lessonId: 'array-basics', summary: 'Model structured domain contracts.' },
    { title: 'Union & Narrowing Guards', islandId: 'conditions', lessonId: 'if-else', summary: 'Narrow union types safely inside branches.' },
    { title: 'Generics (<T>)', islandId: 'functions', lessonId: 'params-args', summary: 'Write reusable type-safe functions and containers.' },
    { title: 'Readonly & Tuple Bounds', islandId: 'arrays', lessonId: 'access-elements', summary: 'Enforce fixed-length immutable arrays.' },
    { title: 'Enums & Literal Unions', islandId: 'conditions', lessonId: 'logical-ops', summary: 'Exhaustively match finite states.' },
    { title: 'Utility Types (Partial, Pick)', islandId: 'functions', lessonId: 'return-values', summary: 'Derive transformed object types.' },
    { title: 'Strict Null Checks', islandId: 'conditions', lessonId: 'if-statements', summary: 'Eliminate undefined runtime crashes.' },
  ],
  java: [
    { title: 'Classes, Objects & Constructors', islandId: 'intro-c', lessonId: 'program-structure', summary: 'Structure state and behavior inside JVM classes.' },
    { title: 'Enhanced for-each Loops', islandId: 'loops', lessonId: 'for-loops', summary: 'Iterate collections without index errors.' },
    { title: 'ArrayList & Collections API', islandId: 'arrays', lessonId: 'array-basics', summary: 'Work with resizable typed lists and maps.' },
    { title: 'StringBuilder & Immutability', islandId: 'arrays', lessonId: 'traverse-arrays', summary: 'Build strings efficiently inside loops.' },
    { title: 'Interfaces & Inheritance', islandId: 'functions', lessonId: 'defining-fns', summary: 'Define polymorphic contracts cleanly.' },
    { title: 'Generics & Type Bounds', islandId: 'functions', lessonId: 'params-args', summary: 'Write reusable JVM containers.' },
    { title: 'Streams & Lambdas', islandId: 'loops', lessonId: 'nested-loops', summary: 'Chain filter, map, and collect pipelines.' },
    { title: 'Checked vs Unchecked Exceptions', islandId: 'conditions', lessonId: 'if-else', summary: 'Handle error boundaries robustly.' },
    { title: 'HashMap & HashSet', islandId: 'arrays', lessonId: 'access-elements', summary: 'Index records by unique keys.' },
  ],
  cpp: [
    { title: 'std::vector & Dynamic Arrays', islandId: 'arrays', lessonId: 'array-basics', summary: 'Prefer std::vector over raw C arrays for safety.' },
    { title: 'References (&) vs Pointers (*)', islandId: 'functions', lessonId: 'params-args', summary: 'Pass large objects without unnecessary copies.' },
    { title: 'STL Algorithms & Iterators', islandId: 'arrays', lessonId: 'traverse-arrays', summary: 'Use std::sort, std::find, and range-based for loops.' },
    { title: 'std::string & String Views', islandId: 'arrays', lessonId: 'access-elements', summary: 'Work safely with modern C++ text.' },
    { title: 'RAII & Smart Pointers', islandId: 'variables', lessonId: 'vars-constants', summary: 'Automate resource cleanup with unique_ptr.' },
    { title: 'Templates & Generic Functions', islandId: 'functions', lessonId: 'defining-fns', summary: 'Compile type-generic algorithms.' },
    { title: 'Unordered Maps & Sets', islandId: 'conditions', lessonId: 'logical-ops', summary: 'Fast hash lookups in competitive coding.' },
    { title: 'Lambda Expressions', islandId: 'functions', lessonId: 'return-values', summary: 'Customize sorting comparators inline.' },
  ],
  csharp: [
    { title: 'Properties & Auto-Accessors', islandId: 'variables', lessonId: 'vars-constants', summary: 'Encapsulate fields cleanly with get/set.' },
    { title: 'LINQ Queries & Extensions', islandId: 'arrays', lessonId: 'traverse-arrays', summary: 'Filter and project collections with Where/Select.' },
    { title: 'Pattern Matching (switch)', islandId: 'conditions', lessonId: 'if-else', summary: 'Match values and types concisely.' },
    { title: 'Nullable Reference Types', islandId: 'conditions', lessonId: 'if-statements', summary: 'Guard against null reference exceptions.' },
    { title: 'List<T> & Dictionary<K,V>', islandId: 'arrays', lessonId: 'array-basics', summary: 'Use strongly typed generic collections.' },
    { title: 'Async / Await Tasks', islandId: 'functions', lessonId: 'return-values', summary: 'Write responsive non-blocking code.' },
    { title: 'Records & Immutability', islandId: 'variables', lessonId: 'data-types', summary: 'Model value-based data types.' },
  ],
  go: [
    { title: 'Slices, len() & cap()', islandId: 'arrays', lessonId: 'array-basics', summary: 'Understand backing arrays and append() growth.' },
    { title: 'Multiple Return Values & Errors', islandId: 'functions', lessonId: 'return-values', summary: 'Follow Go explicit (value, err) checks.' },
    { title: 'Range Loops over Slices & Maps', islandId: 'loops', lessonId: 'for-loops', summary: 'Iterate cleanly with index and value.' },
    { title: 'Structs & Receiver Methods', islandId: 'functions', lessonId: 'defining-fns', summary: 'Attach behavior without inheritance.' },
    { title: 'Interfaces & Duck Typing', islandId: 'functions', lessonId: 'params-args', summary: 'Satisfy contracts implicitly.' },
    { title: 'Goroutines & Channels', islandId: 'loops', lessonId: 'while-loops', summary: 'Coordinate concurrent workers safely.' },
  ],
  rust: [
    { title: 'Ownership & Move Semantics', islandId: 'variables', lessonId: 'vars-constants', summary: 'Understand single-owner memory safety.' },
    { title: 'Borrowing & Mutable References', islandId: 'functions', lessonId: 'params-args', summary: 'Share read-only or exclusive &mut access.' },
    { title: 'Exclusive (..) vs Inclusive (..=)', islandId: 'loops', lessonId: 'for-loops', summary: 'Prevent off-by-one bugs at syntax level.' },
    { title: 'Slices & Vec<T>', islandId: 'arrays', lessonId: 'array-basics', summary: 'Work with borrowed views and growable vectors.' },
    { title: 'Pattern Matching (match)', islandId: 'conditions', lessonId: 'if-else', summary: 'Exhaustively handle every variant.' },
    { title: 'Option<T> & Result<T, E>', islandId: 'conditions', lessonId: 'if-statements', summary: 'Handle absence and errors without null.' },
    { title: 'Iterators, map & sum', islandId: 'arrays', lessonId: 'traverse-arrays', summary: 'Zero-cost functional collection pipelines.' },
    { title: 'Enums & Algebraic Types', islandId: 'variables', lessonId: 'data-types', summary: 'Encode rich domain states.' },
    { title: 'Traits & Generics', islandId: 'functions', lessonId: 'defining-fns', summary: 'Share behavior across structs.' },
    { title: 'Lifetimes (&a)', islandId: 'functions', lessonId: 'return-values', summary: 'Verify borrowed references outlive usage.' },
  ],
  sql: [
    { title: 'BETWEEN Inclusive Boundaries', islandId: 'loops', lessonId: 'for-loops', summary: 'Contrast inclusive BETWEEN with strict < bounds.' },
    { title: 'GROUP BY & Aggregates', islandId: 'arrays', lessonId: 'traverse-arrays', summary: 'Summarize rows with SUM, COUNT, and AVG.' },
    { title: 'CASE WHEN Branching', islandId: 'conditions', lessonId: 'if-else', summary: 'Compute conditional column outputs.' },
  ],
};

export function getConceptsForLanguage(languageId?: string): LanguageConcept[] {
  const track = getLanguageTrack(languageId);
  const base: LanguageConcept[] = CORE_CONCEPTS.map((c) => ({
    ...c,
    summary: `Master ${c.title.toLowerCase()} using idiomatic ${track.name} conventions.`,
  }));

  const curated = TRACK_EXTRA_CONCEPTS[track.id] || [];
  const combined: LanguageConcept[] = [
    ...base,
    ...curated.map((item, idx) => ({
      id: `${track.id}-extra-${idx}`,
      title: item.title,
      islandId: item.islandId,
      lessonId: item.lessonId,
      tier: 'Idiomatic' as const,
      summary: item.summary,
    })),
  ];

  const fallbackExtras: Omit<LanguageConcept, 'id'>[] = [
    { title: `${track.name} String Processing`, islandId: 'arrays', lessonId: 'access-elements', tier: 'Intermediate', summary: `Slice, split, and inspect text in ${track.name}.` },
    { title: `${track.name} Maps & Dictionaries`, islandId: 'arrays', lessonId: 'array-basics', tier: 'Intermediate', summary: `Count frequencies and index records in ${track.name}.` },
    { title: `${track.name} Recursion & Base Cases`, islandId: 'functions', lessonId: 'return-values', tier: 'Idiomatic', summary: `Design self-calling functions with safe stopping rules.` },
    { title: `${track.name} Higher-Order Iteration`, islandId: 'loops', lessonId: 'nested-loops', tier: 'Idiomatic', summary: `Transform sequences without off-by-one loop indexes.` },
    { title: `${track.name} Error & Guard Clauses`, islandId: 'conditions', lessonId: 'if-else', tier: 'Idiomatic', summary: `Validate edge inputs early before processing.` },
    { title: `${track.name} Modular Decomposition`, islandId: 'functions', lessonId: 'defining-fns', tier: 'Idiomatic', summary: `Break complex problems into small testable helpers.` },
    { title: `${track.name} Sorting & Searching`, islandId: 'arrays', lessonId: 'traverse-arrays', tier: 'Idiomatic', summary: `Compare linear scans with binary search boundaries.` },
    { title: `${track.name} Edge-Case Testing`, islandId: 'intro-c', lessonId: 'input-output', tier: 'Core', summary: `Verify empty, single-item, and upper-bound inputs.` },
    { title: `${track.name} State & Accumulators`, islandId: 'loops', lessonId: 'while-loops', tier: 'Intermediate', summary: `Track running sums, flags, and counters cleanly.` },
    { title: `${track.name} Formatting & I/O`, islandId: 'intro-c', lessonId: 'program-structure', tier: 'Core', summary: `Produce clean console outputs matching test specs.` },
    { title: `${track.name} Pattern & Matrix Grids`, islandId: 'loops', lessonId: 'nested-loops', tier: 'Intermediate', summary: `Navigate row/column boundaries in 2D structures.` },
    { title: `${track.name} Algorithmic Thinking`, islandId: 'functions', lessonId: 'params-args', tier: 'Idiomatic', summary: `Optimize time and boundary checks across large inputs.` },
  ];

  let i = 0;
  while (combined.length < track.conceptsCount) {
    const f = fallbackExtras[i % fallbackExtras.length];
    combined.push({
      id: `${track.id}-gen-${i}`,
      ...f,
    });
    i++;
  }

  return combined.slice(0, track.conceptsCount);
}

export interface LessonAlignedExercise {
  id: string;
  number: number;
  topic: string;
  islandId: string;
  lessonId: string;
  concept: string;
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

interface ExerciseTemplate {
  id: string;
  fnName: string;
  islandId: string;
  lessonId: string;
  topic: string;
  concept: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Hard';
  title: string;
  description: string;
  constraints: string;
  inputFormat: string;
  outputFormat: string;
  sampleExplain: string;
  hints: string[];
}

const LESSON_ALIGNED_TEMPLATES: ExerciseTemplate[] = [
  // First 3 preserve the core Stage 4 Loop Boundary Trio
  {
    id: 'sum-evens',
    fnName: 'sum_evens',
    islandId: 'loops',
    lessonId: 'for-loops',
    topic: 'For Loops & Boundaries',
    concept: 'Inclusive Loop Bound (<=)',
    difficulty: 'Beginner',
    title: 'Sum of Even Numbers',
    description:
      'Return the sum of all even integers from 2 up to and including n.',
    constraints: 'Use a bounded loop starting at 2 with an inclusive stop condition when n is even.',
    inputFormat: 'Visible tests: n = 6 -> 12, n = 1 -> 0 · 1 hidden case locked',
    outputFormat: '12 (for n = 6) · 0 (for n = 1)',
    sampleExplain: 'For n = 6, even values 2 + 4 + 6 = 12. For n = 1, return 0.',
    hints: [
      'Run Tests first and check what n = 6 currently outputs versus 12.',
      'Check whether the stop boundary excludes n itself on the final pass.',
    ],
  },
  {
    id: 'count-n',
    fnName: 'print_to_n',
    islandId: 'loops',
    lessonId: 'for-loops',
    topic: 'For Loops & Boundaries',
    concept: 'Counting 1 Through N',
    difficulty: 'Intermediate',
    title: 'Print Numbers 1 Through N',
    description:
      'Print the integers from 1 up to and including N (N = 5) on one line separated by spaces.',
    constraints: 'Start counter i at 1 and keep 5 included at the upper bound.',
    inputFormat: 'Visible tests: N = 5 -> 1 2 3 4 5 · N = 1 -> 1 · 1 hidden case locked',
    outputFormat: '1 2 3 4 5',
    sampleExplain: 'Iterating inclusively from 1 to 5 outputs 1 2 3 4 5.',
    hints: [
      'Print each counter value followed by a space inside the loop body.',
      'Verify the upper bound includes N instead of stopping at N - 1.',
    ],
  },
  {
    id: 'prime-check',
    fnName: 'is_prime',
    islandId: 'loops',
    lessonId: 'for-loops',
    topic: 'For Loops & Boundaries',
    concept: 'Divisor Search Bounds',
    difficulty: 'Hard',
    title: 'Prime Number Check',
    description:
      'Determine whether n = 17 is prime by testing divisors from 2 through n - 1, then output "Prime" or "Not Prime".',
    constraints: 'Test divisors strictly below n using modulo (%) and print once after the loop finishes.',
    inputFormat: 'Visible tests: n = 17 -> Prime · n = 9 -> Not Prime · 1 hidden case locked',
    outputFormat: 'Prime',
    sampleExplain: 'No integer in [2, 16] divides 17 evenly, so output is Prime.',
    hints: [
      'Keep a boolean/int flag before the loop and set it false if n % i == 0.',
      'Wait until the loop finishes before printing Prime or Not Prime.',
    ],
  },
  // Island 1: Foundations
  {
    id: 'hello-world',
    fnName: 'greet_world',
    islandId: 'intro-c',
    lessonId: 'first-program',
    topic: 'Foundations',
    concept: 'Program Entry & Output',
    difficulty: 'Beginner',
    title: 'Hello, DCode!',
    description: 'Write a program that outputs the exact greeting "Hello, World!".',
    constraints: 'Match capitalization, comma, and exclamation mark exactly.',
    inputFormat: 'No input required · 1 output check',
    outputFormat: 'Hello, World!',
    sampleExplain: 'Printing "Hello, World!" verifies your runtime entry point and stdout.',
    hints: [
      'Call the standard output statement for your language.',
      'Check punctuation: comma after Hello and exclamation mark at the end.',
    ],
  },
  {
    id: 'two-fer',
    fnName: 'two_fer',
    islandId: 'intro-c',
    lessonId: 'program-structure',
    topic: 'Foundations',
    concept: 'Formatted Output & Entry',
    difficulty: 'Beginner',
    title: 'Two-Fer Greeting',
    description: 'Output "One for Alice, one for me." for a given name, or "you" when no name is given.',
    constraints: 'Return or print the complete formatted sentence.',
    inputFormat: 'name = "Alice" -> One for Alice, one for me.',
    outputFormat: 'One for Alice, one for me.',
    sampleExplain: 'String formatting substitutes the parameter cleanly into the template.',
    hints: [
      'Check if the name string is empty before formatting.',
      'Substitute "you" as the fallback name.',
    ],
  },
  {
    id: 'echo-sum',
    fnName: 'echo_pair_sum',
    islandId: 'intro-c',
    lessonId: 'input-output',
    topic: 'Foundations',
    concept: 'Formatted I/O',
    difficulty: 'Beginner',
    title: 'Formatted Sum Output',
    description: 'Given two integers a = 7 and b = 8, print "7 + 8 = 15".',
    constraints: 'Format both operands and their computed sum cleanly.',
    inputFormat: 'a = 7, b = 8',
    outputFormat: '7 + 8 = 15',
    sampleExplain: 'Combining string formatting with arithmetic displays clear results.',
    hints: [
      'Store a + b in a variable first.',
      'Print both operands and the sum using your language print formatter.',
    ],
  },
  // Island 2: Variables & Types
  {
    id: 'swap-vars',
    fnName: 'swap_values',
    islandId: 'variables',
    lessonId: 'vars-constants',
    topic: 'Variables & Types',
    concept: 'Variables & Reassignment',
    difficulty: 'Beginner',
    title: 'Swap Two Variables',
    description: 'Swap the values of a = 4 and b = 9 so that a becomes 9 and b becomes 4, then print "9 4".',
    constraints: 'Preserve both original values without overwriting one early.',
    inputFormat: 'a = 4, b = 9',
    outputFormat: '9 4',
    sampleExplain: 'A temporary variable holds a while b is copied into a.',
    hints: [
      'If you write a = b directly, what happens to the original value of a?',
      'Save a into temp before assigning a = b, then assign b = temp.',
    ],
  },
  {
    id: 'temp-convert',
    fnName: 'celsius_to_fahrenheit',
    islandId: 'variables',
    lessonId: 'data-types',
    topic: 'Variables & Types',
    concept: 'Numeric Data Types',
    difficulty: 'Beginner',
    title: 'Celsius to Fahrenheit',
    description: 'Convert Celsius temperature c = 25 to Fahrenheit using F = C * 9 / 5 + 32.',
    constraints: 'Watch integer division order: multiply before dividing or use floating-point literals.',
    inputFormat: 'c = 25 -> 77',
    outputFormat: '77',
    sampleExplain: '25 * 9 / 5 + 32 evaluates to 45 + 32 = 77.',
    hints: [
      'In typed languages, 9 / 5 as integers evaluates to 1!',
      'Write (c * 9.0) / 5.0 + 32 or multiply c * 9 before dividing by 5.',
    ],
  },
  {
    id: 'time-split',
    fnName: 'split_minutes',
    islandId: 'variables',
    lessonId: 'arithmetic',
    topic: 'Variables & Types',
    concept: 'Division & Modulo Arithmetic',
    difficulty: 'Intermediate',
    title: 'Hours & Minutes Splitter',
    description: 'Convert 135 total minutes into hours and remaining minutes, printing "2h 15m".',
    constraints: 'Use integer division for hours and modulo (%) for remaining minutes.',
    inputFormat: 'total = 135 -> 2h 15m',
    outputFormat: '2h 15m',
    sampleExplain: '135 / 60 = 2 hours and 135 % 60 = 15 minutes.',
    hints: [
      'Use / (or // in Python) to get whole hours.',
      'Use % 60 to compute the leftover minutes.',
    ],
  },
  // Island 3: Conditionals
  {
    id: 'pass-check',
    fnName: 'check_pass',
    islandId: 'conditions',
    lessonId: 'if-statements',
    topic: 'Conditionals',
    concept: 'Relational Thresholds (>=)',
    difficulty: 'Beginner',
    title: 'Exam Pass Gate',
    description: 'Print "Pass" when score >= 60 and "Review" otherwise. Test with score = 60.',
    constraints: 'Make sure the boundary score 60 counts as Pass.',
    inputFormat: 'score = 60 -> Pass · score = 59 -> Review',
    outputFormat: 'Pass',
    sampleExplain: 'At the exact threshold 60, >= evaluates to true while > would fail.',
    hints: [
      'Compare > 60 vs >= 60 when score equals 60.',
      'Use >= so the exact passing boundary succeeds.',
    ],
  },
  {
    id: 'raindrops',
    fnName: 'raindrops',
    islandId: 'conditions',
    lessonId: 'if-else',
    topic: 'Conditionals',
    concept: 'Multi-Branch Divisibility',
    difficulty: 'Intermediate',
    title: 'Raindrops Sound Builder',
    description: 'If n is divisible by 3 add "Pling", by 5 add "Plang", by 7 add "Plong"; otherwise return n as a string.',
    constraints: 'Independent if checks (not else-if) let multiple factors append together, e.g. 15 -> "PlingPlang".',
    inputFormat: 'n = 28 -> Plong · n = 30 -> PlingPlang · n = 34 -> 34',
    outputFormat: 'PlingPlang (for n = 30)',
    sampleExplain: 'Using else-if would stop after 3 and miss 5 for n = 30.',
    hints: [
      'Test each divisor (3, 5, 7) with separate if statements.',
      'If the result string is still empty after all three checks, return str(n).',
    ],
  },
  {
    id: 'leap-year',
    fnName: 'is_leap_year',
    islandId: 'conditions',
    lessonId: 'logical-ops',
    topic: 'Conditionals',
    concept: 'Compound Boolean Logic',
    difficulty: 'Intermediate',
    title: 'Leap Year Checker',
    description: 'Return true ("Leap") if year is divisible by 4, except years divisible by 100 unless also divisible by 400.',
    constraints: 'Test with 1900 (Not Leap), 2000 (Leap), and 2024 (Leap).',
    inputFormat: 'year = 2000 -> Leap · year = 1900 -> Not Leap',
    outputFormat: 'Leap (for 2000)',
    sampleExplain: '1900 is divisible by 100 and not 400, so it is not a leap year.',
    hints: [
      'Check (year % 4 == 0 && year % 100 != 0) || (year % 400 == 0).',
      'Check why 1900 fails even though 1900 % 4 == 0.',
    ],
  },
  // Extra Loop Lessons (While & Nested)
  {
    id: 'collatz-steps',
    fnName: 'collatz_steps',
    islandId: 'loops',
    lessonId: 'while-loops',
    topic: 'For Loops & Boundaries',
    concept: 'While Loop Termination',
    difficulty: 'Intermediate',
    title: 'Collatz Conjecture Steps',
    description: 'Starting from n = 12, divide by 2 if even or compute 3*n + 1 if odd until n reaches 1. Return step count.',
    constraints: 'Use a while loop that stops as soon as n == 1.',
    inputFormat: 'n = 12 -> 9 steps',
    outputFormat: '9',
    sampleExplain: '12 -> 6 -> 3 -> 10 -> 5 -> 16 -> 8 -> 4 -> 2 -> 1 takes 9 steps.',
    hints: [
      'Loop while n > 1 and increment steps inside each iteration.',
      'Use n % 2 == 0 to choose between n / 2 and 3 * n + 1.',
    ],
  },
  {
    id: 'star-triangle',
    fnName: 'star_triangle',
    islandId: 'loops',
    lessonId: 'nested-loops',
    topic: 'For Loops & Boundaries',
    concept: 'Nested Row/Col Bounds',
    difficulty: 'Intermediate',
    title: 'Right-Triangle Star Grid',
    description: 'Print a 4-row right triangle of asterisks where row r has r stars (*).',
    constraints: 'Outer loop runs rows 1..4; inner loop bounds depend on the current row r.',
    inputFormat: 'rows = 4',
    outputFormat: '*\\n**\\n***\\n****',
    sampleExplain: 'Row 1 prints 1 star, row 2 prints 2, up to row 4 with 4 stars.',
    hints: [
      'Let the outer counter r run from 1 through 4.',
      'Let the inner counter c run from 1 through r.',
    ],
  },
  // Island 5: Arrays & Collections
  {
    id: 'array-max',
    fnName: 'find_max',
    islandId: 'arrays',
    lessonId: 'array-basics',
    topic: 'Arrays & Strings',
    concept: 'Collection Traversal',
    difficulty: 'Beginner',
    title: 'Find Maximum Element',
    description: 'Find and return the largest integer in [12, 45, 7, 89, 23].',
    constraints: 'Initialize max with the first element rather than 0 so negative arrays also work.',
    inputFormat: '[12, 45, 7, 89, 23] -> 89',
    outputFormat: '89',
    sampleExplain: 'Comparing each element against best updates best to 89.',
    hints: [
      'Start max = arr[0] and iterate across the remaining elements.',
      'Avoid initializing max = 0 in case all values are negative.',
    ],
  },
  {
    id: 'reverse-array',
    fnName: 'reverse_list',
    islandId: 'arrays',
    lessonId: 'access-elements',
    topic: 'Arrays & Strings',
    concept: 'Index Bounds & Two Pointers',
    difficulty: 'Intermediate',
    title: 'Reverse Array Elements',
    description: 'Reverse the elements of [1, 2, 3, 4, 5] in place or into a new sequence.',
    constraints: 'Watch the last valid index: for length 5, the last index is 4 (length - 1).',
    inputFormat: '[1, 2, 3, 4, 5] -> 5 4 3 2 1',
    outputFormat: '5 4 3 2 1',
    sampleExplain: 'Swapping indices i and (len - 1 - i) reverses all elements cleanly.',
    hints: [
      'Stop your swap loop at len / 2 so you do not swap everything back!',
      'Check the highest valid index: length - 1.',
    ],
  },
  {
    id: 'count-positives',
    fnName: 'count_positives',
    islandId: 'arrays',
    lessonId: 'traverse-arrays',
    topic: 'Arrays & Strings',
    concept: 'Filtered Accumulation',
    difficulty: 'Beginner',
    title: 'Count Positive Values',
    description: 'Count how many numbers strictly greater than 0 appear in [-4, 0, 7, 12, -1, 5].',
    constraints: '0 is not positive; only count elements > 0.',
    inputFormat: '[-4, 0, 7, 12, -1, 5] -> 3',
    outputFormat: '3',
    sampleExplain: '7, 12, and 5 are strictly positive (3 elements).',
    hints: [
      'Check item > 0 rather than item >= 0.',
      'Increment count only when the condition holds.',
    ],
  },
  // Island 6: Functions
  {
    id: 'diff-squares',
    fnName: 'difference_of_squares',
    islandId: 'functions',
    lessonId: 'defining-fns',
    topic: 'Functions',
    concept: 'Helper Functions',
    difficulty: 'Intermediate',
    title: 'Difference of Squares',
    description: 'Write a function returning (1 + 2 + ... + n)^2 - (1^2 + 2^2 + ... + n^2) for n = 10.',
    constraints: 'Decompose into square_of_sum(n) and sum_of_squares(n) helper logic.',
    inputFormat: 'n = 10 -> 2640',
    outputFormat: '2640',
    sampleExplain: 'For n = 10: 55^2 - 385 = 3025 - 385 = 2640.',
    hints: [
      'Include n itself in both sums (1 through n inclusive).',
      'Compute (sum)^2 minus the sum of i * i.',
    ],
  },
  {
    id: 'clamp-value',
    fnName: 'clamp_value',
    islandId: 'functions',
    lessonId: 'params-args',
    topic: 'Functions',
    concept: 'Parameters & Bounds',
    difficulty: 'Beginner',
    title: 'Clamp Value to Range',
    description: 'Write clamp(val, min, max) returning min if val < min, max if val > max, otherwise val.',
    constraints: 'Preserve exact boundary values when val == min or val == max.',
    inputFormat: 'clamp(120, 0, 100) -> 100 · clamp(-5, 0, 100) -> 0',
    outputFormat: '100',
    sampleExplain: 'Clamping 120 to [0, 100] caps the result at 100.',
    hints: [
      'Check both lower (< min) and upper (> max) bounds with parameters.',
      'Return val unchanged when inside [min, max].',
    ],
  },
  {
    id: 'power-fn',
    fnName: 'int_power',
    islandId: 'functions',
    lessonId: 'return-values',
    topic: 'Functions',
    concept: 'Return Values & Edge Cases',
    difficulty: 'Intermediate',
    title: 'Integer Power Function',
    description: 'Compute base^exp using a loop and return the result. Handle exp = 0 returning 1.',
    constraints: 'Initialize result = 1 so multiplying exp times handles exp = 0 automatically.',
    inputFormat: 'int_power(2, 5) -> 32 · int_power(7, 0) -> 1',
    outputFormat: '32',
    sampleExplain: 'Starting at result = 1 and multiplying by 2 five times gives 32.',
    hints: [
      'Initialize result = 1 before looping exp times.',
      'Do not modify base inside the loop.',
    ],
  },
];

// Extensive Exercism-inspired problem bank used to fill each language's exact exercisesCount
const EXTENDED_PROBLEM_BANK: {
  title: string;
  islandId: string;
  lessonId: string;
  topic: string;
  concept: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Hard';
  desc: string;
  out: string;
}[] = [
  { title: 'Resistor Color', islandId: 'arrays', lessonId: 'access-elements', topic: 'Arrays & Strings', concept: 'Lookup Index', difficulty: 'Beginner', desc: 'Map color band names ("black", "brown", "red"...) to resistance digits 0–9.', out: '2 (for red)' },
  { title: 'Hamming Distance', islandId: 'loops', lessonId: 'for-loops', topic: 'For Loops & Boundaries', concept: 'Parallel String Indexing', difficulty: 'Beginner', desc: 'Count differing characters between two equal-length DNA strands.', out: '7' },
  { title: 'RNA Transcription', islandId: 'conditions', lessonId: 'if-else', topic: 'Conditionals', concept: 'Character Mapping', difficulty: 'Beginner', desc: 'Convert DNA bases G->C, C->G, T->A, A->U across a strand.', out: 'UGCACCAGAAUU' },
  { title: 'Pangram', islandId: 'arrays', lessonId: 'traverse-arrays', topic: 'Arrays & Strings', concept: 'Set / Frequency Check', difficulty: 'Beginner', desc: 'Check whether a sentence uses every letter a–z at least once.', out: 'true' },
  { title: 'Isogram', islandId: 'arrays', lessonId: 'traverse-arrays', topic: 'Arrays & Strings', concept: 'Duplicate Detection', difficulty: 'Beginner', desc: 'Determine if a word or phrase has no repeating letters.', out: 'true' },
  { title: 'Reverse String', islandId: 'loops', lessonId: 'for-loops', topic: 'For Loops & Boundaries', concept: 'Reverse Iteration', difficulty: 'Beginner', desc: 'Reverse every character in an input string without losing characters.', out: 'stressed' },
  { title: 'Bob', islandId: 'conditions', lessonId: 'logical-ops', topic: 'Conditionals', concept: 'Priority Guard Order', difficulty: 'Intermediate', desc: 'Reply to shouting, questions, silence, or normal statements in priority order.', out: 'Whoa, chill out!' },
  { title: 'Darts', islandId: 'variables', lessonId: 'arithmetic', topic: 'Variables & Types', concept: 'Euclidean Distance', difficulty: 'Beginner', desc: 'Score (x, y) coordinates on concentric dartboard rings of radius 1, 5, and 10.', out: '5' },
  { title: 'Armstrong Numbers', islandId: 'loops', lessonId: 'while-loops', topic: 'For Loops & Boundaries', concept: 'Digit Extraction', difficulty: 'Beginner', desc: 'Check if n equals the sum of its own digits raised to the digit count.', out: '153 -> true' },
  { title: 'Grains', islandId: 'loops', lessonId: 'for-loops', topic: 'For Loops & Boundaries', concept: 'Powers & Boundaries', difficulty: 'Intermediate', desc: 'Compute grains on chessboard square s (doubling each square) and total on 64 squares.', out: '8 (for square 4)' },
  { title: 'Scrabble Score', islandId: 'arrays', lessonId: 'traverse-arrays', topic: 'Arrays & Strings', concept: 'Score Accumulation', difficulty: 'Beginner', desc: 'Sum tile letter values across a word case-insensitively.', out: '14 (for cabbage)' },
  { title: 'Secret Handshake', islandId: 'conditions', lessonId: 'logical-ops', topic: 'Conditionals', concept: 'Bitmask Checks', difficulty: 'Intermediate', desc: 'Decode binary bit flags (1, 2, 4, 8, 16) into a sequence of actions.', out: 'wink, double blink' },
  { title: 'Binary Search', islandId: 'loops', lessonId: 'while-loops', topic: 'For Loops & Boundaries', concept: 'Midpoint & Bounds', difficulty: 'Intermediate', desc: 'Find target index in a sorted list using low <= high bounds.', out: '3' },
  { title: 'Sieve of Eratosthenes', islandId: 'arrays', lessonId: 'traverse-arrays', topic: 'Arrays & Strings', concept: 'Boolean Marking', difficulty: 'Intermediate', desc: 'Find all primes up to limit by marking multiples starting at 2*p.', out: '2 3 5 7' },
  { title: 'Pascals Triangle', islandId: 'loops', lessonId: 'nested-loops', topic: 'For Loops & Boundaries', concept: 'Nested Accumulation', difficulty: 'Intermediate', desc: 'Generate n rows where each interior cell sums the two cells above it.', out: '1 3 3 1' },
  { title: 'Run-Length Encoding', islandId: 'loops', lessonId: 'while-loops', topic: 'For Loops & Boundaries', concept: 'Run Grouping', difficulty: 'Intermediate', desc: 'Compress consecutive repeated characters like "AAABBC" into "3A2BC".', out: '3A2BC' },
  { title: 'Nucleotide Count', islandId: 'arrays', lessonId: 'array-basics', topic: 'Arrays & Strings', concept: 'Frequency Counters', difficulty: 'Beginner', desc: 'Count occurrences of A, C, G, and T in a DNA string.', out: 'A:2 C:1 G:1 T:1' },
  { title: 'Triangle Classifier', islandId: 'conditions', lessonId: 'if-else', topic: 'Conditionals', concept: 'Triangle Inequality', difficulty: 'Beginner', desc: 'Classify sides (a, b, c) as Equilateral, Isosceles, Scalene, or Invalid.', out: 'Equilateral' },
  { title: 'Acronym', islandId: 'arrays', lessonId: 'access-elements', topic: 'Arrays & Strings', concept: 'Word Boundaries', difficulty: 'Beginner', desc: 'Extract uppercase initials from hyphenated and spaced phrases.', out: 'PNG' },
  { title: 'Word Count', islandId: 'arrays', lessonId: 'traverse-arrays', topic: 'Arrays & Strings', concept: 'Token Frequency', difficulty: 'Intermediate', desc: 'Count how often each normalized word appears in a subtitle.', out: 'hello: 2' },
  { title: 'Roman Numerals', islandId: 'loops', lessonId: 'while-loops', topic: 'For Loops & Boundaries', concept: 'Greedy Subtraction', difficulty: 'Intermediate', desc: 'Convert integers 1–3999 into Roman numeral symbols.', out: 'MCMXC' },
  { title: 'Rotational Cipher', islandId: 'functions', lessonId: 'params-args', topic: 'Functions', concept: 'Modulo Wraparound', difficulty: 'Intermediate', desc: 'Shift letters by key positions modulo 26 while preserving case.', out: 'uryyb' },
  { title: 'Atbash Cipher', islandId: 'functions', lessonId: 'defining-fns', topic: 'Functions', concept: 'Mirror Alphabet', difficulty: 'Intermediate', desc: 'Encode text by reversing a–z and grouping output into 5-char chunks.', out: 'gvhg' },
  { title: 'High Scores', islandId: 'arrays', lessonId: 'array-basics', topic: 'Arrays & Strings', concept: 'Top-K Selection', difficulty: 'Beginner', desc: 'Return latest score, personal best, and top three scores.', out: '100 90 70' },
  { title: 'Sum of Multiples', islandId: 'loops', lessonId: 'for-loops', topic: 'For Loops & Boundaries', concept: 'Unique Multiples < Limit', difficulty: 'Beginner', desc: 'Sum unique multiples of given factors strictly below level limit.', out: '78' },
  { title: 'Perfect Numbers', islandId: 'functions', lessonId: 'return-values', topic: 'Functions', concept: 'Aliquot Sum', difficulty: 'Beginner', desc: 'Classify n as Perfect, Abundant, or Deficient using proper divisors.', out: 'Perfect' },
  { title: 'Nth Prime', islandId: 'loops', lessonId: 'while-loops', topic: 'For Loops & Boundaries', concept: 'Prime Enumeration', difficulty: 'Intermediate', desc: 'Find the nth prime number (e.g. 6th prime is 13).', out: '13' },
  { title: 'Pythagorean Triplet', islandId: 'loops', lessonId: 'nested-loops', topic: 'For Loops & Boundaries', concept: 'Bounded Search Space', difficulty: 'Hard', desc: 'Find a < b < c with a^2 + b^2 = c^2 and a + b + c = N.', out: '200, 375, 425' },
  { title: 'Luhn Validator', islandId: 'loops', lessonId: 'for-loops', topic: 'For Loops & Boundaries', concept: 'Right-to-Left Doubling', difficulty: 'Intermediate', desc: 'Validate identification numbers using alternating digit doubling mod 10.', out: 'Valid' },
  { title: 'ISBN Verifier', islandId: 'loops', lessonId: 'for-loops', topic: 'For Loops & Boundaries', concept: 'Weighted Checksum', difficulty: 'Intermediate', desc: 'Verify 10-digit ISBNs including trailing X = 10.', out: 'Valid' },
  { title: 'Clock Arithmetic', islandId: 'variables', lessonId: 'arithmetic', topic: 'Variables & Types', concept: 'Negative Modulo Wrap', difficulty: 'Intermediate', desc: 'Add or subtract minutes on a 24-hour clock cleanly.', out: '23:45' },
  { title: 'Matrix Row & Column', islandId: 'loops', lessonId: 'nested-loops', topic: 'For Loops & Boundaries', concept: '2D Indexing', difficulty: 'Intermediate', desc: 'Parse a grid string and return row r or column c.', out: '1 4 7' },
  { title: 'Spiral Matrix', islandId: 'loops', lessonId: 'nested-loops', topic: 'For Loops & Boundaries', concept: 'Shrinking Boundaries', difficulty: 'Hard', desc: 'Fill an N x N matrix in clockwise spiral order 1..N^2.', out: '1 2 3 / 8 9 4 / 7 6 5' },
  { title: 'Anagram Finder', islandId: 'arrays', lessonId: 'traverse-arrays', topic: 'Arrays & Strings', concept: 'Signature Comparison', difficulty: 'Intermediate', desc: 'Select candidate words that rearrange the target letters.', out: 'inlets' },
  { title: 'Sublist Relation', islandId: 'arrays', lessonId: 'access-elements', topic: 'Arrays & Strings', concept: 'Window Matching', difficulty: 'Intermediate', desc: 'Determine if list A is equal to, sublist of, superlist of, or unequal to B.', out: 'sublist' },
  { title: 'Allergies', islandId: 'conditions', lessonId: 'logical-ops', topic: 'Conditionals', concept: 'Bitwise Flags', difficulty: 'Intermediate', desc: 'Decode an allergy score into active allergen names.', out: 'eggs, peanuts' },
  { title: 'Diamond Letter Grid', islandId: 'loops', lessonId: 'nested-loops', topic: 'For Loops & Boundaries', concept: 'Symmetric Padding', difficulty: 'Hard', desc: 'Print a symmetric A..letter..A diamond shape.', out: '  A  / B B /  A  ' },
  { title: 'Matching Brackets', islandId: 'arrays', lessonId: 'traverse-arrays', topic: 'Arrays & Strings', concept: 'Stack Balance', difficulty: 'Intermediate', desc: 'Verify (), [], and {} pairs are properly nested.', out: 'true' },
  { title: 'Flatten Nested Array', islandId: 'functions', lessonId: 'return-values', topic: 'Functions', concept: 'Recursive Traversal', difficulty: 'Intermediate', desc: 'Flatten arbitrarily nested lists while omitting null entries.', out: '1 2 3 4' },
  { title: 'Grade School Roster', islandId: 'arrays', lessonId: 'array-basics', topic: 'Arrays & Strings', concept: 'Sorted Grouping', difficulty: 'Intermediate', desc: 'Add students to grades and list rosters sorted by grade and name.', out: 'Grade 2: Anna, Jim' },
  { title: 'Space Age', islandId: 'variables', lessonId: 'data-types', topic: 'Variables & Types', concept: 'Floating-Point Ratios', difficulty: 'Beginner', desc: 'Convert seconds on Earth into planetary orbital years.', out: '31.69' },
  { title: 'Gigasecond', islandId: 'variables', lessonId: 'vars-constants', topic: 'Variables & Types', concept: 'Large Integer Constants', difficulty: 'Beginner', desc: 'Compute the timestamp exactly 1,000,000,000 seconds after a date.', out: '+10^9s' },
  { title: 'Prime Factors', islandId: 'loops', lessonId: 'while-loops', topic: 'For Loops & Boundaries', concept: 'Factor Division', difficulty: 'Intermediate', desc: 'Factorize integer n into ascending prime divisors.', out: '2 2 3 5' },
  { title: 'Series Slices', islandId: 'loops', lessonId: 'for-loops', topic: 'For Loops & Boundaries', concept: 'Sliding Window Bounds', difficulty: 'Beginner', desc: 'Output all contiguous substrings of length k inside a digit string.', out: '491 914 142' },
  { title: 'Largest Series Product', islandId: 'loops', lessonId: 'nested-loops', topic: 'For Loops & Boundaries', concept: 'Window Product', difficulty: 'Intermediate', desc: 'Find the maximum product of k adjacent digits in a string.', out: '72' },
  { title: 'Proverb Builder', islandId: 'loops', lessonId: 'for-loops', topic: 'For Loops & Boundaries', concept: 'Pairwise Loop Bound (len - 1)', difficulty: 'Beginner', desc: 'Generate chained "For want of a X the Y was lost." lines across adjacent items.', out: 'For want of a nail...' },
  { title: 'EtL Score Transform', islandId: 'arrays', lessonId: 'traverse-arrays', topic: 'Arrays & Strings', concept: 'Key-Value Inversion', difficulty: 'Beginner', desc: 'Transform point-to-letters tables into letter-to-point lookup maps.', out: 'a:1, b:3' },
  { title: 'Pig Latin', islandId: 'conditions', lessonId: 'if-else', topic: 'Conditionals', concept: 'Prefix Rules', difficulty: 'Intermediate', desc: 'Translate English words to Pig Latin following vowel and cluster rules.', out: 'appleay' },
  { title: 'Phone Number Cleaner', islandId: 'arrays', lessonId: 'traverse-arrays', topic: 'Arrays & Strings', concept: 'Input Sanitization', difficulty: 'Intermediate', desc: 'Strip punctuation, validate leading country code 1, and extract 10 digits.', out: '2234567890' },
  { title: 'Crypto Square', islandId: 'loops', lessonId: 'nested-loops', topic: 'For Loops & Boundaries', concept: 'Rectangle Dimensions', difficulty: 'Hard', desc: 'Normalize text into r x c grid and read vertically by columns.', out: 'clu hlt io' },
  { title: 'Saddle Points', islandId: 'loops', lessonId: 'nested-loops', topic: 'For Loops & Boundaries', concept: 'Row Max & Col Min', difficulty: 'Hard', desc: 'Find matrix cells >= every item in their row and <= every item in their column.', out: '(2,1)' },
  { title: 'Queen Attack', islandId: 'conditions', lessonId: 'logical-ops', topic: 'Conditionals', concept: 'Diagonal Alignment', difficulty: 'Intermediate', desc: 'Check whether two chess queens share a row, column, or diagonal.', out: 'true' },
  { title: 'Transpose Text Grid', islandId: 'loops', lessonId: 'nested-loops', topic: 'For Loops & Boundaries', concept: 'Asymmetric Padding', difficulty: 'Hard', desc: 'Swap rows and columns of uneven input lines cleanly.', out: 'AB / C ' },
  { title: 'Run-Length Decoding', islandId: 'loops', lessonId: 'while-loops', topic: 'For Loops & Boundaries', concept: 'Digit Accumulation', difficulty: 'Intermediate', desc: 'Expand count-prefixed strings like "3A2BC" back to "AAABBC".', out: 'AAABBC' },
  { title: 'Palindrome Check', islandId: 'loops', lessonId: 'while-loops', topic: 'For Loops & Boundaries', concept: 'Left/Right Pointers', difficulty: 'Beginner', desc: 'Verify a string reads identically forward and backward.', out: 'racecar -> true' },
  { title: 'Fibonacci Sequence', islandId: 'functions', lessonId: 'return-values', topic: 'Functions', concept: 'Iterative State Shift', difficulty: 'Beginner', desc: 'Compute the nth Fibonacci number using O(1) variables.', out: 'fib(7) -> 13' },
  { title: 'GCD & LCM', islandId: 'functions', lessonId: 'params-args', topic: 'Functions', concept: 'Euclidean Modulo', difficulty: 'Intermediate', desc: 'Find greatest common divisor and least common multiple of (a, b).', out: 'gcd(24, 36) = 12' },
  { title: 'Two Sum Pair', islandId: 'arrays', lessonId: 'traverse-arrays', topic: 'Arrays & Strings', concept: 'Target Complement', difficulty: 'Intermediate', desc: 'Find indices of two numbers in an array adding up to target.', out: '[0, 2]' },
  { title: 'Merge Sorted Arrays', islandId: 'arrays', lessonId: 'access-elements', topic: 'Arrays & Strings', concept: 'Two-Pointer Merge', difficulty: 'Intermediate', desc: 'Combine two ascending arrays into one sorted output without re-sorting.', out: '1 2 3 4 5 6' },
  { title: 'Rotate Array by K', islandId: 'arrays', lessonId: 'access-elements', topic: 'Arrays & Strings', concept: 'Index Modulo Shift', difficulty: 'Intermediate', desc: 'Shift array elements right by k positions cleanly modulo length.', out: '4 5 1 2 3' },
  { title: 'Deduplicate Sorted List', islandId: 'arrays', lessonId: 'traverse-arrays', topic: 'Arrays & Strings', concept: 'Write-Index Tracking', difficulty: 'Beginner', desc: 'Remove adjacent duplicates from a sorted sequence.', out: '1 2 3 4' },
  { title: 'Maximum Subarray Sum', islandId: 'loops', lessonId: 'for-loops', topic: 'For Loops & Boundaries', concept: 'Kadane Running Best', difficulty: 'Hard', desc: 'Find the contiguous slice with the largest sum in [-2,1,-3,4,-1,2,1].', out: '6' },
  { title: 'Moving Average', islandId: 'loops', lessonId: 'for-loops', topic: 'For Loops & Boundaries', concept: 'Sliding Window Sum', difficulty: 'Intermediate', desc: 'Compute window averages across every contiguous span of size k.', out: '2.0 3.0 4.0' },
  { title: 'Prefix Sum Queries', islandId: 'arrays', lessonId: 'array-basics', topic: 'Arrays & Strings', concept: 'Precomputed Totals', difficulty: 'Intermediate', desc: 'Answer range sum(L..R) in O(1) using cumulative totals.', out: '90' },
  { title: 'Binary Bit Counter', islandId: 'variables', lessonId: 'arithmetic', topic: 'Variables & Types', concept: 'Bit Shifting', difficulty: 'Intermediate', desc: 'Count how many 1 bits appear in the binary form of n.', out: '13 -> 3' },
  { title: 'Hexadecimal Parser', islandId: 'functions', lessonId: 'return-values', topic: 'Functions', concept: 'Base-16 Accumulation', difficulty: 'Intermediate', desc: 'Convert a hex string like "1A" into decimal 26.', out: '26' },
  { title: 'Simple State Machine', islandId: 'conditions', lessonId: 'if-else', topic: 'Conditionals', concept: 'Transition Guards', difficulty: 'Hard', desc: 'Validate turnstile / traffic light state transitions cleanly.', out: 'UNLOCKED' },
  { title: 'Interval Merger', islandId: 'arrays', lessonId: 'traverse-arrays', topic: 'Arrays & Strings', concept: 'Boundary Overlap', difficulty: 'Hard', desc: 'Merge overlapping [start, end] intervals when next.start <= curr.end.', out: '[1,6] [8,10]' },
  { title: 'Word Frequency Histogram', islandId: 'arrays', lessonId: 'array-basics', topic: 'Arrays & Strings', concept: 'Map Aggregation', difficulty: 'Intermediate', desc: 'Tally word counts and print sorted frequency bars.', out: 'code: 3' },
  { title: 'Bracket Nesting Depth', islandId: 'loops', lessonId: 'for-loops', topic: 'For Loops & Boundaries', concept: 'Depth Tracking', difficulty: 'Beginner', desc: 'Return maximum parenthesis depth inside a mathematical formula.', out: '3' },
  { title: 'Robot Simulator', islandId: 'conditions', lessonId: 'if-else', topic: 'Conditionals', concept: 'Direction Rotation', difficulty: 'Intermediate', desc: 'Execute R, L, and A instructions on an (x, y) grid.', out: '(2, 3) North' },
  { title: 'Minesweeper Counts', islandId: 'loops', lessonId: 'nested-loops', topic: 'For Loops & Boundaries', concept: '8-Neighbor Bounds', difficulty: 'Hard', desc: 'Annotate empty cells with adjacent mine counts without leaving grid bounds.', out: '1*2' },
  { title: 'Circular Buffer', islandId: 'arrays', lessonId: 'access-elements', topic: 'Arrays & Strings', concept: 'Wraparound Index', difficulty: 'Hard', desc: 'Read and write fixed-capacity ring buffers with head/tail modulo indices.', out: '2 3' },
  { title: 'Valid Parentheses Generator', islandId: 'functions', lessonId: 'return-values', topic: 'Functions', concept: 'Balanced Recursion', difficulty: 'Hard', desc: 'Generate all well-formed combinations of n pairs of parentheses.', out: '()(), (())' },
  { title: 'Spiral Walk Coordinates', islandId: 'loops', lessonId: 'while-loops', topic: 'For Loops & Boundaries', concept: 'Step Length Doubling', difficulty: 'Hard', desc: 'Trace coordinates on an infinite spiral grid.', out: '(0, 1)' },
  { title: 'Longest Common Prefix', islandId: 'loops', lessonId: 'for-loops', topic: 'For Loops & Boundaries', concept: 'Minimum Length Bound', difficulty: 'Beginner', desc: 'Find the longest prefix shared across an array of words.', out: 'fl' },
  { title: 'Title Case Formatter', islandId: 'arrays', lessonId: 'traverse-arrays', topic: 'Arrays & Strings', concept: 'Character Casing', difficulty: 'Beginner', desc: 'Capitalize the first letter of every word cleanly.', out: 'Adaptive Loop Guide' },
  { title: 'Slugify Title', islandId: 'arrays', lessonId: 'traverse-arrays', topic: 'Arrays & Strings', concept: 'Separator Normalization', difficulty: 'Beginner', desc: 'Convert headings into lowercase hyphen-separated URL slugs.', out: 'for-loop-boundaries' },
  { title: 'Balanced Partition', islandId: 'loops', lessonId: 'for-loops', topic: 'For Loops & Boundaries', concept: 'Left vs Right Sum', difficulty: 'Intermediate', desc: 'Find an index where elements left of i sum to elements right of i.', out: '3' },
  { title: 'Digit Root Calculator', islandId: 'loops', lessonId: 'while-loops', topic: 'For Loops & Boundaries', concept: 'Repeated Reduction', difficulty: 'Beginner', desc: 'Sum digits repeatedly until a single digit remains.', out: '9875 -> 2' },
  { title: 'Factorial With Overflow Guard', islandId: 'functions', lessonId: 'return-values', topic: 'Functions', concept: 'Boundary Validation', difficulty: 'Beginner', desc: 'Compute n! cleanly for n >= 0 and reject negative inputs.', out: '5! = 120' },
  { title: 'Missing Number 0..N', islandId: 'arrays', lessonId: 'array-basics', topic: 'Arrays & Strings', concept: 'Expected vs Actual Sum', difficulty: 'Beginner', desc: 'Locate the single missing integer in an array containing 0..n except one.', out: '2' },
  { title: 'Count Vowels & Consonants', islandId: 'conditions', lessonId: 'logical-ops', topic: 'Conditionals', concept: 'Character Classification', difficulty: 'Beginner', desc: 'Tally vowels and consonants separately across a sentence.', out: 'V:5 C:7' },
  { title: 'Temperature Alert Log', islandId: 'conditions', lessonId: 'if-statements', topic: 'Conditionals', concept: 'Range Hysteresis', difficulty: 'Beginner', desc: 'Flag readings outside safe [18, 26] bounds.', out: 'Alert at 29' },
  { title: 'Battery Drain Stepper', islandId: 'loops', lessonId: 'while-loops', topic: 'For Loops & Boundaries', concept: 'Floor Clamp at Zero', difficulty: 'Beginner', desc: 'Simulate discharge steps without letting percentage drop below 0.', out: '0%' },
  { title: 'Run-Length Token Validator', islandId: 'conditions', lessonId: 'if-else', topic: 'Conditionals', concept: 'Syntax Validation', difficulty: 'Intermediate', desc: 'Verify encoded strings contain valid positive counts before characters.', out: 'Valid' },
  { title: 'Matrix Diagonal Sum', islandId: 'loops', lessonId: 'nested-loops', topic: 'For Loops & Boundaries', concept: 'Primary & Anti-Diagonal', difficulty: 'Intermediate', desc: 'Sum both diagonals of an n x n square without double-counting the center.', out: '25' },
  { title: 'Simple CSV Column Sum', islandId: 'arrays', lessonId: 'traverse-arrays', topic: 'Arrays & Strings', concept: 'Splitting & Parsing', difficulty: 'Intermediate', desc: 'Split comma-separated numbers and return their total.', out: '60' },
  { title: 'Zeroes to End', islandId: 'arrays', lessonId: 'access-elements', topic: 'Arrays & Strings', concept: 'In-Place Partition', difficulty: 'Intermediate', desc: 'Move all 0 values to the end while keeping non-zero order intact.', out: '1 3 12 0 0' },
  { title: 'Climbing Stairs Ways', islandId: 'functions', lessonId: 'return-values', topic: 'Functions', concept: 'DP Iteration Bounds', difficulty: 'Intermediate', desc: 'Count distinct ways to climb n steps taking 1 or 2 steps at a time.', out: 'n=5 -> 8' },
  { title: 'Monotonic Array Check', islandId: 'loops', lessonId: 'for-loops', topic: 'For Loops & Boundaries', concept: 'Adjacent Pairs (n - 1)', difficulty: 'Beginner', desc: 'Check if every adjacent pair satisfies non-decreasing or non-increasing order.', out: 'true' },
  { title: 'Valid Mountain Peak', islandId: 'conditions', lessonId: 'logical-ops', topic: 'Conditionals', concept: 'Strict Ascent & Descent', difficulty: 'Intermediate', desc: 'Verify an array strictly climbs to one interior peak then strictly descends.', out: 'true' },
  { title: 'Longest Streak of Ones', islandId: 'loops', lessonId: 'for-loops', topic: 'For Loops & Boundaries', concept: 'Resetting Counters', difficulty: 'Beginner', desc: 'Find the longest consecutive sequence of 1s in a binary array.', out: '3' },
  { title: 'Step Count Pace', islandId: 'variables', lessonId: 'arithmetic', topic: 'Variables & Types', concept: 'Average Computation', difficulty: 'Beginner', desc: 'Compute total distance and average pace from weekly step counts.', out: '8420' },
  { title: 'Rate Limiter Window', islandId: 'loops', lessonId: 'while-loops', topic: 'For Loops & Boundaries', concept: 'Timestamp Cutoff', difficulty: 'Hard', desc: 'Evict timestamps older than t - 60 and count remaining requests.', out: 'Allowed' },
  { title: 'Expression Evaluator', islandId: 'functions', lessonId: 'params-args', topic: 'Functions', concept: 'Operator Dispatch', difficulty: 'Hard', desc: 'Parse simple "add 5 and 3" phrases into computed integers.', out: '8' },
];

export function getExercisesForLanguage(
  languageId?: string
): LessonAlignedExercise[] {
  const track = getLanguageTrack(languageId);
  const profile = getSyntaxProfile(track.id);

  // First 3 core exercises use curated per-language starter snippets from dcode-languages.ts
  const core: LessonAlignedExercise[] = LESSON_ALIGNED_TEMPLATES.map(
    (tpl, idx) => {
      let starter = profile.makeStarter({
        fnName: tpl.fnName,
        title: tpl.title,
        description: tpl.description,
        sampleOutput: tpl.outputFormat,
        islandId: tpl.islandId,
      });

      if (tpl.id === 'sum-evens') {
        starter = track.sumEvensStarter;
      } else if (tpl.id === 'count-n') {
        starter = track.countNStarter;
      } else if (tpl.id === 'prime-check') {
        starter = track.primeCheckStarter;
      }

      return {
        id: tpl.id,
        number: idx + 1,
        topic: tpl.topic,
        islandId: tpl.islandId,
        lessonId: tpl.lessonId,
        concept: tpl.concept,
        difficulty: tpl.difficulty,
        title: tpl.title,
        description:
          tpl.id === 'sum-evens'
            ? `Write a ${track.name} solution for sum_evens(n) that returns the sum of all even numbers from 2 up to and including n.`
            : `[${track.name}] ${tpl.description}`,
        constraints: tpl.constraints,
        inputFormat: tpl.inputFormat,
        outputFormat: tpl.outputFormat,
        sampleExplain: tpl.sampleExplain,
        starter,
        hints:
          tpl.id === 'sum-evens'
            ? [
                `Run Tests first in ${track.fileName}: look at what n = 6 returns compared to the expected 12.`,
                track.mistakeNote,
              ]
            : tpl.hints,
      };
    }
  );

  // Fill up to exact track.exercisesCount with curated Exercism-style exercises
  const totalNeeded = track.exercisesCount;
  let bankIdx = 0;
  while (core.length < totalNeeded) {
    const item = EXTENDED_PROBLEM_BANK[bankIdx % EXTENDED_PROBLEM_BANK.length];
    const cycleNum = Math.floor(bankIdx / EXTENDED_PROBLEM_BANK.length) + 1;
    const num = core.length + 1;
    const title = cycleNum > 1 ? `${item.title} II` : item.title;
    const fnSlug = item.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/^_|_$/g, '');
    const id = `${fnSlug}-${num}`;

    core.push({
      id,
      number: num,
      topic: item.topic,
      islandId: item.islandId,
      lessonId: item.lessonId,
      concept: item.concept,
      difficulty: item.difficulty,
      title,
      description: `[${track.name} · #${num}] ${item.desc}`,
      constraints: `Implement cleanly in ${track.name} handling edge and boundary inputs.`,
      inputFormat: `Sample verification · Expected: ${item.out}`,
      outputFormat: item.out,
      sampleExplain: `Tests ${item.concept.toLowerCase()} with visible and edge boundary assertions in ${track.name}.`,
      starter: profile.makeStarter({
        fnName: fnSlug || `solve_${num}`,
        title,
        description: item.desc,
        sampleOutput: item.out,
        islandId: item.islandId,
      }),
      hints: [
        `Focus on ${item.concept} and verify boundary inputs first.`,
        `Check what happens on minimal or empty inputs before submitting for Stage 5 Socratic AI Review.`,
      ],
    });
    bankIdx++;
  }

  return core.slice(0, totalNeeded);
}

export function getTrackStats(languageId?: string) {
  const track = getLanguageTrack(languageId);
  return {
    track,
    totalTracks: LANGUAGE_TRACKS.length,
    conceptsCount: track.conceptsCount,
    exercisesCount: track.exercisesCount,
  };
}
