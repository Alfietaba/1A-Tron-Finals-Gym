/* MTE 121 extreme questions: one per unit, locked until that unit is 50% mastered.
   Every output below was compiled and run with g++ to confirm it. */
(function () {
var W = 'The code runs inside main(). Type the exact output.';
var P = 'Assume ' + K`#include <iostream>` + ' and ' + K`using namespace std;` + ' Type the exact output.';
XT('mte121', [
txt('x-c1', 'c1', W + C`
int a = 17, b = 5;
double r = a / b * 2.0 + a % b;
int n = (int) 2.99 + -7 / 2 + -7 % 3;
char ch = 'A' + a % 6;
cout << r << " " << n << " " << ch << " " << (a > b && b > 6 || !(a - 17));`,
  '8 -2 F 1',
  'a / b is integer division, done before the 2.0 is reached. Integer division and % round toward zero, even for negatives. && binds tighter than ||.',
  'r: 17 / 5 = 3, 3 × 2.0 = 6.0, plus 17 % 5 = 2 gives 8, and cout prints 8. n: (int) 2.99 = 2, −7 / 2 = −3 (toward zero) and −7 % 3 = −1, so n = −2. ch: 17 % 6 = 5, and \'A\' + 5 = \'F\'. Last: (17 &gt; 5 && 5 &gt; 6) is false, but !(17 − 17) = !0 is true, so the whole thing is true and prints 1.'),
txt('x-c2', 'c2', W + C`
int a = 3, b = 0, c = 0;
if (a > 2 || ++b > 0)
    c += 1;
if (a < 2 && ++b > 0)
    c += 10;
if (b = 0)
    c += 100;
else if (a % 2 == 1)
    if (a > 5)
        c += 1000;
    else
        c += 2;
cout << a << b << c;`,
  '303',
  'Three traps: || and && stop early (so ++b may never run), = is assignment, and an else belongs to the nearest if.',
  'First if: a &gt; 2 is true, so || never evaluates ++b; c = 1. Second if: a &lt; 2 is false, so && never evaluates ++b either. Third: b = 0 assigns 0, which is false, so it goes to the else if. a % 2 == 1 is true, and the inner if a &gt; 5 is false, so its else adds 2: c = 3. b is still 0. Output: 3, 0, 3.'),
txt('x-c3', 'c3', 'numbers.txt contains ' + K`4 7 -2 9 0 5 3` + '. ' + P + C`
int main()
{
    ifstream fin("numbers.txt");
    int v, count = 0, best = -1000, run = 0, longest = 0;
    while (fin >> v && v != 0)
    {
        count++;
        if (v > best)
            best = v;
        if (v > 0)
        {
            run++;
            if (run > longest)
                longest = run;
        }
        else
            run = 0;
    }
    cout << count << " " << best << " " << longest;
    return 0;
}`,
  '4 9 2',
  'The loop stops at the 0, so 5 and 3 are never read. run counts positive numbers in a row and resets on a non-positive one.',
  'It reads 4, 7, −2 and 9, then reads 0 and stops: count = 4 and best = 9. run goes 1, 2, then −2 resets it to 0, then 9 makes it 1. The longest run was 2.'),
txt('x-c4', 'c4', P + C`
int f(int a, int & b)
{
    a = a * 2;
    b = b + a;
    return a + b;
}
int main()
{
    int x = 3, y = 4;
    int z = f(x, y);
    int w = f(y, x);
    cout << x << " " << y << " " << z << " " << w;
    return 0;
}`,
  '23 10 16 43',
  'a is a copy; b is another name for whatever variable was passed in second. The second call swaps which variable is the reference.',
  'f(x, y): a = 6, y becomes 4 + 6 = 10, return 6 + 10 = 16, so z = 16. f(y, x): a is a copy of y, so a = 20; x becomes 3 + 20 = 23; return 20 + 23 = 43. Final: x = 23, y = 10, z = 16, w = 43.'),
multi('x-c5', 'c5', 'A VEX robot moves 200 mm per wheel turn. Its two drive wheels are 160 mm apart, and it turns in place by spinning the wheels in opposite directions. It drives a 0.8 m square: drive a side, turn 90° right in place, four times.', [
  { ask: 'How many degrees does each drive motor turn for one 0.8 m side?', ans: '1440', hint: 'Turns = distance / 200 mm; degrees = turns × 360.', why: '800/200 = 4 turns = 1440°.' },
  { ask: 'For one 90° in-place turn, how many degrees does each wheel turn? Give 1 decimal place.', ans: '226.2', tol: 3e-4, hint: 'Each wheel rolls along a circle of radius 80 mm (half the track). A 90° turn covers a quarter of that circle.', why: 'Arc = 80 × π/2 = 125.7 mm. 125.7/200 × 360 = 226.2°.' },
  { ask: 'The left motor encoder starts at 0. During a right turn the left wheel goes forward. What does it read after the whole square? Give 1 decimal place.', ans: '6664.8', tol: 3e-4, hint: 'The left wheel goes forward on every side and every right turn.', why: '4 × 1440 + 4 × 226.19 = 5760 + 904.8 = 6664.8°. (The right encoder would read 5760 − 904.8 = 4855.2°.)' }
]),
txt('x-c6', 'c6', W + C`
int a[6] = {3, 1, 4, 1, 5, 9};
for (int i = 0; i < 5; i++)
    if (a[i] > a[i + 1])
    {
        int t = a[i];
        a[i] = a[i + 1];
        a[i + 1] = t;
    }
for (int i = 5; i > 0; i -= 2)
    a[i] += a[i - 1];
for (int i = 0; i < 6; i++)
    cout << a[i] << " ";`,
  '1 4 1 5 5 14',
  'The first loop is one pass of bubble sort, not a full sort. The second loop only touches indexes 5, 3 and 1.',
  'Pass: swap 3 and 1 → {1, 3, 4, 1, 5, 9}; 3 &lt; 4 stays; swap 4 and 1 → {1, 3, 1, 4, 5, 9}; the rest stay. Then a[5] = 9 + 5 = 14, a[3] = 4 + 1 = 5 and a[1] = 3 + 1 = 4. Output: 1 4 1 5 5 14.'),
txt('x-c7', 'c7', P + C`
struct Pt
{
    int r;
    int c;
};
int main()
{
    int g[3][4] = {{1, 2, 3, 4}, {5, 6, 7, 8}, {9, 10, 11, 12}};
    Pt best = {0, 0};
    for (int r = 0; r < 3; r++)
        for (int c = 0; c < 4; c++)
            if ((r + c) % 2 == 0 && g[r][c] > g[best.r][best.c])
            {
                best.r = r;
                best.c = c;
            }
    int diag = 0;
    for (int k = 0; k < 3; k++)
        diag += g[k][3 - k];
    cout << best.r << best.c << " " << diag;
    return 0;
}`,
  '22 21',
  'Only cells where row + column is even are compared. The second loop walks the anti-diagonal from the top-right corner.',
  'The even cells hold 1, 3, 6, 8, 9 and 11; the largest is 11 at row 2, column 2, so best prints as 22 (no space between). diag = g[0][3] + g[1][2] + g[2][1] = 4 + 7 + 10 = 21.'),
txt('x-c8', 'c8', P + C`
class Counter
{
private:
    int count;
    int step;
public:
    Counter(int s)
    {
        count = 0;
        step = s;
    }
    void tick() { count += step; }
    int get() const { return count; }
    void setStep(int s) { step = s; }
};
int main()
{
    Counter a(3);
    Counter b = a;
    a.tick();
    a.tick();
    b.setStep(5);
    b.tick();
    a = b;
    a.tick();
    cout << a.get() << " " << b.get();
    return 0;
}`,
  '10 5',
  'Counter b = a; makes an independent copy. a = b; later copies every member of b into a, throwing away a\'s old count.',
  'b starts as a copy of a (count 0, step 3). a ticks twice to 6. b switches to step 5 and ticks to 5. a = b copies count 5 and step 5 into a, so a\'s 6 is lost, and one more tick gives 10. b is untouched at 5.'),
txt('x-c9', 'c9', P + C`
class Vec
{
public:
    int x, y;
    Vec(int a = 0, int b = 0)
    {
        x = a;
        y = b;
    }
    Vec operator+(const Vec & o) const { return Vec(x + o.x, y + o.y); }
    Vec operator*(int k) const { return Vec(x * k, y * k); }
    bool operator==(const Vec & o) const { return x == o.x && y == o.y; }
};
int main()
{
    Vec a(1, 2), b(3, -1);
    Vec c = a + b * 2;
    Vec d = (a + b) * 2;
    cout << c.x << "," << c.y << " " << d.x << "," << d.y << " " << (c == Vec(7, 0));
    return 0;
}`,
  '7,0 8,2 1',
  'Overloaded operators keep their normal precedence: * happens before +.',
  'c = a + (b * 2) = (1, 2) + (6, −2) = (7, 0). d = (a + b) * 2 = (4, 1) * 2 = (8, 2). c == Vec(7, 0) is true, which prints as 1.'),
txt('x-c10', 'c10', W + C`
int * p = new int[5];
for (int i = 0; i < 5; i++)
    p[i] = i * i;
int * q = p + 1;
*q += 10;
q += 2;
q[1] = *(p + 2) + q[-1];
int sum = 0;
for (int * r = p; r < p + 5; r++)
    sum += *r;
cout << *q << " " << p[1] << " " << sum;
delete [] p;`,
  '9 11 32',
  'q is a pointer into the same array. q[k] means *(q + k), so it is counted from wherever q points now.',
  'p holds {0, 1, 4, 9, 16}. q = p + 1, so *q += 10 makes p[1] = 11. q += 2 moves q to p[3]. q[1] is p[4], and q[−1] is p[2] = 4, so p[4] = 4 + 4 = 8. The array is {0, 11, 4, 9, 8}: *q = 9, p[1] = 11, and the sum is 32.')
]);
})();
