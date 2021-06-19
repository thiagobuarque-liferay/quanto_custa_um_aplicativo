import React from "react";

import QuestionsResume from "./QuestionsResume";

const Result = ({ _ref, questions }) => {
	console.log(questions);
	return (
		<div ref={_ref} id="section_result">
			<span id="result_section_label">Muito bem... já terminamos!</span>
			<div id="container_sharing_options">
				<span id="container_sharing_label">Compartilhe se desejar!</span>
				<iframe
					className="share_button"
					src="https://www.facebook.com/plugins/share_button.php?href=https%3A%2F%2Fwww.quantocustaumaplicativo.com%2F&layout=button&size=large&width=78&height=28&appId"
					width="140"
					height="28"
					style={{ border: "none", overflow: "hidden" }}
					scrolling="no"
					frameborder="0"
					allowfullscreen="true"
					allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
				></iframe>
			</div>
			<h2 id="estimative_cost_label">O custo estimado da sua APP é de</h2>
			<h1 id="final_price" className="blue_highlight">
				R$ 53.040
			</h1>
			<QuestionsResume questions={questions} />
			<p className="default_paragraph">
				Em Yeeply selecionamos os melhores <span style={{ fontWeight: "bold" }}>programadores de APP’s e de WEB’s</span>{" "}
				para o seu projeto. Publique o seu projeto em Yeeply ou veja alguns dos
				<a
					id="our_projects"
					href="https://pt.yeeply.com/clientes?utm_source=CCMA-BR&utm_medium=stories&utm_campaign=microsites"
				>
					nossos projetos
				</a>{" "}
				exitosos.
			</p>

			<button className="highlight_button">Crie o seu projeto</button>
		</div>
	);
};

export default Result;
