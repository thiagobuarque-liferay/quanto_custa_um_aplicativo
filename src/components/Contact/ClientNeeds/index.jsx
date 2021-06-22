import React, { useState, useEffect, useRef } from "react";

import "./clientNeeds.styles.scss";

const QUESTIONS = [
	{
		title: "Selecione a atividade principal do seu projeto",
		options: ["Desenvolvimento", "Design", "Marketing"],
		currentOption: null,
	},
	{
		title: "Diga-nos que tipo de serviços necessita",
		options: ["Design Gráfico", "Design Thinking", "Copywriting", "UX/UI", "User Testing", "Outros"],
		currentOption: null,
	},
];

const ClientNeeds = ({ currentQuestion, nextQuestion, previousQuestion }) => {
	const questions = useRef(QUESTIONS);
	const clientNeedsContainer = useRef(null);
	const questionsContainer = useRef(null);

	const answerQuestion = () => {
		console.log(currentQuestion);

		if (currentQuestion >= questions.current.length) nextQuestion();
		else {
			nextClientNeed();
			nextQuestion();
		}
	};

	const nextClientNeed = () => {
		let styleClientNeeds = window.getComputedStyle(clientNeedsContainer.current);
		let widthClientNeeds = Number(styleClientNeeds.getPropertyValue("width").split("px")[0]);

		questionsContainer.current.style.transform = `translate(-${widthClientNeeds * 2}px)`;
	};

	const previousClientNeed = () => (questionsContainer.current.style.transform = `translate(0px)`);

	useEffect(() => {
		if (currentQuestion < questions.current.length - 1) {
			previousQuestion();
			previousClientNeed();
		}
	}, []);

	return (
		<div ref={clientNeedsContainer} id="client_needs" className="contact_screen">
			<div id="__top_container">
				<h1 className="form_screen_title">
					Primeiro, diga-nos o que necessita para que o possamos ajudar no seu projeto{" "}
				</h1>
				<div id="__animated_text_container">
					<p id="animated_text">
						Necessito de serviços para <span className="animated_text_option">Desenvolvimento</span>
					</p>
				</div>
			</div>
			<div ref={questionsContainer} id="_questions">
				{questions.current.map((question, i) => (
					<div className="client_needs_question" key={i}>
						<span className="_main_text">{question.title}</span>
						<div className="__options">
							{question.options.map((option, j) => (
								<button
									key={j}
									onClick={answerQuestion}
									className="__option"
									option-data={option}
									referred-question={i + 1}
								>
									{option}
								</button>
							))}
						</div>
					</div>
				))}
			</div>
		</div>
	);
};

export default ClientNeeds;
