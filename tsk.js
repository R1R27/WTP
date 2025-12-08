<!DOCTYPE html>
<html>
<head>
    <title>Capitalize Words Output</title>

    <style>
        body {
            font-family: Georgia, serif;
            margin: 40px;
        }

        h1 {
            font-size: 40px;
            font-weight: bold;
        }

        input {
            width: 500px;
            padding: 12px;
            font-size: 20px;
            border: 2px solid #ccc;
            border-radius: 4px;
            margin-top: 10px;
            margin-bottom: 20px;
        }

        #outputBox {
            width: 500px;
            padding: 12px;
            font-size: 22px;
            border: 2px solid #ccc;
            border-radius: 4px;
            background: white;
        }

        label {
            font-size: 22px;
            font-weight: bold;
        }
    </style>
</head>

<body>

    <h1>Capitalize First Letter of Each Word</h1>

    <input type="text" id="inputBox" placeholder="Type something..."
           oninput="capitalizeWords()">

    <label>Output:</label>
    <div id="outputBox"></div>

<script>
function capitalizeWords() {
    let text = document.getElementById("inputBox").value;

    let result = text
        .split(" ")
        .map(word => 
            word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
        )
        .join(" ");

    document.getElementById("outputBox").textContent = result;
}
</script>

</body>
</html>
