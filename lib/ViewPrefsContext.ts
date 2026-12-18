import { createContext } from "react";
import type { ViewPrefsContextProps } from "./types";

export const ViewPrefsContext = createContext<ViewPrefsContextProps>({
	setViewPrefs: () => {},
	setShowFocusModeMessage: () => {},
	showFocusModeMessage: false,
	viewPrefs: {
		isDesktopAsideOpen: true,
		isHeaderVisible: true,
		isReaderPanelVisible: true,
	},
});
