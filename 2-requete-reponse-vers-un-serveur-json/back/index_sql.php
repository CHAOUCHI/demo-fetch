<?php

header("Access-Control-Allow-Origin: *");

$database = new PDO("mysql:dbname=app;host=127.0.0.1","billy","billy");
$request = $database->query("SELECT * FROM Users");
$users_arr = $request->fetchAll(PDO::FETCH_ASSOC);

// 2. Je transforme mon Array en String JSON
$jsonBody_str = json_encode($users_arr);


echo $jsonBody_str;
?>

