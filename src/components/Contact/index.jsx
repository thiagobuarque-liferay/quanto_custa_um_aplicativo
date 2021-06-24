import React, { useState, useRef } from "react";

import "./contact.styles.scss";

import ClientNeeds from "./ClientNeeds";
import ClientCompanyInfo from "./ClienteCompanyInfo";
import ProjectInfo from "./ProjectInfo";

import { getElementWidthWithoutPadding } from "../../utils";

const Contact = () => {
	const [currentQuestion, setCurrentQuestion] = useState(0);
	const [userResponse, setUserResponse] = useState(new UserResponse());

	const contentContainer = useRef(null);
	const contactBodyContainer = useRef(null);
	const emptyContainer = useRef(null);
	const contactContainer = useRef(null);

	const handleSubmit = () => {};

	const previousQuestion = () => {
		setCurrentQuestion(currentQuestion - 1);
	};

	const nextQuestion = () => {
		console.log("next");
		if (currentQuestion + 1 < 2) setCurrentQuestion(currentQuestion + 1);
		else {
			alternateScreen(true);
			setCurrentQuestion(currentQuestion + 1);
		}
	};

	const alternateScreen = (isMoveForward) => {
		let emptyContainerWidth = getElementWidthWithoutPadding(contactBodyContainer.current);

		let contactStyle = window.getComputedStyle(contentContainer.current);
		let translateValue = contactStyle.getPropertyValue("transform").split(",")[4].trim();

		let nextWindowTranslateValue;
		if (isMoveForward) nextWindowTranslateValue = -(Math.abs(Number(translateValue)) + emptyContainerWidth * 2);
		else nextWindowTranslateValue = -(Math.abs(Number(translateValue)) - emptyContainerWidth * 2);

		contentContainer.current.style.transform = `translateX(${nextWindowTranslateValue}px)`;
	};

	const resetFormState = () => {};

	return (
		<div ref={contactContainer} id="contact_container">
			<div ref={contactBodyContainer} id="__body">
				<div ref={contentContainer} id="__content">
					<ClientNeeds
						currentQuestion={currentQuestion}
						nextQuestion={nextQuestion}
						previousQuestion={previousQuestion}
					/>
					<div ref={emptyContainer} className="contact_screen"></div>
					<ProjectInfo nextQuestion={nextQuestion} />
					<div className="contact_screen"></div>
					<ClientCompanyInfo alternateScreen={alternateScreen} />
				</div>
				<div id="__controls"></div>
			</div>
		</div>
	);
};

function Client() {
	this.name = {
		content: "",
		isRequired: true,
	};
	this.email = {
		content: "",
		isRequired: true,
	};
	this.phoneNumber = {
		content: "",
		isRequired: true,
	};
	this.companyName = {
		content: "",
		isRequired: false,
	};
	this.jobPosition = {
		content: "",
		isRequired: false,
	};
	this.companyType = {
		content: "",
		isRequired: false,
	};
}

function UserResponse() {
	this.clientNeeds = [];
	this.projectName = "";
	this.projectRequirements = "";
	this.user = new Client();
}

export default Contact;
