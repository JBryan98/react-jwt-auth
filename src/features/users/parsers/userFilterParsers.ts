import { parseAsArrayOf, parseAsInteger } from "nuqs";

export const roleIdsParser = parseAsArrayOf(parseAsInteger).withDefault([]);