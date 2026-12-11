/* ================= MTE 121: writing questions are typed =================
   Alfie asked for typed answers instead of tiles and code choices (Dec 10). Every "build the code"
   tile question and every multiple choice question whose answer is a line of code becomes a 'code'
   question: type it, an exact match counts, otherwise Claude (in the Claude copy) or you judge it.
   null keeps the tile question's own wording ("Build" becomes "Write", no decoy line).
   This file runs after the other tutorial files so it can reach their questions too. */
TYPED('mte121', {
  'c1-7': 'A program computes ' + K`double avg = (90 + 85 + 82) / 3;` + ' and gets 85 instead of 85.667. Rewrite the line so it gives 85.667.',
  'c1-15': 'a, b and c are ints. Write an expression that gives their average as a double, with no rounding.',
  'c2-5': 'Write a condition that is true exactly when x is between 1 and 10, inclusive.',
  'c2-10': 'Every 3rd customer who spends more than $100 gets 5% off. Costs arrive in order in a loop; ' + K`cost` + ' holds the current one and ' + K`big` + ' (starting at 0) counts the customers over $100. Write the loop body.',
  'c3-11': 'fin is open on a file holding an unknown number of integers, and ' + K`int num;` + ' is declared. Write a loop that prints each one exactly once.',
  'c3-15': 'A user gets at most 5 tries at a password, and you may not use break. tries starts at 0, and the loop body reads guess and adds 1 to tries. Write the loop header, comparing guess with PASSWORD.',
  'c3-25': 'A robot file has one record per line: an angle turned counter-clockwise (degrees), then a distance driven (m). The robot starts at (0, 0) facing the +x axis. The program reads it like this:' + C`
const double PI = 3.14159265358979;
ifstream fin("robot.txt");
double angle, dist, heading = 0, x = 0, y = 0;
while (fin >> angle >> dist)
{
    // loop body goes here
}
cout << x << " " << y;` + 'Write the loop body that tracks the position.',
  'c3-35': 'fin is open and you do not know how many integers are in the file. ' + K`int x;` + ' is declared. Write a loop that prints every one of them, each followed by a space.',
  'c4-8': 'Write the header (first line) of a function forceChange that takes "arriving" or "departing" and a mass in kg, and returns the change in force.',
  'c4-19': 'A function toCelsius must convert a temperature from °F to °C and also tell the caller whether it is above 25 °C. Write its header (first line).',
  'c5-6': 'BrainInertial was set to 0 and the robot is spinning clockwise (rotation counts up). Write a loop that waits until it has turned 90°.',
  'c5-16': 'A VEX robot washes the office hallway floor in passes. It repeats passes until 3 passes are done OR the washer needs refilling (' + K`Volume.fill()` + ' returns 1). pass starts at 0. Write the loop header.',
  'c5-20': 'The plant stand turns the platform every 15 minutes. Write one line that waits 15 minutes.',
  'c5-21': 'The plant robot drives until it finds a bright spot or hits the far edge:' + C`
LeftMotor.spin(forward, 30, percent);
RightMotor.spin(forward, 30, percent);
while (Optical3.brightness() <= 75 && !Bumper8.pressing())
{}
LeftMotor.stop();
RightMotor.stop();` + 'Right after this loop, write the if line that decides whether it reached the far edge (and should turn around and go back).',
  'c5-26': 'A VEX robot crosses a driveway that has green artificial turf on each side. It starts on the driveway with its optical sensor facing down and its motors already running, and must keep going until it reaches the turf on the other side. Write that loop.',
  'c7-3': 'Write the header of a void function show that takes a 2D array declared as ' + K`int grid[NUM_R][NUM_C];` + ' (with ' + K`const int NUM_R = 4, NUM_C = 5;` + ' global) and the number of rows.',
  'c8-10': 'Using this class:' + C`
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

const Account c(100);` + 'Write a line that prints c\'s balance. (It has to compile with c being const.)',
  'c9-8': 'Inside class Song, write the declaration that lets you write ' + K`if (s1 < s2)` + ' for two Song objects.',
  'c10-5': 'Using this class:' + C`
class Song
{
    string title;
    int seconds;
public:
    Song(string t, int s) { title = t; seconds = s; }
    string getTitle() const { return title; }
};` + K`Song s("Hey", 200);` + ' and ' + K`Song * p = &s;` + ' Write a line that prints the title of s through p.',
  'c10-10': K`double * a = new double[n];` + ' Write the line that frees the array when you are done with it.',
  'esg-w2a': 'Write one line that declares an array counts of 8 integers with every element set to zero.',
  'esg-w2b': 'Write a line that outputs the cosine of angleDegree, an angle in degrees.',
  'esg-s2a': 'A function receives three int resistances R1, R2 and R3 in parallel and returns the equivalent resistance as a double, where 1/R<sub>eq</sub> = 1/R<sub>1</sub> + 1/R<sub>2</sub> + 1/R<sub>3</sub>. Write its return statement.',
  'f19-7': 'Student is declared in student.h with a private string name and ' + K`string get_name() const;` + '. Write the accessor as it goes in student.cpp.',
  'f19-8': 'Inside the Rectangle class (private double length, width), write a function that overloads *= so that ' + K`r1 *= 2.5;` + ' scales the rectangle.',
  'c2-8': null, 'c2-14': null, 'c3-12': null, 'c3-16': null, 'c4-9': null, 'c5-4': null, 'c5-9': null, 'c5-13': null,
  'c5-17': null, 'c5-23': null, 'c5-25': null, 'c8-8': null, 'c8-14': null, 'c9-9': null, 'c9-15': null, 'c10-15': null
});
