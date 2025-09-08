let input = document.querySelector("#display");
let button = document.querySelectorAll(".box-input");

let string = "";

let arr = Array.from(button);

arr.forEach((button) => {
    button.addEventListener("click", (e) => {
        let value = e.target.innerText;

        if (value === "AC") {
            string = "";
            input.value = string;
        } else if (value === "=") {
            try {
                string = eval(string);
                input.value = string;
            } catch {
                input.value = "Error";
                string = "";
            }
        }
        else if(value==="MRC"){
            string=string.slice(0,-1);
            input.value=string;
        }
             else {
            string += value;
            input.value = string;
        }
    });
});