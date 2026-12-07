/* ================= MTE 121 · Fall 2018 final (Old Exams > Final Exam), worked through in lecture on Dec 7 =================
   Short answers go into the units; the long questions go into "Write the code" with a rubric and a model answer.
   Like tutorial problems, they disappear once the MTE 121 final is over. */
(function () {
var W = 'The code runs inside main(). Type the exact output.';
var P = 'Assume ' + K`#include <iostream>` + ' and ' + K`using namespace std;` + ' Type the exact output.';
TUT('mte121', null, [

mc('f18-1', 'c1', 'What is 5C₁₆ (hexadecimal) in binary?',
  ['1011100', '1011010', '1100101', '111100'], 0,
  'Each hex digit is exactly four bits: 5 = 0101 and C = 1100, so 5C₁₆ = 0101 1100₂ = 1011100₂ (92 in decimal). 1100101 swaps the two digits.'),
mc('f18-2', 'c1', 'What is 19₁₀ in binary?',
  ['10011', '10101', '11001', '10010'], 0,
  '19 = 16 + 2 + 1, so the bits for 16, 2 and 1 are on: 10011₂. 11001 is 25, the same bits read backwards.'),
mc('f18-3', 'c9', 'When is the scope operator ' + K`::` + ' used with classes?',
  ['In the header of a member function written outside the class, like ' + K`void Tea::show()`, 'To call a member function on an object, like ' + K`t::show()`, 'To declare a pointer to an object of the class', 'Only inside the class declaration, before each member'], 0,
  'Outside the class declaration, ClassName:: tells the compiler which class a function belongs to (in a .cpp file, for example). Calling a member function on an object uses a dot: t.show().'),
mc('f18-4', 'c10', 'When does a class need a destructor that you write yourself?',
  ['When it allocates memory with new, such as a dynamic array member', 'Whenever it has a constructor with parameters', 'Whenever it has private member variables', 'Only when objects are passed to functions'], 0,
  'Whatever an object allocates with new, its destructor must delete, or the memory leaks every time an object goes out of scope. A class with only ordinary members can rely on the default destructor.'),
mc('f18-5', 'c10', 'When should you write the copy constructor and the assignment operator for a class?',
  ['When it has a pointer member pointing at memory the object owns', 'Whenever it has more than one constructor', 'Whenever its objects are passed by reference', 'Never, because the default versions always work'], 0,
  'The default versions copy the pointer, not what it points at, so two objects share one array (a shallow copy) and both destructors delete it. Your own versions allocate a new array and copy the values (a deep copy).'),
txt('f18-6', 'c4', P + C`
int function(int m, int n)
{
    if (n == 0)
        return 1;
    return function(m, n - 1) * m;
}
int main()
{
    cout << function(-2, 3);
    return 0;
}`,
  '-8',
  'Unwind it: function(-2, 3) = function(-2, 2) × −2, and so on down to function(-2, 0) = 1.',
  'function(-2, 0) = 1, so function(-2, 1) = −2, function(-2, 2) = 4 and function(-2, 3) = −8. The function computes mⁿ.'),
txt('f18-7', 'c10', W + C`
int x = 6, y = -2;
int* p = &x;
int* q = &y;
int z = *p / *q;
int* r = q;
q = p;
p = &z;
*r *= *q;
*q -= 2;
cout << x << " " << y << " " << z << endl << *p << " " << *q << " " << *r;`,
  '4 -12 -3 -3 4 -12',
  'Draw a box for x, y and z and an arrow for each pointer. Move the arrows as each line runs, then follow them.',
  'z = 6 / −2 = −3, and r points at y. Then q is moved to x and p to z. *r *= *q is y = −2 × 6 = −12, and *q -= 2 is x = 6 − 2 = 4. So x y z prints 4 −12 −3, and *p *q *r (that is z, x, y) prints −3 4 −12.')
]);
})();

(function () {
  var c = COURSES.filter(function (x) { return x.id === 'mte121'; })[0];
  if (!c || !c.progs || !tutOpen(c)) return;
  var L = function (a) { return a.join('\n'); };
  c.progs.push(
  { id: 'xf1', title: 'Flip a point (past exam)', mins: 8, tags: 'Past exam · reference parameters',
    q: '<p>Flipping a point through the origin negates both coordinates: (−3.5, 4.1) becomes (3.5, −4.1).</p><ol type="i">' +
      '<li>Write a function <code>reflect</code> that receives two doubles for a point (x, y) and changes them so the point is flipped.</li>' +
      '<li>Write a <code>main</code> that prompts <code>Enter x and y: </code>, reads x and y, calls <code>reflect</code>, and outputs the new point as x, a space, then y.</li></ol>' +
      '<p>(The 2018 exam called this reflecting across y = −x, but its example, and the expected answer, negate both coordinates.)</p>',
    tests: [
      { name: 'Input -3.5 4.1', show: true, input: '-3.5 4.1', out: 'Enter x and y: 3.5 -4.1' },
      { name: 'Input 0.5 -7', input: '0.5 -7', out: 'Enter x and y: -0.5 7' }
    ],
    rubric: [[2, 'reflect receives x and y by reference (double &), so the caller\'s variables change'], [2, 'reflect negates both x and y'], [1, 'reflect returns nothing (void) and does not read or print'],
      [2, 'main declares x and y as doubles, prompts and reads them'], [2, 'main calls reflect(x, y)'], [1, 'Outputs x, a space, then y after the call']],
    model: L([
      '#include <iostream>',
      'using namespace std;',
      '',
      'void reflect(double & x, double & y)',
      '{',
      '    x *= -1;',
      '    y *= -1;',
      '}',
      '',
      'int main()',
      '{',
      '    double x = 0, y = 0;',
      '    cout << "Enter x and y: ";',
      '    cin >> x >> y;',
      '    reflect(x, y);',
      '    cout << x << " " << y << endl;',
      '    return 0;',
      '}']) },

  { id: 'xf2', title: 'Factors, recursively (past exam)', mins: 10, tags: 'Past exam · recursion',
    q: '<p>The number 24 has factors 1, 2, 3, 4, 6, 8, 12 and 24.</p><ol type="i">' +
      '<li>Write a <b>recursive</b> function (no loops) that outputs the factors of a given number, in increasing order, each followed by a space.</li>' +
      '<li>Write a <code>main</code> that calls it to output all of the factors of 840.</li></ol>',
    tests: [
      { name: 'Factors of 840', show: true, out: '1 2 3 4 5 6 7 8 10 12 14 15 20 21 24 28 30 35 40 42 56 60 70 84 105 120 140 168 210 280 420 840' }
    ],
    rubric: [[2, 'A function with the number and the candidate factor as parameters (e.g. factors(int n, int fact)), returning void'], [2, 'Prints the candidate, followed by a space, when n % fact == 0'],
      [2, 'A base case that stops once the candidate reaches n (after printing n itself)'], [2, 'Recurses with the next candidate, fact + 1, and uses no loop'], [2, 'main calls it once as factors(840, 1)']],
    model: L([
      '#include <iostream>',
      'using namespace std;',
      '',
      'void factors(int n, int fact)',
      '{',
      '    if (n % fact == 0)',
      '        cout << fact << " ";',
      '    if (n == fact)',
      '        return;',
      '    factors(n, fact + 1);',
      '}',
      '',
      'int main()',
      '{',
      '    factors(840, 1);',
      '    cout << endl;',
      '    return 0;',
      '}']) },

  { id: 'xf3', title: 'Bike distance split (past exam)', mins: 15, tags: 'Past exam · functions · files',
    q: '<p>Fiona wants the percentage of her total biking distance that is covered during the work week. She recorded the locations she visits, relative to her house at (0, 0), in order: the work week in <code>work.txt</code> and the weekend in <code>weekend.txt</code>. Each line has an x and a y. Each file starts and ends at (0, 0) and has at least one location.</p><ol type="a">' +
      '<li>Write a function that returns the distance between two locations.</li>' +
      '<li>Write a function that receives an already open file stream of locations and returns the total distance travelled through them, in order. Call the function from (a).</li>' +
      '<li>Write a <code>main</code> that opens both files and outputs <code>Work week: X%</code>, with X to 1 decimal place. Call the function from (b).</li></ol>',
    tests: [
      { name: 'Sample files', show: true, files: [['work.txt', '0.0 0.0\n1.2 -2.5\n1.5 -3.0\n0.0 0.0\n1.2 -2.5\n0.5 1.7\n0.0 0.0'], ['weekend.txt', '0.0 0.0\n-4.0 3.0\n0.0 0.0\n2.0 0.5\n0.0 0.0']], out: 'Work week: 52.3%' },
      { name: 'Simple files', files: [['work.txt', '0 0\n3 4\n0 0'], ['weekend.txt', '0 0\n0 5\n5 5\n0 0']], out: 'Work week: 36.9%' }
    ],
    rubric: [[2, 'dist(x1, y1, x2, y2) returns sqrt of the sum of the squared differences'], [1, 'The total-distance function takes an ifstream by reference (ifstream &)'],
      [3, 'Reads the first location, then loops with while (fin >> x2 >> y2), adding dist from the previous location and moving the previous location on'], [1, 'Returns the total as a double'],
      [2, 'main opens both files and calls the function once for each file'], [1, 'Outputs work × 100 / (work + weekend) with fixed and setprecision(1) and a %']],
    model: L([
      '#include <iostream>',
      '#include <fstream>',
      '#include <iomanip>',
      '#include <cmath>',
      'using namespace std;',
      '',
      'double dist(double x1, double y1, double x2, double y2)',
      '{',
      '    return sqrt(pow(x1 - x2, 2) + pow(y1 - y2, 2));',
      '}',
      '',
      'double totDist(ifstream & fin)',
      '{',
      '    double x1 = 0, y1 = 0, x2 = 0, y2 = 0, total = 0;',
      '    fin >> x1 >> y1;',
      '    while (fin >> x2 >> y2)',
      '    {',
      '        total += dist(x1, y1, x2, y2);',
      '        x1 = x2;',
      '        y1 = y2;',
      '    }',
      '    return total;',
      '}',
      '',
      'int main()',
      '{',
      '    ifstream finWork("work.txt");',
      '    ifstream finWeek("weekend.txt");',
      '    double work = totDist(finWork), weekend = totDist(finWeek);',
      '    cout << fixed << setprecision(1);',
      '    cout << "Work week: " << work * 100.0 / (work + weekend) << "%" << endl;',
      '    finWork.close();',
      '    finWeek.close();',
      '    return 0;',
      '}']) },

  { id: 'xf4', title: 'Theatre seat prices (past exam)', mins: 18, tags: 'Past exam · 2D arrays · files',
    q: '<p>A theatre group charges each seat the highest price someone paid for it last year. <code>tickets.txt</code> holds an unknown number of sales, each as three integers: row, seat and price. For example, <code>1 2 25</code> means seat (1, 2) sold for $25. Seats are numbered from (1, 1). A seat can appear many times; seats that never sold are priced at $15, and every recorded price is at least $15.</p>' +
      '<p>The exam\'s theatre was 25 rows by 30 seats; here it is <b>3 rows by 4 seats</b> so you can check the output, and the prices go to the screen instead of a file.</p><ol type="a">' +
      '<li>Declare global constants for the number of rows and seats.</li>' +
      '<li>Write a function that receives an already open file stream and the 2D price array, and stores the highest price for each seat.</li>' +
      '<li>Write a function that receives the array and outputs this year\'s prices: one row per line, prices separated by spaces.</li>' +
      '<li>Write a <code>main</code> that declares the array, sets every seat to 15, opens <code>tickets.txt</code> and calls both functions.</li></ol>',
    tests: [
      { name: 'Sample file', show: true, files: [['tickets.txt', '1 2 25\n2 3 60\n3 1 20\n1 1 15\n1 2 18\n2 3 75\n3 4 30\n1 2 22']], out: '15 25 15 15\n15 15 75 15\n20 15 15 30' },
      { name: 'Nothing sold', files: [['tickets.txt', '']], out: '15 15 15 15\n15 15 15 15\n15 15 15 15' }
    ],
    rubric: [[1, 'Global constants for rows (3) and seats (4), used for the array size'], [2, 'The read function takes ifstream & and int arr[][MAXCOL], and loops with while (fin >> row >> seat >> price)'],
      [2, 'Keeps the maximum: replaces arr[row - 1][seat - 1] only when the new price is higher (1-based seat numbers turned into 0-based indexes)'], [2, 'The output function prints every row on its own line with nested loops'],
      [2, 'main sets every element to 15 before reading'], [1, 'main opens the file and calls both functions']],
    model: L([
      '#include <iostream>',
      '#include <fstream>',
      'using namespace std;',
      '',
      'const int MAXROW = 3, MAXCOL = 4;',
      '',
      'void readFile(ifstream & fin, int maxPrice[][MAXCOL])',
      '{',
      '    int row = 0, seat = 0, price = 0;',
      '    while (fin >> row >> seat >> price)',
      '    {',
      '        if (price > maxPrice[row - 1][seat - 1])',
      '            maxPrice[row - 1][seat - 1] = price;',
      '    }',
      '}',
      '',
      'void outputPrices(int maxPrice[][MAXCOL])',
      '{',
      '    for (int r = 0; r < MAXROW; r++)',
      '    {',
      '        for (int c = 0; c < MAXCOL; c++)',
      '            cout << maxPrice[r][c] << " ";',
      '        cout << endl;',
      '    }',
      '}',
      '',
      'int main()',
      '{',
      '    int maxPrice[MAXROW][MAXCOL];',
      '    for (int r = 0; r < MAXROW; r++)',
      '        for (int c = 0; c < MAXCOL; c++)',
      '            maxPrice[r][c] = 15;',
      '    ifstream fin("tickets.txt");',
      '    readFile(fin, maxPrice);',
      '    outputPrices(maxPrice);',
      '    fin.close();',
      '    return 0;',
      '}']) },

  { id: 'xf5', title: 'Find objects around the robot (VEX IQ, past exam)', mins: 15, tags: 'VEX IQ · past exam · reference parameters', vex: true,
    q: '<p>A VEX IQ robot starts in the standard configuration (<code>leftMotor</code>, <code>rightMotor</code>, <code>BrainInertial</code>, and a distance sensor <code>Distance4</code> on the front), not seeing any object.</p><ol type="a">' +
      '<li>Write a function that receives a motor speed and rotates the robot clockwise. When it first sees an object (closer than 2000 mm) it records the angle as the starting angle; when the object is gone it records the ending angle, stops the motors and gives back both angles.</li>' +
      '<li>Write a <code>main</code> that turns the robot one full turn, outputting the starting and ending angles (relative to where it started) of every object around it to the console.</li></ol>',
    tests: [{ name: 'Trace of the robot\'s actions', show: true, out: 'configureAllSensors(); resetRotation once, in main\nloop while rotation < 360:\n  spin clockwise at 50%\n  distance drops below 2000 mm: start = rotation\n  distance back above 2000 mm: end = rotation, stop\n  print start and end\n(three objects around it: three lines, e.g. 41.0 63.5, 150.2 171.8, 290.0 305.4)' }],
    rubric: [[2, 'A function that takes the speed and returns two angles through reference parameters (double & start, double & end)'], [1, 'Spins the motors in opposite directions for a clockwise turn at the given speed'],
      [2, 'Waits while the distance is 2000 mm or more, then records start = BrainInertial.rotation(degrees)'], [2, 'Waits while the distance is under 2000 mm, then records end and stops both motors'],
      [2, 'Resets the rotation once in main (not inside the function, or the 360° check never finishes) and loops while the rotation is under 360°'], [1, 'Calls configureAllSensors() and prints both angles each time']],
    model: L([
      '#include "vex.h"',
      'using namespace vex;',
      '',
      '// Rotation is reset once, in main: resetting it inside rotate() would stop the 360-degree loop from ever ending.',
      'void rotate(int spd, double & start, double & end)',
      '{',
      '    leftMotor.spin(forward, spd, percent);',
      '    rightMotor.spin(reverse, spd, percent);',
      '    while (Distance4.objectDistance(mm) >= 2000)',
      '        wait(5, msec);',
      '    start = BrainInertial.rotation(degrees);',
      '    while (Distance4.objectDistance(mm) < 2000)',
      '        wait(5, msec);',
      '    end = BrainInertial.rotation(degrees);',
      '    leftMotor.stop();',
      '    rightMotor.stop();',
      '}',
      '',
      'int main()',
      '{',
      '    configureAllSensors();',
      '    BrainInertial.resetRotation();',
      '    double start = 0, end = 0;',
      '    while (BrainInertial.rotation(degrees) < 360)',
      '    {',
      '        rotate(50, start, end);',
      '        printf("%.1f %.1f\\n", start, end);',
      '    }',
      '    return 0;',
      '}']) }
  );
})();
