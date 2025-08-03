/** Problem -01 ( Divide the Asset ) */
var area = 100;
//write your code here
console.log(area/2);

/** Problem -02 ( Cycle or Laptop ) */
var money = 9999;
//write your code here
if(money>=25000){
    console.log("Laptop");
}
else if(money>=10000){
    console.log("Cycle");
}
else{
    console.log("Chocolate");
}

/** Problem -03 ( Medicine Planner ) */
var lastDay = 6 ;
//write your code here
for(var i=1;i<=lastDay;i++) {
    if(i%3==0){
        console.log(i,"- medicine");
    }
    else{
        console.log(i,"- rest");
    }
}

/** Problem 04 - (Delete / Store) */
var fileName= "data.docx";
//write your code here
if((fileName.length>=4 && fileName[fileName.length-1]=='f' && fileName[fileName.length-2]=='d' && fileName[fileName.length-3]=='p' && fileName[fileName.length-4]=='.') || fileName[0]=='#'){
    console.log("Store");
}
else if(fileName.length>=5 && fileName[fileName.length-1]=='x' && fileName[fileName.length-2]=='c' && fileName[fileName.length-3]=='o' && fileName[fileName.length-4]=='d' && fileName[fileName.length-5]=='.'){
    console.log("Store");
}
else{
    console.log("Delete");
}

/** Problem 05 - ( PH Email Generator )  */
var student= { name: "monu" , roll: 99,department: "eee"  };
//write your code here
var email="";
email=email+student.name+student.roll+"."+student.department+"@ph.ac.bd";
console.log(email);


/** Problem 06 :  (Current Salary )  */
var experience = 40;
var startingSalary = 30000;
//write your code here
for(var i=1;i<=experience;i++) {
    startingSalary+=((startingSalary*5)/100);
}
console.log(startingSalary.toFixed(2));

