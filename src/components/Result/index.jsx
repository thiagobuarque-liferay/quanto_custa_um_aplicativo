import React from "react";

import QuestionsResume from "./QuestionsResume";

const Result = ({ _ref, questions }) => {
	return (
		<section ref={_ref} id="section_result">
			<span id="result_section_label">Muito bem... já terminamos!</span>
			<div id="container_sharing_options">
				<span id="container_sharing_label">Compartilhe se desejar!</span>
				<div id="container_sharing_buttons">
					<button className="share_button" id="btn_share__facebook">
						<i class="fab fa-facebook-f"></i>
						<span className="share_button_label">Share</span>
					</button>
					<button className="share_button" id="btn_share__linkedin">
						<i class="fab fa-linkedin-in"></i>
						<span className="share_button_label">Share</span>
					</button>
					<button className="share_button" id="btn_share__google_plus">
						<i class="fab fa-google"></i>
						<span className="share_button_label">Share</span>
					</button>

					<button className="share_button" id="btn_share__twitter">
						<i class="fab fa-twitter-square"></i>
						<span className="share_button_label">Share</span>
					</button>
				</div>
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
		</section>
	);
};

export default Result;
