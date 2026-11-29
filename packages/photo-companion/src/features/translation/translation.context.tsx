import { createContext, type ParentProps, Show, useContext } from "solid-js";
import { isNullable } from "utils/validators";

import type { Accessor } from "solid-js";

import { createTranslationState, type TranslationLanguage } from "./translation.state";

import type { t as tEn } from "./consts/translation.en";
import type { t as tRu } from "./consts/translation.ru";

interface TranslationContextType extends Omit<ReturnType<typeof createTranslationState>, "t"> {
	t: Accessor<typeof tEn | typeof tRu>;
}

const TranslationContext = createContext<TranslationContextType>();

export function TranslationProvider(props: ParentProps<{ language: TranslationLanguage }>) {
	const { t, ...rest } = createTranslationState(() => props.language);

	return (
		<Show when={t()}>
			{(t) => (
				<TranslationContext
					value={{
						t,
						...rest
					}}
				>
					{props.children}
				</TranslationContext>
			)}
		</Show>
	);
}

export function useTranslation() {
	const value = useContext(TranslationContext);

	if (isNullable(value)) {
		throw new Error("useTranslation must be used within a TranslationContext.Provider");
	}

	return value;
}
