import React from 'react';

// Wrap "WordPress" / "WolfThemes" in their accent-font spans (global classes in
// styles/_utilities.scss).
export default function brandText(text) {
	return text.split(/(WordPress|WolfThemes)/).map((part, i) =>
		part === 'WordPress' || part === 'WolfThemes' ? (
			<span key={i} className={`brand-${part.toLowerCase()}`}>
				{part}
			</span>
		) : (
			part
		)
	);
}
