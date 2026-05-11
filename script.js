const textarea = document.querySelector(".textarea");
const wordValue = document.querySelector(".word-value");
const charValue = document.querySelector(".character-value");
const twitterValue = document.querySelector(".Twitter-value");
const facebookValue = document.querySelector(".Facebook-value");

textarea.oninput = function () {
	const text = textarea.value;
	const chars = text.length;
	const words = text.trim().split(/\s+/).length;

	wordValue.textContent = words;
	charValue.textContent = chars;
	twitterValue.textContent = 645 - chars;
	facebookValue.textContent = 1220 - chars;
}





















































// const wordcounter = document.querySelector(".word-value");
// const textarea = document.querySelector(".textarea")



// textarea.addEventListener("input", () => {

//   const text = textarea.value;
//   let output = "";

// });



// function wordcounter(x) {
//   for (let i = 0; i < text.length; i++) {
//     const char = text[i];
//     if (char === " ") {
//       output += "[space] ";
//     } else if (char === "\n") {
//       output += "[newline]\n";
//     } else {
//       output += char + " ";
//     }
//   }

//   console.log(x);
// }

// wordcounter(x);