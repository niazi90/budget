function setBudget(){
    var input=document.getElementById('input1').value;
    var total=document.getElementById('tbudget').innerText=input;
}
function checkAmount(){
   
    var top=document.getElementById('top').value;
    var pname=document.getElementById('list1').innerText=top;
    var cop=document.getElementById('cop').value;
var check=document.getElementById('Expense').innerText=cop;
var costOfProduct=document.getElementById('cop').value;
var Productcost=document.getElementById('costOfProduct').innerText=costOfProduct;
document.getElementById('balance').innerText=document.getElementById('tbudget').innerText-document.getElementById('Expense').innerText;


}
var recorded=document.getElementsByClassName('recorded').innerText=top;

 function set(){
    console.log("hello");
    
}
 
