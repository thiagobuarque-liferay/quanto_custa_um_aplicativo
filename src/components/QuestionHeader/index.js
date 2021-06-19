import React from "react";

import "./header.styles.scss";

const QuestionHeader = ({ currentQuestion, totalQuestion, previousQuestion }) => {
	return (
		<div className="question_header">
			<button
				onClick={previousQuestion}
				className={`btn_previous_question${currentQuestion === 1 ? ` hide_previous_question` : ``}`}
			>
				<span>←</span> Anterior
			</button>

			<span className="current_question">
				{currentQuestion}/{totalQuestion}
			</span>
			<span className="app_price"></span>
		</div>
	);
};

export default QuestionHeader;
