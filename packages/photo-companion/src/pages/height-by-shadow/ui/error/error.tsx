import { Show } from "solid-js";
import { isNonEmptyArray, isNullable } from "utils/validators";

import { useTranslation } from "~/features/translation";
import { ErrorMessage } from "~/shared/ui";

import { useForm } from "../../height-by-shadow.context";

import type { FormKey } from "../../height-by-shadow.context";
import type { Translation } from "~/features/translation";

type ErrorFieldNames = Exclude<
	FormKey,
	"latitude_direction" | "longitude_direction"
>;

export type ErrorKey = keyof Translation["ERRORS"];

interface Props {
	errors?: ErrorKey[];
}

export function Error(props: Props) {
	const { getInvalidFields, hasError } = useForm();
	const { t } = useTranslation();

	const hasSomeError = () => hasError() || isNonEmptyArray(props.errors);

	const message = () => {
		if (hasError()) {
			const key = getInvalidFields()[0].toUpperCase() as Uppercase<ErrorFieldNames>;

			return t().ERRORS[key];
		}

		const customError = props.errors?.[0];

		return isNullable(customError) ? "" : t().ERRORS[customError];
	};

	return (
		<Show when={hasSomeError()}>
			<ErrorMessage message={message()} />
		</Show>
	);
}
