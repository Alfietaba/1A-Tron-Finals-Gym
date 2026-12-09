/* ================= MTE 121 · GENE 121 midterms, Winter 2014 and Spring 2014 (EngSoc Exam Bank) =================
   The EngSoc Exam Bank has no MTE 121 finals, so these are the two GENE 121 (Digital Computation) midterms that
   come with solutions. The C++ short answers go into the EngSoc exam bank cycle; the full programs go into
   "Write the code". The RobotC (Lego NXT) parts are left out, since MTE 121 uses VEX IQ now. Every output was
   checked by compiling it. They switch off with the rest of data/tut/ when the MTE 121 final ends. */
(function () {
var W = 'The code runs inside main(). Type the exact output.';

BANK('mte121', 'GENE 121 W14 midterm', [

txt('esg-w1a', 'c1', 'What is the value of this expression? Type it the way cout would print it.' + C`
7 % 2 - 2 * -4 + (8 - 5) % 4 * 1.5`,
  '13.5',
  'Do *, / and % left to right before + and −. Only the last multiplication involves a double.',
  '7 % 2 = 1, 2 * −4 = −8 and (8 − 5) % 4 = 3, then 3 * 1.5 = 4.5. So 1 − (−8) + 4.5 = 13.5.', { test: { code: ';', print: '7 % 2 - 2 * -4 + (8 - 5) % 4 * 1.5' }, bq: 'Q1(a)i' }),

txt('esg-w1b', 'c1', 'What is the value of this expression? Type it the way cout would print it.' + C`
pow(sqrt(48 / 10), 2)`,
  '4',
  '48 and 10 are both ints. What is 48 / 10?',
  '48 / 10 is integer division: 4. sqrt(4) = 2 and pow(2, 2) = 4, which cout prints as 4. (With 48.0 / 10 you would get 4.8.)', { test: { code: ';', print: 'pow(sqrt(48 / 10), 2)' }, bq: 'Q1(a)ii' }),

txt('esg-w1c', 'c1', W + C`
double x = -12.987654;
cout << setprecision(5) << x;`,
  '-12.988',
  'Without fixed, setprecision counts significant digits, not decimal places.',
  'Five significant digits of 12.987654 is 12.988 (it rounds up), so it prints −12.988. With fixed it would be 5 decimal places: −12.98765.', { bq: 'Q1(b)' }),

txt('esg-w1d', 'c1', W + C`
int w = 5, x = 4, y = -1, z = 2;
cout << w + x + y + z / 4.0 << endl;`,
  '8.5',
  'z / 4.0 has a double in it.',
  'z / 4.0 = 0.5 (a double, so no integer division), and 5 + 4 − 1 + 0.5 = 8.5.', { bq: 'Q1(c)' }),

txt('esg-w1e', 'c1', W + C`
int a = 5, b = -2;
int c = a * ++b;
a += ++b - c--;
cout << a << " " << b << " " << c << endl;`,
  '10 0 -6',
  'Pre-increment changes the variable before its value is used; post-decrement uses the old value and then changes it.',
  '++b makes b = −1, so c = 5 × −1 = −5. Next ++b makes b = 0, and c-- gives −5 then makes c = −6. a += 0 − (−5) gives a = 10. Output: 10 0 -6.', { bq: 'Q1(d)' }),

txt('esg-w1f', 'c1', W + C`
int a = 12, b = -2;
cout << showpos << a << " " << b << endl;`,
  '+12 -2',
  'showpos puts a sign in front of every positive number.',
  'showpos prints +12, and −2 already has its sign: +12 -2. Like fixed, it stays on until you send noshowpos.', { bq: 'Q1(e)' }),

mc('esg-w2a', 'c6', 'Which single line declares an array of 8 integers with every element set to zero?',
  [K`int counts[8] = {0};`, K`int counts[8] = 0;`, K`int counts[] = {8};`, K`int counts(8) = {0};`], 0,
  'With a brace list, any elements you leave out are set to zero, so {0} zeroes all 8. ' + K`int counts[] = {8};` + ' makes an array of size 1 holding 8.', { bq: 'Q2(a)ii' }),

mc('esg-w2b', 'c1', 'Which line outputs the cosine of angleDegree, an angle in degrees?',
  [K`cout << cos(angleDegree * M_PI / 180);`, K`cout << cos(angleDegree);`, K`cout << cos(angleDegree * 180 / M_PI);`, K`cout << cos(angleDegree, degrees);`], 0,
  'The cmath trig functions take radians, so convert first: multiply by π/180. (On the exam, writing a constant PI = 3.14159… is fine too.)', { bq: 'Q2(a)iv' })
]);

BANK('mte121', 'GENE 121 S14 midterm', [

txt('esg-s1a', 'c1', 'What is the value of this expression? Type it the way cout would print it.' + C`
ceil(1.6 + 1 / 2)`,
  '2',
  'Look at 1 / 2 first.',
  '1 / 2 is integer division: 0. So it is ceil(1.6) = 2.', { test: { code: ';', print: 'ceil(1.6 + 1 / 2)' }, bq: 'Q1(a)i' }),

txt('esg-s1b', 'c1', 'What is the value of this expression?' + C`
18 + 3 * 10 / 4 + 108 % 10`,
  '33',
  'Everything here is an int. Go left to right through *, / and %.',
  '3 * 10 = 30, then 30 / 4 = 7 (integer division) and 108 % 10 = 8. 18 + 7 + 8 = 33.', { test: { code: ';', print: '18 + 3 * 10 / 4 + 108 % 10' }, bq: 'Q1(a)ii' }),

mc('esg-s1c', 'c1', 'What does this output? Each _ is a space.' + C`
string profName = "Christopher", TAName = "Erin";
int numCats1 = 5, numCats2 = 2;
cout << setw(8) << TAName << setw(5) << numCats2 << endl
     << setw(8) << profName << setw(5) << numCats1 << endl;`,
  [K`____Erin____2` + '<br>' + K`Christopher____5`, K`Erin____2` + '<br>' + K`Christopher____5`, K`____Erin____2` + '<br>' + K`___Christopher____5`, K`____Erin2` + '<br>' + K`Christopher5`], 0,
  'setw(n) right-aligns the next item in n characters. "Erin" is 4 characters, so 4 spaces go before it, and 2 gets 4 spaces in a width of 5. "Christopher" is 11 characters, more than 8, so setw just prints it with no padding (it never cuts anything off).', { bq: 'Q1(b)' }),

txt('esg-s1d', 'c1', W + C`
int num1 = 10, num2 = 8;
cout << num1++ << " " << num2 - 1 << endl;
int num3 = ++num1 + num2--;
cout << num1 << " " << num2 << " " << num3 << endl;`,
  '10 7 12 7 20',
  'num1++ prints the old value; num2 − 1 does not change num2.',
  'Line 2 prints 10 and 7, and num1 becomes 11. Then ++num1 makes num1 12, and num2-- gives 8 then makes num2 7, so num3 = 12 + 8 = 20. Line 4 prints 12 7 20.', { bq: 'Q1(c)' }),

txt('esg-s1e', 'c3', W + C`
int a;
for (a = 2; a <= 14; a *= 2)
    cout << a << endl;
cout << a << endl;`,
  '2 4 8 16',
  'The loop prints until a is too big. Then the line after the loop prints a once more.',
  'The loop prints 2, 4 and 8. Then a becomes 16, which fails a <= 14, so the loop ends, and the last line prints 16.', { bq: 'Q1(d)' }),

txt('esg-s1f', 'c6', W + C`
string msg[8] = {"Cir", "C++", "Is", "So", "!", "Awe", "Me", "cuits"};
for (int i = 0; i < 4; i++)
{
    for (int j = i; j < i * 3; j += 3)
    {
        cout << msg[j];
    }
}`,
  'C++IsAweSoMe',
  'Write down the j values for each i. When i = 0, does the inner loop run at all?',
  'i = 0: j starts at 0 but 0 &lt; 0 fails, nothing. i = 1: j = 1 (C++). i = 2: j = 2, 5 (Is, Awe). i = 3: j = 3, 6 (So, Me). Output: C++IsAweSoMe.', { bq: 'Q1(e)' }),

mc('esg-s2a', 'c4', 'A function receives three int resistances in parallel and returns the equivalent resistance, 1/R<sub>eq</sub> = 1/R<sub>1</sub> + 1/R<sub>2</sub> + 1/R<sub>3</sub>. Which body is right?',
  [K`return 1.0 / (1.0 / R1 + 1.0 / R2 + 1.0 / R3);`, K`return 1 / (1 / R1 + 1 / R2 + 1 / R3);`, K`return 1.0 / (1 / R1 + 1 / R2 + 1 / R3);`, K`return R1 + R2 + R3;`], 0,
  'With ints, 1 / R1 is 0 for any R1 > 1, so the other versions give 0 in the bottom (and divide by zero). Every division needs a double, and the function returns double.', { bq: 'Q2(a)' }),

mc('esg-s4a', 'c3', 'Fiona\'s program reads temperatures with this loop. Which fix is needed?' + C`
int num = 0;
double temp, min, sum = 0;
while (fin << temp)
{
    if (temp < min)
        min = temp;
    sum += num;
}`,
  ['Read with fin >> temp, start min at a very large value, add num++, and add temp (not num) to sum', 'Only change fin << temp to fin >> temp', 'Start min at 0 and change fin << temp to fin >> temp', 'Nothing: the loop is right, the errors are after it'], 0,
  'Four errors are in these lines: input uses >>, min needs a starting value bigger than any temperature (or the first reading), num never counts the readings, and sum should add temp. Starting min at 0 would be wrong whenever every temperature is above 0.', { bq: 'Q4(a)' })
]);

/* ---------- the full programs, in Write the code ---------- */
var c = COURSES.filter(function (x) { return x.id === 'mte121'; })[0];
if (!c || !c.progs || !tutOpen(c)) return;
var L = function (a) { return a.join('\n'); };
c.progs.push(
  { id: 'xg1', title: '24-hour time to am/pm (EngSoc W14)', mins: 8, tags: 'Past midterm · decisions · formatting',
    q: '<p>Write a program that prompts <code>Enter time </code> for an integer time in 24-hour format and outputs it as hour:minute am or pm. For example, 1802 is <code>6:02 pm</code>, 905 is <code>9:05 am</code>, and 0 is <code>12:00 am</code>.</p>',
    tests: [
      { name: 'Input 1802', show: true, input: '1802', out: 'Enter time 6:02 pm' },
      { name: 'Input 905', input: '905', out: 'Enter time 9:05 am' },
      { name: 'Midnight, 0', input: '0', out: 'Enter time 12:00 am' },
      { name: 'Noon, 1200', input: '1200', out: 'Enter time 12:00 pm' }
    ],
    rubric: [[2, 'Splits the time into hours (time / 100) and minutes (time % 100)'], [2, 'Chooses pm for hours 12 and up, am otherwise'],
      [2, 'Converts the hour to 12-hour form, with 0 and 12 both shown as 12'], [2, 'Prints the minutes with two digits (setw(2) and setfill(\'0\'), or an if for a leading 0)']],
    model: L([
      '#include <iostream>',
      '#include <iomanip>',
      '#include <string>',
      'using namespace std;',
      '',
      'int main()',
      '{',
      '    int time = 0;',
      '    cout << "Enter time ";',
      '    cin >> time;',
      '    int hour = time / 100, minute = time % 100;',
      '    string half = "am";',
      '    if (hour >= 12)',
      '        half = "pm";',
      '    hour %= 12;',
      '    if (hour == 0)',
      '        hour = 12;',
      '    cout << hour << ":" << setw(2) << setfill(\'0\') << minute << " " << half << endl;',
      '    return 0;',
      '}']) },

  { id: 'xg2', title: 'Inside, outside or on the circle (EngSoc W14)', mins: 12, tags: 'Past midterm · functions · loops',
    q: '<ol type="a"><li>Write a function that receives a point (x, y) in metres and returns its distance from the origin.</li>' +
      '<li>Write a function that receives a point (x, y) and the radius of a circle centred at (0, 0), all in metres, and returns <code>"outside"</code>, <code>"inside"</code> or <code>"on"</code>. Use a tolerance of 1 cm, and call the function from (a).</li>' +
      '<li>Write a <code>main</code> that prompts <code>Enter radius (m): </code> and uses a loop to keep asking until 0 &lt; radius &lt; 20, then prompts <code>Enter x and y (m): </code> and outputs <code>The point is inside the circle</code> (or outside, or on). Call the function from (b).</li></ol>',
    tests: [
      { name: 'Radius 25 (rejected), then 5; point (3, 4)', show: true, input: '25 5 3 4', out: 'Enter radius (m): Enter radius (m): Enter x and y (m): The point is on the circle' },
      { name: 'Radius 5; point (1, 1)', input: '5 1 1', out: 'Enter radius (m): Enter x and y (m): The point is inside the circle' },
      { name: 'Radius 0 (rejected), then 5; point (3, 4.005), within 1 cm', input: '0 5 3 4.005', out: 'Enter radius (m): Enter radius (m): Enter x and y (m): The point is on the circle' },
      { name: 'Radius 2; point (3, 3)', input: '2 3 3', out: 'Enter radius (m): Enter x and y (m): The point is outside the circle' }
    ],
    rubric: [[2, 'Distance function returns sqrt(x² + y²) as a double'], [3, 'Classifying function calls the distance function and checks |d − r| ≤ 0.01 first, then inside or outside'],
      [1, 'Returns a string'], [2, 'main keeps prompting while the radius is ≤ 0 or ≥ 20 (a do-while fits)'], [2, 'main reads the point and prints the result from the function']],
    model: L([
      '#include <iostream>',
      '#include <cmath>',
      '#include <string>',
      'using namespace std;',
      '',
      'double distOrigin(double x, double y)',
      '{',
      '    return sqrt(x * x + y * y);',
      '}',
      '',
      'string where(double x, double y, double r)',
      '{',
      '    const double TOL = 0.01;',
      '    double d = distOrigin(x, y);',
      '    if (fabs(d - r) <= TOL)',
      '        return "on";',
      '    if (d < r)',
      '        return "inside";',
      '    return "outside";',
      '}',
      '',
      'int main()',
      '{',
      '    double r = 0;',
      '    do',
      '    {',
      '        cout << "Enter radius (m): ";',
      '        cin >> r;',
      '    } while (r <= 0 || r >= 20);',
      '    double x = 0, y = 0;',
      '    cout << "Enter x and y (m): ";',
      '    cin >> x >> y;',
      '    cout << "The point is " << where(x, y, r) << " the circle" << endl;',
      '    return 0;',
      '}']) },

  { id: 'xg3', title: 'Olympic medal chart (EngSoc W14)', mins: 15, tags: 'Past midterm · files · loops · functions',
    q: '<p><code>medal.txt</code> holds a country (one word) and its gold, silver and bronze counts on each line, for example <code>Canada 10 10 5</code>. Write a program that:</p><ul>' +
      '<li>Opens <code>medal.txt</code> (no need to check that it opened)</li>' +
      '<li>For each country, outputs the name with <code>setw(15)</code>, a space, then a G for each gold, an S for each silver and a B for each bronze</li>' +
      '<li>At the end, outputs <code>Russia has the most medals with 33</code> for whichever country has the most (assume no tie)</li></ul>' +
      '<p>Use a function that outputs the right number of one letter, given the count and the letter.</p>',
    tests: [
      { name: 'Four countries', show: true, files: [['medal.txt', 'Canada 10 10 5\nItaly 0 2 6\nRussia 13 11 9\nNorway 11 5 10']],
        out: 'Canada GGGGGGGGGGSSSSSSSSSSBBBBB\nItaly SSBBBBBB\nRussia GGGGGGGGGGGGGSSSSSSSSSSSBBBBBBBBB\nNorway GGGGGGGGGGGSSSSSBBBBBBBBBB\nRussia has the most medals with 33' },
      { name: 'Two countries', files: [['medal.txt', 'Japan 1 0 2\nKenya 0 3 1']], out: 'Japan GBB\nKenya SSSB\nKenya has the most medals with 4' }
    ],
    rubric: [[2, 'A void function that prints a letter count times with a loop'], [2, 'Reads each line with while (fin >> country >> g >> s >> b)'],
      [2, 'Prints the name with setw(15) and calls the function once for each medal type'], [2, 'Keeps the largest total and its country, updating when a bigger total is read'], [2, 'Prints the winner line after the loop']],
    model: L([
      '#include <iostream>',
      '#include <fstream>',
      '#include <iomanip>',
      '#include <string>',
      'using namespace std;',
      '',
      'void letters(int count, char medal)',
      '{',
      '    for (int i = 0; i < count; i++)',
      '        cout << medal;',
      '}',
      '',
      'int main()',
      '{',
      '    ifstream fin("medal.txt");',
      '    const char MEDALS[3] = {\'G\', \'S\', \'B\'};',
      '    string country, best;',
      '    int n[3] = {0}, most = -1;',
      '    while (fin >> country >> n[0] >> n[1] >> n[2])',
      '    {',
      '        cout << setw(15) << country << " ";',
      '        for (int k = 0; k < 3; k++)',
      '            letters(n[k], MEDALS[k]);',
      '        cout << endl;',
      '        int total = n[0] + n[1] + n[2];',
      '        if (total > most)',
      '        {',
      '            most = total;',
      '            best = country;',
      '        }',
      '    }',
      '    cout << best << " has the most medals with " << most << endl;',
      '    fin.close();',
      '    return 0;',
      '}']) },

  { id: 'xg4', title: 'Parallelogram of letters (EngSoc S14)', mins: 10, tags: 'Past midterm · nested loops · setw',
    q: '<p>Write a program that prompts <code>Enter character: </code>, then keeps prompting <code>Enter size: </code> and drawing a parallelogram of that character, <i>size</i> rows tall and <i>size</i> characters wide, until the size entered is −1. Each row starts one space further left than the row above, and the last row has no spaces:</p>' +
      '<pre>Enter character: z\nEnter size: 3\n  zzz\n zzz\nzzz\nEnter size: -1</pre>',
    tests: [
      { name: 'z, sizes 3 and 2', show: true, input: 'z 3 2 -1', out: 'Enter character: Enter size:   zzz\n zzz\nzzz\nEnter size:  zz\nzz\nEnter size:' },
      { name: '#, size 1', input: '# 1 -1', out: 'Enter character: Enter size: #\nEnter size:' }
    ],
    rubric: [[2, 'Reads the character once, before the loop'], [2, 'Loops until the size is −1, prompting each time'],
      [3, 'An outer loop over the rows that puts size − row spaces (or setw(row)) before each row'], [2, 'An inner loop that prints the character size times'], [1, 'endl after each row']],
    model: L([
      '#include <iostream>',
      '#include <iomanip>',
      'using namespace std;',
      '',
      'int main()',
      '{',
      '    char letter = \' \';',
      '    cout << "Enter character: ";',
      '    cin >> letter;',
      '    int size = 0;',
      '    while (size != -1)',
      '    {',
      '        cout << "Enter size: ";',
      '        cin >> size;',
      '        for (int row = size; row > 0; row--)',
      '        {',
      '            cout << setw(row);   // the first letter gets row - 1 spaces before it',
      '            for (int col = 0; col < size; col++)',
      '                cout << letter;',
      '            cout << endl;',
      '        }',
      '    }',
      '    return 0;',
      '}']) },

  { id: 'xg5', title: 'Playset fasteners (EngSoc S14)', mins: 18, tags: 'Past midterm · arrays · files · functions',
    q: '<p><code>playset.txt</code> lists every fastener in a play set kit: a category letter (S screw, L lag bolt, B bolt) and its length in inches, like <code>B 2.5</code>. Screws weigh 1 oz per inch, lag bolts 2 oz per inch and bolts 3 oz per inch. All the parts are there if the total weight is 6.5 lb ± 1 oz (16 oz per lb).</p><ol type="a">' +
      '<li>Write a well-named bool function that receives the total weight in ounces and returns whether all the parts are present.</li>' +
      '<li>Write a program that opens <code>playset.txt</code> (if it does not open, output <code>Could not open playset.txt</code> and end), uses arrays to add up the count and weight of each category, using <code>const char categories[3] = {\'S\', \'L\', \'B\'};</code>, and outputs one line per category: the letter, its count and its percentage of all the fasteners to 1 decimal place, like <code>S 2 40.0%</code>. Then output <code>All parts are present</code> or <code>Some parts are missing</code>, using your function.</li></ol>',
    tests: [
      { name: 'The sample file', show: true, files: [['playset.txt', 'B 2.5\nS .75\nB 2.25\nL 1.75\nS 1']], out: 'S 2 40.0%\nL 1 20.0%\nB 2 40.0%\nSome parts are missing' },
      { name: 'A complete kit (104 oz)', files: [['playset.txt', 'B 10\nL 2.5\nS 2\nB 10\nL 2.5\nS 2\nB 10']], out: 'S 2 28.6%\nL 2 28.6%\nB 3 42.9%\nAll parts are present' },
      { name: 'No file', out: 'Could not open playset.txt' }
    ],
    rubric: [[2, 'bool function returns fabs(weight − 104) <= 1'], [1, 'Checks that the file opened and stops if not'],
      [3, 'Reads each fastener and matches its letter against categories[i], adding to counts[i] and length × (i + 1) to weights[i]'],
      [2, 'Prints each category with its count and 100.0 × count / total to 1 decimal place'], [2, 'Calls the bool function with the total weight and prints the right message']],
    model: L([
      '#include <iostream>',
      '#include <fstream>',
      '#include <iomanip>',
      '#include <cmath>',
      'using namespace std;',
      '',
      'bool allPresent(double weightOz)',
      '{',
      '    return fabs(weightOz - 6.5 * 16) <= 1;',
      '}',
      '',
      'int main()',
      '{',
      '    const char categories[3] = {\'S\', \'L\', \'B\'};',
      '    ifstream fin("playset.txt");',
      '    if (!fin)',
      '    {',
      '        cout << "Could not open playset.txt" << endl;',
      '        return 1;',
      '    }',
      '    int counts[3] = {0};',
      '    double weights[3] = {0};',
      '    char type = \' \';',
      '    double length = 0;',
      '    while (fin >> type >> length)',
      '    {',
      '        for (int i = 0; i < 3; i++)',
      '        {',
      '            if (type == categories[i])',
      '            {',
      '                counts[i]++;',
      '                weights[i] += length * (i + 1);   // 1, 2 and 3 oz per inch',
      '            }',
      '        }',
      '    }',
      '    int total = counts[0] + counts[1] + counts[2];',
      '    cout << fixed << setprecision(1);',
      '    for (int i = 0; i < 3; i++)',
      '        cout << categories[i] << " " << counts[i] << " " << 100.0 * counts[i] / total << "%" << endl;',
      '    if (allPresent(weights[0] + weights[1] + weights[2]))',
      '        cout << "All parts are present" << endl;',
      '    else',
      '        cout << "Some parts are missing" << endl;',
      '    fin.close();',
      '    return 0;',
      '}']) }
);
})();
