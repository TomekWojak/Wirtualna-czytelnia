import type { ViewPrefsContextProps } from "./types";

export const leaveFocusMode = (context: ViewPrefsContextProps) => {
	context.setShowFocusModeMessage(false);

	context.setViewPrefs((prev) => {
		localStorage.setItem(
			"viewPrefs",
			JSON.stringify({
				...prev,
				isHeaderVisible: true,
				isReaderPanelVisible: true,
			}),
		);
		return {
			...prev,
			isHeaderVisible: true,
			isReaderPanelVisible: true,
		};
	});
};
