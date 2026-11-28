
// 気分ごとのメッセージ
const messages = {
    "最高！": [
        "素敵な一日になりますように！",
        "めっちゃいいね！！その調子で行こう！",
        "笑顔で周りを元気にしちゃおう！",
        "良いことが起こりそうな予感…",
        "好きなことでとことん楽しんじゃおう！"
    ],

    "良い感じ！": [
        "いい感じだね！穏やかに過ごそう！",
        "小さな幸せを探してみよう！",
        "その調子で無理せずにね",
        "何気ない時間も大切にしよう",
        "焦らずゆっくり、過ごしてみよう"
    ],

    "ふつう": [
        "あたたかい飲み物でほっと一息。",
        "君はよく頑張ってる",
        "自分のペースでいいんだよ",
        "自分をちょっと甘やかしてみない？",
        "ありのままのあなたでいいんだよ"
    ],

    "微妙…": [
        "一旦お休みしてみる？",
        "無理に元気に振る舞わなくていいんだよ",
        "自分の気持ちを大切に",
        "あとはゆっくり過ごしてみない？",
        "急がなくて大丈夫。スローペースでいいよ。"
    ],

    "しんどい…": [
        "よくここまで頑張ったよ",
        "何もしないのも素敵だよ",
        "自分をよしよししてあげてね",
        "休んだっていいんだよ",
        "逃げることを選んでもいい"
    ]
};

// ラッキーカラー一覧
const luckyColors = [
    { name: "レッド", color: "#E57373", meaning: "情熱・行動力" },
    { name: "ブルー", color: "#64B5F6", meaning: "冷静・集中" },
    { name: "イエロー", color: "#FFD54F", meaning: "明るさ・楽しさ" },
    { name: "グリーン", color: "#81C784", meaning: "癒やし・リラックス" },
    { name: "ピンク", color: "#F48FB1", meaning: "優しさ・愛情" },
    { name: "パープル", color: "#9575CD", meaning: "直感・想像力" }
];

// HTMLの要素を取得
const moodButtons = document.querySelectorAll(".mood-button");
const checkButton = document.getElementById("check-button");
const resultArea = document.getElementById("result-area");
const colorArea = document.getElementById("color-area");

// 選択されている気分を保存する変数
let selectedMood = null;


// 気分ボタンをクリックしたときの処理
moodButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // 選んだ気分を保存
        selectedMood = button.value;

        // すべてのボタンの背景色を元に戻す
        moodButtons.forEach(function(btn) {
            btn.style.backgroundColor = "#FFFFFF";
        });

        // 選んだボタンだけ背景色を変更
        button.style.backgroundColor = "#DCE6DC";

    });

});


// チェックボタンをクリックしたときの処理
checkButton.addEventListener("click", function() {

    // 気分が選択されていない場合
    if (selectedMood === null) {
        resultArea.textContent = "まずは今の気分を選んでね！";
        colorArea.textContent = "";
        return;
    }

    // 気分に合ったメッセージをランダムに選ぶ
    const moodMessages = messages[selectedMood];
    const randomIndex = Math.floor(Math.random() * moodMessages.length);

    resultArea.textContent = moodMessages[randomIndex];

    // ラッキーカラーをランダムに選ぶ
    const colorIndex = Math.floor(Math.random() * luckyColors.length);
    const luckyColor = luckyColors[colorIndex];

    // ラッキーカラーを表示
    colorArea.innerHTML =
        "今日のラッキーカラーは…<br>" +
        "<span style='color:" + luckyColor.color + "; font-size:24px; font-weight:bold;'>" +
        luckyColor.name +
        "</span><br>" +
        luckyColor.meaning;
});
