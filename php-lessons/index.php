<!DOCTYPE html>
<html lang="ru">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="./css/index.css">
    <title>Document</title>
</head>

<body>
    <!-- Домашнее задание следующее:

Создайте файл output.php, подключите его в index.php. В output.php создайте функцию, которая будет принимать в себя два аргумента - тег html элемента и содержимое для этого тега (например просто текст). Функция при вызове должна выводить на страницу элемент с html тегом который функция принимает в качестве первого аргумента, а внутрь тега помещать содержимое второго переданного аргумента.

Скопируйте файл output.php, и переименуйте в output-cycle.php. Теперь, на основе первого задания, нужно сделать внутри нашей функции цикл, с помощью которого мы будем выводить столько элементов, сколько передадим третьим аргументом (числом) в нашу функцию с сохранением функционала из первого задания.

Создайте файл counter-even.php, подключите его в index.php и реализуйте в нём следующее: создайте произвольный массив чисел. Используя цикл for обойдите этот массив и выведите на страницу только чётные числа.

Приложите скрины со своим кодом, а если есть вопросы по коду или что-то не работает то прикрепите архив с папкой где лежат ваши php файлы с домашкой. -->
    <div class="div">
        <?php
        for ($i = 0; $i < 10; $i++) { ?>
            <span class="span <?php echo $i; ?>">span <?php echo $i + 1; ?></span>
        <?php  } ?>

        <?php include "./output.php";
        echo addTegHTML("button", "adadadadad");
        include "./output-cycle.php";
        addTegCountHTML("button", "кнопка", "4");
        include "./counter-even.php";
        foreach ($arr as $item) {
            echo $item % 2 === 0 ? $item . " " : false;
        }
        ?>


    </div>

</body>

</html>