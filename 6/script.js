document.getElementById("calcBtn").addEventListener("click", function () {
    let b = parseFloat(document.getElementById("base").value);
    let h = parseFloat(document.getElementById("height").value);

    if (b > 0 && h > 0) {
        let area = 0.5 * b * h;
        document.getElementById("result").innerText = "Area = " + area;
    }
});
