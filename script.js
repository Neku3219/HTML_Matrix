// original src : https://codepen.io/gnsp/pen/vYBQZJm
const canvas = document.getElementById('canv');
// const canvas = document.getElementsByClassName('canv');
const ctx = canvas.getContext('2d');

const w = canvas.width = 5000;
const h = canvas.height = 2500;

// Matrix 애니메이션의 컬럼 수 설정
const cols = Math.floor(w / 20) + 1;
const ypos = Array(cols).fill(0);

// 배경을 검정색으로 초기화
ctx.fillStyle = '#000';
ctx.fillRect(0, 0, w, h);

function matrix() {
    // 이전 프레임을 투명하게 덮어씌우기 (지우기 효과)
    ctx.fillStyle = '#0001';  // 반투명 검정색
    ctx.fillRect(0, 0, w, h);

    // 글자 색을 녹색으로 설정
    ctx.fillStyle = '#0f0';
    ctx.font = '10pt monospace';

    // 컬럼마다 랜덤 문자 표시
    ypos.forEach((y, ind) => {
        const text = String.fromCharCode(Math.random() * 128);  // 랜덤 문자
        const x = ind * 20;  // x 좌표는 20씩 증가
        ctx.fillText(text, x, y);

        // y 값이 일정 범위에 도달하면 처음으로 리셋
        if (y > 100 + Math.random() * 200000) ypos[ind] = 0;
        else ypos[ind] = y + 20;


        //console.log( x+" -|- "+y+" || "+ind + "\n");
    });
}
// 애니메이션 실행
setInterval(matrix, 50);
console.log("execution");