// Ajoute la classe 'max-w-full' à tous les éléments qui matchent 'article div div'.
// Fonction réutilisable pour appliquer la classe en batch, de façon idempotente.
function applyMaxWFull(root = document) {
	try {
		const nodes = root.querySelectorAll("article div div");
		nodes.forEach((el) => {
			if (!el.classList.contains("max-w-full")) {
				el.classList.add("max-w-full");
			}
		});
	} catch (e) {
		// sécurité : si querySelectorAll échoue pour un type de node inattendu, on ignore
		console.warn("applyMaxWFull error:", e);
	}
}

// Exécution initiale au chargement
if (document.readyState === "loading") {
	document.addEventListener("DOMContentLoaded", () => applyMaxWFull());
} else {
	applyMaxWFull();
}

// Observer pour contenus dynamiques (SPA, infinite scroll, etc.)
const observer = new MutationObserver((mutations) => {
	for (const mutation of mutations) {
		mutation.addedNodes.forEach((node) => {
			if (node.nodeType === Node.ELEMENT_NODE) {
				try {
					// Si le noeud lui-même match
					if (node.matches && node.matches("article div div")) {
						if (!node.classList.contains("max-w-full"))
							node.classList.add("max-w-full");
					}
				} catch (e) {
					// matches peut lancer sur certains éléments (rare) — on ignore en toute sécurité
				}
				// Traiter descendants en une passe
				applyMaxWFull(node);
			}
		});
	}
});

observer.observe(document.documentElement || document.body, {
	childList: true,
	subtree: true,
});
