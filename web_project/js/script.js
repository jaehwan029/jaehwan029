function checkForm() {

    let id = document.getElementById("userid").value;
    let pw = document.getElementById("userpw").value;
    let email = document.getElementById("email").value;
    let agree = document.getElementById("agree").checked;

    if(id == "") {
        alert("아이디를 입력하세요.");
        return false;
    }

    if(pw.length < 4) {
        alert("비밀번호는 4자리 이상 입력하세요.");
        return false;
    }

    if(email == "") {
        alert("이메일을 입력하세요.");
        return false;
    }

    if(!agree) {
        alert("약관에 동의해주세요.");
        return false;
    }

    alert("회원가입 완료!");
}

/* 다크모드 */
function darkMode() {
    document.body.classList.toggle("dark");
}