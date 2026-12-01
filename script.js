const hours=document.getElementById('hours');
const attendance=document.getElementById('attendance');
const hoursVal=document.getElementById('hoursVal');
const attendanceVal=document.getElementById('attendanceVal');
const result=document.getElementById('result');
const reason=document.getElementById('reason');
function predict(){
 const h=Number(hours.value), a=Number(attendance.value);
 hoursVal.textContent=h;
 attendanceVal.textContent=a+'%';
 if(h>=4){result.textContent='Likely to Pass';reason.textContent='The illustrative rule: study hours are at least 4 per day.';}
 else if(a>=65){result.textContent='Likely to Pass';reason.textContent='Study hours are below 4, but attendance is at least 65%.';}
 else{result.textContent='Needs Improvement';reason.textContent='Both study hours and attendance are below the example thresholds.';}
}
hours.addEventListener('input',predict);
attendance.addEventListener('input',predict);
document.getElementById('predict').addEventListener('click',predict);
predict();