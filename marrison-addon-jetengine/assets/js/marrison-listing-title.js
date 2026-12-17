(function ($) {
	'use strict';

	const attribute = 'data-marrison-lazy-listing-title';
	const watched = new WeakSet();

	function watchTitle(widget) {
		const markup = widget.getAttribute(attribute);
		if (!markup || watched.has(widget)) {
			return;
		}

		const titleHtml = decodeURIComponent(markup);
		function restoreTitle() {
			if (!widget.querySelector(':scope > .marrison-listing-grid-title')) {
				widget.insertAdjacentHTML('afterbegin', titleHtml);
			}
		}

		watched.add(widget);
		restoreTitle();

		// With optimized Elementor markup, JetEngine replaces the widget's children.
		new MutationObserver(restoreTitle).observe(widget, { childList: true });
	}

	$(function () {
		document.querySelectorAll('[' + attribute + ']').forEach(watchTitle);
	});

	$(window).on('elementor/frontend/init', function () {
		elementorFrontend.hooks.addAction('frontend/element_ready/jet-listing-grid.default', function ($scope) {
			watchTitle($scope[0]);
		});
	});
})(jQuery);
