import { useLocation } from "@solidjs/router";
import { createMemo, omit } from "solid-js";
import { isNullable } from "utils/validators";

import { Link, type LinkProps } from "~/shared/ui";

/**
 * Wrapper over the `<Link />` that sync the query params.
 */
export function LinkQuery(props: LinkProps) {
	const rest = omit(props, "children", "query");
	const location = useLocation();
	const search = createMemo(() => location.search);

	const query = () => {
		const extraQuery = props.query;

		if (isNullable(extraQuery) || extraQuery === "") {
			return search();
		}

		const searchParams = new URLSearchParams(search());

		for (const [ key, value ] of new URLSearchParams(extraQuery)) {
			searchParams.set(key, value);
		}

		return searchParams;
	};

	return (
		<Link query={query()} {...rest}>
			{props.children}
		</Link>
	);
}
