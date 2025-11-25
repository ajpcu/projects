document.getElementById("loadBtn").addEventListener("click", function () {

    const xhr = new XMLHttpRequest();
    xhr.open("GET", "https://jsonplaceholder.typicode.com/posts/1", true);

    xhr.onload = function () {
        if (xhr.status === 200) {
            document.getElementById("output").innerText = xhr.responseText;
        }
    };

    xhr.send();
});
