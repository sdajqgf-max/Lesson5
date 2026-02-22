// Провести рефакторинг задачи так, чтобы код (toString().padStart(2, "0")) не повторялся, вынести его в отдельную функцию и использовать
// Саму задачу обернуть в отдельную функцию getDate, которая принимает в качестве параметра произвольную дату в формате '2026-10-22T22:10:15'
//* Проверить валидна ли дата в переданном параметре

function ToStringPadStart(num: number): string {
  return num.toString().padStart(2, "0");
}
function getDate(date: Date): void {
  const now: Date = new Date();

  const day = ToStringPadStart(now.getDate());
  const month = ToStringPadStart(now.getMonth() + 1);
  const year = now.getFullYear();

  const hours = now.getHours().toString().padStart(2, "0");
  const minutes = now.getMinutes().toString().padStart(2, "0");
  const seconds = now.getSeconds().toString().padStart(2, "0");

  const formattedDate = `${day}/${month}/${year} ${hours}:${minutes}:${seconds}`;

  console.log(formattedDate);
}
getDate(new Date());
