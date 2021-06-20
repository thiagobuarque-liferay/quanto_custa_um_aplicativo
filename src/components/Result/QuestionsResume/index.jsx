import React, { useRef } from "react";

import "./questionsResume.styles.scss";

import { growElementHeight } from "../../../utils";

const QuestionsResume = ({ questions, resultBody }) => {
	const $answeredQuestions = useRef(null);
	const areAnswersOpened = useRef(false);

	const handleEditAnswersClick = () => {
		if (!areAnswersOpened.current) {
			areAnswersOpened.current = true;
			growElementHeight($answeredQuestions.current);
		} else {
			areAnswersOpened.current = false;
			$answeredQuestions.current.style.height = "0px";
		}
	};

	return (
		<div id="container_edit_questions">
			<button id="edit_answers_label" onClick={handleEditAnswersClick}>
				Editar respostas
			</button>
			<div ref={$answeredQuestions} id="_answered_questions">
				{questions.map((question, i) => {
					return (
						<div key={i} className="_question">
							<div className="_img_container">
								<img src={question.images[question.currentAnswer || 0].default} alt="answer_image" />
							</div>
							<div className="_answer">
								<span className="_title">{question.title}</span>
								<span className="_current_answer">
									{question.answers[question.currentAnswer] || "Não respondida"}{" "}
									<button className="_btn_change_answer">Alterar</button>
								</span>
							</div>
						</div>
					);
				})}
			</div>
		</div>
	);
};

export default QuestionsResume;
