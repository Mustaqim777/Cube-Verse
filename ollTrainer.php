<?php
// Define database connection parameters
// **SECURITY NOTE:** In a production environment, never store credentials directly in the script. 
// Use environment variables or a secure configuration file.
$servername = "localhost"; // Replace with your server name (e.g., '127.0.0.1')
$username = "root";    // Replace with your database username
$password = ""; // Replace with your database password
$dbname = "cubeverse"; // Replace with your database name
$tablename = "solve_stats"; // Replace with your table name

// --- 1. Establish Database Connection ---
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    // Respond with a JSON error message and exit
    header('Content-Type: application/json');
    http_response_code(500); // Internal Server Error
    die(json_encode(["success" => false, "message" => "Connection failed: " . $conn->connect_error]));
}

// --- 2. Sanitize and Validate Input Data ---
// Ensure the request method is POST
if ($_SERVER["REQUEST_METHOD"] != "POST") {
    header('Content-Type: application/json');
    http_response_code(405); // Method Not Allowed
    die(json_encode(["success" => false, "message" => "Invalid request method."]));
}

// Get the raw JSON data from the request body
$json_data = file_get_contents("php://input");
$data = json_decode($json_data, true); // Decode JSON into an associative array

// Basic validation for required fields
if (!isset($data['bestTime']) || !isset($data['averageTime']) || !isset($data['logs']) || !isset($data['solves'])) {
    header('Content-Type: application/json');
    http_response_code(400); // Bad Request
    die(json_encode(["success" => false, "message" => "Missing required data fields."]));
}

// Assign sanitized values
// The `logs` data (array of times) is serialized to a JSON string for storage in a single database field (e.g., a TEXT type).
$bestTime = filter_var($data['bestTime'], FILTER_SANITIZE_STRING); // e.g., "5.23" or "-"
$averageTime = filter_var($data['averageTime'], FILTER_SANITIZE_STRING); // e.g., "7.50" or "-"
$logs_json = $conn->real_escape_string(json_encode($data['logs'])); // The full log array, escaped for SQL
$solves = filter_var($data['solves'], FILTER_SANITIZE_NUMBER_INT); // e.g., 5

// Assuming you want to store these stats for a specific user, 
// you would typically get a **user_id** from a session or a hidden form field. 
// For simplicity here, we'll use a placeholder `user_id`.
$user_id = 1; // **IMPORTANT:** Replace this with a dynamic, authenticated user ID.

// --- 3. Prepare and Execute SQL Statement ---

/* * This uses an **UPSERT** logic: 
* - **INSERT** a new row if a record for the `user_id` doesn't exist.
* - **UPDATE** the existing row if a record for the `user_id` does exist.
*
* **NOTE:** You must have a table named `solve_stats` with at least these columns:
* - `user_id` (INT, PRIMARY KEY)
* - `best_time` (VARCHAR or DECIMAL)
* - `average_time` (VARCHAR or DECIMAL)
* - `solve_logs` (TEXT/JSON)
* - `total_solves` (INT)
* - `last_updated` (DATETIME)
*/

$sql = "INSERT INTO $tablename (user_id, best_time, average_time, solve_logs, total_solves, last_updated) 
        VALUES (?, ?, ?, ?, ?, NOW())
        ON DUPLICATE KEY UPDATE 
            best_time = VALUES(best_time),
            average_time = VALUES(average_time),
            solve_logs = VALUES(solve_logs),
            total_solves = VALUES(total_solves),
            last_updated = NOW()";

// Use prepared statements to prevent SQL Injection
$stmt = $conn->prepare($sql);

// Bind parameters: 'i' for integer, 's' for string
$stmt->bind_param("isssi", $user_id, $bestTime, $averageTime, $logs_json, $solves);

// Execute the statement
if ($stmt->execute()) {
    // --- 4. Success Response ---
    header('Content-Type: application/json');
    echo json_encode(["success" => true, "message" => "Data saved successfully."]);
} else {
    // --- 5. Failure Response ---
    header('Content-Type: application/json');
    http_response_code(500); // Internal Server Error
    echo json_encode(["success" => false, "message" => "Error saving data: " . $stmt->error]);
}

// --- 6. Close Connections ---
$stmt->close();
$conn->close();
?>