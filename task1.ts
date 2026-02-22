//Написать функцию, которая будет высчитывать сумму чисел от нуля, до параметра, который мы в неё передаем.
function sumFrom0(lastNum: number = 0) {
  let sum = 0;
  for (let startNum = 0; startNum <= lastNum; startNum++) {
    sum += startNum;
  }
  if (!Number.isInteger(lastNum)) {
    sum += Math.ceil(lastNum) - lastNum;
  }

  return sum;
}
console.log(sumFrom0(2.1));
