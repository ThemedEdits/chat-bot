// ===== CODESTARTER KNOWLEDGE BASE & TAXONOMY =====
// Structured for precision rule-based + NLP-inspired intent classification.

const KB = [
  {
    id: "programming",
    t: "What is programming?",
    cat: "Core Concepts",
    icon: "fa-solid fa-terminal",
    strong: [
      "what is programming", "what is coding", "programming mean", "coding mean",
      "what is a program", "what is code", "define programming", "define coding",
      "how does programming work", "why learn programming", "purpose of programming"
    ],
    medium: ["programming", "coding", "computer program", "source code", "instructions"],
    weak: ["code", "program", "software", "computer"],
    a: "**Programming** (or coding) is writing step-by-step instructions that tell a computer exactly what to do. Those instructions are called **code**, and a complete set of them is a **program**.\n\nBecause computers follow instructions literally, a programmer breaks a big problem down into small, logical steps.\n~~~python\n# A simple 2-step program\nname = \"Alex\"\nprint(\"Welcome to coding,\", name)\n~~~\nEvery app, website, and game you use is built from small building blocks like variables, conditions, loops, and functions.",
    simpler: "Think of **programming** like writing a recipe for a robot chef. The robot can't guess what you mean — you have to give clear, exact steps in order (like *1. Crack 2 eggs, 2. Stir for 10 seconds*). Your recipe is the **code**, and cooking the dish is **running the program**.",
    extra: "Here is a tiny program that calculates a total price with tax:\n~~~python\nprice = 20\ntax = 2\ntotal = price + tax\nprint(\"Total:\", total)   # Output: Total: 22\n~~~",
    quiz: {
      q: "Which statement best describes a computer program?",
      options: [
        "A) A step-by-step set of instructions a computer follows",
        "B) A physical hardware chip inside the CPU",
        "C) A random guess made by the operating system"
      ],
      answer: "A",
      explain: "A program is an exact sequence of instructions written by a programmer for the computer to execute."
    },
    related: ["hello_world", "variables", "first_language"]
  },
  {
    id: "hello_world",
    t: "Your First Program (Hello, World!)",
    cat: "Getting Started",
    icon: "fa-solid fa-rocket",
    strong: [
      "hello world", "first program", "write my first code", "first line of code",
      "how to write hello world", "print hello world", "start coding example"
    ],
    medium: ["first script", "starter program", "first code"],
    weak: ["first", "start"],
    a: "**\"Hello, World!\"** is the traditional first program everyone writes when learning a new language. It proves your editor and language are working properly.\n~~~python\n# In Python\nprint(\"Hello, World!\")\n~~~\n~~~javascript\n// In JavaScript\nconsole.log(\"Hello, World!\");\n~~~\nNotice how Python uses `print()`, while JavaScript uses `console.log()` to display text on screen.",
    simpler: "Writing **Hello, World!** is like testing a microphone by saying *\"Testing, 1-2-3!\"* before giving a speech. It's the quickest way to make sure everything works.",
    extra: "Try personalizing your first program by combining text with a variable:\n~~~python\nmy_name = \"Sam\"\nprint(\"Hello, \" + my_name + \"!\")\n~~~",
    quiz: {
      q: "In Python, which line correctly displays Hello, World! on the screen?",
      options: [
        "A) echo \"Hello, World!\"",
        "B) print(\"Hello, World!\")",
        "C) show(\"Hello, World!\")"
      ],
      answer: "B",
      explain: "Python uses the built-in `print()` function to display output."
    },
    related: ["io", "variables", "tools"]
  },
  {
    id: "variables",
    t: "Variables & Naming",
    cat: "Core Concepts",
    icon: "fa-solid fa-box",
    strong: [
      "what is a variable", "what are variables", "how do variables work",
      "declare a variable", "assign a variable", "variable naming", "naming rules",
      "create a variable", "store a value", "store data"
    ],
    medium: ["variable", "variables", "assign", "assignment", "declare", "redeclare"],
    weak: ["store", "box", "value", "naming", "name"],
    a: "A **variable** is a named container in memory that stores a value so your program can reuse or update it later.\n~~~python\nname = \"Sara\"     # text (string)\nage = 20          # whole number (integer)\nage = age + 1     # variables can change\nprint(name, age)  # Sara 21\n~~~\n**Good naming rules:**\n- Use clear names like `total_price` instead of vague ones like `x`.\n- Start with a letter or `_` (never a number).\n- No spaces (use `snake_case` in Python or `camelCase` in JavaScript).",
    simpler: "Imagine a **labeled storage box**. You write `score` on the label and put `10` inside. Whenever you need the score, you check the `score` box — and you can swap `10` out for `20` anytime.",
    extra: "Variables in JavaScript use `let` (can change) or `const` (cannot be reassigned):\n~~~javascript\nlet score = 0;\nscore = score + 10;\nconst maxLives = 3;\nconsole.log(score, maxLives);\n~~~",
    quiz: {
      q: "Which of these is a valid and clean variable name in Python?",
      options: [
        "A) 2nd_score",
        "B) user score",
        "C) user_score"
      ],
      answer: "C",
      explain: "Variable names cannot start with a digit or contain spaces, so `user_score` is valid."
    },
    related: ["data_types", "scope", "operators"]
  },
  {
    id: "data_types",
    t: "Data Types",
    cat: "Core Concepts",
    icon: "fa-solid fa-shapes",
    strong: [
      "data type", "data types", "datatype", "datatypes", "what is an integer",
      "what is a float", "what is a boolean", "type of data", "primitive types",
      "int float str bool", "difference between int and float"
    ],
    medium: ["integer", "integers", "float", "floats", "boolean", "booleans", "bool", "null", "none"],
    weak: ["type", "types", "int", "str", "number", "decimal"],
    a: "A **data type** tells the computer what kind of value it is storing and what operations are allowed on it.\n- **`int` (Integer):** whole numbers like `5`, `-12`, `0`\n- **`float` (Floating-point):** decimal numbers like `3.14`, `-0.5`\n- **`str` (String):** text inside quotes like `\"hello\"`\n- **`bool` (Boolean):** logic values `True` or `False`\n- **`None` / `null`:** represents \"no value\"\n~~~python\nprint(type(5))      # <class 'int'>\nprint(type(3.14))   # <class 'float'>\nprint(type(\"hi\"))   # <class 'str'>\nprint(type(True))   # <class 'bool'>\n~~~",
    simpler: "Data types are like **categories on a form**: a phone number field expects numbers, a name field expects text, and a checkbox expects Yes/No (`True`/`False`). Mixing them up (like adding `\"5\" + 2`) confuses the computer!",
    extra: "Why types matter — `+` adds numbers, but joins strings:\n~~~python\nprint(5 + 5)       # 10 (integers added)\nprint(\"5\" + \"5\")   # \"55\" (strings joined)\n~~~",
    quiz: {
      q: "What data type is the value `\"42\"` (with quotes around it)?",
      options: [
        "A) Integer (int)",
        "B) String (str)",
        "C) Float"
      ],
      answer: "B",
      explain: "Anything wrapped in quotes — even digits — is stored as text (`str`)."
    },
    related: ["type_casting", "variables", "strings"]
  },
  {
    id: "type_casting",
    t: "Type Conversion (Casting)",
    cat: "Core Concepts",
    icon: "fa-solid fa-right-left",
    strong: [
      "type conversion", "type casting", "casting", "convert string to int",
      "convert int to string", "convert to number", "int()", "str()", "float()",
      "parseint", "string to number", "number to string"
    ],
    medium: ["convert", "conversion", "parse", "cast"],
    weak: ["change type"],
    a: "**Type conversion** (or **casting**) changes a value from one data type to another — for example, turning user input text `\"25\"` into the number `25` so you can do math with it.\n~~~python\nage_text = \"25\"\nage_num = int(age_text)     # \"25\" -> 25\nprint(age_num + 5)          # 30\n\nprice = 9.99\nmsg = \"Cost: $\" + str(price)  # 9.99 -> \"9.99\"\nprint(msg)\n~~~\nCommon Python helpers: `int()`, `float()`, `str()`, `bool()`.",
    simpler: "Think of **type casting** like currency exchange: if you have text `\"10\"` (foreign cash) and want to do math (buy something locally), you convert it to an integer `10` first using `int()`.",
    extra: "A classic beginner bug is forgetting to convert `input()`, because `input()` always returns a string:\n~~~python\nyear = int(input(\"Birth year: \"))\nprint(\"Age approx:\", 2026 - year)\n~~~",
    quiz: {
      q: "Which Python function converts `\"15\"` into the integer `15`?",
      options: [
        "A) str(\"15\")",
        "B) int(\"15\")",
        "C) num(\"15\")"
      ],
      answer: "B",
      explain: "`int()` converts numeric text or floats into an integer."
    },
    related: ["data_types", "io", "debugging"]
  },
  {
    id: "operators",
    t: "Operators",
    cat: "Core Concepts",
    icon: "fa-solid fa-calculator",
    strong: [
      "operator", "operators", "arithmetic operator", "comparison operator",
      "logical operator", "modulus", "modulo", "remainder operator",
      "sym_eq", "sym_neq", "sym_assign", "sym_mod", "sym_pow", "sym_plus_eq",
      "sym_lte", "sym_gte", "equals vs", "equal sign", "assignment operator"
    ],
    medium: ["arithmetic", "comparison", "modulus", "remainder", "exponent", "increment"],
    weak: ["plus", "minus", "multiply", "divide", "equals"],
    a: "**Operators** are symbols that perform math, comparisons, or logic on values.\n- **Arithmetic:** `+` (add), `-` (subtract), `*` (multiply), `/` (divide), `%` (remainder), `**` (power)\n- **Comparison** (return `True`/`False`): `==` (equal to), `!=` (not equal), `<`, `>`, `<=`, `>=`\n- **Assignment:** `=` stores a value; `+=` adds and updates\n~~~python\nprint(7 % 2)            # 1 (remainder of 7 / 2)\nprint(2 ** 3)           # 8 (2 to the power of 3)\nprint(5 == 5, 5 != 3)   # True True\n~~~\n**Golden rule:** `=` *assigns* a value (`x = 5`), while `==` *checks* if two values are equal (`x == 5`).",
    simpler: "Operators are the **verbs and math buttons** of code: `+` adds, `%` gives the leftover after dividing (great for checking even/odd numbers!), and `==` asks *\"Are these two things identical?\"*",
    extra: "A super common trick with `%` (modulo) is checking whether a number is even:\n~~~python\nnum = 8\nif num % 2 == 0:\n    print(\"Even!\")\n~~~",
    quiz: {
      q: "What is the result of `10 % 3` in Python and JavaScript?",
      options: [
        "A) 3",
        "B) 1",
        "C) 3.33"
      ],
      answer: "B",
      explain: "`%` returns the remainder after division: 10 divided by 3 is 3 with a remainder of 1."
    },
    related: ["booleans", "conditionals", "variables"]
  },
  {
    id: "booleans",
    t: "Boolean Logic (and, or, not)",
    cat: "Control Flow",
    icon: "fa-solid fa-toggle-on",
    strong: [
      "boolean logic", "logical operator", "logical operators", "truth table",
      "and or not", "truthiness", "truthy", "falsy", "sym_and", "sym_or",
      "true and false", "boolean expression"
    ],
    medium: ["boolean", "true", "false"],
    weak: ["logic", "not", "and", "or"],
    a: "**Boolean logic** works with just two truth values — `True` and `False` — and combines conditions using `and`, `or`, and `not`.\n- **`and`**: `True` only if **both** sides are true\n- **`or`**: `True` if **at least one** side is true\n- **`not`**: flips `True` to `False` and vice versa\n~~~python\nhas_ticket = True\nage = 16\n\nprint(has_ticket and age >= 13)  # True\nprint(age < 12 or age >= 65)     # False\nprint(not has_ticket)            # False\n~~~",
    simpler: "Think of entering a movie theater: **`and`** means *\"You need a ticket AND an ID\"* (both required). **`or`** means *\"Pay with cash OR card\"* (either works). **`not`** means *\"NOT closed\"* (flipped).",
    extra: "In JavaScript, `and`, `or`, `not` are written with symbols `&&`, `||`, `!`:\n~~~javascript\nlet isMember = true;\nlet hasCoupon = false;\nconsole.log(isMember || hasCoupon); // true\nconsole.log(!isMember);             // false\n~~~",
    quiz: {
      q: "What does `(5 > 3) and (2 > 10)` evaluate to?",
      options: [
        "A) True",
        "B) False",
        "C) Error"
      ],
      answer: "B",
      explain: "With `and`, both conditions must be `True`. Since `2 > 10` is `False`, the whole result is `False`."
    },
    related: ["conditionals", "operators", "data_types"]
  },
  {
    id: "conditionals",
    t: "Conditionals (if / elif / else)",
    cat: "Control Flow",
    icon: "fa-solid fa-code-branch",
    strong: [
      "conditional", "conditionals", "if statement", "if else", "if elif else",
      "elif", "else if", "switch statement", "decision making", "branching",
      "how does if work", "how do conditionals work"
    ],
    medium: ["condition", "conditions", "else", "branch"],
    weak: ["if", "decision", "switch"],
    a: "**Conditionals** let your program make decisions — running a block of code only when a condition is `True`.\n~~~python\nscore = 72\nif score >= 80:\n    print(\"Grade: A\")\nelif score >= 60:\n    print(\"Grade: Pass\")\nelse:\n    print(\"Try again\")\n~~~\nThe computer checks conditions **from top to bottom** and runs only the **first** branch that is `True`.",
    simpler: "A conditional is like a **fork in the road** with a sign: *\"If it is raining, take an umbrella; else, wear sunglasses.\"* Your program picks only the path that matches the situation.",
    extra: "Here is the same conditional in JavaScript (notice `{ }` braces and `else if`):\n~~~javascript\nlet temp = 30;\nif (temp > 28) {\n  console.log(\"Hot day!\");\n} else {\n  console.log(\"Mild weather.\");\n}\n~~~",
    quiz: {
      q: "In an `if / elif / else` chain, how many branches can execute on a single run?",
      options: [
        "A) All branches that are true",
        "B) At most one — the first matching branch",
        "C) Always two"
      ],
      answer: "B",
      explain: "As soon as one condition is `True`, its block runs and the rest of the `elif`/`else` chain is skipped."
    },
    related: ["booleans", "operators", "indentation"]
  },
  {
    id: "loops",
    t: "Loops (for & while)",
    cat: "Control Flow",
    icon: "fa-solid fa-arrows-rotate",
    strong: [
      "what is a loop", "what are loops", "for loop", "while loop", "infinite loop",
      "break and continue", "looping", "iteration", "iterate", "range()",
      "repeat code", "how do loops work", "for in range"
    ],
    medium: ["loop", "loops", "break", "continue", "range", "iterate"],
    weak: ["for", "while", "repeat", "times", "forever"],
    a: "A **loop** repeats a block of code automatically so you don't have to copy-paste it.\n- **`for` loop:** best when you know how many times to repeat or want to visit each item in a list.\n- **`while` loop:** best when you repeat *until* a condition becomes `False`.\n~~~python\n# for loop: prints 0, 1, 2\nfor i in range(3):\n    print(\"Step\", i)\n\n# while loop\ncount = 0\nwhile count < 3:\n    count += 1\n~~~\n**Watch out:** If a `while` condition never becomes `False`, you get an **infinite loop**! Use `break` to exit early or `continue` to skip to the next round.",
    simpler: "A **`for` loop** is like doing *10 push-ups* (fixed count). A **`while` loop** is like *stirring soup while it's still cold* (keep going until a condition changes).",
    extra: "Looping over a list and stopping early with `break`:\n~~~python\nnums = [2, 4, 7, 8]\nfor n in nums:\n    if n == 7:\n        print(\"Found 7!\")\n        break\n~~~",
    quiz: {
      q: "How many times does `for i in range(4):` run?",
      options: [
        "A) 3 times (0, 1, 2)",
        "B) 4 times (0, 1, 2, 3)",
        "C) 5 times (0, 1, 2, 3, 4)"
      ],
      answer: "B",
      explain: "`range(4)` generates `0, 1, 2, 3` — four numbers starting from 0."
    },
    related: ["lists", "conditionals", "recursion"]
  },
  {
    id: "patterns",
    t: "Star & Pyramid Patterns (Nested Loops)",
    cat: "Control Flow",
    icon: "fa-solid fa-star",
    strong: [
      "pyramid", "star pattern", "stars pattern", "print stars", "pyramid of stars",
      "triangle of stars", "nested loop", "nested loops", "pattern printing", "pyramid sequence"
    ],
    medium: ["star", "stars", "triangle", "pattern", "patterns"],
    weak: ["print", "row", "rows", "spaces"],
    a: "To print a **pyramid or star pattern**, use a **`for` loop** (or **nested loops**) where each row prints spaces followed by `*` characters.\n~~~python\nrows = 5\nfor i in range(1, rows + 1):\n    spaces = \" \" * (rows - i)\n    stars = \"* \" * i\n    print(spaces + stars)\n~~~\n**How it works:**\n- On row `1`, it prints 4 spaces and 1 star.\n- Each next row prints 1 fewer space and 1 more star, forming a centered pyramid!",
    simpler: "Think of a pyramid like stacking blocks row by row: the **top row** needs the most empty space on the left and 1 block, and each **lower row** shifts left by 1 space and adds 1 more block.",
    extra: "A simple right-angled triangle of stars using a single `for` loop:\n~~~python\nfor i in range(1, 6):\n    print(\"*\" * i)\n# *\n# **\n# ***\n# ****\n# *****\n~~~",
    quiz: {
      q: "In Python, what does `\"*\" * 4` produce?",
      options: [
        "A) Error",
        "B) \"****\"",
        "C) 4"
      ],
      answer: "B",
      explain: "Multiplying a string by an integer `n` repeats that string `n` times."
    },
    related: ["loops", "strings", "indentation"]
  },
  {
    id: "functions",
    t: "Functions & Return Values",
    cat: "Core Concepts",
    icon: "fa-solid fa-cubes",
    strong: [
      "what is a function", "what are functions", "define a function", "call a function",
      "parameter", "parameters", "argument", "arguments", "return value", "return statement",
      "def keyword", "reusable code", "how do functions work"
    ],
    medium: ["function", "functions", "def", "method", "methods", "return", "callable"],
    weak: ["call", "reusable", "pass"],
    a: "A **function** is a named, reusable block of code that performs one specific task. You define it once and call it whenever you need it.\n~~~python\ndef add(a, b):       # a and b are parameters\n    return a + b     # sends the result back\n\nresult = add(2, 3)   # 2 and 3 are arguments\nprint(result)        # 5\n~~~\n**Key distinction:** `print()` displays text on the screen, whereas `return` sends a usable value back to the caller.",
    simpler: "A function is like a **blender**: you put ingredients in (**arguments**), it blends them inside, and pours out a smoothie (**return value**). You don't rebuild the blender every time you want a smoothie!",
    extra: "Functions can also have default parameter values:\n~~~python\ndef greet(name=\"friend\"):\n    return \"Hello, \" + name + \"!\"\n\nprint(greet())        # Hello, friend!\nprint(greet(\"Maya\"))  # Hello, Maya!\n~~~",
    quiz: {
      q: "What does the `return` keyword do inside a function?",
      options: [
        "A) Repeats the function from the top",
        "B) Sends a value back to where the function was called and exits it",
        "C) Deletes all local variables without giving any result"
      ],
      answer: "B",
      explain: "`return` hands a result back to the caller and immediately ends that function call."
    },
    related: ["scope", "variables", "recursion"]
  },
  {
    id: "scope",
    t: "Variable Scope (Local vs Global)",
    cat: "Core Concepts",
    icon: "fa-solid fa-bullseye",
    strong: [
      "variable scope", "local variable", "global variable", "local vs global",
      "what is scope", "scope in python", "scope in programming"
    ],
    medium: ["scope", "local", "global"],
    weak: ["visibility", "inside function"],
    a: "**Scope** defines *where* in your program a variable can be seen and used.\n- **Local variable:** created *inside* a function; only exists while that function runs.\n- **Global variable:** created *outside* all functions; readable anywhere in the file.\n~~~python\nsite = \"CodeStarter\"   # global\n\ndef show():\n    tip = \"Practice!\"  # local\n    print(site, \"-\", tip)\n\nshow()\n# print(tip)  <-- Error! 'tip' doesn't exist outside show()\n~~~\n**Best practice:** prefer local variables and pass data via parameters so functions don't accidentally overwrite each other's data.",
    simpler: "Think of **global** variables like a poster in the school hallway (everyone sees it), and **local** variables like a sticky note inside your locked locker (only accessible while you're in that locker).",
    extra: "Two different functions can even use the same local variable name safely without clashing:\n~~~python\ndef f1():\n    x = 10\n    return x\ndef f2():\n    x = 99\n    return x\nprint(f1(), f2())   # 10 99\n~~~",
    quiz: {
      q: "If you create `total = 5` inside a function, can you print `total` outside that function?",
      options: [
        "A) Yes, all variables are visible everywhere",
        "B) No, it's local to that function and raises a NameError outside",
        "C) Only if it's an integer"
      ],
      answer: "B",
      explain: "Variables created inside a function are local and disappear once the function finishes."
    },
    related: ["functions", "variables", "debugging"]
  },
  {
    id: "lists",
    t: "Lists & Arrays",
    cat: "Data & Structures",
    icon: "fa-solid fa-list-ol",
    strong: [
      "what is a list", "what is an array", "lists and arrays", "list vs array",
      "array index", "zero indexed", "append to list", "iterate a list",
      "python list", "javascript array"
    ],
    medium: ["list", "lists", "array", "arrays", "append", "index", "indexing"],
    weak: ["collection", "element", "elements", "items", "push", "length"],
    a: "A **list** (called an **array** in JavaScript, Java, and C++) stores an ordered sequence of values in a single variable. Positions are called **indexes** and **start at 0**.\n~~~python\nfruits = [\"apple\", \"banana\"]\nfruits.append(\"mango\")   # add to the end\nprint(fruits[0])         # \"apple\" (first item)\nprint(fruits[-1])        # \"mango\" (last item in Python)\nprint(len(fruits))       # 3\n~~~\nUse a `for` loop to visit every item cleanly: `for f in fruits: print(f)`.",
    simpler: "A list is like a **numbered train**: Car `0` holds `\"apple\"`, Car `1` holds `\"banana\"`, Car `2` holds `\"mango\"`. Programmers always start counting train cars at **0**!",
    extra: "In JavaScript, arrays use `.push()` and `.length`:\n~~~javascript\nlet colors = [\"red\", \"blue\"];\ncolors.push(\"green\");\nconsole.log(colors[0], colors.length); // \"red\" 3\n~~~",
    quiz: {
      q: "Given `nums = [10, 20, 30, 40]`, what is `nums[1]`?",
      options: [
        "A) 10",
        "B) 20",
        "C) 30"
      ],
      answer: "B",
      explain: "Indexes start at 0 (`nums[0]` is 10), so `nums[1]` is the second item: `20`."
    },
    related: ["dictionaries", "loops", "strings"]
  },
  {
    id: "strings",
    t: "Strings & Text Methods",
    cat: "Data & Structures",
    icon: "fa-solid fa-quote-left",
    strong: [
      "what is a string", "strings in python", "string manipulation", "string slicing",
      "concatenate", "concatenation", "substring", "f-string", "f string",
      "uppercase", "lowercase", "string method"
    ],
    medium: ["string", "strings", "substring", "slice", "slicing", "upper", "lower"],
    weak: ["text", "quotes", "characters", "join"],
    a: "A **string** is a sequence of characters inside quotes (`\"...\"` or `'...'`). You can join strings (**concatenate**), slice pieces out, and transform them with built-in methods.\n~~~python\ns = \"Code\" + \"Starter\"\nprint(s.upper())    # CODESTARTER\nprint(s.lower())    # codestarter\nprint(s[0:4])       # Code (characters 0 to 3)\nprint(len(s))       # 11\n\nname = \"Ali\"\nprint(f\"Hi, {name}!\")  # f-string formatting\n~~~",
    simpler: "Think of a string like a **bead necklace of letters**. Each bead has a numbered position starting at `0`, so you can count how many beads there are (`len()`), pull out a section (`s[0:4]`), or clasp two necklaces together (`+`).",
    extra: "Checking if a word appears inside a string with `in`:\n~~~python\nmsg = \"Learning Python is fun\"\nprint(\"Python\" in msg)   # True\nprint(msg.replace(\"fun\", \"awesome\"))\n~~~",
    quiz: {
      q: "What does `\"hello\"[0:2]` evaluate to in Python?",
      options: [
        "A) \"he\"",
        "B) \"hel\"",
        "C) \"el\""
      ],
      answer: "A",
      explain: "Slicing `[0:2]` starts at index 0 and stops *before* index 2, giving characters 0 and 1 (`\"he\"`)."
    },
    related: ["data_types", "lists", "io"]
  },
  {
    id: "dictionaries",
    t: "Dictionaries & Objects",
    cat: "Data & Structures",
    icon: "fa-solid fa-address-book",
    strong: [
      "what is a dictionary", "dictionary in python", "key value", "key-value",
      "hash map", "hashmap", "object literal", "javascript object", "json object",
      "dict in python"
    ],
    medium: ["dictionary", "dictionaries", "dict", "json", "hashmap"],
    weak: ["key", "keys", "map", "lookup"],
    a: "A **dictionary** (called an **object** in JavaScript) stores data as **`key: value`** pairs instead of numbered positions.\n~~~python\nstudent = {\n    \"name\": \"Ali\",\n    \"age\": 19,\n    \"passed\": True\n}\nprint(student[\"name\"])    # Ali\nstudent[\"grade\"] = \"A\"    # add or update a key\n~~~\nUse a **list** when order matters (a queue of scores); use a **dictionary** when you want to look things up by name/label.",
    simpler: "A **list** is like lockers numbered `0, 1, 2`. A **dictionary** is like a **phone contacts app** — you look up a name (`\"Ali\"`) to immediately get their info without remembering a number!",
    extra: "Safe lookup with `.get()` avoids crashing if a key doesn't exist:\n~~~python\nuser = {\"name\": \"Zara\"}\nprint(user.get(\"age\", \"Unknown\"))  # Unknown\n~~~",
    quiz: {
      q: "How do you access the value `\"Ali\"` from `student = {\"name\": \"Ali\"}`?",
      options: [
        "A) student[0]",
        "B) student[\"name\"]",
        "C) student(\"name\")"
      ],
      answer: "B",
      explain: "Dictionaries use their key (`\"name\"`) inside square brackets, not numeric index `0`."
    },
    related: ["lists", "data_types", "oop"]
  },
  {
    id: "io",
    t: "Input & Output",
    cat: "Core Concepts",
    icon: "fa-solid fa-keyboard",
    strong: [
      "input and output", "user input", "read input", "console log",
      "print statement", "what does print do", "what does input do",
      "scanf", "cin", "cout"
    ],
    medium: ["input", "output", "console", "stdout", "stdin"],
    weak: ["print", "display", "read", "ask user"],
    a: "**Output** shows information to the user (like `print()`), while **input** receives information from the user (like `input()`).\n~~~python\nname = input(\"What is your name? \")\nprint(\"Hello,\", name)\n~~~\n**Important tip:** `input()` always gives you a **string** (text). If you ask for a number, convert it with `int()` or `float()` before doing math!",
    simpler: "**Input** is your program *listening* (asking the user to type something). **Output** is your program *speaking* (printing a message back onto the screen).",
    extra: "Combining `input()` with `int()` for a quick calculator:\n~~~python\na = int(input(\"First number: \"))\nb = int(input(\"Second number: \"))\nprint(\"Sum:\", a + b)\n~~~",
    quiz: {
      q: "What data type does Python's `input()` function ALWAYS return?",
      options: [
        "A) int",
        "B) str (string)",
        "C) Whatever the user intended"
      ],
      answer: "B",
      explain: "`input()` always returns a string, so wrap it in `int()` or `float()` when you need a number."
    },
    related: ["type_casting", "strings", "hello_world"]
  },
  {
    id: "comments",
    t: "Comments & Readable Code",
    cat: "Getting Started",
    icon: "fa-solid fa-comment-dots",
    strong: [
      "what is a comment", "comments in code", "code comment", "multiline comment",
      "docstring", "how to write comments", "why use comments", "sym_comment_slash",
      "readable code", "comments and readable code"
    ],
    medium: ["comment", "comments", "commenting", "documentation"],
    weak: ["note", "ignore"],
    a: "**Comments** are notes written inside code for humans — the computer completely ignores them when running the program.\n~~~python\n# Single-line comment in Python\nprice = 10  # inline comment\n~~~\n~~~javascript\n// Single-line comment in JS, Java, C, C++\n/* Multi-line\n   comment */\n~~~\n**Good habit:** Use comments to explain **why** your code does something tricky, not what obvious lines do.",
    simpler: "Comments are like **sticky notes in a textbook margin** — they help you (and teammates) remember what a piece of code is doing weeks later, without changing how the program runs.",
    extra: "You can also temporarily \"comment out\" a line with `#` or `//` while testing to stop it from running without deleting it!",
    quiz: {
      q: "Which symbol starts a single-line comment in Python?",
      options: [
        "A) //",
        "B) #",
        "C) <!--"
      ],
      answer: "B",
      explain: "Python uses `#` for comments, while JavaScript, Java, C, and C++ use `//`."
    },
    related: ["indentation", "debugging", "hello_world"]
  },
  {
    id: "indentation",
    t: "Syntax & Indentation",
    cat: "Core Concepts",
    icon: "fa-solid fa-indent",
    strong: [
      "what is syntax", "what is indentation", "indentation error", "why indent",
      "whitespace in python", "curly braces", "semicolon", "code block"
    ],
    medium: ["indentation", "indent", "syntax", "semicolon", "braces"],
    weak: ["spaces", "tabs", "colon"],
    a: "**Syntax** is the grammar rules of a programming language. Just like English needs punctuation, code needs colons, brackets, or indentation in the right places.\n- **Python** uses **indentation** (usually 4 spaces) to group code inside `if`, `for`, or `def`.\n- **JavaScript / Java / C++** use curly braces `{ }` instead.\n~~~python\nif True:\n    print(\"Indented = inside the if\")\nprint(\"Not indented = always runs\")\n~~~",
    simpler: "Indentation is like **bullet points under a heading** — it visually shows which lines belong *inside* an `if` statement or loop.",
    extra: "Never mix tabs and spaces in the same Python file — stick to 4 spaces (most editors like VS Code do this automatically when you press `Tab`).",
    quiz: {
      q: "How does Python know which lines belong inside an `if` block or `for` loop?",
      options: [
        "A) Curly braces { }",
        "B) Indentation (leading spaces)",
        "C) Semicolons ;"
      ],
      answer: "B",
      explain: "Python relies on consistent indentation (typically 4 spaces) to define code blocks."
    },
    related: ["conditionals", "loops", "debugging"]
  },
  {
    id: "debugging",
    t: "Errors & Debugging",
    cat: "Problem Solving",
    icon: "fa-solid fa-bug",
    strong: [
      "how to debug", "what is debugging", "types of errors", "syntax error",
      "runtime error", "logic error", "traceback", "exception", "bug in code",
      "fix my code", "code not working", "code is not working", "error message",
      "why is my code not working", "nameerror", "typeerror", "fix code", "fix error"
    ],
    medium: ["debug", "debugging", "error", "errors", "bug", "bugs", "crash", "crashes"],
    weak: ["fix", "broken", "wrong", "issue", "working"],
    a: "**Debugging** is finding and fixing mistakes (*bugs*) in your code. There are 3 main types of errors:\n1. **Syntax Error:** broken grammar (missing `:`, quote, or bracket) — program won't start.\n2. **Runtime Error:** crashes mid-run (e.g., dividing by zero or using an undefined variable).\n3. **Logic Error:** runs without crashing, but produces the wrong answer (e.g., `+` instead of `*`).\n\n**4-step debugging checklist:**\n- Read the **last line** of the error message first (it names the error and line number).\n- Add temporary `print()` statements to inspect variable values.\n- Test small pieces one at a time.\n- Check `=` vs `==`, indentation, and typos.",
    simpler: "Debugging is **detective work**: the error message is your main clue telling you *what* went wrong and *which line* it happened on.",
    extra: "Common Python errors beginners see:\n- `SyntaxError`: missing colon `:` or unmatched `)`\n- `NameError`: misspelled variable name\n- `TypeError`: mixing incompatible types like `\"5\" + 2`",
    quiz: {
      q: "Your program runs without crashing, but prints `10` instead of `25`. What kind of error is this?",
      options: [
        "A) Syntax error",
        "B) Runtime error",
        "C) Logic error"
      ],
      answer: "C",
      explain: "When code follows valid grammar and runs cleanly but computes the wrong result, it's a logic error."
    },
    related: ["indentation", "type_casting", "operators"]
  },
  {
    id: "algorithms",
    t: "Algorithms, Pseudocode & Flowcharts",
    cat: "Problem Solving",
    icon: "fa-solid fa-diagram-project",
    strong: [
      "what is an algorithm", "what is pseudocode", "what is a flowchart",
      "algorithm vs", "step by step problem", "problem solving in coding",
      "how to write pseudocode", "basic algorithm"
    ],
    medium: ["algorithm", "algorithms", "pseudocode", "flowchart", "flowcharts"],
    weak: ["steps", "plan", "recipe", "sorting", "searching"],
    a: "An **algorithm** is a clear, finite set of steps to solve a problem — independent of any specific language.\nBefore writing real code, beginners often plan with:\n- **Pseudocode:** plain English structured like code.\n- **Flowchart:** boxes and arrows showing decisions and loops.\n\n**Example (Find the largest number in a list):**\n1. Assume the first number is `largest`.\n2. Check each remaining number.\n3. If a number > `largest`, update `largest`.\n4. Return `largest`.",
    simpler: "An **algorithm** is the *strategy* (like directions from home to school), **pseudocode** is jotting those directions on a napkin, and **code** is translating them into Python or JavaScript.",
    extra: "Here is that exact \"find largest\" algorithm in Python:\n~~~python\nnums = [4, 19, 7, 2]\nlargest = nums[0]\nfor n in nums:\n    if n > largest:\n        largest = n\nprint(\"Largest:\", largest)  # 19\n~~~",
    quiz: {
      q: "What is pseudocode?",
      options: [
        "A) Broken Python code full of syntax errors",
        "B) Plain-language steps written like code to plan an algorithm",
        "C) A special compiler for web browsers"
      ],
      answer: "B",
      explain: "Pseudocode helps humans plan logic cleanly before worrying about exact language syntax."
    },
    related: ["programming", "loops", "recursion"]
  },
  {
    id: "oop",
    t: "Object-Oriented Programming (OOP)",
    cat: "Problem Solving",
    icon: "fa-solid fa-sitemap",
    strong: [
      "what is oop", "object oriented", "object-oriented", "what is a class",
      "class and object", "class vs object", "encapsulation", "inheritance",
      "polymorphism", "abstraction", "constructor", "__init__"
    ],
    medium: ["oop", "classes", "constructor", "instance", "blueprint"],
    weak: ["class", "object", "objects", "self", "this"],
    a: "**Object-Oriented Programming (OOP)** organizes code around **objects** that bundle data (**attributes**) and actions (**methods**) together.\n- A **class** is the blueprint.\n- An **object** is a specific item built from that blueprint.\n~~~python\nclass Dog:\n    def __init__(self, name):\n        self.name = name\n    def bark(self):\n        print(self.name, \"says woof!\")\n\npet = Dog(\"Max\")   # create an object\npet.bark()         # Max says woof!\n~~~\n**The 4 pillars of OOP:** Encapsulation, Abstraction, Inheritance, Polymorphism.",
    simpler: "A **class** is a **cookie cutter** (`Dog`), and each **object** (`Max`, `Bella`) is an actual cookie stamped out with its own name and traits.",
    extra: "Multiple objects from the same class each hold their own independent data:\n~~~python\nd1 = Dog(\"Max\")\nd2 = Dog(\"Luna\")\nd1.bark()  # Max says woof!\nd2.bark()  # Luna says woof!\n~~~",
    quiz: {
      q: "In OOP, if `Car` is the blueprint, what is `my_car = Car(\"Red\")`?",
      options: [
        "A) A loop",
        "B) An object (instance) of the Car class",
        "C) A data type error"
      ],
      answer: "B",
      explain: "`my_car` is an object (instance) created from the `Car` class blueprint."
    },
    related: ["functions", "dictionaries", "scope"]
  },
  {
    id: "recursion",
    t: "Recursion & Base Case",
    cat: "Problem Solving",
    icon: "fa-solid fa-infinity",
    strong: [
      "what is recursion", "recursive function", "base case", "recursion vs loop",
      "function calls itself", "factorial recursion", "stack overflow recursion"
    ],
    medium: ["recursion", "recursive", "factorial"],
    weak: ["calls itself"],
    a: "**Recursion** is when a function solves a problem by **calling itself** on a smaller piece of the same problem.\nEvery recursive function needs two parts:\n1. **Base case:** the stopping condition so it doesn't run forever.\n2. **Recursive case:** the step that shrinks the problem toward the base case.\n~~~python\ndef factorial(n):\n    if n <= 1:            # base case\n        return 1\n    return n * factorial(n - 1)\n\nprint(factorial(5))       # 120 (5*4*3*2*1)\n~~~",
    simpler: "Recursion is like opening **Russian nesting dolls**: each doll contains a smaller doll inside (**recursive step**), until you reach the tiniest solid doll that doesn't open (**base case**).",
    extra: "Countdown example using recursion:\n~~~python\ndef countdown(n):\n    if n == 0:\n        print(\"Liftoff!\")\n        return\n    print(n)\n    countdown(n - 1)\n~~~",
    quiz: {
      q: "What happens if a recursive function is missing its base case?",
      options: [
        "A) It returns 0 automatically",
        "B) It keeps calling itself until the program crashes (RecursionError / stack overflow)",
        "C) It turns into a for loop"
      ],
      answer: "B",
      explain: "Without a base case to stop it, recursion repeats infinitely until the call stack overflows."
    },
    related: ["functions", "loops", "algorithms"]
  },
  {
    id: "compiled_interpreted",
    t: "Compiled vs Interpreted Languages",
    cat: "Core Concepts",
    icon: "fa-solid fa-microchip",
    strong: [
      "compiled vs interpreted", "compiler vs interpreter", "what is a compiler",
      "what is an interpreter", "machine code", "how does code run", "how code executes"
    ],
    medium: ["compiler", "interpreter", "compiled", "interpreted", "compile", "interpret", "bytecode"],
    weak: ["translate", "execute", "binary"],
    a: "CPUs only understand **machine code** (1s and 0s), so human-readable source code must be translated:\n- **Compiler** (C, C++, Rust, Go): translates the *entire* program into machine code beforehand. Runs very fast.\n- **Interpreter** (Python, JavaScript): translates and executes code *line by line* as it runs. Easier to test and debug quickly.\n\n(Languages like **Java** and **C#** blend both: compile to bytecode, then run on a virtual machine.)",
    simpler: "A **compiler** is like translating an entire book before publishing it (fast to read later). An **interpreter** is like a live translator at a conference speaking sentence by sentence.",
    extra: "Because Python is interpreted, you can run a single line interactively in a terminal and see the result right away without a separate compile step!",
    quiz: {
      q: "Which statement accurately describes an interpreter?",
      options: [
        "A) It translates and runs code line by line at runtime",
        "B) It only checks spelling in comments",
        "C) It converts Python directly into HTML"
      ],
      answer: "A",
      explain: "An interpreter reads and executes instructions on the fly instead of building a standalone executable first."
    },
    related: ["programming", "first_language", "tools"]
  },
  {
    id: "first_language",
    t: "Choosing a First Programming Language",
    cat: "Getting Started",
    icon: "fa-solid fa-compass",
    strong: [
      "which language should i learn", "first programming language", "best language for beginners",
      "python or javascript", "python vs javascript", "which coding language",
      "start learning coding language", "cpp or python", "java or python",
      "should i learn python", "should i learn javascript", "learn python or",
      "which language first", "what language first", "first coding language",
      "best first language", "which coding language first", "which programming language first"
    ],
    medium: ["first language", "programming language", "coding language", "best language"],
    weak: ["python", "javascript", "java", "cpp", "csharp", "language", "languages", "which one"],
    a: "For most beginners, **Python** is the easiest starting point because its syntax reads almost like English.\n- **Python:** best for general coding, AI/data basics, and school projects.\n- **JavaScript:** essential if you want to build interactive websites (paired with HTML & CSS).\n- **Java / C++ / C#:** great once you know fundamentals and want mobile apps, enterprise systems, or game engines.\n\n**Truth:** Variables, loops, conditionals, and functions work the same way everywhere — pick **one** language and stick with it for 1–2 months.",
    simpler: "Learning your first coding language is like learning to ride a bicycle — once you understand balance (logic, loops, functions), switching to a different bike (another language) is much easier.",
    extra: "Compare \"Hello, World!\" in Python vs Java:\n~~~python\n# Python (1 line)\nprint(\"Hi!\")\n~~~\n~~~java\n// Java (needs a class & main method)\npublic class Main {\n  public static void main(String[] args) {\n    System.out.println(\"Hi!\");\n  }\n}\n~~~",
    quiz: {
      q: "Why is Python commonly recommended as a first programming language?",
      options: [
        "A) It is the only language that has loops",
        "B) Its syntax is clean and reads closely to plain English",
        "C) It runs without needing any logic"
      ],
      answer: "B",
      explain: "Python minimizes punctuation noise so beginners can focus on core programming logic."
    },
    related: ["tools", "how_to_learn", "hello_world"]
  },
  {
    id: "tools",
    t: "Code Editors, IDEs & Setup",
    cat: "Getting Started",
    icon: "fa-solid fa-laptop-code",
    strong: [
      "code editor", "what is an ide", "vs code", "visual studio code",
      "install python", "where do i write code", "how to run code",
      "replit", "thonny", "terminal", "command line"
    ],
    medium: ["ide", "editor", "vscode", "compiler setup", "terminal", "console"],
    weak: ["install", "setup", "software", "tool", "tools", "app"],
    a: "To write and run code, you use a **code editor** or **IDE** (Integrated Development Environment):\n- **VS Code:** free, lightweight, supports almost every language with helpful autocomplete.\n- **Thonny:** built specifically for absolute Python beginners (shows variables step-by-step).\n- **Replit / Google Colab:** write and run code directly in your browser with zero installation.\n\nA **terminal** (command line) lets you run programs by typing commands like `python app.py`.",
    simpler: "Just as writers use Google Docs instead of raw Notepad because of spell-check, coders use **VS Code** or **Thonny** because they highlight mistakes and run code with one click.",
    extra: "If you don't want to install anything yet, open **Replit** or **Programiz Online Compiler** in your browser and start practicing in 10 seconds!",
    quiz: {
      q: "What does IDE stand for?",
      options: [
        "A) Internet Data Engine",
        "B) Integrated Development Environment",
        "C) Internal Debugging Execution"
      ],
      answer: "B",
      explain: "An IDE combines a code editor, runner, and debugger into one convenient workspace."
    },
    related: ["hello_world", "first_language", "debugging"]
  },
  {
    id: "how_to_learn",
    t: "How to Learn & Practice Coding",
    cat: "Getting Started",
    icon: "fa-solid fa-graduation-cap",
    strong: [
      "how to learn coding", "how to learn programming", "coding roadmap",
      "beginner tips", "how to practice coding", "beginner projects",
      "project ideas for beginners", "get better at coding", "where to begin coding"
    ],
    medium: ["roadmap", "practice", "beginner", "tutorial", "projects"],
    weak: ["learn", "study", "tips", "advice"],
    a: "A proven **4-step beginner roadmap**:\n1. **Foundations:** Variables, data types, input/output, and operators.\n2. **Logic:** Conditionals (`if/else`) and loops (`for/while`).\n3. **Structure:** Functions, lists, and dictionaries.\n4. **Mini-projects:** Build a number guessing game, calculator, quiz app, or to-do list.\n\n**Golden rule:** Don't just watch tutorials — **type the code yourself**, break it on purpose, read errors, and code 20–30 minutes daily.",
    simpler: "Learning to code is like learning to play guitar or swim: watching 10 hours of videos helps a little, but **20 minutes of hands-on practice** makes it click.",
    extra: "3 great weekend mini-projects for beginners:\n- **Number Guessing Game** (loops + `if/else` + `random`)\n- **Tip & Bill Splitter** (variables + `input()` + `float()`)\n- **Flashcard Quiz** (lists + dictionaries + functions)",
    quiz: {
      q: "What is the fastest way to actually retain coding concepts as a beginner?",
      options: [
        "A) Memorizing textbooks without running code",
        "B) Typing code yourself and building small projects",
        "C) Skipping straight to complex frameworks on day 1"
      ],
      answer: "B",
      explain: "Active coding and debugging small projects builds real problem-solving muscle."
    },
    related: ["first_language", "hello_world", "algorithms"]
  }
];

// Dedicated crisp comparison pairs so "X vs Y" queries get exact, balanced answers!
const COMPARISONS = [
  {
    id: "assign_vs_eq",
    t: "`=` vs `==` (Assignment vs Comparison)",
    terms: [["sym_assign", "assign", "assignment", "single equal"], ["sym_eq", "equal to", "comparison", "double equal"]],
    a: "This is one of the most important differences in programming:\n- **`=` (Assignment):** *stores* a value into a variable.\n- **`==` (Equality comparison):** *checks* whether two values are equal and returns `True` or `False`.\n~~~python\nx = 5        # puts 5 inside x\nprint(x == 5)  # True (asks: is x equal to 5?)\nprint(x == 3)  # False\n~~~\nUsing `=` inside an `if` condition (like `if x = 5:`) causes a syntax error in Python!",
    related: ["operators", "variables", "conditionals"]
  },
  {
    id: "for_vs_while",
    t: "`for` Loop vs `while` Loop",
    terms: [["for loop", "for"], ["while loop", "while"]],
    a: "Both repeat code, but you choose based on *when* the loop should stop:\n- **`for` loop:** use when you know the count ahead of time or are looping over items in a list/range.\n- **`while` loop:** use when you repeat *until* a condition changes (like waiting for valid user input).\n~~~python\n# Known count -> for loop\nfor i in range(3):\n    print(i)\n\n# Until condition changes -> while loop\npwd = \"\"\nwhile pwd != \"secret\":\n    pwd = input(\"Password: \")\n~~~",
    related: ["loops", "lists", "conditionals"]
  },
  {
    id: "print_vs_return",
    t: "`print()` vs `return`",
    terms: [["print"], ["return"]],
    a: "Beginners often mix these up — they do completely different things!\n- **`print()`** simply shows text on the screen for a human to read. The program cannot reuse that value.\n- **`return`** sends a value back out of a function so your program can store it or calculate with it.\n~~~python\ndef double(n):\n    return n * 2   # gives the number back\n\nanswer = double(5) + 1   # 11! (would fail if double only printed)\nprint(answer)\n~~~",
    related: ["functions", "io", "debugging"]
  },
  {
    id: "list_vs_dict",
    t: "List / Array vs Dictionary / Object",
    terms: [["list", "array", "lists", "arrays"], ["dictionary", "dict", "object", "dictionaries"]],
    a: "Choose based on how you want to look up data:\n- **List (`[...]`):** ordered items accessed by numeric **position** (`0, 1, 2...`). Best for sequences like high scores or tasks.\n- **Dictionary (`{key: value}`):** unordered/labeled items accessed by a **key name**. Best for structured records like a user profile.\n~~~python\nscores = [95, 88, 72]              # list: scores[0] -> 95\nplayer = {\"name\": \"Mia\", \"hp\": 100} # dict: player[\"hp\"] -> 100\n~~~",
    related: ["lists", "dictionaries", "data_types"]
  },
  {
    id: "int_vs_float",
    t: "`int` vs `float`",
    terms: [["int", "integer"], ["float", "decimal"]],
    a: "Both store numbers, just with or without decimals:\n- **`int` (Integer):** exact whole numbers (`-3`, `0`, `42`). Great for counting items, ages, or indexes.\n- **`float` (Floating-point):** numbers with a decimal point (`3.14`, `2.0`, `-0.5`). Great for prices, averages, and measurements.\n~~~python\ncount = 4       # int\nprice = 4.99    # float\nprint(5 / 2)    # 2.5 (division produces a float in Python 3)\n~~~",
    related: ["data_types", "type_casting", "operators"]
  },
  {
    id: "param_vs_arg",
    t: "Parameter vs Argument",
    terms: [["parameter", "parameters"], ["argument", "arguments"]],
    a: "They are two sides of passing data into a function:\n- **Parameter:** the variable name in the function *definition* (the placeholder).\n- **Argument:** the actual value you pass in when *calling* the function.\n~~~python\ndef greet(name):   # 'name' is the PARAMETER\n    print(\"Hi\", name)\n\ngreet(\"Omar\")      # \"Omar\" is the ARGUMENT\n~~~",
    related: ["functions", "variables", "scope"]
  },
  {
    id: "syntax_vs_logic",
    t: "Syntax Error vs Runtime Error vs Logic Error",
    terms: [["syntax error", "syntax"], ["logic error", "runtime error", "logical error"]],
    a: "The three classic bug categories differ in *when* they happen:\n1. **Syntax Error:** breaks language grammar (e.g., missing `:`). Caught *before* the code runs.\n2. **Runtime Error:** valid grammar, but crashes *while* running (e.g., dividing by zero).\n3. **Logic Error:** runs cleanly to the end, but outputs the *wrong answer* (e.g., using `-` instead of `+`).",
    related: ["debugging", "indentation", "operators"]
  },
  {
    id: "compiler_vs_interpreter",
    t: "Compiler vs Interpreter",
    terms: [["compiler", "compiled"], ["interpreter", "interpreted"]],
    a: "Both translate human code into instructions a computer runs:\n- **Compiler** (C, C++): translates the *entire file* into machine code upfront before running. Faster execution, errors reported all at once.\n- **Interpreter** (Python, JavaScript): reads and runs code *line by line*. Quick to test and stops on the first runtime error.",
    related: ["compiled_interpreted", "first_language", "tools"]
  },
  {
    id: "python_vs_js",
    t: "Python vs JavaScript for Beginners",
    terms: [["python"], ["javascript", "js"]],
    a: "Both are awesome first languages — pick based on what excites you:\n- **Python:** cleaner, English-like syntax (no `{}` or `;`). Best for core logic, school AI/data projects, and automation.\n- **JavaScript:** the language of web browsers. Best if you want to build interactive websites right away.\n~~~python\n# Python\nfor i in range(3): print(i)\n~~~\n~~~javascript\n// JavaScript\nfor (let i = 0; i < 3; i++) console.log(i);\n~~~",
    related: ["first_language", "hello_world", "how_to_learn"]
  },
  {
    id: "python_vs_java_cpp",
    t: "Python vs Java / C++ for Beginners",
    terms: [["python"], ["java", "cpp", "csharp"]],
    a: "All three teach the same core programming logic, just with different syntax styles:\n- **Python:** minimal, readable syntax — fastest for beginners to write and test ideas.\n- **Java / C# / C++:** require explicit data types (`int`, `String`) and curly braces `{ }`, which makes you more aware of types and structure early on.\n\nIf you're brand new, **Python** is usually the smoothest start; if your school course uses **Java** or **C++**, stick with that!",
    related: ["first_language", "compiled_interpreted", "data_types"]
  },
  {
    id: "class_vs_object",
    t: "Class vs Object in OOP",
    terms: [["class"], ["object", "instance"]],
    a: "In Object-Oriented Programming:\n- A **Class** is the *blueprint / template* describing properties and actions.\n- An **Object** is a *real instance* created from that blueprint with actual values.\n~~~python\nclass Student:            # Blueprint (Class)\n    def __init__(self, n):\n        self.name = n\n\ns1 = Student(\"Lina\")      # Real instance (Object)\n~~~",
    related: ["oop", "functions", "dictionaries"]
  }
];

// Out-of-scope advanced / specialized tech topics -> honest refusal + beginner pivot!
const ADVANCED_TOPICS = [
  { terms: ["react", "reactjs", "angular", "vue", "vuejs", "svelte", "nextjs", "next.js", "redux", "tailwind", "bootstrap", "jquery"], label: "frontend frameworks/libraries", pivot: ["first_language", "functions", "variables"] },
  { terms: ["django", "flask", "fastapi", "express", "spring boot", "laravel", "ruby on rails", "asp.net"], label: "backend web frameworks", pivot: ["functions", "dictionaries", "first_language"] },
  { terms: ["docker", "kubernetes", "k8s", "aws", "azure", "gcp", "terraform", "jenkins", "ci/cd", "nginx", "devops", "serverless", "microservices"], label: "DevOps & cloud infrastructure", pivot: ["tools", "compiled_interpreted", "programming"] },
  { terms: ["sql", "mysql", "postgresql", "postgres", "mongodb", "redis", "sqlite", "database", "graphql", "rest api", "restful", "websocket", "oauth", "jwt", "cors"], label: "databases & web APIs", pivot: ["dictionaries", "lists", "io"] },
  { terms: ["pytorch", "tensorflow", "keras", "scikit", "pandas", "numpy", "machine learning", "deep learning", "neural network", "transformer", "llm", "generative ai", "reinforcement learning"], label: "AI / Machine Learning libraries & theory", pivot: ["programming", "algorithms", "first_language"] },
  { terms: ["pointer", "pointers", "malloc", "calloc", "memory leak", "garbage collection", "multithreading", "concurrency", "mutex", "semaphore", "deadlock", "assembly", "kernel"], label: "low-level memory & systems programming", pivot: ["variables", "compiled_interpreted", "scope"] },
  { terms: ["async", "await", "promise", "promises", "event loop", "closure", "closures", "decorator", "decorators", "metaclass", "generator", "yield", "lambda", "list comprehension", "regex", "regular expression", "generics", "lifetimes", "monad"], label: "intermediate/advanced language features", pivot: ["functions", "loops", "scope"] },
  { terms: ["binary tree", "binary search tree", "bst", "avl", "red black", "linked list", "dijkstra", "dynamic programming", "big o", "time complexity", "space complexity", "bfs", "dfs", "trie", "heap", "quicksort", "mergesort", "merge sort"], label: "intermediate/advanced data structures & algorithms", pivot: ["algorithms", "lists", "recursion"] },
  { terms: ["blockchain", "solidity", "smart contract", "web3", "cryptography", "penetration testing", "sql injection", "xss", "cybersecurity"], label: "blockchain & cybersecurity", pivot: ["programming", "booleans", "debugging"] },
  { terms: ["html", "css", "flexbox", "grid layout", "dom manipulation"], label: "HTML/CSS web markup & styling", pivot: ["first_language", "strings", "tools"] }
];

// Clear non-coding context cues so homonyms ("slice of pizza", "guitar string", "grocery list") never misfire!
const NON_CODING_CUES = [
  "pizza", "cake", "bread", "recipe", "cook", "bake", "kitchen", "restaurant", "coffee", "tea", "eat", "food", "dinner", "lunch", "breakfast", "apple pie",
  "guitar", "piano", "violin", "music", "song", "lyrics", "album", "movie", "film", "netflix", "actor",
  "car", "tire", "engine", "bike", "bicycle", "bus", "flight", "hotel", "travel", "vacation",
  "weather", "rain", "sunny", "forecast", "temperature outside", "climate",
  "football", "soccer", "cricket", "basketball", "tennis", "world cup", "olympics",
  "grocery", "groceries", "shopping", "supermarket", "clothes", "shoes", "shirt", "jacket",
  "biology", "chemistry", "physics", "anatomy", "medical", "doctor", "symptom", "medicine", "hospital",
  "history", "geography", "capital of", "president", "election", "politics", "economy", "stock market", "investment", "tax return", "return policy",
  "horoscope", "astrology", "zodiac", "dream meaning",
  "snake", "venom", "reptile", "cat", "puppy", "animal", "zoo", "garden", "plant", "tree",
  "poem", "essay", "novel", "grammar", "english literature", "translate", "meaning of life",
  "photoshop", "illustrator", "premiere", "excel formula", "powerpoint", "word document", "whatsapp", "instagram", "tiktok"
];

// Common beginner typos -> canonical token
const TYPO_MAP = {
  "varible": "variable", "variabel": "variable", "varibale": "variable", "variabl": "variable", "varibles": "variables",
  "funtion": "function", "functon": "function", "funciton": "function", "fuction": "function", "funtions": "functions",
  "statment": "statement", "statemnt": "statement", "conditon": "condition", "conditonal": "conditional", "conditonals": "conditionals",
  "looop": "loop", "looops": "loops", "recusion": "recursion", "recurssion": "recursion", "recursiv": "recursive",
  "algoritm": "algorithm", "algorythm": "algorithm", "algorthm": "algorithm", "psuedocode": "pseudocode", "pseudocde": "pseudocode",
  "syntx": "syntax", "syntex": "syntax", "debuging": "debugging", "debbuging": "debugging",
  "pyton": "python", "pythn": "python", "pyhton": "python", "javscript": "javascript", "javascritp": "javascript", "javascrip": "javascript",
  "interger": "integer", "integar": "integer", "bolean": "boolean", "boolen": "boolean", "booleen": "boolean",
  "strng": "string", "strin": "string", "arry": "array", "arrey": "array", "dictionry": "dictionary", "dictionay": "dictionary",
  "paramter": "parameter", "parametrs": "parameters", "argumnt": "argument", "argumnts": "arguments",
  "inheritence": "inheritance", "polymorfism": "polymorphism", "encapsulaton": "encapsulation",
  "compilor": "compiler", "interperter": "interpreter", "interpretor": "interpreter",
  "programing": "programming", "progamming": "programming", "codding": "coding",
  "begginer": "beginner", "beginer": "beginner", "identation": "indentation", "indentaton": "indentation",
  "operater": "operator", "operaters": "operators", "modulues": "modulus", "concatinate": "concatenate"
};

const CHIPS = [
  "What is programming?",
  "What is a variable?",
  "= vs == difference",
  "For loop vs while loop",
  "How do I debug?",
  "Which coding language first?"
];

const TOPIC_META = {
  programming: {
    short: "programming",
    questions: ["What is programming?", "How does programming work?", "What is a computer program?"]
  },
  hello_world: {
    short: "Hello World",
    questions: ["How to write Hello World?", "What is my first program?", "Print Hello World in Python"]
  },
  variables: {
    short: "variables",
    questions: ["What is a variable?", "Variable naming rules", "How do variables work?"]
  },
  data_types: {
    short: "data types",
    questions: ["What are data types?", "What is an integer vs float?", "What is a boolean?"]
  },
  type_casting: {
    short: "type casting",
    questions: ["What is type casting?", "Convert string to int", "How do int() and str() work?"]
  },
  operators: {
    short: "operators",
    questions: ["= vs == difference", "What are operators?", "What does % modulo do?"]
  },
  booleans: {
    short: "boolean logic",
    questions: ["How does boolean logic work?", "Explain and, or, not", "What are truthy and falsy values?"]
  },
  conditionals: {
    short: "conditionals",
    questions: ["How do if/else conditionals work?", "Explain elif in Python", "Decision making in code"]
  },
  loops: {
    short: "loops",
    questions: ["What is a loop?", "For loop vs while loop", "What is an infinite loop?", "How do break and continue work?"]
  },
  patterns: {
    short: "star patterns",
    questions: ["How to print a star pyramid?", "How do nested loops work?", "Triangle of stars pattern"]
  },
  functions: {
    short: "functions",
    questions: ["What is a function?", "print() vs return", "Parameter vs argument"]
  },
  scope: {
    short: "variable scope",
    questions: ["What is variable scope?", "Local vs global variable", "Variable scope inside a function"]
  },
  lists: {
    short: "lists and arrays",
    questions: ["What is a list or array?", "Why are arrays zero indexed?", "How to append to a list?"]
  },
  strings: {
    short: "strings",
    questions: ["What is a string?", "How does string slicing work?", "What are f-strings?"]
  },
  dictionaries: {
    short: "dictionaries",
    questions: ["What is a dictionary?", "List vs dictionary", "How do key-value pairs work?"]
  },
  io: {
    short: "input and output",
    questions: ["How does input() and print() work?", "How to read user input?", "What does console.log do?"]
  },
  comments: {
    short: "code comments",
    questions: ["What is a comment in code?", "How to write multiline comments?", "Why use comments in code?"]
  },
  indentation: {
    short: "syntax and indentation",
    questions: ["Why does indentation matter?", "What is syntax in programming?", "Indentation vs curly braces"]
  },
  debugging: {
    short: "debugging",
    questions: ["How do I debug code?", "Syntax error vs logic error", "Why is my code not working?"]
  },
  algorithms: {
    short: "algorithms and pseudocode",
    questions: ["What is an algorithm?", "What is pseudocode?", "What is a flowchart?"]
  },
  oop: {
    short: "OOP classes and objects",
    questions: ["What is OOP?", "Class vs object in OOP", "What is __init__ constructor?"]
  },
  recursion: {
    short: "recursion",
    questions: ["What is recursion?", "What is a base case in recursion?", "Recursion vs loop"]
  },
  compiled_interpreted: {
    short: "compiled vs interpreted",
    questions: ["Compiler vs interpreter", "How does code execute?", "What is a compiler?"]
  },
  first_language: {
    short: "your first language",
    questions: ["Which coding language first?", "Python vs JavaScript", "Python vs Java / C++"]
  },
  tools: {
    short: "code editors and IDEs",
    questions: ["What is an IDE?", "Where do I write code?", "VS Code vs Thonny for beginners"]
  },
  how_to_learn: {
    short: "learning coding",
    questions: ["How to learn programming?", "Beginner project ideas", "How to practice coding?"]
  }
};

const STARTER_POOL = [
  "What is programming?",
  "How to write Hello World?",
  "What is a variable?",
  "What are data types?",
  "Convert string to int",
  "= vs == difference",
  "Explain and, or, not",
  "How do if/else conditionals work?",
  "For loop vs while loop",
  "How to print a star pyramid?",
  "What is a function?",
  "print() vs return",
  "Local vs global variable",
  "What is a list or array?",
  "How does string slicing work?",
  "List vs dictionary",
  "How does input() and print() work?",
  "Why use comments in code?",
  "Why does indentation matter?",
  "How do I debug code?",
  "Syntax error vs logic error",
  "What is pseudocode?",
  "Class vs object in OOP",
  "What is a base case in recursion?",
  "Compiler vs interpreter",
  "Which coding language first?",
  "Python vs JavaScript",
  "What is an IDE?",
  "Beginner project ideas"
];

const SMALL = {
  hi: {
    k: ["hi", "hello", "hey", "hii", "helo", "good morning", "good afternoon", "good evening", "salam", "assalam", "assalamu alaikum", "yo", "hola", "greetings", "how are you", "how r u", "whats up"],
    a: "Hello! I'm **CodeStarter**, your AI assistant for **beginner programming concepts**.\n\nAsk me anything about variables, data types, conditionals, loops, functions, lists, debugging, or OOP — or tap a topic below to get started!"
  },
  thanks: {
    k: ["thank", "thanks", "thank you", "thx", "ty", "appreciate it", "helpful", "great explanation", "got it", "makes sense"],
    a: "You're very welcome! Keep experimenting with small snippets — ask another question whenever you're ready."
  },
  bye: {
    k: ["bye", "goodbye", "see you", "see ya", "cya", "take care", "exit", "quit"],
    a: "Goodbye, and happy coding! Remember: every programmer started with `Hello, World!`."
  },
  help: {
    k: ["help", "what can you do", "topics", "menu", "who are you", "what are you", "your name", "capabilities", "what do you know", "list topics", "who made you", "about you"],
    a: "I'm **CodeStarter**, a specialized AI assistant built strictly for **beginner programming concepts**.\n\nI can explain concepts clearly, compare confusing pairs (like `=` vs `==`), diagnose simple beginner code snippets, give analogies (*\"explain simpler\"*), show extra examples, and quiz you!\n\n**Topics I cover:**\n" + KB.map(x => "• **" + x.t + "**").join("\n") + "\n\n*Note: If you ask about non-coding topics or advanced frameworks, I'll let you know honestly instead of guessing.*"
  }
};

const OFF = "I'm **CodeStarter**, and I only answer **beginner-friendly programming questions** — I don't want to guess or give you wrong information.\n\nTry asking about **variables, data types, `=` vs `==`, `if/else`, loops, functions, lists, debugging, or OOP**, or type **help** to see everything I cover!";

const CODESTARTER_DATA = { KB, COMPARISONS, ADVANCED_TOPICS, NON_CODING_CUES, TYPO_MAP, CHIPS, TOPIC_META, STARTER_POOL, SMALL, OFF };
if (typeof window !== "undefined") {
  window.CODESTARTER_DATA = CODESTARTER_DATA;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = CODESTARTER_DATA;
}
