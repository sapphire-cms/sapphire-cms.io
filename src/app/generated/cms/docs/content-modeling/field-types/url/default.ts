import { Docs } from "../../../docs.types";

export const url_default: Docs = {"title":"URL Type","precedent":"","next":"","content":"The `url` type represents an absolute URL (Uniform Resource Locator), for example, *https://sapphire-cms.io*.\n\nThe supplied value must be a valid URL containing a protocol. Relative URLs and domain names without a protocol are not accepted.\n\nExample of a url field definition:\n\n```yaml\nfields:\n  - name: website\n    label: Website\n    type: url\n```"};
