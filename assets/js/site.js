(() => {

	// Dubai time in the header.
	const clock = document.querySelector(".clock");
	const time = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Dubai", hour: "2-digit", minute: "2-digit" });
	const tick = () => { clock.textContent = time.format(new Date()) + " Dubai"; };
	tick();
	setInterval(tick, 10000);

	// Work categories, linkable as #software and #data.
	const tabs = [...document.querySelectorAll(".tabs button")];
	const groups = [...document.querySelectorAll(".group")];

	const showGroup = (name) => {
		tabs.forEach(tab => tab.setAttribute("aria-pressed", tab.dataset.group === name));
		groups.forEach(group => { group.hidden = group.dataset.group !== name; });
	};

	const fromHash = () => {
		const name = location.hash.slice(1);
		if (!tabs.some(tab => tab.dataset.group === name)) return;
		showGroup(name);
		document.getElementById("work").scrollIntoView();
	};

	tabs.forEach(tab => tab.addEventListener("click", () => {
		showGroup(tab.dataset.group);
		history.replaceState(null, "", "#" + tab.dataset.group);
	}));

	window.addEventListener("hashchange", fromHash);
	showGroup(tabs[0].dataset.group);
	fromHash();

})();
