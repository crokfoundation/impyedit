// --- 1. CodeMirror 에디터 초기화 ---
// 'code-editor' ID를 가진 textarea를 진짜 에디터로 변환합니다.
const editor = CodeMirror.fromTextArea(document.getElementById('code-editor'), {
    lineNumbers: true,       // 행 번호 표시 (요청사항)
    mode: 'python',          // 파이썬 모드 (구문 강조)
    theme: 'dracula',        // Dracula 어두운 테마 (이미지와 유사)
    indentUnit: 4,           // 탭(들여쓰기) 크기 4칸
    indentWithTabs: false,    // 탭 대신 스페이스 사용 (파이썬 권장)
    autoCloseBrackets: true, // 괄호 자동 닫기
});

// --- 2. '파일' 메뉴 드롭다운 기능 ---
const fileMenuButton = document.getElementById('file-menu-button');
const dropdownContent = document.getElementById('dropdown-content');

fileMenuButton.addEventListener('click', () => {
    // 'block'이면 'none'으로, 'none'이면 'block'으로
    const currentDisplay = dropdownContent.style.display;
    dropdownContent.style.display = (currentDisplay === 'block') ? 'none' : 'block';
});

// 메뉴 바깥쪽 클릭 시 메뉴 닫기
window.addEventListener('click', (event) => {
    if (!event.target.matches('.dropdown-button')) {
        dropdownContent.style.display = 'none';
    }
});

// --- 3. '새 파일' 기능 ---
document.getElementById('btn-new').addEventListener('click', () => {
    if (confirm('작성 중인 내용을 잃게 됩니다. 새 파일을 만드시겠습니까?')) {
        editor.setValue(''); // 에디터 내용을 빈 문자열로 설정
    }
    dropdownContent.style.display = 'none'; // 메뉴 닫기
});

// --- 4. '저장' 기능 (code.impy) ---
document.getElementById('btn-save').addEventListener('click', () => {
    const code = editor.getValue(); // 에디터의 현재 텍스트 가져오기
    const blob = new Blob([code], { type: 'text/plain' });
    
    // 가짜 링크(a 태그)를 만들어서 다운로드 실행
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'code.impy'; // 요청하신 파일 이름
    a.click();
    
    URL.revokeObjectURL(a.href); // 임시 URL 해제
    dropdownContent.style.display = 'none'; // 메뉴 닫기
});

// --- 5. '불러오기' 기능 (.impy) ---
document.getElementById('btn-open').addEventListener('click', () => {
    // 가짜 파일 입력(input) 태그 생성
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.impy, text/plain'; // .impy 파일만 필터링

    // 파일이 선택되었을 때 실행할 함수
    input.onchange = (event) => {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            const content = e.target.result;
            editor.setValue(content); // 파일 내용을 에디터에 설정
        };
        reader.readAsText(file);
    };

    input.click(); // 파일 탐색창 열기
    dropdownContent.style.display = 'none'; // 메뉴 닫기
});