(function() {
	const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";

	function initScrambleElement(el) {
		const finalText = (el.getAttribute("data-text") || el.textContent || "").trim();
		if (!finalText) return;

		function scrambleText(text) {
			return text
				.split("")
				.map(c => (c === " " ? " " : chars[Math.floor(Math.random() * chars.length)]))
				.join("");
		}

		el.textContent = scrambleText(finalText);

		let scrambleCount = 0;
		const maxScrambles = 10;
		const scrambleInterval = setInterval(() => {
			el.textContent = scrambleText(finalText);
			scrambleCount++;
			if (scrambleCount >= maxScrambles) {
				clearInterval(scrambleInterval);
				decrypt();
			}
		}, 50);

		function decrypt() {
			const targetChars = finalText.split("");
			let progress = 0;
			const totalSteps = 30;

			const decryptInterval = setInterval(() => {
				const current = el.textContent.split("");
				const next = current.map((c, idx) => {
					if (idx < Math.floor((progress / totalSteps) * targetChars.length)) {
						return targetChars[idx];
					}
					return c === " " ? " " : chars[Math.floor(Math.random() * chars.length)];
				});

				el.textContent = next.join("");
				progress++;

				if (progress > totalSteps) {
					clearInterval(decryptInterval);
					el.textContent = finalText;
				}
			}, 100);
		}
	}

	window.addEventListener("DOMContentLoaded", () => {
		document.querySelectorAll(".scramble").forEach(initScrambleElement);
	});
})();

