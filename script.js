let firstName = " Tornikeo Kapanadze ";

// სტრინგის სიგრძის გასაგებად ვიყენებთ .length
console.log(firstName.length);

// სტრინგში არსებულ სიმბოლოებს გადაიყვანს მაღალ რეესტრში
console.log(firstName.toUpperCase());

// სტრინგში არსებულ სიმბოლოებს გადაიყვანს დაბალ რეესტრში
console.log(firstName.toLowerCase());

// მეთოდი trim() ტექსტის დასაწყისში და დასასრულს ჩამოაჭრის ცარიელ სივრცეს
console.log(firstName.trim());

// მეთოდი includes() ის მეშვეობით შეგვიძლია გავიგოთ შეიცავს თუ არა სტრინგი კონკრეტულ სიმბოლოს
// თუ შეიცავს შედეგად დაგვიბრუნდება true, თუ არ შეიცავს შედეგად დაგვიბრუნდება false
console.log(firstName.includes("r"));

// მეთოდი startsWith() შეგვიძლია შევამოწმოთ იწყება თუ არა ჩვენი სტრინგი კონკრეტული სიმბოლოებით
//  დადებითი შედეგის შემთხვევაში გვიბრუნდება true, ხოლო უარყოფითი შედეგის შემთხვევაში გვიბრუნდება false
console.log(firstName.startsWith(" Tor"));

// მეთოდი endsWith() შეგვიძლია შევამოწმოთ მთავრდება თუ არა ჩვენი სტრინგი კონკრეტული სიმბოლოებით
//  დადებითი შედეგის შემთხვევაში გვიბრუნდება true, ხოლო უარყოფითი შედეგის შემთხვევაში გვიბრუნდება false
console.log(firstName.endsWith("ke "));

// ვგებულობთ რომელ ინდექსზე გვხვდება პირველად კონკრეტული სიმბოლო
console.log(firstName.indexOf("o"));

// ვგებულობთ რომელ ინდექსზე გვხვდება საბოლოოდ კონკრეტული სიმბოლო
console.log(firstName.lastIndexOf("o"));

// slice() გამოიყენება რომ დავაკოპიროთ კონკრეტული მონაკვეთი სტრინგიდან
// გადაეცემა საწისი ინდექსი პარამეტრად და ასევე მეორე პარამეტრი თუ რომელ ინდექსამდე დააკოპიროს
console.log(firstName.slice(1, 4));

//კონკრეტული სიმბოლოს ჩასანაცვლებლად ვიყენებთ replace()
// ჩაანაცვლებს მხოლოდ პირველ k _ის B სიმბოლოთი
console.log(firstName.replace("k", "B"));

// ყველა o სიმბოლოს ჩაანაცვლებს *_ ით
console.log(firstName.replaceAll("o", "*"));

// გახლიჩავს სტრინგს კონკრეტული სიმბოლოთი და დაგვიბრუნებს სტრინგების მასივს
console.log(firstName.split(""));

// გავიგებთ კონკრეტულ ინდექსზე რომელი სიმბოლო გვაქვს
console.log(firstName.charAt(7));

// სტრინგების შესაერთებლად ვიყენებთ შემდეგ მეთოდებს :
"გიორგი" + "სტყდენტი";

let name1 = "giga ";
let name2 = "dato";

console.log(`${name1}  ${name2}`);

console.log(name1.concat(name2));

let num = 12;
// ნამბერის გადაქცევა სტრინგად
console.log(num.toString());

let str = "123";
// სტრინგის გადაქცევა ნამბერად
console.log(+str);
console.log(Number(str));

// for (let char of firstName) {
//   console.log(char);
// }

// for (let i = 0; i < firstName.length; i++) {
//   console.log(firstName[i]);

//   if (firstName[i] == "o") {
//     console.log(i);
//   }
// }

// let text2 = `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum`;
// let selectedChar = "e";

// function countCharacter(string, char) {
//   let sum = 0;

//   for (let item of string) {
//     if (item == char) {
//       sum++;
//     }
//   }

//   return sum;
// }

// console.log(countCharacter(text2, selectedChar));
