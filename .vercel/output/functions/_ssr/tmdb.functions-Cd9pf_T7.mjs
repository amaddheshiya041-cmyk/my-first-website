import { c as createSsrRpc } from "./createSsrRpc-Bvy5rdjI.mjs";
import { r as requireSupabaseAuth } from "./auth-middleware-BBoQAbU0.mjs";
import { c as createServerFn } from "./server-WIAnQ0Eq.mjs";
import { o as objectType, e as enumType, n as numberType, s as stringType } from "../_libs/zod.mjs";
const SearchSchema = objectType({
  query: stringType().min(1),
  category: enumType(["movie", "series", "anime"])
});
const tmdbSearch = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).inputValidator((d) => SearchSchema.parse(d)).handler(createSsrRpc("150821d197b2deee750f9646627679b905f17ff4cf64ceede9f69300f9192fbd"));
const DetailsSchema = objectType({
  tmdbId: numberType(),
  category: enumType(["movie", "series", "anime"])
});
const tmdbDetails = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).inputValidator((d) => DetailsSchema.parse(d)).handler(createSsrRpc("e7f6be8ce4e657093a87094b1e4243fe92934d16d8756e9c626280449f550d8e"));
const FullSchema = objectType({
  tmdbId: numberType(),
  category: enumType(["movie", "series", "anime"])
});
const tmdbFullDetails = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).inputValidator((d) => FullSchema.parse(d)).handler(createSsrRpc("0b8e4c2a5627e9f36df33a1db956ff731bfd28bcb7e2af9fc57f9e6885137a1e"));
const RecsSchema = objectType({
  tmdbId: numberType(),
  category: enumType(["movie", "series", "anime"])
});
createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).inputValidator((d) => RecsSchema.parse(d)).handler(createSsrRpc("6bb619e77b7ce776ee9ba80bbd86f0452c72cbb951cee544c727a8d7e7a755f0"));
const TrendingSchema = objectType({
  kind: enumType(["movie", "series", "anime"])
});
const tmdbTrending = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).inputValidator((d) => TrendingSchema.parse(d)).handler(createSsrRpc("ea5510cc23d26cf3f3a43d655ed2879bf42c36f90fea5fe1549796740bb1a3b1"));
const UpcomingSchema = objectType({
  kind: enumType(["movie", "series"])
});
const tmdbUpcomingIndia = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).inputValidator((d) => UpcomingSchema.parse(d)).handler(createSsrRpc("b26547995e7cbdb52640fe7d13efbc18cf60160a1cf00f7991e0b8ac6ea0eb25"));
const UpcomingCustomSchema = objectType({
  category: enumType(["kdrama", "hollywood"])
});
const tmdbUpcomingCustom = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).inputValidator((d) => UpcomingCustomSchema.parse(d)).handler(createSsrRpc("70f5763b21823145e711b53769a0e9cbae80d7d346dbef75fbcb66b3d5504493"));
export {
  tmdbUpcomingIndia as a,
  tmdbUpcomingCustom as b,
  tmdbDetails as c,
  tmdbFullDetails as d,
  tmdbTrending as e,
  tmdbSearch as t
};
