let input = document.getElementById("input");
let checkBtn = document.getElementById("check-btn");
let scrambledWordElement = document.getElementById("scrambled-word");
let list=["javascript", "python", "developer", "function", "variable", "object", "array", "string", "boolean", "undefined"];
let currentWord = list[Math.floor(Math.random() * list.length)]
// main logic to scramble the word
function scramble(currentWord){
  let arr=currentWord.split("");
  for(let i=arr.length-1;i>0;i--){
    let j=Math.floor(Math.random()*i+1);
    [arr[i],arr[j]]=[arr[j],arr[i]];
  };
  return arr.join("");
}
console.log(scramble(currentWord));
let show = scramble(currentWord);
scrambledWordElement.innerText=show;
checkBtn.addEventListener("click",function(){
  let userInput=input.value;
  if(userInput===currentWord){
    alert("Congratulations! You guessed it right.");
  }else{
    alert("Sorry, try again!");
  }
  input.value="";
  currentWord = list[Math.floor(Math.random() * list.length)];
  show = scramble(currentWord);
  scrambledWordElement.innerText=show;
  

});