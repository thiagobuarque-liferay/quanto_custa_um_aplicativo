import React from "react";

import "./header.styles.scss";

const Header = ({ currentPrice }) => {
	return (
		<div id="header">
			<button id="btn_previous_question">
				<span>←</span> Anterior
			</button>
			<span id="current_question">1/10</span>
			<span id="app_price">R$ {currentPrice}</span>
		</div>
	);
};

export default Header;
