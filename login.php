<?php
// Database connection
$servername = "localhost"; // or your server name
$username = "root"; // default for XAMPP/WAMP
$password = ""; // default empty
$dbname = "cubeverse";

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
  die("Connection failed: " . $conn->connect_error);
}

// Get form data
$user_input = $_POST['username'];
$pass_input = $_POST['password'];

// SQL query (use prepared statements to prevent SQL injection)
$sql = "SELECT * FROM users WHERE (username=? OR email=?)";
$stmt = $conn->prepare($sql);
$stmt->bind_param("ss", $user_input, $user_input);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows > 0) {
  $row = $result->fetch_assoc();

  // Verify password (assuming hashed)
  if (password_verify($pass_input, $row['password'])) {
    // Redirect to dashboard.php (or any page you want)
    header("Location: home_page.html");
    exit(); // always call exit after header redirect
  } else {
    echo "<h2>Invalid password!</h2>";
  }
} else {
  echo "<h2>No user found with that username or email.</h2>";
}


$stmt->close();
$conn->close();
?>
 