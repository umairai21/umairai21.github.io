// Project category tabs on projects.html.
(() => {

	const tabs = [...document.querySelectorAll(".tab-btn")];
	const panels = document.querySelectorAll(".project-card, .tab-intro");

	if (!tabs.length) return;

	const showTab = (filter) => {

		tabs.forEach(tab => {
			const active = tab.dataset.filter === filter;
			tab.classList.toggle("active", active);
			tab.setAttribute("aria-pressed", active);
		});

		panels.forEach(panel => { panel.hidden = !panel.classList.contains(filter); });

	};

	// Open the tab named in the URL hash (e.g. projects.html#software).
	const showFromHash = () => {
		const hash = location.hash.slice(1);
		showTab(tabs.some(tab => tab.dataset.filter === hash) ? hash : tabs[0].dataset.filter);
	};

	tabs.forEach(tab => tab.addEventListener("click", () => {
		showTab(tab.dataset.filter);
		history.replaceState(null, "", "#" + tab.dataset.filter);
	}));

	window.addEventListener("hashchange", showFromHash);
	showFromHash();

})();
