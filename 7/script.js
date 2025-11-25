document.getElementById("addBtn").addEventListener("click", function () {
    let a = parseFloat(document.getElementById("num1").value);
    let b = parseFloat(document.getElementById("num2").value);

    if (!isNaN(a) && !isNaN(b)) {
        document.getElementById("result").innerText = "Sum = " + (a + b);
    }
});
