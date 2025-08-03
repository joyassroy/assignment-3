/** Problem 06 :  (Current Salary )  */
var experience = 40;
var startingSalary = 3000000000;
//write your code here
for(var i=1;i<=experience;i++) {
    startingSalary+=((startingSalary*5)/100);
}
console.log(startingSalary.toFixed(2));