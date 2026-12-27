const questions = [
  {
    question: "실습 전에 무엇을 준비하나요?",
    answer: "Node.js와 코드 편집기를 준비하세요. HTML 요소와 JavaScript 함수 문법을 알고 있으면 예제를 따라가기 쉽습니다.",
  },
  {
    question: "주소가 바뀌면 페이지를 다시 다운로드하나요?",
    answer: "이 예제에서 앱 내부 링크를 클릭하면 React Router가 주소를 바꾸고 같은 HTML 문서에서 새 화면을 표시합니다.",
  },
  {
    question: "강좌 상세 화면은 어떤 강좌인지 어떻게 아나요?",
    answer: "/courses/react로 이동하면 useParams()에서 courseId 값으로 react를 읽고, 그 ID에 맞는 강좌의 내용을 표시합니다.",
  },
  {
    question: "브라우저 뒤로 가기도 동작하나요?",
    answer: "네. 강좌 목록에서 상세 화면으로 이동한 후 뒤로 가면 이전 URL과 강좌 목록이 함께 복원됩니다.",
  },
];

export default function Faq() {
  return (
    <>
      <div className="page-heading">
        <h1>자주 묻는 질문</h1>
        <p className="lead">실습 환경과 SPA 동작에 관한 질문을 확인하세요.</p>
      </div>

      <div className="faq-list">
        {questions.map(({ question, answer }) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </>
  );
}
