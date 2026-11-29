import { Loading } from "solid-js";

import { ServiceWorkerProvider } from "~/features/service-worker";
import { SettingsProvider, useSettings } from "~/features/settings";
import { TranslationProvider } from "~/features/translation";
import { Notifications, notifications } from "~/shared/ui/notifications";

import { Routes } from "../routes";

import "../styles/globals.css";
import "../styles/main.css";
import "../styles/utils.css";
import "../styles/tokens.css";

function AppContent() {
	const { settings } = useSettings();

	return (
		<TranslationProvider language={settings.language}>
			<Routes />
			<Notifications center={notifications} position="bottom-center" />
		</TranslationProvider>
	);
}

export const App = () => (
	<ServiceWorkerProvider>
		<SettingsProvider>
			<Loading>
				<AppContent />
			</Loading>
		</SettingsProvider>
	</ServiceWorkerProvider>
);
