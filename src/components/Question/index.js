import React from "react";

import "./question.styles.scss";

const Question = ({ id, title, answers, images, answerQuestion }) => {
	return (
		<section className="question hide_element" id={`question_${id}`}>
			<span className="answer_title">{title}</span>
			<div className="question_answers_container">
				{answers.map((currentAnswer, i) => (
					<div key={i} className={`answer question_${id}_asnwer`} onClick={answerQuestion} answer-id={i + 1}>
						<img src={images[i].default} className="question_image" alt={`answer_${id}_image_${i + 1}`} />
						<span className="answer_text">{currentAnswer}</span>
					</div>
				))}
			</div>
		</section>
	);
};

export default Question;
