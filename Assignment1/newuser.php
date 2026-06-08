<?php
$servername = "feenix-mariadb.swin.edu.au";
$username_db = "s104190581";
$password_db = "050104";
$sql_db = "s104190581_db";

// Create a database connection
$conn = mysqli_connect($servername, $username_db, $password_db, $sql_db);

if (!$conn) {
    die("Connection failed: " . mysqli_connect_error());
}

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // take data and put into db
    $username = mysqli_real_escape_string($conn, $_POST["username"]);
    $password = mysqli_real_escape_string($conn, $_POST["password"]);
    $sql = "INSERT INTO users (username, password) VALUES ('$username', '$password')";
        if (mysqli_query($conn, $sql)) {
            echo "<p>User registration complete!!</p>";
        } else {
            echo "<p>Error</p>";
        }
    }


mysqli_close($conn);
?>