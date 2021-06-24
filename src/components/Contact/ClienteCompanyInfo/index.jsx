import React from "react";

import "./clientCompanyInfo.styles.scss";

const ClientCompanyInfo = ({ alternateScreen }) => {
	return (
		<div id="client_company_info_container" className="contact_screen" onClick={() => alternateScreen(false)}></div>
	);
};

export default ClientCompanyInfo;
