/* ================= MTE 121 ================= */
(function () {
var T = [
  { id: 'c1', name: 'C++ fundamentals', sec: 'Types and operators' },
  { id: 'c2', name: 'Decisions', sec: 'if, else, logic' },
  { id: 'c3', name: 'Loops and file reading', sec: 'for, while, do' },
  { id: 'c4', name: 'Functions', sec: 'Value and reference' },
  { id: 'c5', name: 'VEX robot programming', sec: 'Motors and sensors' },
  { id: 'c6', name: 'Arrays', sec: 'Indexes, loops, functions' },
  { id: 'c7', name: '2D arrays and structs', sec: 'Rows, columns, members' },
  { id: 'c8', name: 'Classes', sec: 'Private data, getters, setters' },
  { id: 'c9', name: 'Class files and operators', sec: 'Headers, ::, operator overloading' },
  { id: 'c10', name: 'Pointers and dynamic memory', sec: 'new, delete, ->, *p' },
  { id: 'tw', name: 'Pre-exam warm-up', sec: 'In your head', extra: 'Quick, easy questions on the basics to settle your nerves before the exam. Not counted in mastery or mock exams, and worth no XP.' }
];
var W = 'The code runs inside main(). Type the exact output.';
var P = 'Assume ' + K`#include <iostream>` + ' and ' + K`using namespace std;` + ' Type the exact output.';
var Q = [
/* ---------- C++ fundamentals ---------- */
mc('c1-1', 'c1', 'What does this print?' + C`
int a = 7, b = 2;
double c = a / b;
cout << c;`,
  [K`3.5`, K`3`, K`4`, K`3.0`, 'It does not compile'], 1,
  'Both operands are int, so a / b is integer division: 7 / 2 = 3. Only then is 3 stored in the double, and cout prints a whole-number double without a decimal point, so you see 3.', { test: { expect: true } }),
txt('c1-2', 'c1', W + C`
int a = 17, b = 5;
cout << a / b << " " << a % b << " " << (double)a / b;`,
  '3 2 3.4',
  'The cast applies to a before the division happens.',
  '17 / 5 is integer division, 3. 17 % 5 is the remainder, 2. (double)a / b turns a into 17.0 first, so the division is real: 3.4.'),
mc('c1-3', 'c1', 'After ' + K`int x = 3.99;` + ' runs, what is stored in x?',
  [K`4`, K`3`, K`3.99`, 'A compile error'], 1,
  'Converting a double to int truncates toward zero. Nothing is rounded, so 3.99 becomes 3. (Vevox had the same idea: int a = 3.5 stores 3.)'),
txt('c1-4', 'c1', W + C`
int i = 5;
int j = i++ + 2;
int k = ++i * 2;
cout << i << " " << j << " " << k;`,
  '7 7 14',
  'i++ uses the old value, then adds 1. ++i adds 1 first, then uses the new value.',
  'j = 5 + 2 = 7, and then i becomes 6. ++i makes i 7 before the multiply, so k = 7 · 2 = 14. Final: i = 7, j = 7, k = 14.'),
mc('c1-5', 'c1', 'What does ' + K`cout << 2 + 3 * 4 % 5 - 1;` + ' print?',
  [K`3`, K`-1`, K`4`, K`13`], 0,
  '*, / and % share the same precedence and run left to right before + and −. 3 * 4 = 12, then 12 % 5 = 2. So 2 + 2 − 1 = 3. The answer −1 comes from wrongly doing (2 + 3) first.', { test: { expect: true } }),
txt('c1-6', 'c1', W + C`
int total = 10;
total += 4;
total *= 2;
total -= total / 4;
total %= 9;
cout << total;`,
  '3',
  'Track total after each line. total / 4 is integer division.',
  '10 + 4 = 14. 14 · 2 = 28. 28 / 4 = 7, so total becomes 28 − 7 = 21. 21 % 9 = 3.'),
mc('c1-7', 'c1', 'A program computes ' + K`double avg = (90 + 85 + 82) / 3;` + ' and gets 85 instead of 85.667. Which change fixes it?',
  [K`double avg = (double)((90 + 85 + 82) / 3);`, K`double avg = (90 + 85 + 82) / 3.0;`, K`int avg = (90 + 85 + 82) / 3;`, K`double avg = (90 + 85 + 82) / (int)3.0;`], 1,
  'Make one operand a double before dividing. Dividing by 3.0 forces real division: 257 / 3.0 = 85.667. Casting after the division is too late, because 257 / 3 has already been truncated to 85.'),
txt('c1-8', 'c1', W + C`
string w = "robot";
cout << w.length() << w[0] << w[w.length() - 1];`,
  '5rt',
  'Indexes start at 0, so the last character is at length() − 1.',
  'w.length() is 5. w[0] is r. w[4] is t. Nothing separates them, so the output is 5rt.'),
mc('c1-9', 'c1', 'With ' + K`#include <cmath>` + ', what does this print?' + C`
cout << pow(2, 3) + sqrt(16.0) + fabs(-1.5);`,
  [K`13.5`, K`10.5`, K`11.5`, K`14`], 0,
  'pow(2, 3) = 8, sqrt(16.0) = 4 and fabs(−1.5) = 1.5. The sum is 13.5.', { test: { expect: true, inc: 'cmath' } }),
mc('c1-10', 'c1', 'What happens with this code?' + C`
const int GROUP = 4;
GROUP = GROUP + 1;
cout << GROUP;`,
  ['It prints 5', 'It prints 4', 'It does not compile', 'It crashes when it runs'], 2,
  'A const variable cannot be assigned after it is initialized, so the compiler rejects the second line. Use const for values like WHEEL_RADIUS that must never change.', { test: { err: true } }),
txt('c1-11', 'c1', W + C`
int m = 125;
int hours = m / 60;
int mins = m % 60;
cout << hours << ":" << mins / 10 << mins % 10;`,
  '2:05',
  '% 60 gives the leftover minutes. Then split the minutes into tens and ones.',
  '125 / 60 = 2 and 125 % 60 = 5. Then 5 / 10 = 0 and 5 % 10 = 5, so the minutes print as 05. Output: 2:05.'),

/* ---------- Decisions ---------- */
txt('c2-1', 'c2', W + C`
int a = 5, y = 10;
if (a = 0)
{
    y = 6;
}
cout << a << " " << y;`,
  '0 10',
  'Look closely: = assigns, == compares.',
  'a = 0 stores 0 in a, and the condition takes the value 0, which is false. So y stays 10, but a has been changed to 0. This is the Vevox trap: with if (a = 4) the condition would be true.'),
mc('c2-2', 'c2', 'What does this print?' + C`
int a = 4, b = 7, c = 2;
bool r = !(a > b) && (c < a || b < c);
cout << r;`,
  [K`1`, K`0`, K`true`, 'It does not compile'], 0,
  'a > b is false, so !(a > b) is true. c < a is true, so the || is true. true && true is true, and cout prints a bool as 1 (not the word true).', { test: { expect: true } }),
txt('c2-3', 'c2', W + C`
int x = 5;
if (x > 10)
    if (x > 20)
        cout << "A";
    else
        cout << "B";
cout << "C";`,
  'C',
  'An else always attaches to the nearest unmatched if, no matter how it is indented.',
  'The else belongs to if (x > 20), not to if (x > 10). Since x > 10 is false, the whole inner if/else is skipped. Only C prints. Use braces to avoid this.'),
txt('c2-4', 'c2', W + C`
int score = 85;
if (score >= 50)
    cout << "pass ";
else if (score >= 80)
    cout << "honours ";
if (score >= 80)
    cout << "A";
else
    cout << "B";`,
  'pass A',
  'In an else-if chain only the first true branch runs. The second if is a separate statement.',
  '85 >= 50 is true, so pass prints and the else-if is skipped, even though it is also true. That is why the bigger threshold should be checked first. The second if/else is independent: 85 >= 80, so A prints.'),
mc('c2-5', 'c2', 'Which condition is true exactly when x is between 1 and 10, inclusive?',
  [K`1 <= x <= 10`, K`x >= 1 && x <= 10`, K`x >= 1 || x <= 10`, K`!(x < 1 && x > 10)`], 1,
  '1 <= x <= 10 compiles but means (1 <= x) <= 10, and a bool (0 or 1) is always <= 10. The || version is true for every x. x < 1 && x > 10 can never be true, so its negation is always true.'),
txt('c2-6', 'c2', W + C`
int a = 0, b = 5;
if (a != 0 && b / a > 1)
    cout << "big";
else
    cout << "safe";
cout << " " << b;`,
  'safe 5',
  '&& stops as soon as the left side is false.',
  'a != 0 is false, so && short-circuits and b / a is never evaluated. No division by zero happens. The else branch prints safe, then " 5".'),
txt('c2-7', 'c2', W + C`
int k = 2;
bool t = (k > 5) && (++k > 2);
bool u = (k > 1) || (++k > 2);
cout << k << t << u;`,
  '201',
  'Short-circuiting means the right side might never run. Does k ever change?',
  'k > 5 is false, so && skips ++k and t is false (0). k > 1 is true, so || skips ++k and u is true (1). k is still 2. Output: 201.'),
order('c2-8', 'c2', 'The inventory charge is $20 per item for the first 5 items, $10 per item for items 6 to 10, and $5 per item after that. Build the code that sets charge from items. Some tiles are decoys.',
  ['double charge = 0;',
   'if (items <= 5)',
   '    charge = 20 * items;',
   'else if (items <= 10)',
   '    charge = 100 + 10 * (items - 5);',
   'else',
   '    charge = 150 + 5 * (items - 10);'],
  ['    charge = 20 * items + 10 * (items - 5);', 'else if (items >= 10)'],
  'The first 5 items always cost 5 · $20 = $100, and items 6 to 10 add 5 · $10 = $50 more. So past 10 items the base is $150. Check the smallest range first so each else-if only sees larger values.',
  { code: true, label: 'Your code, top to bottom', test: { pre: 'int items = 7;' } }),
num('c2-9', 'c2', 'SmoothMove charges $20 plus $0.25 per km for travel. Inventory is $20 per item for the first 5 items, then $10 per item up to 10. Saturday moves add 10% to the sum. What does a Saturday move of 40 km with 7 items cost, in dollars?', '165',
  'Travel first, then inventory, then the Saturday increase on the total.',
  'Travel: 20 + 0.25 · 40 = 30. Inventory: 5 · 20 + 2 · 10 = 120. Sum 150, plus 10% gives 150 · 1.1 = 165.', null, null, { tol: 0.001 }),
mc('c2-10', 'c2', 'Every 3rd customer who spends more than $100 gets 5% off. Costs arrive in order in a loop. Which body is correct?',
  [K`if (cost > 100) { big++; if (big % 3 == 0) cost *= 0.95; }`,
   K`if (cost > 100 && c % 3 == 0) cost *= 0.95;`,
   K`big++; if (cost > 100 && big % 3 == 0) cost *= 0.95;`,
   K`if (cost > 100) big++; if (big % 3 == 0) cost *= 0.95;`], 0,
  'Only customers over $100 should be counted, and only they can win. Testing c % 3 uses the customer number, not the count of big spenders. Putting big++ first counts everyone. Closing the first if before the % test lets a cheap customer win whenever big happens to sit on a multiple of 3. With costs $50, $120, $160, $110, $200, $170, $180, the correct body picks customers 4 and 7, like the exam example.'),
mc('c2-11', 'c2', 'What does this print?' + C`
int n = 7;
if (n % 2 == 0)
    cout << "even";
    cout << "!";`,
  [K`odd`, K`!`, 'Nothing', K`even!`], 1,
  'Without braces the if controls only the next statement. The indented cout << "!" always runs. 7 % 2 is 1, so even is skipped and only ! prints.', { test: { expect: true } }),

/* ---------- Loops and file reading ---------- */
txt('c3-1', 'c3', W + C`
int i = 1;
for ( ; i <= 3; i++)
{
    cout << i;
}
cout << i;`,
  '1234',
  'i was declared before the loop, so it still exists after the loop ends.',
  'The loop prints 1, 2 and 3. It stops when i becomes 4, and the last cout prints that 4.'),
mc('c3-2', 'c3', 'What happens?' + C`
for (int i = 0; i <= 2; i++)
{
    cout << i;
}
cout << i;`,
  ['It prints 0123 and ends', 'It prints 012 and ends', 'It prints 0122 and ends', 'It does not compile'], 3,
  'A variable declared in the for header only exists inside the loop. The last cout uses i out of scope, so the compiler rejects it.', { test: { err: true } }),
mc('c3-3', 'c3', 'What does this loop print?' + C`
for (int i = 1; i = 0; i++)
{
    cout << i;
}`,
  ['Nothing', '1 forever', 'Just 1', 'It does not compile'], 0,
  'The condition i = 0 assigns 0 and evaluates to 0, which is false. The body never runs. It compiles (with a warning at most).', { test: { out: '' } }),
mc('c3-4', 'c3', 'What does this print?' + C`
int i = 4;
while (i = 5)
{
    cout << i << endl;
    i++;
}`,
  ['4, then the loop stops', '4 and 5, then the loop stops', '5 on every line, forever', 'Nothing: the loop never runs'], 2,
  'i = 5 assigns 5 every time the condition is checked, and 5 is true. So i++ is undone each pass and the loop prints 5 forever.'),
txt('c3-5', 'c3', W + C`
int i = 3;
while (int x = --i)
{
    cout << x << " ";
}`,
  '2 1',
  '--i changes i first and then gives the new value. The loop stops when x is 0.',
  'First pass: i becomes 2, x = 2. Then i = 1, x = 1. Then i = 0, x = 0, which is false. Output: 2 1. With i-- instead you would get 3 2 1.'),
txt('c3-6', 'c3', W + C`
for (int r = 1; r <= 3; r++)
{
    for (int c = 1; c <= r; c++)
        cout << c;
    cout << " ";
}`,
  '1 12 123',
  'The inner loop runs r times on row r.',
  'Row 1 prints 1, row 2 prints 12, row 3 prints 123, with a space after each.'),
txt('c3-7', 'c3', W + C`
int n = 10;
do
{
    cout << n << " ";
    n -= 4;
} while (n > 5);
cout << n;`,
  '10 6 2',
  'A do-while checks its condition after the body.',
  'Prints 10, n = 6. 6 > 5, so it prints 6, n = 2. 2 > 5 is false, the loop ends, and the last cout prints 2.'),
num('c3-8', 'c3', 'What value of s does this compute?' + C`
int s = 0;
for (int k = 1; k <= 10; k += 3)
    s += k * k;`, '166',
  'List the values k takes before it passes 10.',
  'k = 1, 4, 7, 10. s = 1 + 16 + 49 + 100 = 166.', null, null, { test: { print: 's' } }),
num('c3-9', 'c3', 'How many times does ' + K`for (int i = 10; i > 0; i -= 3)` + ' run its body?', '4',
  'Write out each value of i.',
  'i = 10, 7, 4, 1 all pass the test. Then i = −2 fails. That is 4 passes.'),
txt('c3-10', 'c3', 'numbers.txt contains ' + K`1 2 3 4 5` + '. ' + P + C`
int main()
{
    ifstream fin;
    fin.open("numbers.txt");
    int num = 0;
    while (fin)
    {
        fin >> num;
        cout << num;
    }
    fin.close();
    return 0;
}`,
  '123455',
  'The stream only fails after a read fails. What does num hold when that read fails?',
  'After 5 is read the stream is still good, so the loop runs once more. That read hits the end of the file and fails, num keeps 5, and 5 prints a second time. Write while (fin >> num) to avoid this.', { test: { file: '1 2 3 4 5', inc: 'fstream' } }),
mc('c3-11', 'c3', 'A file holds an unknown number of integers. Which loop prints each one exactly once?',
  [K`while (fin) { fin >> num; cout << num; }`, K`while (fin >> num) { cout << num; }`, K`while (!fin.fail()) { cout << num; fin >> num; }`, K`for (int i = 0; i < 5; i++) { fin >> num; cout << num; }`], 1,
  'fin >> num reads and then tests the stream in one step, so the body only runs after a successful read. while (fin) checks before reading, so it prints the last value twice. The fail() version prints the starting value of num before reading anything. The for loop assumes the count is known.'),
order('c3-12', 'c3', 'data.txt holds an unknown number of readings, each greater than 0. Build a program part that prints their average and maximum. Some tiles are decoys.',
  ['ifstream fin("data.txt");',
   'double val = 0, sum = 0, maxVal = 0;\nint count = 0;',
   'while (fin >> val)',
   '{',
   '    sum += val;\n    count++;',
   '    if (val > maxVal)\n        maxVal = val;',
   '}',
   'cout << sum / count << " " << maxVal << endl;',
   'fin.close();'],
  ['while (!fin.eof())', '    maxVal = val;'],
  'Read inside the condition. Inside the loop, add to the running sum and count, and update the max. Print only after the loop ends.',
  { code: true, label: 'Your program, top to bottom', alt: [[0, 1, 2, 3, 5, 4, 6, 7, 8]] }),
txt('c3-13', 'c3', W + C`
int count = 0;
for (int a = 1; a <= 4; a++)
    for (int b = a; b <= 4; b++)
        count++;
cout << count;`,
  '10',
  'Count the inner passes for each a.',
  'For a = 1, b runs 4 times. Then 3, 2 and 1 times. 4 + 3 + 2 + 1 = 10.'),
txt('c3-14', 'c3', W + C`
int x = 1;
while (x < 50)
    x *= 3;
cout << x;`,
  '81',
  'The loop keeps multiplying until the condition fails.',
  'x goes 1, 3, 9, 27, 81. When x is 81 the test x < 50 fails, so 81 prints.'),

/* ---------- Functions ---------- */
txt('c4-1', 'c4', P + C`
int bump(int number)
{
    int num = 5;
    number += 1;
    num = num * 2;
    return number;
}
int main()
{
    int num = 7;
    cout << bump(num) << " " << num;
    return 0;
}`,
  '8 7',
  'bump gets a copy, and its num is a different variable from main\'s num.',
  'number is a copy of 7, so bump returns 8. The local num inside bump never affects main. main\'s num is still 7.'),
txt('c4-2', 'c4', P + C`
void updateFunction(int &a, int b)
{
    a = a + 1;
    b = b + 1;
}
int main()
{
    int x = 3, y = 9;
    updateFunction(x, y);
    cout << x << y;
    return 0;
}`,
  '49',
  'Which parameter is a reference?',
  'a is a reference to x, so x becomes 4. b is a copy of y, so y stays 9. They print with no space: 49.'),
txt('c4-3', 'c4', P + C`
int addNumbers(int &x, int &y)
{
    int sumNum = x + y;
    x = x + 1;
    y = y + 1;
    return sumNum;
    sumNum = x + y;
    return sumNum;
}
int main()
{
    int x = 3, y = 10;
    int sum = addNumbers(x, y);
    cout << sum << " " << x << " " << y;
    return 0;
}`,
  '13 4 11',
  'A function stops at the first return it reaches.',
  'sumNum = 13 is computed before the increments. x and y are references, so main\'s x and y become 4 and 11. The first return sends back 13 and the last two lines never run.'),
mc('c4-4', 'c4', 'What happens?' + C`
void swapNumbers(int &a, int &b)
{
    int temp = a;
    a = b;
    b = temp;
}
int main()
{
    int a = 3, b = 4;
    swapNumbers(3, 4);
    cout << a << b;
}`,
  ['It prints 34', 'It prints 43', 'It does not compile', 'It crashes when it runs'], 2,
  'A reference parameter must refer to a variable. The literals 3 and 4 are not variables, so they cannot bind to int &. The compiler rejects the call.', { test: { err: true } }),
mc('c4-5', 'c4', 'What does this print?' + C`
void swapNumbers(int &a, int &b)
{
    int temp = a; a = b; b = temp;
}
void swapNumbers(float &a, float &b)
{
    float temp = a; a = b; b = temp;
}
int main()
{
    int a = 3.5, b = 4.1;
    swapNumbers(a, b);
    cout << a << "," << b;
}`,
  [K`4,3`, K`4.1,3.5`, K`3,4`, 'It does not compile, the call is ambiguous'], 0,
  'a and b are ints, so they hold 3 and 4 (truncated). The int & version of the overloaded function is an exact match, so it is chosen and swaps them: 4,3.', { test: { expect: true } }),
txt('c4-6', 'c4', P + C`
int incrementNum(int &x)
{
    x = x + 1;
    return x;
}
int incrementNum2(int x)
{
    x = x + 2;
    return x;
}
int main()
{
    int x = 10;
    int number = incrementNum(x);
    cout << incrementNum2(incrementNum(x)) << endl;
    cout << x << " " << number;
    return 0;
}`,
  '14 12 11',
  'Which calls change main\'s x? A line break counts as a space in your answer.',
  'The first call makes x = 11 and number = 11. In the second line, incrementNum(x) makes x = 12 and returns 12. incrementNum2 adds 2 to its copy and returns 14. Then x is 12 and number is still 11.'),
txt('c4-7', 'c4', P + C`
int addSubtract(int a, int &b)
{
    a += 3;
    b -= 1;
    return a * 2;
}
int main()
{
    int w = 0, x = 4, y = 1;
    w = addSubtract(addSubtract(y, x), x) + y;
    cout << w << " and " << x << " and " << y << endl;
    return 0;
}`,
  '23 and 2 and 1',
  'The inner call finishes first. Its return value becomes a for the outer call. Only b is a reference.',
  'Inner: a = 1 + 3 = 4, x becomes 3, returns 8. Outer: a = 8 + 3 = 11, x becomes 2, returns 22. w = 22 + y = 23. y was only ever copied, so it is still 1.'),
mc('c4-8', 'c4', 'You need a function that takes "arriving" or "departing" and a mass in kg, and returns the change in force. Which header is correct?',
  [K`void forceChange(string dir, double mass)`, K`double forceChange(string dir, double mass)`, K`double forceChange(dir, mass)`, K`double forceChange(string dir; double mass)`], 1,
  'It returns a number, so the return type cannot be void. Every parameter needs a type, and parameters are separated by commas.'),
order('c4-9', 'c4', 'Build forceChange: return mass · 10 for an arriving ship and −mass · 10 for a departing one (a = 10 m/s²). Some tiles are decoys.',
  ['double forceChange(string dir, double mass)',
   '{',
   '    const double ACCEL = 10;',
   '    if (dir == "arriving")',
   '        return mass * ACCEL;',
   '    return -mass * ACCEL;',
   '}'],
  ['    else (dir == "departing")', '    cout << mass * ACCEL;'],
  'ΔF = (Δm)a, with Δm positive for arriving. Once the arriving branch returns, anything after the if only runs for departing ships. A function should return its result, not print it.',
  { code: true, label: 'Your function, top to bottom' }),
mc('c4-10', 'c4', 'main calls numInc(num), but numInc is defined below main. Without anything else, the compiler says numInc was not declared. What is the usual fix?',
  ['Put int numInc(int number); above main', 'Add #include "numInc" at the top', 'Call it as main.numInc(num) instead', 'Change numInc to return void instead of int'], 0,
  'A function prototype tells the compiler the function\'s name, return type and parameter types before main uses it. The full definition can then stay below main.'),
txt('c4-11', 'c4', P + C`
void order(int &lo, int &hi)
{
    if (lo > hi)
    {
        int t = lo;
        lo = hi;
        hi = t;
    }
}
int main()
{
    int a = 9, b = 4, c = 6;
    order(a, b);
    order(b, c);
    order(a, b);
    cout << a << b << c;
    return 0;
}`,
  '469',
  'Trace a, b and c after each call.',
  'order(a, b): 9 > 4, swap, so a = 4, b = 9. order(b, c): 9 > 6, swap, so b = 6, c = 9. order(a, b): 4 > 6 is false, no change. Output: 469.'),
txt('c4-12', 'c4', P + C`
int twice(int n)
{
    return n * 2;
}
int main()
{
    int v = 1;
    for (int i = 0; i < 3; i++)
        v = twice(v) + i;
    cout << v;
    return 0;
}`,
  '12',
  'Update v once per pass: v = 2v + i.',
  'i = 0: v = 2 + 0 = 2. i = 1: v = 4 + 1 = 5. i = 2: v = 10 + 2 = 12.'),

/* ---------- more practice: if-else, decisions, loops and files, nested loops ---------- */
mc('c1-12', 'c1', 'What does this print?' + C`
int x = 7 / 2 * 2.0;
cout << x;`,
  [K`7`, K`6`, K`7.0`, K`6.0`], 1,
  '7 / 2 is integer division, 3. Then 3 * 2.0 = 6.0, and storing 6.0 in an int gives 6. The order matters: 7 * 2.0 / 2 would give 7.', { test: { expect: true } }),
txt('c1-13', 'c1', W + C`
int val1 = 7, val2 = 2;
cout << val1 + val2 << " " << val1 - val2 << " " << val1 * val2 << " ";
cout << val1 / val2 << " " << (double)val1 / val2;`,
  '9 5 14 3 3.5',
  'Only the last value has a double in the division.',
  'Sum 9, difference 5, product 14. val1 / val2 is int division, 3. The cast makes the ratio 7.0 / 2 = 3.5, so the ratio comes out as a double.'),
mc('c1-14', 'c1', 'What does this print?' + C`
char c = 'a';
c = c + 2;
cout << c;`,
  [K`c`, K`99`, K`a2`, 'It does not compile'], 0,
  'A char is stored as a small integer code. Adding 2 moves two letters along, and because c is still a char, cout prints it as a letter: c.', { test: { expect: true } }),
mc('c1-15', 'c1', 'a, b and c are ints. Which expression gives their average as a double, with no rounding?',
  [K`(a + b + c) / 3`, K`(a + b + c) / 3.0`, K`(double)((a + b + c) / 3)`, K`a + b + c / 3.0`], 1,
  'Dividing by 3.0 makes the division real. (a + b + c) / 3 and the version cast afterwards both divide two ints first, so the fraction is lost before any conversion. a + b + c / 3.0 only divides c by 3.'),
txt('c1-16', 'c1', W + C`
double subtotal = 1 + 3 + 3;
double total = subtotal * 1.13;
cout << "$" << total;`,
  '$7.91',
  'cout shows up to 6 significant digits by default.',
  'subtotal = 7, and 7 × 1.13 = 7.91. Inside the computer this is 7.9099999…, but cout rounds to 6 significant digits, so it prints 7.91.'),

mc('c2-12', 'c2', 'Pool care: chlorine is added when the pool was cleaned 4 or more days ago, or when it is cloudy and was cleaned 2 or more days ago. Which condition is true exactly in those cases?',
  ['days >= 4 || (cloudy == 1 && days >= 2)', 'days >= 4 && (cloudy == 1 || days >= 2)', 'cloudy == 1 || days >= 4', 'days >= 2 || (cloudy == 1 && days >= 4)'], 0,
  'Read the table row by row. Not cloudy: chlorine only for 4 or more days. Cloudy: chlorine for 2 or more days. Combining them gives days ≥ 4 OR (cloudy AND days ≥ 2). cloudy == 1 || days >= 4 wrongly adds chlorine to a cloudy pool cleaned yesterday.'),
txt('c2-13', 'c2', 'This is a minimal-decision answer to the pool care question. ' + W + C`
int cloudy = 0, days = 3;
double temp = 25.0;
bool chlorine = false;
cout << "Skim" << endl;
if (days >= 4 || (cloudy == 1 && days >= 2))
{
    cout << "Add chlorine" << endl;
    chlorine = true;
}
else if (days >= 2)
    cout << "Vacuum" << endl;
if (!chlorine && temp <= 26.5)
    cout << "Turn on heater" << endl;`,
  'Skim Vacuum Turn on heater',
  'Not cloudy and 3 days: check the middle column of the table.',
  'Skim always prints. days ≥ 4 is false and the pool is not cloudy, so no chlorine. days ≥ 2 is true, so Vacuum. Chlorine was not added and 25.0 ≤ 26.5, so the heater goes on.'),
order('c2-14', 'c2', 'Friday food: with 1 or 2 people, order burgers. With 3 or more, order pizza if there is a discount code. With no code, 3 to 5 people get burgers and 6 or more get Chinese. Build the version with the fewest decisions. Some tiles are decoys.',
  ['if (people <= 2)\n    cout << "burgers";',
   'else if (discount == 1)\n    cout << "pizza";',
   'else if (people >= 6)\n    cout << "Chinese";',
   'else\n    cout << "burgers";'],
  ['else if (people >= 3 && people <= 5)\n    cout << "pizza";', 'if (discount == 1)\n    cout << "pizza";'],
  'Handle the column that ignores the code first: 1 or 2 people is always burgers. After that, any discount means pizza. With no code left, only the size matters: 6 or more is Chinese, otherwise burgers. Three decisions cover all six cells.',
  { code: true, label: 'Your code, top to bottom', test: { pre: 'int people = 4, discount = 0;' } }),
txt('c2-15', 'c2', 'Carol picks transport by country, distance and trip length. ' + W + C`
string country = "US";
double dist = 600;
int days = 20;
double rate = dist / days;
if ((country != "CAN" && country != "US") || dist > 2000 || rate > 750)
    cout << "Choose fly";
else if (rate >= 40)
    cout << "Choose drive";
else if (country == "CAN")
    cout << "Choose bike";
else
    cout << "Choose drive";`,
  'Choose drive',
  'Work out rate first, then go down the chain.',
  'rate = 600 / 20 = 30 km/day. The fly test is false. 30 ≥ 40 is false. The country is not CAN, so the last else runs: under 40 km/day in the US means drive.'),
mc('c2-16', 'c2', 'Carol picks transport by country, distance and trip length, and her rule is to fly when the trip works out to more than 750 km a day. She stores a 1501 km, 2-day trip in the US as ints:' + C`
string country = "US";
int dist = 1501, days = 2;
double rate = dist / days;
if ((country != "CAN" && country != "US") || dist > 2000 || rate > 750)
    cout << "Choose fly";
else if (rate >= 40)
    cout << "Choose drive";
else if (country == "CAN")
    cout << "Choose bike";
else
    cout << "Choose drive";` + 'What happens?',
  ['It prints Choose drive, but the rule says fly', 'It prints Choose fly, which is right', 'It does not compile, because an int is stored in a double', 'It prints Choose bike'], 0,
  'dist / days is int division: 1501 / 2 = 750, not 750.5. The test rate > 750 is then false, so the program says drive even though the real rate is over 750 km/day. Write dist / (double)days, or store dist as a double.'),
mc('c2-17', 'c2', 'After a ride under 15 km Carol gets no ice cream. Otherwise she gets chocolate on Saturday, raspberry after more than 30 km, and strawberry for anything else. For which input does this code print Raspberry?' + C`
if (km < 15)
    cout << "No ice cream";
else if (day == "Saturday")
    cout << "Chocolate";
else if (km > 30)
    cout << "Raspberry";
else
    cout << "Strawberry";`,
  ['35 km on Saturday', '35 km on Sunday', '30 km on Monday', '12 km on Friday'], 1,
  'Saturday is tested before distance, so 35 km on Saturday gives Chocolate. 30 is not more than 30, so Monday gives Strawberry. 12 km is under 15, so no ice cream. Only 35 km on Sunday reaches the Raspberry line.'),
multi('c2-18', 'c2', 'Florida park points per day: ages 0 to 2 pay 40. Ages 3 to 9 pay 100. Ages 10 and up pay 100 to visit 1 park a day, or 140 to visit more. Trips longer than 4 days get 25% off, except for ages 0 to 2. Find the total points.', [
  { ask: 'An 8-year-old on a 6-day trip, 1 park a day.', ans: '450', hint: 'Points per day × days, then the discount.', why: '100 × 6 = 600. The trip is more than 4 days, so 600 × 0.75 = 450.' },
  { ask: 'A 30-year-old on a 5-day trip with 7 park visits in total.', ans: '525', hint: '7 visits in 5 days means at least one day had more than one park.', why: 'More than one park on some day, so 140 per day. 140 × 5 = 700, and 700 × 0.75 = 525.' },
  { ask: 'A 2-year-old on a 5-day trip.', ans: '200', hint: 'Check the discount column for this age.', why: '40 × 5 = 200, and ages 0 to 2 get 0% off.' }
]),
txt('c2-19', 'c2', W + C`
double a = 2.5, b = 4;
char op = '*';
if (op == '+')
    cout << "The sum of " << a << " and " << b << " is " << a + b;
else if (op == '-')
    cout << "The difference of " << a << " and " << b << " is " << a - b;
else if (op == '*')
    cout << "The product of " << a << " and " << b << " is " << a * b;
else if (op == '/' && b != 0)
    cout << "The quotient of " << a << " and " << b << " is " << a / b;
else
    cout << "Bad input";`,
  'The product of 2.5 and 4 is 10',
  'cout prints a whole-number double with no decimal point.',
  'op is \'*\', so the third branch runs. b prints as 4 and 2.5 × 4 = 10.0 prints as 10.'),
txt('c2-20', 'c2', 'Three words in ascending order. ' + W + C`
string a = "tom", b = "bugs", c = "daffy", t;
if (a > b) { t = a; a = b; b = t; }
if (b > c) { t = b; b = c; c = t; }
if (a > b) { t = a; a = b; b = t; }
cout << a << ", " << b << ", " << c;`,
  'bugs, daffy, tom',
  'Strings compare alphabetically. Track a, b and c after each swap.',
  '"tom" > "bugs", so swap: a = bugs, b = tom. "tom" > "daffy", so swap: b = daffy, c = tom. "bugs" > "daffy" is false. Three compare-and-swaps always sort three values.'),

mc('c3-15', 'c3', 'A user gets at most 5 tries at a password, and you may not use break. tries starts at 0 and the loop body reads a guess and adds 1 to tries. Which loop header is right?',
  [K`while (tries < 5 && guess != PASSWORD)`, K`while (tries < 5 || guess != PASSWORD)`, K`while (tries <= 5 && guess != PASSWORD)`, K`for (int tries = 0; tries < 5; tries++)`], 0,
  'Keep going only while both are true: tries are left AND the guess is still wrong. With || a wrong guess keeps the loop alive forever. <= 5 allows a sixth try. The for loop cannot stop early on a right guess without break.'),
order('c3-16', 'c3', 'Build the password program: up to 5 tries, no break. Show the balance on a correct guess, otherwise lock the account. Some tiles are decoys.',
  ['string guess = "";\nint tries = 0;',
   'while (tries < 5 && guess != PASSWORD)',
   '{\n    cin >> guess;\n    tries++;\n}',
   'if (guess == PASSWORD)\n    cout << "Balance: $" << balance;',
   'else\n    cout << "Account locked";'],
  ['if (tries < 5)\n    cout << "Balance: $" << balance;', '{\n    cin >> guess;\n    if (guess == PASSWORD) break;\n}'],
  'After the loop, test the guess, not the count. Someone who gets it right on the 5th try leaves the loop with tries == 5, so if (tries < 5) would wrongly lock them out.',
  { code: true, label: 'Your code, top to bottom', test: { pre: 'const string PASSWORD = "pw"; double balance = 10;' } }),
txt('c3-17', 'c3', 'All primes up to 20. ' + W + C`
for (int n = 2; n <= 20; n++)
{
    bool prime = true;
    for (int d = 2; d * d <= n; d++)
        if (n % d == 0)
            prime = false;
    if (prime)
        cout << n << " ";
}`,
  '2 3 5 7 11 13 17 19',
  'A number is prime if no d from 2 up to √n divides it.',
  'Testing divisors only up to √n is enough: if n = a × b, one of a or b is at most √n. For 2 and 3 the inner loop never runs, so they stay prime.'),
mc('c3-18', 'c3', 'This version starts at n = 1. Why does 1 appear in the output?' + C`
for (int n = 1; n <= 20; n++)
{
    bool prime = true;
    for (int d = 2; d * d <= n; d++)
        if (n % d == 0)
            prime = false;
    if (prime)
        cout << n << " ";
}`,
  ['For n = 1 the inner loop never runs, so prime stays true', '1 % 2 is 1, and any nonzero remainder gets counted as a prime', 'The outer loop runs 21 times, so 1 is tested twice', 'prime is set once before the loop and never reset to true'], 0,
  'With n = 1 the inner loop does not run at all, so nothing sets prime to false. 1 is not prime by definition, so start at 2 or add if (n < 2) prime = false.'),
txt('c3-19', 'c3', 'The first 6 primes. ' + W + C`
int found = 0, n = 2;
while (found < 6)
{
    bool prime = true;
    for (int d = 2; d * d <= n; d++)
        if (n % d == 0)
            prime = false;
    if (prime)
    {
        cout << n << " ";
        found++;
    }
    n++;
}`,
  '2 3 5 7 11 13',
  'You do not know in advance how many numbers to test, so the loop counts primes found.',
  'The while loop runs until 6 primes are found: 2, 3, 5, 7, 11, 13. It finds the first n primes, which needs a while loop, as opposed to all primes up to max, which is a counted for loop.'),
txt('c3-20', 'c3', 'The chess rice problem: 1 grain on square 1, 2 on square 2, 4 on square 3, doubling each time. ' + W + C`
int squares = 0;
long long onSquare = 1, total = 0;
while (total < 1000)
{
    total += onSquare;
    onSquare *= 2;
    squares++;
}
cout << squares << " " << total;`,
  '10 1023',
  'After k squares the total is 2^k − 1.',
  'Totals: 1, 3, 7, 15, …, 511 after 9 squares (still under 1000), then 1023 after 10. Stop: 10 squares, 1023 grains.'),
mc('c3-21', 'c3', 'The chess rice problem: 1 grain on square 1, 2 on square 2, 4 on square 3, doubling each time. This version uses int and a target of 1,000,000,000,000 grains:' + C`
int squares = 0;
int onSquare = 1, total = 0;
while (total < 1000000000000)
{
    total += onSquare;
    onSquare *= 2;
    squares++;
}
cout << squares << " " << total;` + 'What goes wrong?',
  ['An int holds at most about 2.1 billion, so the total overflows', 'Nothing: it prints 40, the number of squares needed', 'It does not compile, because the number has too many digits', 'The loop runs zero times, because the target is too large to compare'], 0,
  'A 32-bit int tops out at 2,147,483,647. The total passes that around square 31 and overflows, so it never reaches 10^12. This is why the textbook asks you to "check what happens". Use long long, which goes up to about 9.2 × 10^18.'),
txt('c3-22', 'c3', 'Restaurant inventory: fries (dish 1) cost $1, hummus (2) $2, cake (3) $3, and tax is 13%. Stock is 2 of each here, to keep the trace short. numbers.txt holds the orders ' + K`1 3 7 3 2 1` + '. ' + W + C`
ifstream fin("numbers.txt");
int fries = 2, hummus = 2, cake = 2, dish;
double sales = 0;
while (fries > 0 && hummus > 0 && cake > 0 && fin >> dish)
{
    if (dish == 1) { fries--; sales += 1; }
    else if (dish == 2) { hummus--; sales += 2; }
    else if (dish == 3) { cake--; sales += 3; }
}
cout << sales * 1.13;
fin.close();`,
  '7.91',
  'Bad input (7) is ignored. The doors close when any dish runs out.',
  'Order 1: fries 1, $1. Order 3: cake 1, $4. Order 7: ignored. Order 3: cake 0, $7. Now cake is 0, so the loop condition is false before reading again. 7 × 1.13 = 7.91.', { test: { file: '1 3 7 3 2 1' } }),
txt('c3-23', 'c3', 'Each record is two lines: a count, then that many integers. numbers.txt holds:' + C`
4
5 1 7 2
1
9
3
10 20 30` + W + C`
ifstream fin("numbers.txt");
int count;
while (fin >> count)
{
    int sum = 0, v;
    for (int i = 0; i < count; i++)
    {
        fin >> v;
        sum += v;
    }
    cout << sum << " ";
}
fin.close();`,
  '15 9 60',
  'The outer loop reads a count; the inner loop reads exactly that many values.',
  'This is the file2.txt pattern: an unknown number of records (while), each with a known count (for). Sums: 5 + 1 + 7 + 2 = 15, then 9, then 60.', { test: { file: '4\n5 1 7 2\n1\n9\n3\n10 20 30\n' } }),
multi('c3-24', 'c3', 'A robot file has one record per line: an angle turned counter-clockwise (degrees), then a distance driven (m). The robot starts at (0, 0) facing the +x axis. The file is:<br>' + K`90 2` + '<br>' + K`90 3` + '<br>' + K`270 5`, [
  { ask: 'What is the total distance travelled, in m?', ans: '10', hint: 'Add the second number on each line.', why: '2 + 3 + 5 = 10 m. Turning does not add distance.' },
  { ask: 'What are the final coordinates (x, y)?', ans: '(-3,7)', labels: ['x', 'y'], hint: 'The angles add up. Keep a running heading.', why: 'Heading 90°: move up 2 to (0, 2). Heading 180°: move left 3 to (−3, 2). Heading 450°, the same as 90°: move up 5 to (−3, 7).' },
  { ask: 'Which way is it facing at the end, in degrees from the +x axis (0 to 360)?', ans: '90', hint: 'Add all the turns and reduce mod 360.', why: '90 + 90 + 270 = 450, and 450 − 360 = 90°.' }
]),
mc('c3-25', 'c3', 'A robot file has one record per line: an angle turned counter-clockwise (degrees), then a distance driven (m). The robot starts at (0, 0) facing the +x axis. The program reads it like this:' + C`
const double PI = 3.14159265358979;
ifstream fin("robot.txt");
double angle, dist, heading = 0, x = 0, y = 0;
while (fin >> angle >> dist)
{
    // loop body goes here
}
cout << x << " " << y;` + 'Which loop body tracks the position correctly?',
  [K`heading += angle; x += dist * cos(heading * PI / 180); y += dist * sin(heading * PI / 180);`,
   K`x += dist * cos(angle * PI / 180); y += dist * sin(angle * PI / 180);`,
   K`heading += angle; x += dist * cos(heading); y += dist * sin(heading);`,
   K`heading += angle; x += dist * sin(heading * PI / 180); y += dist * cos(heading * PI / 180);`], 0,
  'Each angle is a turn relative to where the robot already points, so it must be added to a running heading. cos and sin take radians, so convert with PI / 180. x goes with cos and y with sin when the angle is measured from the +x axis.'),
txt('c3-26', 'c3', 'Humidity readings, where −1 marks an invalid reading. numbers.txt holds ' + K`35.8 42.1 -1 39.7 -1 34.9 40.2` + '. ' + W + C`
ifstream fin("numbers.txt");
double r, low = 101;
while (fin >> r)
{
    if (r != -1 && r < low)
        low = r;
}
cout << low;
fin.close();`,
  '34.9',
  'Skip the −1 values. Humidity is at most 100, so 101 is a safe starting value.',
  'The valid readings are 35.8, 42.1, 39.7, 34.9 and 40.2. The lowest is 34.9.', { test: { file: '35.8 42.1 -1 39.7 -1 34.9 40.2' } }),
mc('c3-27', 'c3', 'A classmate writes the humidity program like this, and it prints −1. Why?' + C`
double r, low = 101;
while (fin >> r)
{
    if (r < low)
        low = r;
}
cout << low;`,
  ['It never skips the −1 readings, and −1 is lower than any real one', 'low should start at 0, so the first reading is always lower than it', 'fin >> r reads the −1 as a 1, because the minus sign is skipped over', 'The loop stops at the first −1, so later readings are lost'], 0,
  'The −1 values are flags, not measurements, but this loop compares them like readings. Add r != −1 to the condition. Starting low at 0 would be worse: nothing is lower than 0, so it would print 0.'),
mc('c3-28', 'c3', 'What does this print?' + C`
double f = 78;
double c = 5 / 9 * (f - 32);
cout << c;`,
  [K`0`, K`25.5556`, K`25`, 'It does not compile'], 0,
  '5 / 9 is int division, which is 0, and 0 times anything is 0. Write 5.0 / 9 * (f − 32), or (f − 32) * 5 / 9 so the double comes first.', { test: { expect: true } }),
txt('c3-29', 'c3', 'Warmest day, converting °F to °C. numbers.txt holds ' + K`78 81 79 83 80` + '. ' + W + C`
ifstream fin("numbers.txt");
double f, best = -1000;
int day = 0, bestDay = 0;
while (fin >> f)
{
    day++;
    double c = (f - 32) * 5 / 9;
    if (c > best)
    {
        best = c;
        bestDay = day;
    }
}
cout << bestDay << " " << best;
fin.close();`,
  '4 28.3333',
  '(f − 32) is a double, so the division is real here.',
  'Day 4 is 83 °F, the warmest. (83 − 32) × 5 / 9 = 255 / 9 = 28.333…, and cout shows 6 significant digits: 28.3333.', { test: { file: '78 81 79 83 80' } }),
txt('c3-30', 'c3', 'Number guessing, with the guesses read from numbers.txt instead of the keyboard. It holds ' + K`4 7 2 5 9` + '. ' + W + C`
ifstream fin("numbers.txt");
int num = 5, guess = 0, count = 0;
do
{
    fin >> guess;
    count++;
} while (guess != num);
cout << "Number of guesses " << count;
fin.close();`,
  'Number of guesses 4',
  'A do-while always runs at least once, which fits: you must guess before you can be right.',
  'Guesses 4, 7, 2, 5. The loop stops after 5, the 4th guess. The 9 is never read.', { test: { file: '4 7 2 5 9' } }),
txt('c3-31', 'c3', 'ION trains. Each line is a direction, then 5 times in minutes after the first train. numbers.txt holds ' + K`1 12 25 37 49 54` + '. ' + W + C`
ifstream fin("numbers.txt");
int dir, t, prev = 0, longest = 0;
fin >> dir;
for (int i = 0; i < 5; i++)
{
    fin >> t;
    if (t - prev > longest)
        longest = t - prev;
    prev = t;
}
cout << longest << " " << prev / 5.0;
fin.close();`,
  '13 10.8',
  'The first train is at time 0, so the first gap is 12.',
  'Gaps: 12, 13, 12, 12, 5. The longest is 13. After the loop prev is 54, and 54 / 5.0 = 10.8 minutes is the average wait.', { test: { file: '1 12 25 37 49 54' } }),
txt('c3-32', 'c3', 'Party planning. Each line is a date, a count, then that many Y or M replies. numbers.txt holds:' + C`
July_1 5 Y Y Y Y Y
July_2 10 Y Y Y M Y Y Y Y M Y
July_7 12 M M Y Y M Y M M M M M M
July_10 11 Y M Y M Y Y M Y Y M Y` + W + C`
ifstream fin("numbers.txt");
string date, best;
int n, most = 0;
while (fin >> date >> n)
{
    int yes = 0;
    char r;
    for (int i = 0; i < n; i++)
    {
        fin >> r;
        if (r == 'Y')
            yes++;
    }
    if (n >= 10 && yes > n / 2.0)
        cout << date << " ";
    if (n > most)
    {
        most = n;
        best = date;
    }
}
cout << best;
fin.close();`,
  'July_2 July_10 July_7',
  'Count the Y replies on each line. A date qualifies with at least 10 replies and more than half Y.',
  'July_1 has only 5 replies. July_2: 8 of 10 are Y, so it prints. July_7: 3 of 12, no. July_10: 7 of 11, more than 5.5, so it prints. The most replies is 12, on July_7.', { test: { file: 'July_1 5 Y Y Y Y Y\nJuly_2 10 Y Y Y M Y Y Y Y M Y\nJuly_7 12 M M Y Y M Y M M M M M M\nJuly_10 11 Y M Y M Y Y M Y Y M Y\n' } }),
txt('c3-33', 'c3', 'Election poll. Each line is a riding, the number of parties, then each party with its January and February percentages. numbers.txt holds:' + C`
Cambridge 3 LIB 20.7 15.6 GRN 8.7 12.9 PC 37.0 38.2
Waterloo 2 NDP 25.5 27.0 PC 30.1 29.4` + W + C`
ifstream fin("numbers.txt");
string riding, party, bestParty;
int k;
double jan, feb;
while (fin >> riding >> k)
{
    double best = -100;
    for (int i = 0; i < k; i++)
    {
        fin >> party >> jan >> feb;
        if (feb - jan > best)
        {
            best = feb - jan;
            bestParty = party;
        }
    }
    cout << riding << " " << bestParty << " " << best << " ";
}
fin.close();`,
  'Cambridge GRN 4.2 Waterloo NDP 1.5',
  'The trend is February minus January. Find the largest in each riding.',
  'Cambridge: LIB −5.1, GRN +4.2, PC +1.2, so GRN 4.2. Waterloo: NDP +1.5, PC −0.7, so NDP 1.5. best resets to −100 for each riding.', { test: { file: 'Cambridge 3 LIB 20.7 15.6 GRN 8.7 12.9 PC 37.0 38.2\nWaterloo 2 NDP 25.5 27.0 PC 30.1 29.4\n' } }),
mc('c3-34', 'c3', 'Election poll. Each line of numbers.txt is a riding, the number of parties, then each party with its January and February percentages. The program prints the party with the best trend (February minus January) in each riding, but a classmate starts each riding with ' + K`double best = 0;` + C`
ifstream fin("numbers.txt");
string riding, party, bestParty;
int k;
double jan, feb;
while (fin >> riding >> k)
{
    double best = 0;
    for (int i = 0; i < k; i++)
    {
        fin >> party >> jan >> feb;
        if (feb - jan > best)
        {
            best = feb - jan;
            bestParty = party;
        }
    }
    cout << riding << " " << bestParty << " " << best << " ";
}
fin.close();` + 'What goes wrong for a riding where every party\'s trend is negative?',
  ['No trend beats 0, so the riding keeps the previous winner and 0 is printed', 'It prints the party with the smallest drop, which is exactly what the question asks for', 'It does not compile, because best is redeclared inside the loop', 'The inner loop is skipped, so that riding is never printed'], 0,
  'With best = 0, a trend of −0.7 never counts as larger, so nothing is updated. Start below any possible trend (like −100), or set best from the first party read.'),
mc('c3-35', 'c3', 'You do not know how many integers are in the file. Which loop prints every one of them?',
  [K`while (fin >> x) cout << x << " ";`, K`for (int i = 0; i < 10; i++) { fin >> x; cout << x << " "; }`, K`while (!fin.fail()) { fin >> x; cout << x << " "; }`, K`if (fin >> x) cout << x << " ";`], 0,
  'fin >> x is true while a value was read, so the loop stops exactly at the end. The for loop assumes 10 values. Checking fail() before reading prints the last value a second time. The if reads only one value.'),

txt('c4-13', 'c4', P + C`
int pointsPerDay(int age, bool manyParks)
{
    if (age <= 2)
        return 40;
    if (age >= 10 && manyParks)
        return 140;
    return 100;
}
double tripPoints(int age, bool manyParks, int days)
{
    double total = days * pointsPerDay(age, manyParks);
    if (days > 4 && age > 2)
        total *= 0.75;
    return total;
}
int main()
{
    cout << tripPoints(30, true, 5) << " " << tripPoints(8, false, 4) << " " << tripPoints(1, true, 6);
    return 0;
}`,
  '525 400 240',
  'Work out pointsPerDay first for each call.',
  '30, many parks: 140 × 5 = 700, more than 4 days, so 525. Age 8: 100 × 4 = 400, exactly 4 days so no discount. Age 1: 40 × 6 = 240, and ages 0 to 2 get no discount.'),
txt('c4-14', 'c4', P + C`
void order2(string &x, string &y)
{
    if (x > y)
    {
        string t = x;
        x = y;
        y = t;
    }
}
int main()
{
    string a = "daffy", b = "daffy", c = "bugs";
    order2(a, b);
    order2(b, c);
    order2(a, b);
    cout << a << ", " << b << ", " << c;
    return 0;
}`,
  'bugs, daffy, daffy',
  'The parameters are references, so the swaps change a, b and c.',
  'order2(a, b): equal, no swap. order2(b, c): "daffy" > "bugs", swap, so b = bugs, c = daffy. order2(a, b): "daffy" > "bugs", swap, so a = bugs, b = daffy. It works with repeated words too.'),
txt('c4-15', 'c4', P + C`
bool isPrime(int n)
{
    if (n < 2)
        return false;
    for (int d = 2; d * d <= n; d++)
        if (n % d == 0)
            return false;
    return true;
}
int main()
{
    int count = 0;
    for (int i = 1; i <= 30; i++)
        if (isPrime(i))
            count++;
    cout << count;
    return 0;
}`,
  '10',
  'return leaves the function at once, so the first divisor found ends the test.',
  'The primes up to 30 are 2, 3, 5, 7, 11, 13, 17, 19, 23 and 29: ten of them. 1 is handled by the n < 2 check.'),
txt('c4-16', 'c4', P + C`
int average(int a, int b)
{
    return (a + b) / 2.0;
}
int main()
{
    double m = average(3, 4);
    cout << m;
    return 0;
}`,
  '3',
  'Look at the return type.',
  '(3 + 4) / 2.0 is 3.5, but the function returns int, so 3.5 is truncated to 3 on the way out. Storing it in a double afterwards cannot bring the .5 back. Make the return type double.'),
mc('c4-17', 'c4', 'What happens with this code?' + C`
int recordSum(ifstream fin, int count)
{
    int sum = 0, v;
    for (int i = 0; i < count; i++)
    {
        fin >> v;
        sum += v;
    }
    return sum;
}
int main()
{
    ifstream fin("numbers.txt");
    int count;
    fin >> count;
    cout << recordSum(fin, count);
    return 0;
}`,
  ['It does not compile: a file stream cannot be passed by value', 'It compiles and prints the sum of the record correctly', 'It compiles, but fin in main does not move forward past the first record', 'It compiles, but it prints 0 because the copy is empty'], 0,
  'Passing by value makes a copy, and file streams cannot be copied, so the compiler rejects it. Pass streams by reference: int recordSum(ifstream &fin, int count).', { test: { err: true } }),
txt('c4-18', 'c4', P + C`
int squaresNeeded(long long target)
{
    long long total = 0, onSquare = 1;
    int squares = 0;
    while (total < target)
    {
        total += onSquare;
        onSquare *= 2;
        squares++;
    }
    return squares;
}
int main()
{
    cout << squaresNeeded(1000) << " " << squaresNeeded(1000000) << " " << squaresNeeded(1000000000);
    return 0;
}`,
  '10 20 30',
  'After k squares the total is 2^k − 1. 2^10 = 1024.',
  '2^10 − 1 = 1023 ≥ 1000, 2^20 − 1 = 1048575 ≥ 10^6, and 2^30 − 1 = 1073741823 ≥ 10^9. Each one fails at one square fewer, so the answers are 10, 20 and 30.'),
mc('c4-19', 'c4', 'A function must convert a temperature from °F to °C and also tell the caller whether it is above 25 °C. Which header fits best?',
  [K`bool toCelsius(double f, double &c)`, K`double toCelsius(double f, bool hot)`, K`void toCelsius(double f, double c)`, K`bool toCelsius(double &f, double c)`], 0,
  'A function returns one value. Return the bool, and send the °C value back through a reference parameter. The other headers either cannot send the °C value back (c is a copy) or change the input instead of the output.'),

/* ---------- VEX IQ: standard configuration, as on the past exam robot questions ---------- */
mc('c5-1', 'c5', 'One wheel turn moves the robot 200 mm. Which expression gives the motor target in degrees to drive dist_m metres?',
  [K`dist_m * 1000 / 200 * 360`, K`dist_m / 200 * 360`, K`dist_m * 1000 * 200 / 360`, K`dist_m * 1000 / (2 * PI * 200) * 360`], 0,
  'Metres to mm (× 1000), mm to turns (÷ 200), turns to degrees (× 360). dist_m / 200 * 360 forgets the mm. The version with 2 * PI treats 200 mm as a radius, but 200 mm is already the distance per turn, so there is no 2π to add.'),
num('c5-2', 'c5', 'With 200 mm of travel per wheel turn, how many degrees must the drive motors turn for the robot to move 1.5 m?', '2700',
  'm → mm → turns → degrees.',
  '1.5 m = 1500 mm. 1500 / 200 = 7.5 turns. 7.5 × 360 = 2700°.', null, null, { tol: 0.002 }),
mc('c5-3', 'c5', 'The robot only drives about 56% as far as it should. Why?' + C`
const int MM_PER_TURN = 200;
double degPerMm = 360 / MM_PER_TURN;
LeftMotor.setPosition(0, degrees);
LeftMotor.spin(forward, 50, percent);
RightMotor.spin(forward, 50, percent);
while (LeftMotor.position(degrees) < 1000 * degPerMm)
{
    wait(20, msec);
}
LeftMotor.stop();
RightMotor.stop();`,
  ['360 / MM_PER_TURN is int division, so degPerMm is 1, not 1.8', 'wait(20, msec) makes the loop check too slowly and miss the target', 'setPosition must come after spin, or the reset is ignored', 'Only the left motor is measured, so the right one keeps going'], 0,
  '360 / 200 is int division, which gives 1, not 1.8. The loop stops at 1000° instead of 1800°, and 1000 / 1800 is about 56%. Write 360.0 / MM_PER_TURN.'),
order('c5-4', 'c5', 'Build a function that drives forward dist_m metres (200 mm per wheel turn). Some tiles are decoys.',
  ['void driveDistance(double dist_m)\n{',
   '    LeftMotor.setPosition(0, degrees);',
   '    LeftMotor.spin(forward, 50, percent);\n    RightMotor.spin(forward, 50, percent);',
   '    while (LeftMotor.position(degrees) < dist_m * 1000 / 200 * 360)\n    {}',
   '    LeftMotor.stop();\n    RightMotor.stop();\n}'],
  ['    if (LeftMotor.position(degrees) < dist_m * 1000 / 200 * 360)\n    {}', '    wait(dist_m, seconds);'],
  'Reset the encoder, start both motors, wait in a loop until the target is reached, then stop. An if would check once and fall straight through. Waiting a number of seconds equal to the distance has nothing to do with how far the robot goes.',
  { code: true, label: 'Your code, top to bottom', alt: [[0, 2, 1, 3, 4]] }),
mc('c5-5', 'c5', 'Which command pair turns the robot clockwise (to the right) in place?',
  ['Left motor forward, right motor forward', 'Left motor forward, right motor reverse', 'Left motor reverse, right motor forward', 'Left motor stopped, right motor forward'], 1,
  'To spin right on the spot, the left wheel pushes forward while the right wheel pulls back at the same speed. Left reverse with right forward spins left. One wheel stopped makes a wide pivot, not an in-place turn.'),
mc('c5-6', 'c5', 'BrainInertial was set to 0 and the robot is spinning clockwise (rotation counts up). Which loop is the safest way to wait until it has turned 90°?',
  [K`while (BrainInertial.rotation(degrees) != 90) {}`, K`if (BrainInertial.rotation(degrees) < 90) {}`, K`while (BrainInertial.rotation(degrees) < 90) {}`, K`while (BrainInertial.rotation(degrees) > 90) {}`], 2,
  'The reading jumps between samples, so it may go from 89.6 straight to 90.4 and never equal 90 exactly. != 90 could loop forever. An if only checks once. The > 90 loop ends at once because 0 > 90 is false.'),
mc('c5-7', 'c5', 'The robot must wait for the touch sensor to be tapped. Why does this code use a second loop?' + C`
while (!TouchLED10.pressing()) {}
while (TouchLED10.pressing()) {}`,
  ['To debounce the motor encoder before the robot starts moving', 'To wait for the finger to come off, so one tap counts only once', 'To wait for a second tap, so a single bump does not start the robot', 'Nothing: it is redundant, since the first loop already waits'], 1,
  'A tap is a press and a release. The first loop waits for the press, the second for the release. Without the second loop, a program that waits for several taps would count one long press many times.'),
mc('c5-8', 'c5', 'A program drives 1 m, turns, then drives 1 m again using the motor encoder. The second leg stops right away. What was most likely forgotten?',
  ['Resetting the encoder with setPosition before the second leg', 'Calling wait(20, msec) inside the turn so it can finish', 'Using percent instead of rpm for the motor velocity', 'Declaring the conversion factor as a const double before using it'], 0,
  'The encoder keeps counting from where it was. If it is not reset, it already reads past the 1 m target at the start of the second leg, so the loop condition is false at once. Putting the reset inside driveDistance means you cannot forget it.'),
order('c5-9', 'c5', 'Build code that waits for 4 separate bumper presses, then starts driving forward at 40%. Some tiles are decoys.',
  ['int presses = 0;',
   'while (presses < 4)',
   '{',
   '    while (!Bumper8.pressing()) {}',
   '    while (Bumper8.pressing()) {}',
   '    presses++;',
   '}',
   'LeftMotor.spin(forward, 40, percent);\nRightMotor.spin(forward, 40, percent);'],
  ['while (presses <= 4)', '    if (Bumper8.pressing()) presses++;'],
  'Each pass of the outer loop is one full press: wait for the press, wait for the release, then count it. presses < 4 runs exactly 4 times starting from 0.',
  { code: true, label: 'Your code, top to bottom' }),
num('c5-10', 'c5', 'The drive motor encoder reads 1260° when the robot stops. With 200 mm of travel per wheel turn, how far did it go, in mm?', '700',
  'Degrees → turns → mm.',
  '1260 / 360 = 3.5 turns. 3.5 × 200 = 700 mm.', null, null, { tol: 0.002 }),
mc('c5-11', 'c5', 'Steps: (1) drive until an obstacle is seen, (2) raise the arm above it, (3) drive until it is gone, (4) lower the arm. These must repeat for 4 obstacles. What is the cleanest structure?',
  ['Copy the four steps four times in main, one block per obstacle', 'A for loop run 4 times, with each step a while loop on a sensor', 'One while loop that checks all four sensors at once, with no inner loops', 'Four functions, one per obstacle, each called once from main'], 1,
  'The steps repeat a known number of times, so a counted for loop fits. Each step means waiting for a sensor condition, which is a while loop. Copying code is graded as inefficient.'),
mc('c5-12', 'c5', 'What is wrong with this way of driving for 1 second?' + C`
LeftMotor.spin(forward, 50, percent);
RightMotor.spin(forward, 50, percent);
LeftMotor.stop();
RightMotor.stop();
wait(1, seconds);`,
  ['Nothing: spin keeps the motors on for one second by default', 'The wait is after the stop, so the robot stops almost instantly', 'spin needs a while loop around it, or the motors never actually start', 'wait only accepts msec, so wait(1, seconds) is ignored'], 1,
  'spin starts the motor and returns at once, and so does stop. With no wait between them the motors run for a split second. Move wait(1, seconds) between the spin and stop lines.'),
order('c5-13', 'c5', 'Build a function that waits until the touch sensor has been tapped (pressed and released). Some tiles are decoys.',
  ['void waitForTap()\n{', '    while (!TouchLED10.pressing())\n    {}', '    while (TouchLED10.pressing())\n    {}', '}'],
  ['    if (TouchLED10.pressing())\n    {}', '    while (TouchLED10.pressing() && !TouchLED10.pressing())\n    {}'],
  'First wait while it is NOT pressed, then wait while it IS pressed. When the second loop ends the finger has come off: one full tap.',
  { code: true, label: 'Your code, top to bottom' }),
mc('c5-14', 'c5', 'Past-exam robot design question: a VEX robot spreads beet juice to melt the ice on an 8 m driveway, crossing it back and forth in 1 m steps and using its optical sensor to find the green artificial turf on each side. Part (b) asks for an issue that may make the plan fail, other than sensor or motor accuracy, a failing component, a low battery or poorly written code. Which answer earns the mark?',
  ['Snow may hide the green turf, so the robot never detects the edge', 'The battery may run out halfway down the 8 m driveway', 'The encoders may drift, so each 1 m step comes out a little bit short of 1 m', 'I might forget to reset the encoder at the start of each pass'], 0,
  'The issue must come from the situation itself. The other three are exactly the excluded categories: battery, accuracy and code. Other good answers: the wheels slip on ice, or a parked car blocks the path.'),
mc('c5-15', 'c5', 'Past-exam robot design question: a VEX robot washes the office hallway floor. After a tap it makes up to 3 washing passes along the hallway, stopping early if the washer needs refilling, then drives back to the office. Part (a) asks you to state an assumption. Which is a sensible one?',
  ['Nobody walks through the hallway while the robot is washing', 'The washer might run out of water before the third pass', 'The wet floor may make the wheels slip on the way back', 'My code will have no bugs, so the robot follows the plan exactly'], 0,
  'An assumption is a condition you take as true so the plan can work. Running out of water and slipping are issues (things that could make it fail). Assuming bug-free code is not about the situation.'),
mc('c5-16', 'c5', 'A VEX robot washes the office hallway floor in passes. It repeats passes until 3 passes are done OR the washer needs refilling (' + K`Volume.fill()` + ' returns 1). pass starts at 0. Which loop header is right?',
  [K`while (pass < 3 && Volume.fill() == 0)`, K`while (pass < 3 || Volume.fill() == 0)`, K`while (pass <= 3 && Volume.fill() == 1)`, K`while (!(pass < 3) && Volume.fill() == 0)`], 0,
  'Stop when (3 passes done) OR (refill needed). Keep going while NOT that, which by De Morgan is (fewer than 3 passes) AND (no refill needed). With || it would keep washing with an empty tank.'),
order('c5-17', 'c5', 'Build main for the hallway washer: wait for a tap, then do up to 3 passes, stopping early if the washer needs refilling, then go back to the office. washPass(), waitForTap() and returnToOffice() are already written. Some tiles are decoys.',
  ['int main()\n{',
   '    configureAllSensors();',
   '    waitForTap();',
   '    int pass = 0;',
   '    while (pass < 3 && Volume.fill() == 0)',
   '    {\n        washPass();\n        pass++;\n    }',
   '    returnToOffice();\n    return 0;\n}'],
  ['    for (int pass = 0; pass < 3; pass++)', '    while (pass < 3 || Volume.fill() == 0)'],
  'configureAllSensors() goes first, before any sensor is read. The for loop always does 3 passes and never checks the tank. Whichever way the loop ends, the robot goes back to the office, so that call comes after the loop.',
  { code: true, label: 'Your code, top to bottom', alt: [[0, 1, 3, 2, 4, 5, 6]] }),
mc('c5-18', 'c5', 'rotateRobot(-90, 30) is called to turn the robot left 90°. What happens?' + C`
void rotateRobot(int angle, int speed)
{
    BrainInertial.setRotation(0, degrees);
    LeftMotor.spin(forward, speed, percent);
    RightMotor.spin(reverse, speed, percent);
    while (BrainInertial.rotation(degrees) < angle)
    {}
    LeftMotor.stop();
    RightMotor.stop();
}`,
  ['The loop test 0 < −90 is false, so it stops right away', 'It turns left 90°, because the angle is negative', 'It turns right 90°, because the speed passed in is always positive', 'It turns right forever, since rotation never reaches −90'], 0,
  'This version only handles clockwise turns. For a negative angle it needs the opposite motor directions and the loop while (rotation > angle). Test the sign of angle with an if, or turn using the absolute value and a direction.'),
mc('c5-19', 'c5', 'Why does this function not compile?' + C`
void driveTime(int seconds)
{
    LeftMotor.spin(forward, 50, percent);
    RightMotor.spin(forward, 50, percent);
    wait(seconds, seconds);
    LeftMotor.stop();
    RightMotor.stop();
}`,
  ['The parameter named seconds hides the unit seconds in the wait call', 'wait cannot take a variable, only a number written directly in the code', 'The function must return the time it drove, not void', 'spin needs a third argument for the run time in seconds'], 0,
  'Inside the function, seconds now means the int parameter, so wait(seconds, seconds) passes two ints. Rename the parameter, for example void driveTime(int sec) and wait(sec, seconds).', { test: { vex: true, err: true } }),
mc('c5-20', 'c5', 'The plant stand turns the platform every 15 minutes. Which line waits 15 minutes?',
  [K`wait(15 * 60, seconds);`, K`wait(15, seconds);`, K`wait(15 * 60, msec);`, K`wait(15 * 60 * 1000, seconds);`], 0,
  '15 minutes is 15 × 60 = 900 seconds (or 900000 msec). The others wait 15 s, 0.9 s and 10 days.'),
mc('c5-21', 'c5', 'The plant robot drives until it finds a bright spot or hits the far edge. Right after this loop, how should it decide whether to turn around and go back?' + C`
LeftMotor.spin(forward, 30, percent);
RightMotor.spin(forward, 30, percent);
while (Optical3.brightness() <= 75 && !Bumper8.pressing())
{}
LeftMotor.stop();
RightMotor.stop();`,
  [K`if (Bumper8.pressing())`, K`if (Optical3.brightness() <= 75 && !Bumper8.pressing())`, K`while (Bumper8.pressing())`, 'It cannot tell which condition ended the loop'], 0,
  'The loop ends when either condition changes. Test one of them again with an if: if the bumper is pressed, it reached the edge, so turn around and return. The loop condition itself is always false once the loop has ended.'),
mc('c5-22', 'c5', 'The plant robot drives forward until it finds a bright spot or hits the far edge:' + C`
LeftMotor.setPosition(0, degrees);
LeftMotor.spin(forward, 30, percent);
RightMotor.spin(forward, 30, percent);
while (Optical3.brightness() <= 75 && !Bumper8.pressing())
{}
LeftMotor.stop();
RightMotor.stop();` + 'It hit the far edge, so it must return to where it started. Why read ' + K`LeftMotor.position(degrees)` + ' right after it stops, before turning around?',
  ['To know how far it drove, so it can drive the same distance back', 'To reset the encoder to zero before the robot turns around to come back', 'To check that the motor is still connected and turning', 'To measure the angle of the turn it is about to make'], 0,
  'The distance out is not known in advance, because it depends on when the bumper was hit. Save the encoder reading in a variable, turn 180°, reset, and drive until the encoder reaches the saved value.'),
order('c5-23', 'c5', 'Dinosaur prints: until 30 minutes have passed or green is seen, drive 5 s, make a print, move the foot to the other side, and turn 45° if something is closer than 1000 mm. driveTime, makePrint, moveFoot and rotateRobot are written. Some tiles are decoys.',
  ['Brain.Timer.clear();\nbool toBumper = true;',
   'while (Brain.Timer.time(seconds) < 30 * 60 && Optical3.color() != green)',
   '{',
   '    driveTime(5);\n    makePrint();',
   '    moveFoot(toBumper);\n    toBumper = !toBumper;',
   '    if (Distance7.objectDistance(mm) < 1000)\n        rotateRobot(45, 30);',
   '}'],
  ['while (Brain.Timer.time(seconds) < 30 * 60 || Optical3.color() != green)', '    if (Distance7.objectDistance(mm) > 1000)\n        rotateRobot(45, 30);'],
  'Stop when (time up) OR (green), so keep going while (time not up) AND (not green). The timer counts seconds, so 30 minutes is 30 * 60. The foot alternates sides, so flip the bool after each move.',
  { code: true, label: 'Your code, top to bottom' }),
mc('c5-24', 'c5', 'Poolside snacks: buttonValue() returns 1 to 3 for the button pressed, or 0 if nobody pressed one before it timed out. If a button was pressed, the tray turns 90° × the button number and the robot waits 1 minute. What should main do when it returns 0?',
  ['Skip the tray turn and the 1-minute wait, and drive on', 'Turn the tray 0° but still wait the full minute', 'Keep calling buttonValue() until it returns a button', 'End the program, since nobody wants snacks'], 0,
  'The wait is for someone taking a snack. With no press there is nobody to serve, so wrap both the turn and the wait in if (button > 0).'),
order('c5-25', 'c5', 'The beet juice valve opens with juiceMotor at 50% forward for 2 seconds, and closes at 50% reverse for 2 seconds. Build one function that does either. Some tiles are decoys.',
  ['void setValve(bool open)\n{',
   '    if (open)\n        juiceMotor.spin(forward, 50, percent);',
   '    else\n        juiceMotor.spin(reverse, 50, percent);',
   '    wait(2, seconds);',
   '    juiceMotor.stop();\n}'],
  ['    wait(2, msec);', '    if (!open)\n        juiceMotor.spin(forward, 50, percent);'],
  'A parameter picks the direction, and the timing is shared, so it comes after the if-else. One function with a parameter is what part (c) asks for, instead of two nearly identical functions.',
  { code: true, label: 'Your code, top to bottom' }),
mc('c5-26', 'c5', 'A VEX robot crosses a driveway that has green artificial turf on each side. It starts on the driveway with its optical sensor facing down and its motors already running, and must keep going "until it reaches the other side". Which loop does that?',
  [K`while (Optical3.color() != green) {}`, K`while (Optical3.color() == green) {}`, K`if (Optical3.color() != green) {}`, K`while (Distance7.objectDistance(mm) < 200) {}`], 0,
  'Start the motors, then wait while the sensor does NOT see green. The loop ends on reaching the turf, then stop. Looping while it IS green would end immediately, since the robot starts on the driveway.'),

/* ---------- Arrays ---------- */
txt('c6-1', 'c6', W + C`
int a[5] = {4, 8, 15, 16, 23};
int sum = 0;
for (int i = 0; i < 5; i += 2)
    sum += a[i];
cout << sum << " " << a[5 - 1];`,
  '42 23',
  'Indexes start at 0, and i goes 0, 2, 4.',
  'The loop adds a[0] + a[2] + a[4] = 4 + 15 + 23 = 42. a[5 − 1] is a[4], the last element, 23. a[5] would be past the end.'),
mc('c6-2', 'c6', 'What does this print?' + C`
int nums[4] = {1, 2};
cout << nums[3];`,
  [K`0`, 'An unknown garbage value', K`2`, 'It does not compile'], 0,
  'When an array has an initializer list, every element without a value is set to 0. So nums is {1, 2, 0, 0}. Only an array declared with no initializer at all, like int nums[4];, holds garbage.', { test: { expect: true } }),
txt('c6-3', 'c6', P + C`
void doubleAll(int arr[], int size)
{
    for (int i = 0; i < size; i++)
        arr[i] *= 2;
}

int main()
{
    int v[3] = {1, 5, 7};
    doubleAll(v, 3);
    cout << v[0] << " " << v[1] << " " << v[2];
    return 0;
}`,
  '2 10 14',
  'An array parameter is not a copy. Which array does arr refer to?',
  'Arrays are never copied into a function. arr refers to the same memory as v, so the changes stay after the call, as with a reference parameter. The size has to be passed separately because the function cannot work it out.'),
txt('c6-4', 'c6', W + C`
double t[6] = {3.5, 9.1, 2.0, 9.1, 7.4, 1.2};
int best = 0;
for (int i = 1; i < 6; i++)
{
    if (t[i] > t[best])
        best = i;
}
cout << best << " " << t[best];`,
  '1 9.1',
  'The test is strictly greater. What happens when the second 9.1 is reached?',
  'best becomes 1 at 9.1. At index 3, 9.1 > 9.1 is false, so best stays 1. Keeping the index rather than the value means you know where the maximum is as well as what it is.'),
mc('c6-5', 'c6', 'What is wrong with this loop?' + C`
int a[5] = {2, 4, 6, 8, 10};
for (int i = 0; i <= 5; i++)
    cout << a[i] << " ";`,
  ['It reads a[5], past the end of the array', 'It skips the first element of the array', 'It prints only four of the five values', 'Nothing: it prints all five values'], 0,
  'A 5-element array has indexes 0 to 4. With i <= 5 the last pass reads a[5]. C++ does not check bounds, so it prints whatever is in memory after the array (or crashes). Use i < 5.'),
txt('c6-6', 'c6', W + C`
int a[6] = {1, 2, 3, 4, 5, 6};
for (int i = 0; i < 3; i++)
{
    int temp = a[i];
    a[i] = a[5 - i];
    a[5 - i] = temp;
}
for (int i = 0; i < 6; i++)
    cout << a[i] << " ";`,
  '6 5 4 3 2 1',
  'Each pass swaps a[i] with its mirror a[5 − i].',
  'Pass 0 swaps a[0] and a[5], pass 1 swaps a[1] and a[4], pass 2 swaps a[2] and a[3]. The loop stops at the middle. Running it to i < 6 would swap everything back.'),
txt('c6-7', 'c6', 'numbers.txt contains:' + C`
5
12 7 30 7 18` + P + C`
int main()
{
    ifstream fin("numbers.txt");
    int n = 0;
    fin >> n;
    int data[10] = {0};
    for (int i = 0; i < n; i++)
        fin >> data[i];
    int count = 0;
    for (int i = 0; i < n; i++)
    {
        if (data[i] > data[0])
            count++;
    }
    cout << n << " " << count << " " << data[n - 1];
    fin.close();
    return 0;
}`,
  '5 2 18',
  'The first number is the count, not data. Then compare each value with data[0].',
  'n = 5 and data holds {12, 7, 30, 7, 18}. Values bigger than 12: 30 and 18, so count = 2. data[n − 1] = data[4] = 18. The array has room for 10, and n says how many are used.', { test: { file: '5\n12 7 30 7 18\n' } }),

/* ---------- 2D arrays and structs ---------- */
txt('c7-1', 'c7', W + C`
const int NUM_R = 2, NUM_C = 3;
int g[NUM_R][NUM_C] = {{1, 2, 3}, {4, 5, 6}};
int total = 0;
for (int r = 0; r < NUM_R; r++)
    total += g[r][NUM_C - 1];
cout << total << " " << g[1][0];`,
  '9 4',
  'The first index is the row, the second is the column.',
  'g[r][2] is the last column of each row: 3 + 6 = 9. g[1][0] is row 1 (the second row), column 0: 4.'),
txt('c7-2', 'c7', W + C`
const int NUM_R = 3, NUM_C = 2;
int m[NUM_R][NUM_C] = {{2, 7}, {5, 1}, {8, 3}};
for (int r = 0; r < NUM_R; r++)
{
    int rowSum = 0;
    for (int c = 0; c < NUM_C; c++)
        rowSum += m[r][c];
    cout << rowSum << " ";
}`,
  '9 6 11',
  'rowSum is reset to 0 at the start of every row.',
  'Row 0: 2 + 7 = 9. Row 1: 5 + 1 = 6. Row 2: 8 + 3 = 11. Declaring rowSum inside the outer loop resets it for each row. Declared outside, it would print 9 15 26.'),
mc('c7-3', 'c7', 'Which function header can take a 2D array declared as ' + K`int grid[NUM_R][NUM_C];` + ' (with ' + K`const int NUM_R = 4, NUM_C = 5;` + ' declared globally)?',
  [K`void show(int grid[][NUM_C], int rows)`, K`void show(int grid[][], int rows, int cols)`, K`void show(int grid[NUM_R][], int cols)`, K`void show(int grid, int rows, int cols)`], 0,
  'The compiler needs the number of columns to find grid[r][c] in memory, so every size except the first must be given. The row count can be left empty and passed in as a parameter.'),
txt('c7-4', 'c7', W + C`
const int N = 3;
int a[N][N] = {{2, 0, 1}, {3, 5, 4}, {6, 1, 8}};
int diag = 0, anti = 0;
for (int i = 0; i < N; i++)
{
    diag += a[i][i];
    anti += a[i][N - 1 - i];
}
cout << diag << " " << anti;`,
  '15 12',
  'a[i][N − 1 − i] runs from the top-right corner to the bottom-left.',
  'Main diagonal: a[0][0] + a[1][1] + a[2][2] = 2 + 5 + 8 = 15. Other diagonal: a[0][2] + a[1][1] + a[2][0] = 1 + 5 + 6 = 12.'),
txt('c7-5', 'c7', P + C`
struct Motor
{
    int port;
    double speed;
};

int main()
{
    Motor m1 = {3, 40.5};
    Motor m2 = m1;
    m2.speed = m2.speed * 2;
    m1.port = 7;
    cout << m1.port << " " << m1.speed << " " << m2.port << " " << m2.speed;
    return 0;
}`,
  '7 40.5 3 81',
  'Motor m2 = m1; copies every member. After that, are they linked?',
  'Assigning a struct copies all its members, so m2 starts as {3, 40.5} and is separate from m1. Doubling m2.speed gives 81 and leaves m1.speed at 40.5. Changing m1.port to 7 leaves m2.port at 3.'),
txt('c7-6', 'c7', P + C`
struct Reading
{
    string label;
    int value;
};

int main()
{
    Reading r[3] = {{"left", 12}, {"front", 45}, {"right", 30}};
    int hi = 0;
    for (int i = 1; i < 3; i++)
    {
        if (r[i].value > r[hi].value)
            hi = i;
    }
    cout << r[hi].label << " " << r[hi].value;
    return 0;
}`,
  'front 45',
  'r[i].value is the value member of element i.',
  'The array index picks the struct, then the dot picks the member. The largest value is 45 at index 1, so it prints that struct\'s label and value.'),
mc('c7-7', 'c7', 'What does this print?' + C`
struct Point
{
    int x;
    int y;
};

void moveRight(Point p)
{
    p.x += 5;
}

void moveUp(Point & p)
{
    p.y += 5;
}

int main()
{
    Point a = {1, 1};
    moveRight(a);
    moveUp(a);
    cout << a.x << " " << a.y;
    return 0;
}`,
  [K`1 6`, K`6 6`, K`6 1`, K`1 1`], 0,
  'Structs are passed by value like ints, unless the parameter has an &. moveRight changes its own copy, so a.x stays 1. moveUp gets a reference, so a.y becomes 6. (Arrays are the exception: they are never copied.)', { test: { expect: true } }),

/* ---------- Classes ---------- */
txt('c8-1', 'c8', P + C`
class Song
{
private:
    string title;
    int seconds;
public:
    Song()
    {
        title = "none";
        seconds = 0;
    }
    Song(string t, int s)
    {
        title = t;
        seconds = abs(s);
    }
    int getSeconds() const
    {
        return seconds;
    }
    void setSeconds(int s)
    {
        seconds = abs(s);
    }
    string getTitle() const
    {
        return title;
    }
};

int main()
{
    Song a;
    Song b("Hey", -200);
    a.setSeconds(-95);
    cout << a.getTitle() << " " << a.getSeconds() << " ";
    cout << b.getSeconds() / 60 << ":" << b.getSeconds() % 60;
    return 0;
}`,
  'none 95 3:20',
  'Song a; uses the default constructor. The constructor and the setter both use abs.',
  'a gets title "none", then setSeconds(−95) stores 95. b stores abs(−200) = 200 seconds, and 200 / 60 = 3 with 200 % 60 = 20 left over. Setters and constructors are where a class keeps its data valid.'),
mc('c8-2', 'c8', 'What happens with this program?' + C`
class Battery
{
private:
    double voltage;
public:
    Battery()
    {
        voltage = 7.2;
    }
    double getVoltage() const
    {
        return voltage;
    }
};

int main()
{
    Battery b;
    cout << b.voltage;
    return 0;
}`,
  ['It does not compile, because voltage is private', 'It prints 7.2, the value the constructor stored in it', 'It prints 0', 'It prints garbage, because voltage was never set'], 0,
  'Private members can only be used inside the class\'s own member functions. main has to go through the public getter: cout << b.getVoltage();', { test: { err: true } }),
mc('c8-3', 'c8', 'Why is ' + K`int getSeconds() const` + ' marked const?',
  ['It promises not to change the object, so it works on a const Song', 'It makes the return value a constant that the caller cannot change', 'It makes seconds a constant that can never be changed again, even by setters', 'It makes the function run faster, but it is optional style'], 0,
  'const after the parameter list means the function does not change any member. The compiler enforces it, and only const functions can be called on a const object or through a const reference, like const Song & s.'),
txt('c8-4', 'c8', 'songs.txt contains:' + C`
Run 210
Fly 185
Sky 240` + P + C`
class Song
{
private:
    string title;
    int seconds;
public:
    Song()
    {
        title = "";
        seconds = 0;
    }
    bool input(istream & in)
    {
        in >> title >> seconds;
        return !in.fail();
    }
    void output(ostream & out) const
    {
        out << title << ": " << seconds << " s" << endl;
    }
    int getSeconds() const
    {
        return seconds;
    }
};

int main()
{
    ifstream fin("songs.txt");
    Song list[10];
    int n = 0;
    while (n < 10 && list[n].input(fin))
        n++;
    int longest = 0;
    for (int i = 1; i < n; i++)
    {
        if (list[i].getSeconds() > list[longest].getSeconds())
            longest = i;
    }
    cout << n << endl;
    list[longest].output(cout);
    fin.close();
    return 0;
}`,
  '3 Sky: 240 s',
  'input returns false once a read fails. How many times does it succeed?',
  'Three reads succeed, so n = 3. The fourth call fails at the end of the file and the loop stops without counting it. The longest is Sky at 240 s. Because output takes an ostream &, the same function can write to cout or to an ofstream.', { test: { file: 'Run 210\nFly 185\nSky 240\n', fname: 'songs.txt' } }),
txt('c8-5', 'c8', P + C`
class Wheel
{
private:
    double diameter;
    int turns;
public:
    Wheel(double d)
    {
        diameter = d;
        turns = 0;
    }
    void spin(int n)
    {
        if (n > 0)
            turns += n;
    }
    double distance() const
    {
        return 3.14 * diameter * turns;
    }
};

int main()
{
    Wheel w(10);
    w.spin(3);
    w.spin(-2);
    w.spin(2);
    cout << w.distance();
    return 0;
}`,
  '157',
  'spin ignores anything that is not positive.',
  'turns = 3 + 2 = 5 (the −2 is ignored). 3.14 × 10 × 5 = 157, and cout prints a whole-number double without a decimal point. The object remembers turns between calls, which a plain function could not.'),
mc('c8-6', 'c8', 'This class has only one constructor:' + C`
class Wheel
{
private:
    double diameter;
    int turns;
public:
    Wheel(double d)
    {
        diameter = d;
        turns = 0;
    }
    double distance() const
    {
        return 3.14 * diameter * turns;
    }
};` + 'What happens to ' + K`Wheel spare;` + '?',
  ['It does not compile: there is no Wheel() constructor', 'spare gets diameter 0 and turns 0 automatically', 'spare is created, but its members hold garbage values', 'It compiles, but calling spare.distance() crashes the program'], 0,
  'C++ only writes a default constructor for you when the class has no constructors at all. Once you write Wheel(double), Wheel spare; and Wheel arr[5]; both need a Wheel() you write yourself.', { test: { err: true, pre: 'class Wheel { double diameter; int turns; public: Wheel(double d) { diameter = d; turns = 0; } };', code: 'Wheel spare;' } }),
txt('c8-7', 'c8', P + C`
class Sensor
{
private:
    int port;
    int value;
public:
    Sensor()
    {
        port = 0;
        value = -1;
    }
    void setPort(int p)
    {
        port = p;
    }
    void setValue(int v)
    {
        value = abs(v);
    }
    int getPort() const
    {
        return port;
    }
    int getValue() const
    {
        return value;
    }
};

int main()
{
    Sensor s[4];
    for (int i = 0; i < 4; i++)
    {
        s[i].setPort(i + 1);
        if (i % 2 == 0)
            s[i].setValue(i * 10 - 15);
    }
    for (int i = 0; i < 4; i++)
        cout << s[i].getPort() << ":" << s[i].getValue() << " ";
    return 0;
}`,
  '1:15 2:-1 3:5 4:-1',
  'Every element starts from the default constructor. Only even i gets a new value.',
  'Sensor s[4]; runs Sensor() four times, so every value starts at −1. i = 0 sets abs(−15) = 15 and i = 2 sets abs(5) = 5. Elements 1 and 3 keep −1. Every element gets its port.'),
order('c8-8', 'c8', 'Write a class Battery with a private voltage, a default constructor that sets it to 0, a const getter, and a setter that stores the size of the value given (no negatives). Some tiles are decoys.',
  ['class Battery\n{',
   'private:\n    double voltage;',
   'public:\n    Battery()\n    {\n        voltage = 0;\n    }',
   '    double getVoltage() const\n    {\n        return voltage;\n    }',
   '    void setVoltage(double v)\n    {\n        voltage = abs(v);\n    }',
   '};'],
  ['}', '    void getVoltage() const\n    {\n        return voltage;\n    }'],
  'Data goes under private and the functions under public. A getter returns the member\'s type and is const. A class definition ends with }; and leaving out the semicolon is a classic compile error.',
  { code: true, label: 'Your code, top to bottom', test: { top: true } }),

/* ---------- Class files and operators ---------- */
mc('c9-1', 'c9', 'Song.h starts with ' + K`#ifndef SONG_H` + ' and ' + K`#define SONG_H` + ', and ends with ' + K`#endif` + '. Why?',
  ['So the class is not defined twice if the header is included twice', 'So that Song.cpp is always compiled before main.cpp is compiled', 'So that every member of Song becomes private unless marked public', 'So that other files can use the class without writing #include'], 0,
  'The first time the file is read, SONG_H is not defined, so the class goes in and SONG_H gets defined. If the same file is included again, through another header for example, everything is skipped. Defining a class twice is a compile error.'),
mc('c9-2', 'c9', 'A class is split into Song.h, Song.cpp and main.cpp. Where does this go?' + C`
int Song::getSeconds() const
{
    return seconds;
}`,
  ['Song.cpp', 'Song.h, inside the class', 'main.cpp, before main', 'Any of the three files'], 0,
  'Song.h holds the class declaration: members and function prototypes. Song.cpp includes "Song.h" and defines each function with Song:: in front. main.cpp also includes "Song.h" and only uses the class.'),
mc('c9-3', 'c9', 'What happens with this code?' + C`
class Song
{
private:
    int seconds;
public:
    Song();
    int getSeconds() const;
};

Song::Song()
{
    seconds = 0;
}

int getSeconds() const
{
    return seconds;
}

int main()
{
    Song s;
    cout << s.getSeconds();
    return 0;
}`,
  ['It does not compile: getSeconds needs Song:: in front', 'It compiles and prints 0, the value from the constructor', 'It compiles and prints a garbage value for seconds', 'It compiles, but the free getSeconds is never called'], 0,
  'Without Song:: the compiler reads a new free function called getSeconds. A free function cannot be const and cannot see seconds, so it is an error. Every member defined outside the class needs ClassName:: before its name.', { test: { err: true } }),
txt('c9-4', 'c9', P + C`
class Box
{
private:
    int w, h;
public:
    Box(int width, int height);
    int area() const;
    void grow(int amount);
};

Box::Box(int width, int height)
{
    w = width;
    h = height;
}

int Box::area() const
{
    return w * h;
}

void Box::grow(int amount)
{
    w += amount;
    h += amount;
}

int main()
{
    Box b(2, 3);
    cout << b.area() << " ";
    b.grow(2);
    cout << b.area();
    return 0;
}`,
  '6 20',
  'grow adds to both sides, not to the area.',
  'At first the area is 2 × 3 = 6. grow(2) makes it 4 × 5, so the area becomes 20. Box:: means these definitions belong to the class, so they can use w and h directly.'),
txt('c9-5', 'c9', P + C`
class Vec
{
private:
    int x, y;
public:
    Vec(int a, int b)
    {
        x = a;
        y = b;
    }
    Vec operator+(const Vec & other) const
    {
        return Vec(x + other.x, y + other.y);
    }
    bool operator==(const Vec & other) const
    {
        return x == other.x && y == other.y;
    }
    void output(ostream & out) const
    {
        out << "(" << x << "," << y << ")";
    }
};

int main()
{
    Vec a(1, 2), b(3, -1);
    Vec c = a + b + a;
    c.output(cout);
    cout << " " << (c == Vec(5, 3)) << " " << (a == b);
    return 0;
}`,
  '(5,3) 1 0',
  'a + b calls a.operator+(b). A bool prints as 1 or 0.',
  'a + b = (4, 1), then + a gives (5, 3). c == Vec(5, 3) is true, which cout prints as 1. a == b is false, printed as 0. In a member operator the left operand is the object itself and the right one is the parameter.'),
txt('c9-6', 'c9', P + C`
class Time
{
private:
    int mins, secs;
public:
    Time(int m, int s)
    {
        mins = m;
        secs = s;
    }
    Time operator+(const Time & t) const
    {
        int total = (mins + t.mins) * 60 + secs + t.secs;
        return Time(total / 60, total % 60);
    }
    void output(ostream & out) const
    {
        out << mins << "m" << secs << "s";
    }
};

ostream & operator<<(ostream & out, const Time & t)
{
    t.output(out);
    return out;
}

int main()
{
    Time a(3, 45), b(1, 30);
    cout << a + b << " " << a;
    return 0;
}`,
  '5m15s 3m45s',
  'Add everything in seconds first, then split it into minutes and seconds.',
  'total = 4 × 60 + 75 = 315 s, which is 5 min 15 s. operator<< lets you cout a Time directly. It is a free function because the left operand is cout, not a Time. a itself is unchanged, since + made a new object.'),
mc('c9-7', 'c9', 'Why does ' + K`ostream & operator<<(ostream & out, const Time & t)` + ' return out?',
  ['So that calls chain: cout << a << " " << b', 'Because every operator has to return something', 'So the Time object gets printed twice', 'To close the stream after printing'], 0,
  'cout << a << b runs as (cout << a) << b. The first call has to hand back the same stream, by reference, so the next << has something to print to. A void operator<< would only allow one item per statement.'),
mc('c9-8', 'c9', 'Inside class Song, which declaration lets you write ' + K`if (s1 < s2)` + ' for two Song objects?',
  [K`bool operator<(const Song & other) const;`, K`bool operator<(const Song & a, const Song & b) const;`, K`Song operator<(Song other);`, K`bool <(const Song & other) const;`], 0,
  'A member operator takes one parameter: the right operand. The left one is the object itself. It should return bool for a comparison, take a const reference so nothing is copied, and be const because it changes nothing.'),
order('c9-9', 'c9', 'Class Money has private int dollars and int cents, and declares ' + K`Money operator+(const Money & other) const;` + '. Define it outside the class so that cents never goes over 99. Some tiles are decoys.',
  ['Money Money::operator+(const Money & other) const\n{',
   '    int total = (dollars + other.dollars) * 100 + cents + other.cents;',
   '    return Money(total / 100, total % 100);',
   '}'],
  ['Money operator+(const Money & other) const\n{', '    return Money(dollars + other.dollars, cents + other.cents);'],
  'Outside the class, the name needs Money:: in front, after the return type. Adding dollars and cents separately can give 150 cents, so convert to cents, add, then split with / 100 and % 100.',
  { code: true, label: 'Your code, top to bottom', test: { top: true, pre: 'class Money\n{\n    int dollars, cents;\npublic:\n    Money(int d, int c) { dollars = d; cents = c; }\n    Money operator+(const Money & other) const;\n};' } }),

/* ---------- more practice: arrays, structs, classes, operators ---------- */
txt('c6-8', 'c6', W + C`
int v[6] = {3, 8, 5, 12, 7, 4};
int evens = 0, sum = 0;
for (int i = 0; i < 6; i++)
{
    if (v[i] % 2 == 0)
    {
        evens++;
        sum += v[i];
    }
}
cout << evens << " " << sum;`,
  '3 24',
  'v[i] % 2 == 0 tests the value, not the index.',
  'The even values are 8, 12 and 4: three of them, adding to 24.'),
txt('c6-9', 'c6', W + C`
int a[5] = {10, 20, 30, 40, 50};
int first = a[0];
for (int i = 0; i < 4; i++)
    a[i] = a[i + 1];
a[4] = first;
for (int i = 0; i < 5; i++)
    cout << a[i] << " ";`,
  '20 30 40 50 10',
  'Each element takes the value of the one after it. What happens to the old a[0]?',
  'The loop shifts everything one place left, and the saved first value goes on the end: a rotation. The loop stops at i < 4 so a[i + 1] never reads past a[4].'),
txt('c6-10', 'c6', P + C`
int find(const int arr[], int size, int target)
{
    for (int i = 0; i < size; i++)
    {
        if (arr[i] == target)
            return i;
    }
    return -1;
}

int main()
{
    int data[5] = {7, 2, 9, 2, 5};
    cout << find(data, 5, 2) << " " << find(data, 5, 4);
    return 0;
}`,
  '1 -1',
  'return leaves the function immediately, at the first match.',
  'The first 2 is at index 1, so the search stops there. 4 is not in the array, so the loop finishes and the function returns −1, a common "not found" signal.'),
mc('c6-11', 'c6', 'Why does the parameter in ' + K`int find(const int arr[], int size, int target)` + ' say const?',
  ['The function promises not to change the array', 'It makes a copy of the array so the original stays safe', 'It fixes the size of the array so it cannot grow', 'It is required on every array parameter in C++'], 0,
  'Arrays are never copied into functions, so a function could change the caller\'s array. const turns any accidental change, like arr[i] = 0, into a compile error.'),
txt('c6-12', 'c6', W + C`
int a[5] = {1, 2, 3, 4, 5};
for (int i = 1; i < 5; i++)
    a[i] += a[i - 1];
cout << a[2] << " " << a[4];`,
  '6 15',
  'Each element adds the already updated element before it.',
  'The array becomes the running totals {1, 3, 6, 10, 15}, so a[2] = 6 and a[4] = 15.'),
mc('c6-13', 'c6', 'What happens with this code?' + C`
int a[3] = {1, 2, 3};
int b[3];
b = a;`,
  ['It does not compile: arrays cannot be assigned', 'b becomes a separate copy of a, holding {1, 2, 3}', 'b and a now share the same memory', 'It compiles, but b is left holding garbage'], 0,
  'Unlike structs, arrays cannot be assigned with =. Use for (int i = 0; i < 3; i++) b[i] = a[i];', { test: { err: true } }),

txt('c7-8', 'c7', W + C`
const int NUM_R = 2, NUM_C = 3;
int g[NUM_R][NUM_C] = {{4, 1, 7}, {2, 6, 3}};
for (int c = 0; c < NUM_C; c++)
{
    int colSum = 0;
    for (int r = 0; r < NUM_R; r++)
        colSum += g[r][c];
    cout << colSum << " ";
}`,
  '6 7 10',
  'The outer loop is now the column, so each pass adds down one column.',
  'Column 0: 4 + 2 = 6. Column 1: 1 + 6 = 7. Column 2: 7 + 3 = 10. Swapping which loop is outside switches between row totals and column totals.'),
txt('c7-9', 'c7', W + C`
const int NUM_R = 3, NUM_C = 3;
int m[NUM_R][NUM_C] = {{5, 9, 2}, {8, 1, 9}, {3, 7, 4}};
int bestR = 0, bestC = 0;
for (int r = 0; r < NUM_R; r++)
{
    for (int c = 0; c < NUM_C; c++)
    {
        if (m[r][c] > m[bestR][bestC])
        {
            bestR = r;
            bestC = c;
        }
    }
}
cout << bestR << "," << bestC;`,
  '0,1',
  'There are two 9s. Which one is found first, and does the second beat it?',
  'Row by row, the first 9 is at row 0, column 1. The 9 at (1, 2) is not greater than 9, so the position stays 0,1.'),
txt('c7-10', 'c7', P + C`
struct Robot
{
    string name;
    int x, y;
};

void drive(Robot & r, int dx, int dy)
{
    r.x += dx;
    r.y += dy;
}

int main()
{
    Robot bot = {"Rex", 0, 0};
    drive(bot, 3, 1);
    drive(bot, -1, 4);
    cout << bot.name << " " << bot.x << " " << bot.y;
    return 0;
}`,
  'Rex 2 5',
  'Robot & r means the function changes the caller\'s struct.',
  'x = 0 + 3 − 1 = 2 and y = 0 + 1 + 4 = 5. Without the &, drive would move a copy and bot would stay at 0 0.'),
mc('c7-11', 'c7', 'What does this print?' + C`
struct Point
{
    int x;
    int y;
};

Point mid(Point a, Point b)
{
    Point m = {(a.x + b.x) / 2, (a.y + b.y) / 2};
    return m;
}

int main()
{
    Point p = mid({0, 0}, {5, 3});
    cout << p.x << " " << p.y;
    return 0;
}`,
  [K`2 1`, K`2.5 1.5`, K`3 2`, 'It does not compile'], 0,
  'A function can return a whole struct. The members are ints, so 5 / 2 = 2 and 3 / 2 = 1: integer division drops the decimals.', { test: { expect: true } }),
txt('c7-12', 'c7', P + C`
const int NUM_C = 3;

int rowTotal(const int g[][NUM_C], int row)
{
    int t = 0;
    for (int c = 0; c < NUM_C; c++)
        t += g[row][c];
    return t;
}

int main()
{
    int g[2][NUM_C] = {{1, 2, 3}, {4, 5, 6}};
    cout << rowTotal(g, 1) - rowTotal(g, 0);
    return 0;
}`,
  '9',
  'Work out each row\'s total separately.',
  'Row 1 adds to 15 and row 0 adds to 6, so it prints 15 − 6 = 9. The column count NUM_C must appear in the parameter.'),
mc('c7-13', 'c7', K`Reading r[50];` + ' is an array of structs with a member value. How do you get the value of the 4th reading?',
  [K`r[3].value`, K`r.value[3]`, K`r[4].value`, K`value.r[3]`], 0,
  'The index picks the struct (the 4th is index 3), then the dot picks the member.'),

txt('c8-9', 'c8', P + C`
class Account
{
private:
    double balance;
public:
    Account(double start)
    {
        balance = start;
    }
    bool withdraw(double amt)
    {
        if (amt > balance)
            return false;
        balance -= amt;
        return true;
    }
    double getBalance() const
    {
        return balance;
    }
};

int main()
{
    Account a(50);
    bool first = a.withdraw(20);
    bool second = a.withdraw(40);
    cout << first << " " << second << " " << a.getBalance();
    return 0;
}`,
  '1 0 30',
  'A bool prints as 1 or 0. Track the balance after each call.',
  'The first withdrawal works: 50 − 20 = 30. The second asks for 40 &gt; 30, so it returns false and leaves the balance at 30. The class refuses to go negative, which plain variables could not enforce.'),
mc('c8-10', 'c8', 'Using this class:' + C`
class Account
{
private:
    double balance;
public:
    Account(double start)
    {
        balance = start;
    }
    bool withdraw(double amt)
    {
        if (amt > balance)
            return false;
        balance -= amt;
        return true;
    }
    double getBalance() const
    {
        return balance;
    }
};

const Account c(100);` + 'Which line compiles?',
  [K`cout << c.getBalance();`, K`cout << c.withdraw(5);`, K`c.balance = c.balance - 5;`, 'None of them'], 0,
  'A const object can only call const member functions. getBalance is const, withdraw changes the object so it is not, and balance is private anyway.'),
txt('c8-11', 'c8', P + C`
class Counter
{
private:
    int n;
public:
    Counter()
    {
        n = 0;
    }
    void tick()
    {
        n++;
    }
    int get() const
    {
        return n;
    }
};

void tickTwice(Counter c)
{
    c.tick();
    c.tick();
}

void tickThrice(Counter & c)
{
    c.tick();
    c.tick();
    c.tick();
}

int main()
{
    Counter k;
    tickTwice(k);
    tickThrice(k);
    k.tick();
    cout << k.get();
    return 0;
}`,
  '4',
  'Objects are passed like ints: copied unless the parameter has an &.',
  'tickTwice ticks a copy, so k is still 0. tickThrice gets a reference: 3. Then k.tick() makes 4.'),
txt('c8-12', 'c8', P + C`
class Motor
{
private:
    int power;
public:
    Motor()
    {
        power = 0;
    }
    void setPower(int p)
    {
        if (p > 100)
            power = 100;
        else if (p < -100)
            power = -100;
        else
            power = p;
    }
    int getPower() const
    {
        return power;
    }
};

int main()
{
    Motor m;
    m.setPower(150);
    cout << m.getPower() << " ";
    m.setPower(-30);
    cout << m.getPower() << " ";
    m.setPower(-250);
    cout << m.getPower();
    return 0;
}`,
  '100 -30 -100',
  'The setter clamps the value into −100 to 100.',
  '150 is capped at 100, −30 is allowed, and −250 is capped at −100. Because power is private, every change goes through this check.'),
mc('c8-13', 'c8', 'What is the return type of a constructor?',
  ['It has none: not even void', 'void', 'The class type', 'bool, to say whether it worked'], 0,
  'A constructor has the class\'s name and no return type. Writing void Rect(...) makes an ordinary member function called Rect, not a constructor.'),
order('c8-14', 'c8', 'Write a class Rect with private width and height, a constructor that takes both, and a const function area(). Some tiles are decoys.',
  ['class Rect\n{',
   'private:\n    double w, h;',
   'public:\n    Rect(double width, double height)\n    {\n        w = width;\n        h = height;\n    }',
   '    double area() const\n    {\n        return w * h;\n    }',
   '};'],
  ['    void Rect(double width, double height)\n    {\n        w = width;\n        h = height;\n    }', '    double area()\n    {\n        w = w * h;\n        return w;\n    }'],
  'A constructor has no return type. area() only reads the members, so it is const and must not change w.',
  { code: true, label: 'Your code, top to bottom', test: { top: true } }),

txt('c9-10', 'c9', P + C`
class Vec
{
private:
    int x, y;
public:
    Vec(int a, int b)
    {
        x = a;
        y = b;
    }
    Vec operator-(const Vec & o) const
    {
        return Vec(x - o.x, y - o.y);
    }
    Vec operator*(int k) const
    {
        return Vec(x * k, y * k);
    }
    int dot(const Vec & o) const
    {
        return x * o.x + y * o.y;
    }
};

int main()
{
    Vec a(3, 4), b(1, 2);
    Vec c = (a - b) * 3;
    cout << c.dot(Vec(1, 1));
    return 0;
}`,
  '12',
  'Do the brackets first, then the scaling, then the dot product.',
  'a − b = (2, 2), times 3 is (6, 6), and the dot product with (1, 1) is 6 + 6 = 12. operator* takes an int on the right, so (a − b) * 3 works but 3 * (a − b) would not.'),
txt('c9-11', 'c9', P + C`
class Card
{
private:
    int rank;
    char suit;
public:
    Card(int r, char s)
    {
        rank = r;
        suit = s;
    }
    bool operator==(const Card & o) const
    {
        return rank == o.rank && suit == o.suit;
    }
    bool operator!=(const Card & o) const
    {
        return rank != o.rank || suit != o.suit;
    }
};

int main()
{
    Card a(10, 'H'), b(10, 'S'), c(10, 'H');
    cout << (a == c) << (a != b) << (b == c);
    return 0;
}`,
  '110',
  'Each comparison prints 1 or 0, with no spaces between them.',
  'a and c match in rank and suit: 1. a and b differ in suit: a != b is 1. b and c differ: 0.'),
mc('c9-12', 'c9', 'Why is the parameter in ' + K`Vec operator+(const Vec & other) const` + ' a const reference?',
  ['It avoids a copy and promises not to change other', 'Operators must always take reference parameters', 'It makes the result of the addition const', 'It lets the operator change other in place'], 0,
  'A reference avoids a copy, and const promises other is only read. The const at the end promises the left operand is not changed either.'),
txt('c9-13', 'c9', P + C`
class Song
{
private:
    string title;
    int secs;
public:
    Song()
    {
        title = "";
        secs = 0;
    }
    Song(string t, int s)
    {
        title = t;
        secs = s;
    }
    bool operator<(const Song & o) const
    {
        return secs < o.secs;
    }
    string getTitle() const
    {
        return title;
    }
};

int main()
{
    Song list[4] = {Song("Glow", 200), Song("Rush", 145), Song("Echo", 310), Song("Spin", 145)};
    int best = 0;
    for (int i = 1; i < 4; i++)
    {
        if (list[i] < list[best])
            best = i;
    }
    cout << list[best].getTitle();
    return 0;
}`,
  'Rush',
  'operator< compares lengths. Is Spin shorter than Rush?',
  'Rush (145) is the first shortest song. Spin is also 145, but 145 &lt; 145 is false, so best stays at Rush. Overloading &lt; lets the min-search code read naturally.'),
mc('c9-14', 'c9', 'Why write ' + K`#include "Song.h"` + ' with quotes instead of ' + K`#include <Song.h>` + '?',
  ['Quotes search your project\'s folder first', 'Quotes make the header private to this file', 'Angle brackets are only allowed in .cpp files', 'There is no difference between the two at all'], 0,
  'Angle brackets search the system\'s standard library folders (like &lt;iostream&gt;). Quotes search next to your source files first, which is where Song.h lives.'),
order('c9-15', 'c9', 'Class Vec has a member ' + K`void output(ostream & out) const` + '. Write operator<< so that ' + K`cout << v;` + ' works. Some tiles are decoys.',
  ['ostream & operator<<(ostream & out, const Vec & v)\n{',
   '    v.output(out);',
   '    return out;',
   '}'],
  ['void operator<<(ostream & out, const Vec & v)\n{', '    return v;'],
  'operator<< is a free function because cout is on the left. It returns the stream by reference so calls can chain, like cout << a << b.',
  { code: true, label: 'Your code, top to bottom', test: { top: true, pre: '#include <iostream>\nusing namespace std;\nclass Vec\n{\n    int x, y;\npublic:\n    Vec(int a, int b) { x = a; y = b; }\n    void output(ostream & out) const { out << "(" << x << "," << y << ")"; }\n};' } }),

mc('c9-16', 'c9', 'A class\'s input function prints a prompt only when it reads from the keyboard:' + C`
bool input(istream & in)
{
    if (&in == &cin)
        cout << "Enter title and seconds: ";
    in >> title >> seconds;
    return !in.fail();
}` + 'Why does the check need both ampersands?',
  ['It compares addresses: is in the same stream object as cin?', 'It checks whether in and cin have read the same data so far', 'The & turns in into a reference, so it can be compared with cin', 'Without them it still compiles, but the prompt always prints'], 0,
  'Two streams cannot be compared with ==: there is no ' + K`==` + ' for istream objects, so ' + K`in == cin` + ' does not compile. ' + K`&in` + ' is the address of the stream that in refers to (a reference has the same address as the caller\'s object), and ' + K`&cin` + ' is the address of cin. They are equal only when the caller passed cin, so reading from an ifstream skips the prompt.',
  { test: { err: true, top: true, pre: 'class Song\n{\n    string title;\n    int seconds;\npublic:', code: 'bool input(istream & in)\n{\n    if (in == cin)\n        cout << "Enter title and seconds: ";\n    in >> title >> seconds;\n    return !in.fail();\n}\n};\nint main() { return 0; }' } }),

/* ---------- Pointers and dynamic memory ---------- */
txt('c10-1', 'c10', W + C`
int x = 5;
int * p = &x;
*p = *p + 3;
x = x * 2;
cout << x << " " << *p;`,
  '16 16',
  'p holds the address of x, so *p and x are the same box in memory.',
  '*p = *p + 3 changes x itself to 8. Then x = x * 2 makes it 16. *p reads whatever is at x\'s address, so it is also 16. & gives an address, and * in front of a pointer follows it.'),
mc('c10-2', 'c10', 'After ' + K`int x = 9;` + ' and ' + K`int * p = &x;` + ', what is stored in p?',
  ['The address of x', 'A copy of the value 9', 'A second name for x, like a reference', 'Nothing until p is dereferenced with *p'], 0,
  'A pointer variable stores a memory address. & in front of a variable gives its address, so p holds where x lives. *p follows that address and gets 9. (In a declaration, int * p means "p is a pointer to an int".)'),
txt('c10-3', 'c10', W + C`
int a = 3, b = 7;
int * p = &a;
int * q = &b;
*p += *q;
p = q;
*p = 1;
cout << a << " " << b << " " << *q;`,
  '10 1 1',
  'p = q copies an address, not a value. After it, which variable does p point to?',
  '*p += *q adds b into a: a = 10. p = q makes p point at b too, so *p = 1 changes b, not a. *q also reads b, which is now 1. Without a * you change where a pointer points; with a * you change the value it points to.'),
txt('c10-4', 'c10', P + C`
struct Robot
{
    string name;
    int x, y;
};

int main()
{
    Robot a = {"Rex", 1, 2};
    Robot * p = &a;
    p->x += 4;
    (*p).y = p->x * 2;
    cout << a.name << " " << a.x << " " << a.y;
    return 0;
}`,
  'Rex 5 10',
  'p->x means (*p).x: the x member of the struct p points to.',
  'p points at a, so p->x += 4 makes a.x = 5, and (*p).y = 5 × 2 = 10 sets a.y. The arrow is shorthand for dereference-then-dot. The brackets in (*p).y matter, because . binds tighter than *.'),
mc('c10-5', 'c10', 'Using this class:' + C`
class Song
{
    string title;
    int seconds;
public:
    Song(string t, int s) { title = t; seconds = s; }
    string getTitle() const { return title; }
};` + K`Song s("Hey", 200);` + ' and ' + K`Song * p = &s;` + ' Which line calls getTitle on s through p?',
  [K`cout << p->getTitle();`, K`cout << p.getTitle();`, K`cout << *p.getTitle();`, K`cout << &p->getTitle();`], 0,
  'With a pointer to an object, use -> to reach its members. p.getTitle() fails because p is a pointer, not a Song. *p.getTitle() means *(p.getTitle()) since . goes first, so it fails too. (*p).getTitle() would also work.',
  { test: { code: 'class Song\n{\n    string title;\n    int seconds;\npublic:\n    Song(string t, int s) { title = t; seconds = s; }\n    string getTitle() const { return title; }\n};\nint main()\n{\n    Song s("Hey", 200);\n    Song * p = &s;\n    cout << p->getTitle();\n    return 0;\n}', out: 'Hey' } }),
txt('c10-6', 'c10', P + C`
void byValue(int n)
{
    n += 10;
}

void byRef(int & n)
{
    n += 100;
}

void byPtr(int * n)
{
    *n += 1000;
}

int main()
{
    int a = 1;
    byValue(a);
    byRef(a);
    byPtr(&a);
    cout << a;
    return 0;
}`,
  '1101',
  'Which of the three functions can reach the caller\'s a?',
  'byValue changes a copy, so nothing happens to a. byRef gets a reference: a = 101. byPtr gets a\'s address and changes what is there with *n: a = 1101. A pointer parameter does the same job as a reference, but the caller passes &a and the function writes *n.'),
txt('c10-7', 'c10', P + C`
void report(const int * p)
{
    if (p == nullptr)
        cout << "none ";
    else
        cout << *p << " ";
}

int main()
{
    int k = 7;
    int * a = nullptr;
    report(a);
    a = &k;
    k++;
    report(a);
    return 0;
}`,
  'none 8',
  'nullptr means "points at nothing". Check it before using *p.',
  'The first call gets nullptr, so it prints none instead of dereferencing it (which would crash). Then a points at k, and k++ makes it 8 before the second call reads it. Always test a pointer against nullptr before following it if it might be empty.'),
txt('c10-8', 'c10', W + C`
int * p = new int;
*p = 12;
int * q = p;
*q += 5;
cout << *p << " ";
delete p;
p = nullptr;
cout << (p == nullptr);`,
  '17 1',
  'new makes one int with no name. p and q both hold its address.',
  'new int creates an int on the heap and returns its address. q = p copies the address, so *q += 5 changes the same int to 17. delete frees it, and setting p = nullptr marks p as empty, so p == nullptr prints 1. Every new needs exactly one delete.'),
txt('c10-9', 'c10', 'data.txt contains:' + C`
4
3 9 2 6` + P + C`
int main()
{
    ifstream fin("data.txt");
    int n = 0;
    fin >> n;
    int * vals = new int[n];
    for (int i = 0; i < n; i++)
        fin >> vals[i];
    int sum = 0;
    for (int i = 0; i < n; i++)
        sum += vals[i];
    int above = 0;
    for (int i = 0; i < n; i++)
    {
        if (vals[i] * n > sum)
            above++;
    }
    cout << n << " " << sum << " " << above;
    delete [] vals;
    fin.close();
    return 0;
}`,
  '4 20 2',
  'The first number is the size. ' + K`vals[i] * n > sum` + ' is the same test as ' + K`vals[i] > sum / n` + ' without integer division.',
  'n = 4 is only known once the file is read, so the array is made with new int[n]. The sum is 20 and the average is 5, so 9 and 6 are above it: 2. A dynamic array is used exactly like a normal one, and it is freed with delete [] because it was made with new [].', { test: { file: '4\n3 9 2 6\n', fname: 'data.txt' } }),
mc('c10-10', 'c10', K`double * a = new double[n];` + ' Which line correctly frees the array when you are done with it?',
  [K`delete [] a;`, K`delete a;`, K`delete a[n];`, K`a = nullptr;`], 0,
  'Memory from new [] must be freed with delete [], and memory from plain new with plain delete. Mixing them is undefined behaviour. Setting a = nullptr alone frees nothing: the array is lost and leaks.'),
mc('c10-11', 'c10', 'This function is called 1000 times in a loop. What is wrong with it?' + C`
void printLast(int n)
{
    int * temp = new int[n];
    for (int i = 0; i < n; i++)
        temp[i] = i * i;
    cout << temp[n - 1] << endl;
}`,
  ['Each call leaks its array: it is never deleted', 'It does not compile: new needs a constant size', 'temp[n - 1] reads one element past the end', 'Nothing: temp is freed when printLast returns'], 0,
  'The pointer temp disappears when the function returns, but the array it pointed to does not. Nothing can free it any more, so each call leaks n ints. Add delete [] temp; before the closing brace. new [] with a size known only at run time is fine, and temp[n − 1] is the last valid element.'),
mc('c10-12', 'c10', 'What happens here?' + C`
int * p = new int;
*p = 5;
int * q = p;
delete p;
p = nullptr;
cout << *q;`,
  ['Undefined behaviour: q holds a freed address', 'It prints 5, because q kept its own copy of the int', 'It prints 0, because delete clears the memory', 'It does not compile, because q was deleted as well'], 0,
  'q is a dangling pointer: it holds the address of memory that has already been freed. p = nullptr only changes p, not q. Reading *q might print 5, garbage, or crash; none of it is guaranteed. After delete, set every pointer to that memory to nullptr, or stop using them.'),
txt('c10-13', 'c10', W + C`
int a[5] = {2, 4, 6, 8, 10};
int * p = a;
cout << *(p + 2) << " ";
p++;
cout << p[2] << " " << *p + 1;`,
  '6 8 5',
  'An array name used as a value is the address of element 0. p[i] is *(p + i). Does *p + 1 add to the address or to the value?',
  'p starts at a[0], so *(p + 2) is a[2] = 6. p++ moves p to a[1]. Now p[2] is a[3] = 8, and *p + 1 is the value a[1] plus 1 = 5, because * goes before +. *(p + 1) would have been 6.'),
txt('c10-14', 'c10', P + C`
class Sensor
{
private:
    int port;
    int value;
public:
    Sensor()
    {
        port = 0;
        value = 0;
    }
    void setup(int p, int v)
    {
        port = p;
        value = v;
    }
    int getPort() const
    {
        return port;
    }
    bool beats(const Sensor * other) const
    {
        if (other == nullptr)
            return true;
        return value > other->value;
    }
};

int main()
{
    int n = 4;
    Sensor * s = new Sensor[n];
    for (int i = 0; i < n; i++)
        s[i].setup(i + 1, (i * 7 + 3) % 5);
    Sensor * best = nullptr;
    for (int i = 0; i < n; i++)
    {
        if (s[i].beats(best))
            best = &s[i];
    }
    cout << best->getPort();
    delete [] s;
    return 0;
}`,
  '4',
  'Work out the four values first: (i × 7 + 3) % 5 for i = 0 to 3.',
  'The values are 3, 0, 2 and 4. best starts as nullptr, so s[0] beats it. 0 and 2 do not beat 3, but 4 does, so best ends at s[3], port 4. new Sensor[n] runs the default constructor for every element. Inside a member function, other->value can read the other object\'s private data because it is the same class.'),
order('c10-15', 'c10', 'n is an int that was read at run time. Make a dynamic array of n ints holding the squares 0, 1, 4, ..., print the last one, then free the memory and leave no dangling pointer. Some tiles are decoys.',
  ['int * squares = new int[n];',
   'for (int i = 0; i < n; i++)\n    squares[i] = i * i;',
   'cout << squares[n - 1];',
   'delete [] squares;',
   'squares = nullptr;'],
  ['int squares[n];', 'int squares = new int[n];', 'delete squares;'],
  'new int[n] returns the address of the first element, so it goes into an int *. A plain int squares[n] needs a constant size in standard C++. Memory from new [] is freed with delete [], and setting the pointer to nullptr afterwards means it cannot be used by mistake.',
  { code: true, label: 'Your code, top to bottom', test: { pre: 'int n = 5;' } }),

txt('w-1', 'tw', W + C`
cout << 7 / 2 << " " << 7 % 2;`, '3 1', 'Integer division drops the remainder; % gives the remainder.', '7 / 2 = 3 with remainder 1.'),
txt('w-2', 'tw', W + C`
int x = 5;
x += 3;
cout << x;`, '8', 'x += 3 means x = x + 3.', '5 + 3 = 8.'),
mc('w-3', 'tw', 'What is the index of the last element of ' + K`int a[10];` + '?', ['9', '10', '11', '1'], 0, 'Indexes start at 0, so a 10-element array runs from a[0] to a[9].'),
txt('w-4', 'tw', W + C`
for (int i = 0; i < 3; i++)
    cout << i;`, '012', 'The loop stops before i reaches 3.', 'i takes the values 0, 1 and 2, printed with no spaces.'),
mc('w-5', 'tw', 'What does this print?' + C`
cout << (3 > 2 && 1 > 2);`, [K`0`, K`1`, K`true`, K`false`], 0, '1 &gt; 2 is false, and && needs both sides true. cout prints false as 0.', { test: { expect: true } }),
txt('w-6', 'tw', W + C`
double d = 7 / 2;
cout << d;`, '3', 'Which division happens first: int or double?', '7 / 2 is integer division, giving 3, which is then stored as 3.0 and printed as 3. Write 7.0 / 2 to get 3.5.'),
mc('w-7', 'tw', 'Which keyword makes a class member usable only inside the class\'s own functions?', ['private', 'public', 'const', 'virtual'], 0, 'private hides data so only member functions can touch it. public members are open to everyone.'),
mc('w-8', 'tw', 'What does the & do in ' + K`void addOne(int & x)` + '?', ['x is the caller\'s variable, so changes stick', 'x is a separate copy of the caller\'s variable', 'x can never be changed inside the function body', 'It prints the address of x'], 0, 'A reference parameter is another name for the caller\'s variable. Without &, the function works on a copy.'),
txt('w-9', 'tw', W + C`
string s = "Hi";
s += "!";
cout << s.length();`, '3', '+= adds characters to the end.', 's becomes "Hi!", which has 3 characters.'),
mc('w-10', 'tw', 'What does ' + K`#include <fstream>` + ' give you?', ['ifstream and ofstream, for files', 'cout and cin, for the console', 'The string type and its functions', 'Math functions such as sqrt and pow'], 0, 'fstream provides file streams. cout and cin come from iostream, sqrt from cmath.'),
txt('w-11', 'tw', W + C`
bool b = 0;
cout << !b;`, '1', '! flips true and false.', 'b is false, so !b is true, which cout prints as 1.'),
mc('w-12', 'tw', 'What does const after a member function\'s brackets promise, as in ' + K`int getSeconds() const` + '?', ['The function does not change the object', 'The returned value can never be changed', 'The function can only run once per object', 'Nothing: it is optional decoration for readers'], 0, 'A const member function only reads the object, and the compiler checks it. Getters should be const.')
];

/* ---------- WRITE THE CODE: whole programs, marked by Claude (separate section) ---------- */
function RAW(strs) { return dedent(rawTag(strs, [].slice.call(arguments, 1))); }
var CODE = [
  { id: 'w1', title: 'Obstacle log', mins: 15, tags: 'Files · reference parameters · decisions',
    q: '<p>A robot\'s distance sensor saved its readings to <code>readings.txt</code>. The first line is an integer <b>n</b>, followed by <b>n</b> readings in cm (decimals), one per line.</p>' +
      '<p>Write a <b>complete C++ program</b> that:</p><ol>' +
      '<li>Opens <code>readings.txt</code>. If it fails to open, outputs <code>Error opening file</code> and ends the program.</li>' +
      '<li>Uses a function you write with this exact header:<br><code>void analyze(ifstream &amp; fin, int n, double &amp; closest, int &amp; numNear)</code><br>It reads the n readings and sets <code>closest</code> to the smallest reading and <code>numNear</code> to how many readings are under 20.0 cm.</li>' +
      '<li>Back in <code>main</code>, outputs <code>Closest: X cm</code> and <code>Near readings: Y</code> on separate lines, with X to 1 decimal place.</li>' +
      '<li>If more than half of the readings are near, also outputs <code>Warning: crowded</code>.</li></ol>',
    tests: [
      { name: 'Sample file', show: true, files: [['readings.txt', '6\n35.5\n18.2\n42.0\n12.6\n19.9\n50']], out: 'Closest: 12.6 cm\nNear readings: 3' },
      { name: 'Crowded file', files: [['readings.txt', '5\n10\n25.25\n3.4\n19.99\n20']], out: 'Closest: 3.4 cm\nNear readings: 3\nWarning: crowded' },
      { name: 'Missing file', files: [], out: 'Error opening file' }
    ],
    rubric: [[1, 'Includes iostream, fstream and iomanip, and main returns an int'], [2, 'Opens the file, checks it opened, prints the error and stops if not'], [1, 'Reads n from the first line before calling analyze'],
      [3, 'analyze uses the exact header, reads n values in a loop, sets closest from a real reading (not from 0) and counts readings under 20.0'], [2, 'Prints both lines exactly, with fixed and setprecision(1)'], [1, 'Warning only when numNear is MORE than half of n (3 of 6 is not)']],
    model: RAW`
      #include <iostream>
      #include <fstream>
      #include <iomanip>
      using namespace std;

      void analyze(ifstream & fin, int n, double & closest, int & numNear)
      {
          numNear = 0;
          for (int i = 0; i < n; i++)
          {
              double r = 0;
              fin >> r;
              if (i == 0 || r < closest)
                  closest = r;
              if (r < 20.0)
                  numNear++;
          }
      }

      int main()
      {
          ifstream fin("readings.txt");
          if (!fin)
          {
              cout << "Error opening file" << endl;
              return 1;
          }
          int n = 0;
          fin >> n;
          double closest = 0;
          int numNear = 0;
          analyze(fin, n, closest, numNear);
          cout << fixed << setprecision(1);
          cout << "Closest: " << closest << " cm" << endl;
          cout << "Near readings: " << numNear << endl;
          if (numNear > n / 2.0)
              cout << "Warning: crowded" << endl;
          fin.close();
          return 0;
      }` },

  { id: 'w2', title: 'Marks report', mins: 12, tags: 'Read until end of file · counters',
    q: '<p><code>marks.txt</code> holds an <b>unknown number</b> of whole-number marks out of 100, separated by whitespace.</p>' +
      '<p>Write a <b>complete C++ program</b> that:</p><ol>' +
      '<li>Opens <code>marks.txt</code>. If it fails to open, outputs <code>Cannot open marks.txt</code> and ends the program.</li>' +
      '<li>Reads marks until the end of the file.</li>' +
      '<li>If there were no marks, outputs <code>No marks</code> and nothing else.</li>' +
      '<li>Otherwise outputs, one per line: <code>Count: </code>, <code>Average: </code> (1 decimal place), <code>Highest: </code> and <code>Failing: </code> (marks below 50).</li></ol>',
    tests: [
      { name: 'Sample file', show: true, files: [['marks.txt', '72\n45\n88\n50\n39\n91']], out: 'Count: 6\nAverage: 64.2\nHighest: 91\nFailing: 2' },
      { name: 'Empty file', files: [['marks.txt', '']], out: 'No marks' },
      { name: 'Missing file', files: [], out: 'Cannot open marks.txt' }
    ],
    rubric: [[1, 'Includes iostream, fstream and iomanip'], [2, 'Opens the file and handles a failed open'], [2, 'Loops with while (fin >> mark) or an equivalent end-of-file check that does not count the last mark twice'],
      [2, 'Count, sum, highest (started from a real mark) and failing (below 50, so 50 passes) are all correct'], [2, 'Average uses double division and prints with fixed and setprecision(1)'], [1, 'Prints only No marks when the file is empty, with no division by zero']],
    model: RAW`
      #include <iostream>
      #include <fstream>
      #include <iomanip>
      using namespace std;

      int main()
      {
          ifstream fin("marks.txt");
          if (!fin)
          {
              cout << "Cannot open marks.txt" << endl;
              return 1;
          }
          int mark = 0, count = 0, sum = 0, highest = 0, failing = 0;
          while (fin >> mark)
          {
              count++;
              sum += mark;
              if (count == 1 || mark > highest)
                  highest = mark;
              if (mark < 50)
                  failing++;
          }
          fin.close();
          if (count == 0)
          {
              cout << "No marks" << endl;
              return 0;
          }
          cout << fixed << setprecision(1);
          cout << "Count: " << count << endl;
          cout << "Average: " << static_cast<double>(sum) / count << endl;
          cout << "Highest: " << highest << endl;
          cout << "Failing: " << failing << endl;
          return 0;
      }` },

  { id: 'w3', title: 'Triangle check', mins: 12, tags: 'Functions · pass by reference · bool',
    q: '<p>Write a <b>complete C++ program</b> with these two functions:</p><ol>' +
      '<li><code>void sortThree(int &amp; a, int &amp; b, int &amp; c)</code> rearranges the three values so that a ≤ b ≤ c.</li>' +
      '<li><code>bool isTriangle(int a, int b, int c)</code> assumes a ≤ b ≤ c and returns true when the sides can form a triangle: all positive, and a + b &gt; c.</li>' +
      '<li><code>main</code> prompts with <code>Enter three side lengths: </code>, reads three ints from the keyboard, sorts them with <code>sortThree</code>, outputs <code>Sorted: a b c</code>, then outputs <code>Triangle</code> or <code>Not a triangle</code>.</li></ol>',
    tests: [
      { name: 'Sample input 7 3 5', show: true, input: '7 3 5', out: 'Enter three side lengths: Sorted: 3 5 7\nTriangle' },
      { name: 'Input 1 2 3 (flat, a + b = c)', input: '1 2 3', out: 'Enter three side lengths: Sorted: 1 2 3\nNot a triangle' },
      { name: 'Input 10 4 4', input: '10 4 4', out: 'Enter three side lengths: Sorted: 4 4 10\nNot a triangle' }
    ],
    rubric: [[2, 'sortThree takes all three by reference and really changes the caller\'s variables'], [2, 'sortThree sorts every order correctly (three compare-and-swaps, or equivalent)'], [2, 'isTriangle returns a bool, uses a strict a + b > c and checks for positive sides'],
      [2, 'main reads with cin, calls sortThree before printing, and prints Sorted: with single spaces'], [1, 'Uses the return value of isTriangle in an if to choose the message'], [1, 'Compiles: functions declared before use, correct types, return 0']],
    model: RAW`
      #include <iostream>
      using namespace std;

      void swapInts(int & x, int & y)
      {
          int temp = x;
          x = y;
          y = temp;
      }

      void sortThree(int & a, int & b, int & c)
      {
          if (a > b) swapInts(a, b);
          if (b > c) swapInts(b, c);
          if (a > b) swapInts(a, b);
      }

      bool isTriangle(int a, int b, int c)
      {
          return a > 0 && a + b > c;
      }

      int main()
      {
          int a = 0, b = 0, c = 0;
          cout << "Enter three side lengths: ";
          cin >> a >> b >> c;
          sortThree(a, b, c);
          cout << "Sorted: " << a << " " << b << " " << c << endl;
          if (isTriangle(a, b, c))
              cout << "Triangle" << endl;
          else
              cout << "Not a triangle" << endl;
          return 0;
      }` },

  { id: 'w4', title: 'Park at the wall (VEX IQ)', mins: 15, tags: 'VEX IQ · loops · functions with parameters',
    vex: true,
    q: '<p>A VEX IQ robot is in the standard configuration: <code>LeftMotor</code>, <code>RightMotor</code>, <code>TouchLED10</code>, <code>Distance7</code>. One wheel turn moves the robot 200 mm. <code>rotateRobot(angle, speed)</code> is given; you do not write it.</p>' +
      '<p>Write a <b>complete program</b> that:</p><ol>' +
      '<li>Calls <code>configureAllSensors()</code> first.</li>' +
      '<li>Waits until the Touch LED is pressed.</li>' +
      '<li>Drives forward at 50% power until the distance sensor reads less than 150 mm, then stops.</li>' +
      '<li>Turns 90° clockwise with <code>rotateRobot(90, 40)</code>.</li>' +
      '<li>Drives forward exactly 400 mm using a function you write, <code>void driveDistance(double mm, int speed)</code>, that uses the left motor\'s encoder.</li></ol>',
    tests: [
      { name: 'Trace of the robot\'s actions', show: true, out: 'waits for the press, then drives, stops under 150 mm, turns 90, drives 400 mm (720 degrees), stops' }
    ],
    rubric: [[1, 'configureAllSensors() is the first line of main'], [2, 'Waits in a loop while the Touch LED is not pressed (with a short wait inside)'],
      [2, 'Spins BOTH motors forward at 50%, loops until objectDistance(mm) is under 150, then stops both'], [1, 'Calls rotateRobot(90, 40) instead of rewriting it'],
      [3, 'driveDistance resets the encoder with setPosition(0, degrees), converts mm to degrees as mm / 200 * 360 (720 for 400 mm, no int division), spins both motors at speed, loops until position reaches the target, stops both'], [1, 'Calls driveDistance(400, speed) with sensible parameters']],
    model: RAW`
      #include "vex.h"
      using namespace vex;

      // rotateRobot(angle, speed) is given on the exam

      void driveDistance(double mm, int speed)
      {
          double target = mm / 200 * 360;      // 200 mm per wheel turn
          LeftMotor.setPosition(0, degrees);
          LeftMotor.spin(forward, speed, percent);
          RightMotor.spin(forward, speed, percent);
          while (LeftMotor.position(degrees) < target)
          {
              wait(20, msec);
          }
          LeftMotor.stop();
          RightMotor.stop();
      }

      int main()
      {
          configureAllSensors();
          while (!TouchLED10.pressing())
          {
              wait(20, msec);
          }
          LeftMotor.spin(forward, 50, percent);
          RightMotor.spin(forward, 50, percent);
          while (Distance7.objectDistance(mm) >= 150)
          {
              wait(20, msec);
          }
          LeftMotor.stop();
          RightMotor.stop();
          rotateRobot(90, 40);
          driveDistance(400, 50);
          return 0;
      }` },
  { id: 'w5', title: 'Parts inventory (classes)', mins: 20, tags: 'Classes · arrays of objects · files',
    q: '<p>The robotics lab keeps its parts in <code>parts.txt</code>. Each line has a part name (one word), a quantity (integer) and a unit price (decimal), separated by spaces. There are at most 50 parts.</p>' +
      '<p>Write a <b>complete C++ program</b> with a class <code>Part</code> that has:</p><ol>' +
      '<li>Private members: <code>string name</code>, <code>int qty</code> and <code>double price</code>.</li>' +
      '<li>A default constructor that sets the name to an empty string and both numbers to 0.</li>' +
      '<li><code>bool input(istream &amp; in)</code>, which reads one part and returns true only if the read worked.</li>' +
      '<li><code>void output(ostream &amp; out) const</code>, which writes <code>name: qty @ $price</code> with the price to 2 decimal places, then ends the line.</li>' +
      '<li><code>double value() const</code>, which returns qty × price, and <code>int getQty() const</code>.</li></ol>' +
      '<p>In <code>main</code>: open <code>parts.txt</code> (output <code>Error opening file</code> and end if it fails), read the parts into an array of <code>Part</code>, output every part with <code>output</code>, then output <code>Total value: $X</code> (2 decimals) and <code>Low stock: N</code>, where N counts the parts with fewer than 5 in stock.</p>',
    tests: [
      { name: 'Sample file', show: true, files: [['parts.txt', 'motor 12 24.99\nbumper 3 4.50\ngear 40 0.75\nbattery 2 39.95\n']], out: 'motor: 12 @ $24.99\nbumper: 3 @ $4.50\ngear: 40 @ $0.75\nbattery: 2 @ $39.95\nTotal value: $423.28\nLow stock: 2' },
      { name: 'Empty file', files: [['parts.txt', '']], out: 'Total value: $0.00\nLow stock: 0' },
      { name: 'One part, no newline at the end', files: [['parts.txt', 'sensor 5 18.00']], out: 'sensor: 5 @ $18.00\nTotal value: $90.00\nLow stock: 0' },
      { name: 'Missing file', files: [], out: 'Error opening file' }
    ],
    rubric: [[1, 'Includes iostream, fstream, string and iomanip, and main returns an int'], [2, 'Class with the three private members, and the getter and value() marked const'], [1, 'Default constructor sets all three members'],
      [2, 'input reads name, qty and price from the stream it is given and returns whether the read worked'], [1, 'output writes to the stream parameter (not cout) with 2 decimals and ends the line'],
      [1, 'Opens the file, checks it, prints the error and stops if it failed'], [2, 'Reads into an array with a counter that stops at a failed read and never goes past 50'],
      [2, 'Prints every part, the total value and the low-stock count (fewer than 5, so 5 is not low) exactly as shown']],
    model: RAW`
      #include <iostream>
      #include <fstream>
      #include <string>
      #include <iomanip>
      using namespace std;

      class Part
      {
      private:
          string name;
          int qty;
          double price;
      public:
          Part()
          {
              name = "";
              qty = 0;
              price = 0;
          }
          bool input(istream & in)
          {
              in >> name >> qty >> price;
              return !in.fail();
          }
          void output(ostream & out) const
          {
              out << name << ": " << qty << " @ $" << fixed << setprecision(2) << price << endl;
          }
          double value() const
          {
              return qty * price;
          }
          int getQty() const
          {
              return qty;
          }
      };

      int main()
      {
          const int MAX_PARTS = 50;
          ifstream fin("parts.txt");
          if (fin.fail())
          {
              cout << "Error opening file" << endl;
              return 1;
          }
          Part parts[MAX_PARTS];
          int n = 0;
          while (n < MAX_PARTS && parts[n].input(fin))
              n++;
          fin.close();

          double total = 0;
          int low = 0;
          for (int i = 0; i < n; i++)
          {
              parts[i].output(cout);
              total += parts[i].value();
              if (parts[i].getQty() < 5)
                  low++;
          }
          cout << fixed << setprecision(2);
          cout << "Total value: $" << total << endl;
          cout << "Low stock: " << low << endl;
          return 0;
      }` }
];

var CX = [
  ['Arrays', C`
const int SIZE = 5;
int a[SIZE] = {4, 8, 15};   // the rest are 0
a[0]  ...  a[SIZE - 1]      // no bounds check
void f(int arr[], int size); // arrays are never copied
f(a, SIZE);`],
  ['2D arrays', C`
const int NUM_R = 3, NUM_C = 4;
int g[NUM_R][NUM_C];
g[row][col]
void f(int g[][NUM_C], int rows); // columns required`],
  ['Structs', C`
struct Point
{
    int x;
    double y;
};                       // semicolon
Point p = {1, 2.5};
p.x = 3;                 // copied when assigned or passed by value`],
  ['Classes', C`
class Song
{
private:
    string title;
    int seconds;
public:
    Song();                          // default constructor
    Song(string t, int s);
    int getSeconds() const;          // getter: const
    void setSeconds(int s);          // setter: seconds = abs(s);
    bool input(istream & in);        // if (&in == &cin) prompt
    void output(ostream & out) const;
};`],
  ['Class files', C`
// Song.h
#ifndef SONG_H
#define SONG_H
class Song { ... };
#endif
// Song.cpp
#include "Song.h"
int Song::getSeconds() const { return seconds; }`],
  ['Operator overloading', C`
Vec Vec::operator+(const Vec & other) const;
bool Vec::operator==(const Vec & other) const;
ostream & operator<<(ostream & out, const Vec & v)
{
    v.output(out);
    return out;
}`],
  ['Pointers and dynamic memory', C`
int * p = &x;          // p holds the address of x
*p = 5;                // follow p: changes x
Robot * r = &bot;  r->x = 3;   // same as (*r).x
int * p = nullptr;     // points at nothing
int * q = new int;     delete q;
int * a = new int[n];  // n known at run time
a[i] == *(a + i)
delete [] a;  a = nullptr;`]
];
COURSES.push({
  id: 'mte121', code: 'MTE 121', name: 'Digital Computation', key: 'mte121-midterm-gym-v1', hue: 'c3',
  exam: { at: '2026-12-12T09:00:00-05:00', label: 'Sat Dec 12, 9:00 AM', name: 'Final' },
  scope: 'C++ fundamentals to classes, operator overloading, pointers and dynamic memory',
  progs: CODE,
  topics: T, Q: Q,
  titles: ['Hello World', 'Semicolon Survivor', 'Integer Divider', 'Branch Manager', 'Loop Wrangler', 'Off-by-One Hunter', 'Reference Ranger', 'Function Smith', 'Encoder Whisperer', 'Midterm Compiler'],
  formula: { kind: 'html', title: 'C++ syntax sheet', sub: 'C++ syntax quick reference', extra: CX, extraTitle: 'Final topics: arrays, structs, classes and pointers', sheetTitle: 'Syntax sheet', note: 'A C++ syntax quick reference, plus the VEX IQ calls this gym uses. It is not an official exam sheet.',
    items: [
      ['Libraries', K`iostream` + ', ' + K`fstream` + ', ' + K`cmath` + ', ' + K`using namespace std`],
      ['Function definition and call', C`
returnType functionName(type argument1, type argument2)
{
}
functionName(argument1, argument2);`],
      ['File input and output', C`
ifstream inputFile;
inputFile.open("file.txt");
// for output files use ofstream
fileObject.fail()
inputFile >> data;      // reading
outputFile << time;     // writing
fileObject.close();`],
      ['while, if, if-else, if-else if', C`
while (condition) { ... }
if (condition) { ... }
if (condition) { ... } else { ... }
if (condition1) { ... } else if (condition2) { ... }`],
      ['VEX IQ calls used in this gym', C`
configureAllSensors();               // first line of main
LeftMotor.spin(forward, 50, percent); // or reverse
LeftMotor.stop();
LeftMotor.setPosition(0, degrees);
LeftMotor.position(degrees)
TouchLED10.pressing()   Bumper8.pressing()
Distance7.objectDistance(mm)
Optical3.color() == green
Optical3.brightness()                 // 0 dark to 100 bright
BrainInertial.setRotation(0, degrees);
BrainInertial.rotation(degrees)       // clockwise is positive
Brain.Timer.clear();
Brain.Timer.time(seconds)
wait(20, msec);   wait(2, seconds);
rotateRobot(angle, speed);            // given on the exams
// 1 wheel turn = 200 mm:  degrees = mm / 200 * 360`]
    ] },
  mock: { minutes: 120, blurb: 'Final length: 10 multiple choice (2 points each), 4 output traces (5 points each) and 3 write-the-code questions (10 points each), where you type the code. Traces now include arrays, structs, classes and pointers, so track every member of every object and what every pointer points to.',
    sections: [
      { label: 'Multiple choice', short: 'multiple choice', n: 10, pts: 2, pick: function (q) { return q.type === 'mc'; } },
      { label: 'Output trace', short: 'output trace', n: 4, pts: 5, pick: function (q) { return q.type === 'txt'; } },
      { label: 'Write the code', short: 'write the code', n: 3, pts: 10, pick: function (q) { return q.type === 'code' ? /\n/.test(q.ans) : q.type === 'order'; } }
    ] },
  how: ['Output questions accept any spacing at the ends of lines, and a line break counts as a space. Spaces between values still matter.',
    'Writing questions are typed, like the real exam: write the code in the box. An exact match (spacing ignored) counts right away; otherwise Claude checks it in the Claude copy, or you compare yours with the model answer. In a mock exam it is matched against the model answer, with part marks for a near miss.',
    'The VEX questions follow the robot questions on past exams: a VEX IQ robot in the standard configuration, configureAllSensors(), a given rotateRobot(angle, speed), and parts asking for an assumption, an issue and functions with parameters. Device names follow VEXcode IQ defaults. The logic carries over if your lab names them differently.']
});
})();
