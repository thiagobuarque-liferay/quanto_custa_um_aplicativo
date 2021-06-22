import React, { useState, useRef } from "react";

import "./contact.styles.scss";

import ClientNeeds from "./ClientNeeds";
import ClientCompanyInfo from "./ClienteCompanyInfo";
import ProjectInfo from "./ProjectInfo";

const Contact = () => {
	const [currentQuestion, setCurrentQuestion] = useState(0);
	const [userResponse, setUserResponse] = useState(new UserResponse());

	const handleSubmit = () => {};

	const previousQuestion = () => {
		console.log("Previous question");
		setCurrentQuestion(currentQuestion - 1);
	};

	const nextQuestion = () => {
		console.log("Next question");
		setCurrentQuestion(currentQuestion + 1);
	};

	const resetFormState = () => {};

	return (
		<div id="contact_container">
			<div id="__body">
				<div id="__content">
					<ClientNeeds
						currentQuestion={currentQuestion}
						setCurrentQuestion={setCurrentQuestion}
						userResponse={userResponse}
						setUserResponse={setUserResponse}
						nextQuestion={nextQuestion}
						previousQuestion={previousQuestion}
					/>
					<div className="contact_screen"></div>
					<ClientCompanyInfo />
					<div className="contact_screen"></div>
					<ProjectInfo />
				</div>
				<div id="__controls"></div>
			</div>
		</div>
	);
};

function Cliente() {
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
	this.user = new Cliente();
}

export default Contact;
