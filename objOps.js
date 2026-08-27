let student = {
    name : "uttam",
    id: 67839,
    marks :{
        bangla: 75,
        english: 82,
        math : 90,

    }

};
let totalMarks =0;
let totalsubject =0;

for ( const sbjct in student.marks){
    totalMarks += student.marks[sbjct];
    totalsubject++;
}
let avg = (totalMarks / totalsubject).toFixed(2);
if (avg>=80){
    console.log("passed with distination. got", avg, "%")
}else {
    console.log("fail korche porashunai focus dite hbe")
}
