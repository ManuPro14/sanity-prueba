import { createClient } from "next-sanity";
import imageUrlBuider from "@sanity/image-url";

import {
  dataset,
  projectId,
  previewToken as token,
  revalidateSecret,
} from "./environment";

export const client = createClient({
  projectId,
  dataset,
  apiVersion: "2022-11-15",
  useCdn: !revalidateSecret,
  perspective: "published",
  token,
});

const builder = imageUrlBuider(client);

export function urlFor(source: any) {
  return builder.image(source).auto("format").fit("max");
}
