const express = require("express");
const bodyParser = require("body-parser");
const fs = require("fs");

const app = express();
const PORT = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

app.get("/users.json", (req, res) => {

    res.sendFile(__dirname + "/users.json");

});
const DATA_FILE = "users.json";

if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, "[]");
}

app.post("/register", (req, res) => {

    const {
        realName,
        userName,
        email,

        password,
        confirmPassword,

        usePassword,
        confirmUsePassword

    } = req.body;

    if (password !== confirmPassword) {
        return res.send(`
            <h1>エラー</h1>
            <p>ログインパスワードが一致しません</p>
            <a href="/">戻る</a>
        `);
    }

    if (usePassword !== confirmUsePassword) {
        return res.send(`
            <h1>エラー</h1>
            <p>使用パスワードが一致しません</p>
            <a href="/">戻る</a>
        `);
    }

    const users = JSON.parse(
        fs.readFileSync(DATA_FILE, "utf8")
    );

    const emailExists = users.find(
        user => user.email === email
    );

    if (emailExists) {
        return res.send(`
            <h1>エラー</h1>
            <p>メールアドレスは既に登録されています</p>
            <a href="/">戻る</a>
        `);
    }

    const userNameExists = users.find(
        user => user.userName === userName
    );

    if (userNameExists) {
        return res.send(`
            <h1>エラー</h1>
            <p>ユーザー名は既に使用されています</p>
            <a href="/">戻る</a>
        `);
    }

    const newUser = {

        id: Date.now(),

        realName: realName,

        userName: userName,

        email: email,

        loginPassword: password,

        usePassword: usePassword,

        createdAt: new Date().toLocaleString("ja-JP")

    };

    users.push(newUser);

    fs.writeFileSync(
        DATA_FILE,
        JSON.stringify(users, null, 4)
    );

    res.send(`
<!DOCTYPE html>
<html lang="ja">

<head>

<meta charset="UTF-8">

<title>登録完了</title>

<style>

body{
    background:#008080;
    font-family:MS Gothic;
    margin:0;
    padding-top:40px;
}

.window{
    width:500px;
    margin:auto;
    border:2px solid black;
    background:#c0c0c0;
    box-shadow:6px 6px 0px #404040;
}

.titlebar{
    background:navy;
    color:white;
    padding:8px;
    font-weight:bold;
}

.content{
    padding:20px;
}

.button{
    display:inline-block;
    margin-top:20px;
    padding:10px 20px;
    border:2px outset white;
    background:#dcdcdc;
    text-decoration:none;
    color:black;
}

.button:active{
    border:2px inset white;
}

</style>

</head>

<body>

<div class="window">

    <div class="titlebar">
        REGISTER COMPLETE
    </div>

    <div class="content">

        <h2>登録完了</h2>

        <p>
            ${userName} さんを登録しました。
        </p>

        <a class="button" href="/">
            OK
        </a>

    </div>

</div>

</body>
</html>
    `);

});

app.listen(PORT, () => {

    console.log("Server running");
    console.log("http://localhost:3000");

});