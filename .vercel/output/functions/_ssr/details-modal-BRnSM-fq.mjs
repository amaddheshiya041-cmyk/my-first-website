import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useServerFn } from "./createSsrRpc-Bvy5rdjI.mjs";
import { Y as YouTube_default } from "../_libs/react-youtube.mjs";
import { D as Dialog, b as DialogContent, d as DialogTitle } from "./dialog-DEXRgT00.mjs";
import { k as getItem, m as makeId, p as putItem, I as Input, B as Button, f as exists } from "./router-BNrGAtEU.mjs";
import { S as Skeleton } from "./skeleton-DGlVEHfk.mjs";
import { d as tmdbFullDetails } from "./tmdb.functions-Cd9pf_T7.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { S as Sparkles, T as Tv, F as Film, X, z as Play, i as LoaderCircle, k as Check, I as Plus, u as Star, J as Minus } from "../_libs/lucide-react.mjs";
const CAT_ICON = { movie: Film, series: Tv, anime: Sparkles };
function DetailsModal({ item: propItem, onClose, onAdded }) {
  const getDetails = useServerFn(tmdbFullDetails);
  const target = reactExports.useMemo(() => {
    if (!propItem) return null;
    const rawId = propItem.tmdbId || propItem.id || propItem.tmdb_id;
    let resolvedTmdbId = Number(rawId);
    if (isNaN(resolvedTmdbId) || resolvedTmdbId <= 0) {
      if (typeof rawId === "string" && rawId.includes(":")) {
        const parts = rawId.split(":");
        const lastPart = parts[parts.length - 1];
        const parsed = Number(lastPart);
        if (!isNaN(parsed) && parsed > 0) {
          resolvedTmdbId = parsed;
        }
      }
    }
    let resolvedCategory = propItem.category || propItem.kind || propItem.media_category || "movie";
    if (resolvedCategory !== "movie" && resolvedCategory !== "series" && resolvedCategory !== "anime") {
      resolvedCategory = "movie";
    }
    return {
      ...propItem,
      tmdbId: resolvedTmdbId,
      category: resolvedCategory
    };
  }, [propItem]);
  const item = target;
  const [data, setData] = reactExports.useState(null);
  const movie = reactExports.useMemo(() => {
    if (!item) return null;
    return { ...item, ...data };
  }, [item, data]);
  movie?.isDubbed || movie?.industry === "K-Drama" || movie?.title?.toLowerCase().includes("dubbed");
  movie?.language || (movie?.industry === "K-Drama" ? "Hindi" : void 0);
  const [loading, setLoading] = reactExports.useState(false);
  const [error, setError] = reactExports.useState(null);
  const [inList, setInList] = reactExports.useState(false);
  const [adding, setAdding] = reactExports.useState(false);
  const [playing, setPlaying] = reactExports.useState(false);
  const [showEpPicker, setShowEpPicker] = reactExports.useState(false);
  const [selectedSeason, setSelectedSeason] = reactExports.useState(1);
  const [selectedEpisode, setSelectedEpisode] = reactExports.useState(1);
  const [userItem, setUserItem] = reactExports.useState(null);
  const [sliderVal, setSliderVal] = reactExports.useState(0);
  const [hasRated, setHasRated] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (!target) {
      setData(null);
      setError(null);
      setPlaying(false);
      setShowEpPicker(false);
      setSelectedSeason(1);
      setSelectedEpisode(1);
      setUserItem(null);
      setSliderVal(0);
      setHasRated(false);
      return;
    }
    const numericId = Number(target.tmdbId);
    if (!target.tmdbId || isNaN(numericId) || numericId <= 0) {
      setError("No valid TMDB ID available for this title.");
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    setError(null);
    setData(null);
    setPlaying(false);
    getDetails({ data: { tmdbId: numericId, category: target.category } }).then((d) => {
      if (!cancelled) setData(d);
    }).catch((e) => {
      if (!cancelled) setError(e instanceof Error ? e.message : "Failed to load details");
    }).finally(() => {
      if (!cancelled) setLoading(false);
    });
    getItem(makeId(target.category, numericId)).then((item2) => {
      if (cancelled) return;
      if (item2) {
        setInList(true);
        setUserItem(item2);
        if (item2.rating != null) {
          setSliderVal(Math.round(item2.rating * 10));
          setHasRated(true);
        } else {
          setSliderVal(0);
          setHasRated(false);
        }
      } else {
        setInList(false);
        setUserItem(null);
        setSliderVal(0);
        setHasRated(false);
      }
    }).catch(() => {
    });
    return () => {
      cancelled = true;
    };
  }, [target, getDetails]);
  reactExports.useEffect(() => {
    if (!target || !userItem || !hasRated) return;
    const currentRating = userItem.rating != null ? Math.round(userItem.rating * 10) : null;
    if (sliderVal === currentRating) return;
    const timer = setTimeout(async () => {
      try {
        const nextItem = {
          ...userItem,
          rating: sliderVal / 10,
          updatedAt: Date.now()
        };
        await putItem(nextItem);
        setUserItem(nextItem);
        onAdded?.();
      } catch (err) {
        toast.error("Failed to update rating");
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [sliderVal, target, userItem, hasRated, onAdded]);
  async function handleSliderChange(val) {
    setSliderVal(val);
    setHasRated(true);
    if (!target || !data) return;
    if (!inList) {
      setAdding(true);
      try {
        const id = makeId(target.category, target.tmdbId);
        const now = Date.now();
        const isShowCategory = target.category === "series" || target.category === "anime";
        const item2 = {
          id,
          tmdbId: target.tmdbId,
          category: target.category,
          title: data.title,
          year: data.year,
          poster: data.poster ?? target.poster,
          industry: target.industry,
          genres: data.genres ?? [],
          tmdbRating: data.tmdbRating,
          runtimeMinutes: data.runtimeMinutes,
          seasons: isShowCategory ? 1 : data.seasons,
          episodes: isShowCategory ? 1 : data.episodes,
          status: isShowCategory ? "watching" : "watched",
          rating: val / 10,
          favorite: false,
          addedAt: now,
          updatedAt: now
        };
        await putItem(item2);
        setInList(true);
        setUserItem(item2);
        toast.success(`Added "${data.title}" to list with rating ${val}%`);
        onAdded?.();
      } catch (e) {
        toast.error(e instanceof Error ? e.message : "Add failed");
      } finally {
        setAdding(false);
      }
    }
  }
  function handleAddClick() {
    if (!target || !data) return;
    if (target.category === "series" || target.category === "anime") {
      setSelectedSeason(1);
      setSelectedEpisode(1);
      setShowEpPicker(true);
    } else {
      void addToList(1, 1);
    }
  }
  async function addToList(seasons, episodes) {
    if (!target || !data) return;
    setAdding(true);
    try {
      const id = makeId(target.category, target.tmdbId);
      if (await exists(id)) {
        toast.info(`"${data.title}" is already in your list`);
        setInList(true);
        setShowEpPicker(false);
        return;
      }
      const now = Date.now();
      const isShowCategory = target.category === "series" || target.category === "anime";
      const item2 = {
        id,
        tmdbId: target.tmdbId,
        category: target.category,
        title: data.title,
        year: data.year,
        poster: data.poster ?? target.poster,
        industry: target.industry,
        genres: data.genres ?? [],
        tmdbRating: data.tmdbRating,
        runtimeMinutes: data.runtimeMinutes,
        seasons: isShowCategory ? seasons : data.seasons,
        episodes: isShowCategory ? episodes : data.episodes,
        status: isShowCategory ? "watching" : "plan",
        favorite: false,
        addedAt: now,
        updatedAt: now
      };
      await putItem(item2);
      setInList(true);
      setUserItem(item2);
      setShowEpPicker(false);
      toast.success(
        isShowCategory ? `Added "${data.title}" — S${seasons} E${episodes}` : `Added "${data.title}" to your list`
      );
      onAdded?.();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Add failed");
    } finally {
      setAdding(false);
    }
  }
  const open = Boolean(item);
  item && item.category && CAT_ICON[item.category] ? CAT_ICON[item.category] : Film;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Dialog,
    {
      open,
      onOpenChange: (o) => {
        if (!o) onClose();
      },
      children: item && /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-4xl w-[90vw] max-h-[90vh] overflow-y-auto p-0 gap-0 border border-white/10 bg-[#0b0b10] text-white rounded-3xl shadow-elegant-large no-scrollbar z-50 focus:outline-none [&>button]:hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "sr-only", children: data?.title ?? item?.title ?? "Details" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: playing ? () => setPlaying(false) : onClose,
            className: "absolute top-4 right-4 z-40 rounded-full bg-black/60 text-white p-2 hover:bg-black/80 transition-all border border-white/10 cursor-pointer shadow-md",
            "aria-label": playing ? "Close trailer" : "Close details",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-5 w-5" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative bg-black/95 h-64 md:h-72 w-full flex items-center justify-center overflow-hidden border-b border-white/5", children: playing && data?.trailerKey ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 z-20 bg-black", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          YouTube_default,
          {
            videoId: data.trailerKey,
            className: "w-full h-full",
            iframeClassName: "w-full h-full",
            opts: {
              width: "100%",
              height: "100%",
              playerVars: { autoplay: 1, rel: 0, modestbranding: 1 }
            }
          },
          data.trailerKey
        ) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          data?.backdrop ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: data.backdrop,
              alt: "",
              className: "absolute inset-0 w-full h-full object-cover opacity-70"
            }
          ) : item?.poster ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: item.poster,
              alt: "",
              className: "absolute inset-0 w-full h-full object-cover blur-xl opacity-35 scale-105"
            }
          ) : null,
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-[#0b0b10] via-[#0b0b10]/40 to-transparent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 flex items-center justify-center w-full h-full", children: [
            !loading && data && /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: data.trailerKey ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => setPlaying(true),
                className: "inline-flex items-center gap-2 rounded-full bg-red-600 hover:bg-red-700 text-white px-6 py-3 text-sm font-semibold shadow-lg shadow-red-600/40 transition hover:scale-105 cursor-pointer",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "h-4 w-4 fill-current translate-x-0.5" }),
                  "Watch Trailer"
                ]
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "a",
              {
                href: `https://www.youtube.com/results?search_query=${encodeURIComponent(data.title + " trailer")}`,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "inline-flex items-center gap-2 rounded-full bg-red-600 hover:bg-red-700 text-white px-6 py-3 text-sm font-semibold shadow-lg shadow-red-600/40 transition hover:scale-105 cursor-pointer",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "h-4 w-4 fill-current translate-x-0.5" }),
                  "Watch Trailer"
                ]
              }
            ) }),
            loading && /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-10 w-10 animate-spin text-primary" })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-6 bg-[#0b0b10] space-y-6 relative z-10", children: error ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm text-destructive font-semibold text-center py-8 bg-destructive/10 border border-destructive/20 rounded-2xl p-4", children: [
          "⚠️ Couldn't load details: ",
          error
        ] }) : loading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-2/3 bg-white/10" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-32 rounded-full bg-white/10" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-16 bg-white/10" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-16 bg-white/10" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-24 bg-white/10" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-20 rounded-full bg-white/10" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-20 rounded-full bg-white/10" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full bg-white/10" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full bg-white/10" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-3/4 bg-white/10" })
          ] })
        ] }) : !data ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground font-semibold text-center py-12 bg-white/5 border border-white/10 rounded-2xl p-6", children: "⚠️ Data not found for this title." }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl sm:text-3xl font-extrabold text-white leading-tight", children: data.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                onClick: handleAddClick,
                disabled: adding || inList,
                className: "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-purple-600 hover:bg-purple-700 disabled:bg-purple-800 disabled:opacity-80 transition duration-300 shadow-md shadow-purple-600/20 shrink-0 cursor-pointer",
                children: [
                  adding ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : inList ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-4 w-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
                  inList ? "In your list" : "Add to list"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-4 text-sm font-semibold text-teal-400", children: [
            data.year && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: data.year }),
            data.tmdbRating != null && data.tmdbRating > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-4 w-4 fill-yellow-400 text-yellow-400" }),
              data.tmdbRating.toFixed(1)
            ] }),
            data.runtimeMinutes ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              data.runtimeMinutes,
              " min"
            ] }) : null,
            data.seasons ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              data.seasons,
              " Season",
              data.seasons !== 1 ? "s" : ""
            ] }) : null,
            movie?.dubbedLanguages && Array.isArray(movie.dubbedLanguages) && movie.dubbedLanguages.length > 0 ? movie.dubbedLanguages.map((lang) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "bg-blue-500/20 text-blue-400 border border-blue-500/50 px-2 py-0.5 text-[10px] uppercase font-bold rounded tracking-wider mr-2",
                children: lang
              },
              lang
            )) : movie?.language ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-blue-500/20 text-blue-400 border border-blue-500/50 px-2 py-0.5 text-[10px] uppercase font-bold rounded tracking-wider mr-2", children: movie.language }) : null
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", children: [
            item?.industry && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-3 py-1 rounded-full text-xs font-semibold bg-purple-950/60 border border-purple-500/30 text-purple-300 shadow-sm", children: item.industry }),
            data.genres?.map((g) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "px-3 py-1 rounded-full text-xs font-semibold bg-blue-950/60 border border-blue-500/30 text-blue-300 shadow-sm",
                children: g
              },
              g
            ))
          ] }),
          data.director && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-teal-400 font-bold", children: "Director: " }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white font-medium", children: data.director })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-300 leading-relaxed", children: data.overview || /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic text-white/40", children: "No description available." }) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 pt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-bold uppercase tracking-wider text-white/50", children: "Top Cast" }),
            data.cast && data.cast.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "flex gap-4 overflow-x-auto pb-3 snap-x scroll-smooth no-scrollbar",
                style: { scrollbarWidth: "none", msOverflowStyle: "none" },
                children: data.cast.map((member) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "shrink-0 w-20 text-center snap-start", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full overflow-hidden mx-auto bg-white/5 border border-white/10 shadow-md", children: member.profile ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: member.profile,
                      alt: member.name,
                      className: "w-full h-full object-cover",
                      loading: "lazy"
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full flex items-center justify-center bg-white/10 text-[10px] text-white/50 uppercase font-semibold", children: member.name.slice(0, 2) }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-white mt-2 truncate w-20", title: member.name, children: member.name }),
                  member.character && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-teal-400 truncate w-20", title: member.character, children: member.character })
                ] }, member.id))
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-white/40 italic", children: "Cast details not available." })
          ] }),
          inList && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-white/[0.03] border border-white/10 rounded-2xl p-4 space-y-3 shadow-inner relative overflow-hidden mt-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-purple-500/40 to-transparent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-bold text-white tracking-wide", children: "🔥 Binge Meter" }),
                !hasRated && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-white/40 bg-white/5 px-2 py-0.5 rounded-full border border-white/10 animate-pulse", children: "Unrated" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "text-sm font-extrabold transition-all duration-300",
                  style: {
                    color: hasRated ? `hsl(${sliderVal * 1.2}, 100%, 70%)` : "rgba(255,255,255,0.4)",
                    textShadow: hasRated ? `0 0 10px hsl(${sliderVal * 1.2}, 100%, 70%, 0.3)` : "none"
                  },
                  children: hasRated ? `${sliderVal}%` : "—"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full h-8 flex items-center mt-1.5 select-none", children: [
              hasRated && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "absolute -top-7 -translate-x-1/2 bg-[#151124]/95 border border-white/10 px-2 py-0.5 rounded-md text-[10px] font-extrabold shadow-xl z-20 pointer-events-none transition-all duration-75 flex items-center gap-1",
                  style: {
                    left: `${sliderVal}%`,
                    borderColor: `hsl(${sliderVal * 1.2}, 100%, 45%, 0.5)`,
                    color: `hsl(${sliderVal * 1.2}, 100%, 75%)`,
                    boxShadow: `0 4px 12px rgba(0,0,0,0.5), 0 0 8px hsl(${sliderVal * 1.2}, 100%, 45%, 0.2)`
                  },
                  children: [
                    sliderVal,
                    "%"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-y-3 left-0 right-0 rounded-full bg-white/5 border border-white/10 overflow-hidden pointer-events-none h-2 w-full", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "h-full rounded-full transition-all duration-200",
                  style: {
                    width: `${sliderVal}%`,
                    background: `linear-gradient(90deg, hsl(0, 100%, 50%), hsl(${sliderVal * 1.2}, 100%, 48%))`,
                    boxShadow: `0 0 12px hsl(${sliderVal * 1.2}, 100%, 48%, 0.6)`
                  }
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "range",
                  min: "0",
                  max: "100",
                  value: hasRated ? sliderVal : 0,
                  onChange: (e) => handleSliderChange(Number(e.target.value)),
                  className: "w-full h-full appearance-none bg-transparent cursor-pointer relative z-10 focus:outline-none \n                          [&::-webkit-slider-thumb]:appearance-none \n                          [&::-webkit-slider-thumb]:w-5 \n                          [&::-webkit-slider-thumb]:h-5 \n                          [&::-webkit-slider-thumb]:rounded-full \n                          [&::-webkit-slider-thumb]:bg-white \n                          [&::-webkit-slider-thumb]:shadow-[0_0_10px_rgba(255,255,255,0.8),_0_2px_4px_rgba(0,0,0,0.4)]\n                          [&::-webkit-slider-thumb]:border-2\n                          [&::-webkit-slider-thumb]:border-white/10\n                          [&::-webkit-slider-thumb]:transition-transform\n                          [&::-webkit-slider-thumb]:duration-75\n                          [&::-webkit-slider-thumb]:hover:scale-125\n                          [&::-moz-range-thumb]:w-5 \n                          [&::-moz-range-thumb]:h-5 \n                          [&::-moz-range-thumb]:rounded-full \n                          [&::-moz-range-thumb]:bg-white \n                          [&::-moz-range-thumb]:border-0 \n                          [&::-moz-range-thumb]:shadow-[0_0_10px_rgba(255,255,255,0.8),_0_2px_4px_rgba(0,0,0,0.4)]\n                          [&::-moz-range-thumb]:transition-transform\n                          [&::-moz-range-thumb]:duration-75\n                          [&::-moz-range-thumb]:hover:scale-125"
                }
              )
            ] })
          ] })
        ] }) }),
        showEpPicker && data && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 z-50 bg-[#0b0b10]/98 backdrop-blur-md flex flex-col p-6 gap-5 rounded-3xl text-white animate-fade-in", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            (data?.poster || item?.poster) && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: data?.poster ?? item?.poster,
                alt: "",
                className: "h-12 w-8 rounded object-cover shrink-0 border border-white/10"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-base", children: data?.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: data?.seasons ? `${data.seasons} seasons` : "" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-white/80", children: "Where are you up to?" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-white/10 bg-white/5 p-4 space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-teal-400 font-bold uppercase tracking-wider", children: "Season" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setSelectedSeason((s) => Math.max(1, s - 1)),
                    className: "h-8 w-8 rounded-lg border border-white/10 hover:bg-white/10 flex items-center justify-center transition cursor-pointer",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "h-3.5 w-3.5 text-white" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    type: "number",
                    min: 1,
                    max: data?.seasons || 99,
                    value: selectedSeason,
                    onChange: (e) => {
                      const v = parseInt(e.target.value, 10);
                      if (!isNaN(v) && v >= 1) setSelectedSeason(v);
                    },
                    className: "w-20 text-center font-bold text-lg h-9 bg-black/40 border-white/10 text-white focus:border-purple-500"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setSelectedSeason((s) => Math.min(data?.seasons || 99, s + 1)),
                    className: "h-8 w-8 rounded-lg border border-white/10 hover:bg-white/10 flex items-center justify-center transition cursor-pointer",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3.5 w-3.5 text-white" })
                  }
                ),
                data?.seasons && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                  "of ",
                  data.seasons
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-teal-400 font-bold uppercase tracking-wider", children: "Episode" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setSelectedEpisode((e) => Math.max(0, e - 1)),
                    className: "h-8 w-8 rounded-lg border border-white/10 hover:bg-white/10 flex items-center justify-center transition cursor-pointer",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "h-3.5 w-3.5 text-white" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    type: "number",
                    min: 0,
                    value: selectedEpisode,
                    onChange: (e) => {
                      const v = parseInt(e.target.value, 10);
                      if (!isNaN(v) && v >= 0) setSelectedEpisode(v);
                    },
                    className: "w-20 text-center font-bold text-lg h-9 bg-black/40 border-white/10 text-white focus:border-purple-500"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setSelectedEpisode((e) => e + 1),
                    className: "h-8 w-8 rounded-lg border border-white/10 hover:bg-white/10 flex items-center justify-center transition cursor-pointer",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3.5 w-3.5 text-white" })
                  }
                )
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-auto", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground flex-1", children: [
              "Tracking:",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-white font-medium", children: [
                "S",
                selectedSeason,
                " E",
                selectedEpisode
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                onClick: () => setShowEpPicker(false),
                disabled: adding,
                className: "border-white/10 text-white hover:bg-white/15 cursor-pointer",
                children: "Back"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                onClick: () => addToList(selectedSeason, selectedEpisode),
                disabled: adding,
                className: "gap-1.5 bg-purple-600 hover:bg-purple-700 text-white cursor-pointer",
                children: adding ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" }),
                  " Adding…"
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-4 w-4" }),
                  " Add to List"
                ] })
              }
            )
          ] })
        ] })
      ] })
    }
  );
}
export {
  DetailsModal as D
};
