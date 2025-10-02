<?php

header("Access-Control-Allow-Origin: *");

// resultat d'un SELECT * FROM medias par exemple...
$medias_arr = [
    [ "title" => "Harry Potter" , "author" => "JK Rowling" ],
    [ "title" => "Le seigneur des anneaux" , "author" => "JRR Tolkien" ]
];

// 2. Je transforme mon Array en String JSON
$jsonBody_str = json_encode($medias_arr);


echo $jsonBody_str;
?>

