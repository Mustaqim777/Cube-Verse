<?php
// Database configuration
$servername = "localhost"; // Usually localhost
$username = "root";        // Default user for XAMPP/WAMP
$password = "";            // Leave empty unless you set a password
$dbname = "cubeverse";     // Your database name

// Create database connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
  die("Connection failed: " . $conn->connect_error);
}

// Get form data
$user = $_POST['username'];
$email = $_POST['email'];
$pass = $_POST['password'];
$confirm_pass = $_POST['confirm_password'];

// Validate passwords
if ($pass !== $confirm_pass) {
  die("Error: Passwords do not match!");
}

// Hash the password before storing
$hashed_pass = password_hash($pass, PASSWORD_DEFAULT);

// Prepare SQL statement to prevent SQL injection
$sql = "INSERT INTO users (username, email, password) VALUES (?, ?, ?)";
$stmt = $conn->prepare($sql);
$stmt->bind_param("sss", $user, $email, $hashed_pass);

// Execute and check success
if ($stmt->execute()) {
    // Redirect to login page after successful registration
    header("Location: login_page.html");
    exit(); // stop further execution
} else {
    echo "<h2>Error: " . $stmt->error . "</h2>";
}

$stmt->close();
$conn->close();
?>
