var answer = "猫";
var reason = "馍一熬喵～";

function sayHello(){
  var response=prompt("馒头熬夜会变成什么呢？")
  alert("click the button to cheack the answer");
  var x =document.getElementById('demo')
  x.style.fontSize="25px";
  x.style.color="pink";
}
function showAnswer() {
      var box = document.getElementById("demo");
      box.innerText = "答案：" + answer + "，原因：" + reason;
      box.style.color = "red";}
