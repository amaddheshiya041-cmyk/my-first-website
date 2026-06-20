import { useEffect, useState, useMemo } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Loader2, Plus, Check, Star, X, Film, Tv, Sparkles, Play, Minus } from "lucide-react";
import YouTube from "react-youtube";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { tmdbFullDetails, type TMDBFullDetails } from "@/lib/tmdb.functions";
import { exists, getItem, makeId, putItem, type Category, type MediaItem } from "@/lib/db";
import { toast } from "sonner";

export interface DetailsTarget {
  tmdbId: number;
  category: Category;
  /** Optional fallbacks if TMDB fails. */
  title?: string;
  poster?: string;
  industry?: string;
  isDubbed?: boolean;
  language?: string;
  dubbedLanguages?: string[];
}

interface Props {
  item: DetailsTarget | null;
  onClose: () => void;
  onAdded?: () => void;
}

const CAT_ICON = { movie: Film, series: Tv, anime: Sparkles } as const;

export function DetailsModal({ item: propItem, onClose, onAdded }: Props) {
  const getDetails = useServerFn(tmdbFullDetails);

  // Resolve category and tmdbId safely from item (DetailsTarget or MediaItem)
  const target = useMemo(() => {
    if (!propItem) return null;
    const rawId = propItem.tmdbId || (propItem as any).id || (propItem as any).tmdb_id;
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

    let resolvedCategory = propItem.category || (propItem as any).kind || (propItem as any).media_category || "movie";
    if (resolvedCategory !== "movie" && resolvedCategory !== "series" && resolvedCategory !== "anime") {
      resolvedCategory = "movie";
    }

    return {
      ...propItem,
      tmdbId: resolvedTmdbId,
      category: resolvedCategory as Category,
    };
  }, [propItem]);

  // Alias resolved target to item for safely rendering in the JSX
  const item = target;

  const [data, setData] = useState<TMDBFullDetails | null>(null);

  const movie = useMemo(() => {
    if (!item) return null;
    return { ...item, ...data };
  }, [item, data]);

  const isDubbed = (movie as any)?.isDubbed || movie?.industry === "K-Drama" || movie?.title?.toLowerCase().includes("dubbed");
  const language = (movie as any)?.language || (movie?.industry === "K-Drama" ? "Hindi" : undefined);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [inList, setInList] = useState<boolean>(false);
  const [adding, setAdding] = useState(false);
  const [playing, setPlaying] = useState(false);
  // Season/episode picker for series & anime
  const [showEpPicker, setShowEpPicker] = useState(false);
  const [selectedSeason, setSelectedSeason] = useState(1);
  const [selectedEpisode, setSelectedEpisode] = useState(1);

  // Binge Meter & User item details state
  const [userItem, setUserItem] = useState<MediaItem | null>(null);
  const [sliderVal, setSliderVal] = useState<number>(0);
  const [hasRated, setHasRated] = useState<boolean>(false);

  useEffect(() => {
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
    getDetails({ data: { tmdbId: numericId, category: target.category } })
      .then((d) => {
        if (!cancelled) setData(d);
      })
      .catch((e) => {
        if (!cancelled) setError(e instanceof Error ? e.message : "Failed to load details");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    // Check if the item exists in local list, and if so load details/rating
    getItem(makeId(target.category, numericId))
      .then((item) => {
        if (cancelled) return;
        if (item) {
          setInList(true);
          setUserItem(item);
          if (item.rating != null) {
            setSliderVal(Math.round(item.rating * 10));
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
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [target, getDetails]);

  // Debounced effect to save rating changes to database
  useEffect(() => {
    if (!target || !userItem || !hasRated) return;

    const currentRating = userItem.rating != null ? Math.round(userItem.rating * 10) : null;
    if (sliderVal === currentRating) return;

    const timer = setTimeout(async () => {
      try {
        const nextItem = {
          ...userItem,
          rating: sliderVal / 10,
          updatedAt: Date.now(),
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

  async function handleSliderChange(val: number) {
    setSliderVal(val);
    setHasRated(true);

    if (!target || !data) return;

    if (!inList) {
      setAdding(true);
      try {
        const id = makeId(target.category, target.tmdbId);
        const now = Date.now();
        const isShowCategory = target.category === "series" || target.category === "anime";
        const item: MediaItem = {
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
          updatedAt: now,
        };
        await putItem(item);
        setInList(true);
        setUserItem(item);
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
      // Show the season/episode picker
      setSelectedSeason(1);
      setSelectedEpisode(1);
      setShowEpPicker(true);
    } else {
      void addToList(1, 1);
    }
  }

  async function addToList(seasons?: number, episodes?: number) {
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
      const item: MediaItem = {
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
        updatedAt: now,
      };
      await putItem(item);
      setInList(true);
      setUserItem(item);
      setShowEpPicker(false);
      toast.success(
        isShowCategory
          ? `Added "${data.title}" — S${seasons} E${episodes}`
          : `Added "${data.title}" to your list`,
      );
      onAdded?.();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Add failed");
    } finally {
      setAdding(false);
    }
  }

  const open = Boolean(item);
  const Icon = (item && item.category && CAT_ICON[item.category]) ? CAT_ICON[item.category] : Film;

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        if (!o) onClose();
      }}
    >
      {item && (
        <DialogContent className="max-w-4xl w-[90vw] max-h-[90vh] overflow-y-auto p-0 gap-0 border border-white/10 bg-[#0b0b10] text-white rounded-3xl shadow-elegant-large no-scrollbar z-50 focus:outline-none [&>button]:hidden">
          <DialogTitle className="sr-only">{data?.title ?? item?.title ?? "Details"}</DialogTitle>

          {/* Close button - always visible on top right, works for trailer too */}
          <button
            type="button"
            onClick={playing ? () => setPlaying(false) : onClose}
            className="absolute top-4 right-4 z-40 rounded-full bg-black/60 text-white p-2 hover:bg-black/80 transition-all border border-white/10 cursor-pointer shadow-md"
            aria-label={playing ? "Close trailer" : "Close details"}
          >
            <X className="h-5 w-5" />
          </button>

          {/* Hero Backdrop / Trailer section */}
          <div className="relative bg-black/95 h-64 md:h-72 w-full flex items-center justify-center overflow-hidden border-b border-white/5">
            {playing && data?.trailerKey ? (
              <div className="absolute inset-0 z-20 bg-black">
                <YouTube
                  key={data.trailerKey}
                  videoId={data.trailerKey}
                  className="w-full h-full"
                  iframeClassName="w-full h-full"
                  opts={{
                    width: "100%",
                    height: "100%",
                    playerVars: { autoplay: 1, rel: 0, modestbranding: 1 },
                  }}
                />
              </div>
            ) : (
              <>
                {/* Backdrop Image */}
                {data?.backdrop ? (
                  <img
                    src={data.backdrop}
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover opacity-70"
                  />
                ) : item?.poster ? (
                  <img
                    src={item.poster}
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover blur-xl opacity-35 scale-105"
                  />
                ) : null}

                {/* Smooth black gradient fade at the bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b10] via-[#0b0b10]/40 to-transparent" />

                {/* Watch Trailer Button in the center */}
                <div className="relative z-10 flex items-center justify-center w-full h-full">
                  {!loading && data && (
                    <>
                      {data.trailerKey ? (
                        <button
                          type="button"
                          onClick={() => setPlaying(true)}
                          className="inline-flex items-center gap-2 rounded-full bg-red-600 hover:bg-red-700 text-white px-6 py-3 text-sm font-semibold shadow-lg shadow-red-600/40 transition hover:scale-105 cursor-pointer"
                        >
                          <Play className="h-4 w-4 fill-current translate-x-0.5" />
                          Watch Trailer
                        </button>
                      ) : (
                        <a
                          href={`https://www.youtube.com/results?search_query=${encodeURIComponent(data.title + " trailer")}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-red-600 hover:bg-red-700 text-white px-6 py-3 text-sm font-semibold shadow-lg shadow-red-600/40 transition hover:scale-105 cursor-pointer"
                        >
                          <Play className="h-4 w-4 fill-current translate-x-0.5" />
                          Watch Trailer
                        </a>
                      )}
                    </>
                  )}
                  {loading && (
                    <Loader2 className="h-10 w-10 animate-spin text-primary" />
                  )}
                </div>
              </>
            )}
          </div>

          {/* Modal body */}
          <div className="p-6 bg-[#0b0b10] space-y-6 relative z-10">
            {error ? (
              <div className="text-sm text-destructive font-semibold text-center py-8 bg-destructive/10 border border-destructive/20 rounded-2xl p-4">
                ⚠️ Couldn't load details: {error}
              </div>
            ) : loading ? (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <Skeleton className="h-8 w-2/3 bg-white/10" />
                  <Skeleton className="h-10 w-32 rounded-full bg-white/10" />
                </div>
                <div className="flex gap-4">
                  <Skeleton className="h-5 w-16 bg-white/10" />
                  <Skeleton className="h-5 w-16 bg-white/10" />
                  <Skeleton className="h-5 w-24 bg-white/10" />
                </div>
                <div className="flex gap-2">
                  <Skeleton className="h-6 w-20 rounded-full bg-white/10" />
                  <Skeleton className="h-6 w-20 rounded-full bg-white/10" />
                </div>
                <div className="space-y-2">
                  <Skeleton className="h-4 w-full bg-white/10" />
                  <Skeleton className="h-4 w-full bg-white/10" />
                  <Skeleton className="h-4 w-3/4 bg-white/10" />
                </div>
              </div>
            ) : !data ? (
              <div className="text-sm text-muted-foreground font-semibold text-center py-12 bg-white/5 border border-white/10 rounded-2xl p-6">
                ⚠️ Data not found for this title.
              </div>
            ) : (
              <>
                {/* Title & purple button */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                    {data.title}
                  </h2>
                  <button
                    onClick={handleAddClick}
                    disabled={adding || inList}
                    className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-purple-600 hover:bg-purple-700 disabled:bg-purple-800 disabled:opacity-80 transition duration-300 shadow-md shadow-purple-600/20 shrink-0 cursor-pointer"
                  >
                    {adding ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : inList ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                    {inList ? "In your list" : "Add to list"}
                  </button>
                </div>

                {/* Meta Info in Teal Text */}
                <div className="flex flex-wrap items-center gap-4 text-sm font-semibold text-teal-400">
                  {data.year && <span>{data.year}</span>}
                  {data.tmdbRating != null && data.tmdbRating > 0 && (
                    <span className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      {data.tmdbRating.toFixed(1)}
                    </span>
                  )}
                  {data.runtimeMinutes ? (
                    <span>{data.runtimeMinutes} min</span>
                  ) : null}
                  {data.seasons ? (
                    <span>
                      {data.seasons} Season{data.seasons !== 1 ? "s" : ""}
                    </span>
                  ) : null}

                  {movie?.dubbedLanguages && Array.isArray(movie.dubbedLanguages) && movie.dubbedLanguages.length > 0 ? (
                    movie.dubbedLanguages.map((lang) => (
                      <span
                        key={lang}
                        className="bg-blue-500/20 text-blue-400 border border-blue-500/50 px-2 py-0.5 text-[10px] uppercase font-bold rounded tracking-wider mr-2"
                      >
                        {lang}
                      </span>
                    ))
                  ) : movie?.language ? (
                    <span className="bg-blue-500/20 text-blue-400 border border-blue-500/50 px-2 py-0.5 text-[10px] uppercase font-bold rounded tracking-wider mr-2">
                      {movie.language}
                    </span>
                  ) : null}
                </div>

                {/* Tags & Text */}
                <div className="flex flex-wrap gap-2">
                  {item?.industry && (
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple-950/60 border border-purple-500/30 text-purple-300 shadow-sm">
                      {item.industry}
                    </span>
                  )}
                  {data.genres?.map((g) => (
                    <span
                      key={g}
                      className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-950/60 border border-blue-500/30 text-blue-300 shadow-sm"
                    >
                      {g}
                    </span>
                  ))}
                </div>

                {data.director && (
                  <div className="text-sm">
                    <span className="text-teal-400 font-bold">Director: </span>
                    <span className="text-white font-medium">{data.director}</span>
                  </div>
                )}

                <div className="space-y-2">
                  <p className="text-sm text-gray-300 leading-relaxed">
                    {data.overview || <span className="italic text-white/40">No description available.</span>}
                  </p>
                </div>

                {/* Top Cast Horizontally Scrollable */}
                <div className="space-y-4 pt-2">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-white/50">Top Cast</h3>
                  {data.cast && data.cast.length > 0 ? (
                    <div 
                      className="flex gap-4 overflow-x-auto pb-3 snap-x scroll-smooth no-scrollbar"
                      style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
                    >
                      {data.cast.map((member) => (
                        <div key={member.id} className="shrink-0 w-20 text-center snap-start">
                          <div className="w-16 h-16 rounded-full overflow-hidden mx-auto bg-white/5 border border-white/10 shadow-md">
                            {member.profile ? (
                              <img
                                src={member.profile}
                                alt={member.name}
                                className="w-full h-full object-cover"
                                loading="lazy"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center bg-white/10 text-[10px] text-white/50 uppercase font-semibold">
                                {member.name.slice(0, 2)}
                              </div>
                            )}
                          </div>
                          <p className="text-xs font-semibold text-white mt-2 truncate w-20" title={member.name}>
                            {member.name}
                          </p>
                          {member.character && (
                            <p className="text-[10px] text-teal-400 truncate w-20" title={member.character}>
                              {member.character}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-white/40 italic">Cast details not available.</p>
                  )}
                </div>

                {/* Binge Meter slider */}
                {inList && (
                  <section className="bg-white/[0.03] border border-white/10 rounded-2xl p-4 space-y-3 shadow-inner relative overflow-hidden mt-4">
                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-purple-500/40 to-transparent" />
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-white tracking-wide">🔥 Binge Meter</span>
                        {!hasRated && (
                          <span className="text-[10px] text-white/40 bg-white/5 px-2 py-0.5 rounded-full border border-white/10 animate-pulse">
                            Unrated
                          </span>
                        )}
                      </div>
                      <span
                        className="text-sm font-extrabold transition-all duration-300"
                        style={{
                          color: hasRated ? `hsl(${sliderVal * 1.2}, 100%, 70%)` : "rgba(255,255,255,0.4)",
                          textShadow: hasRated ? `0 0 10px hsl(${sliderVal * 1.2}, 100%, 70%, 0.3)` : "none"
                        }}
                      >
                        {hasRated ? `${sliderVal}%` : "—"}
                      </span>
                    </div>

                    <div className="relative w-full h-8 flex items-center mt-1.5 select-none">
                      {hasRated && (
                        <div
                          className="absolute -top-7 -translate-x-1/2 bg-[#151124]/95 border border-white/10 px-2 py-0.5 rounded-md text-[10px] font-extrabold shadow-xl z-20 pointer-events-none transition-all duration-75 flex items-center gap-1"
                          style={{
                            left: `${sliderVal}%`,
                            borderColor: `hsl(${sliderVal * 1.2}, 100%, 45%, 0.5)`,
                            color: `hsl(${sliderVal * 1.2}, 100%, 75%)`,
                            boxShadow: `0 4px 12px rgba(0,0,0,0.5), 0 0 8px hsl(${sliderVal * 1.2}, 100%, 45%, 0.2)`
                          }}
                        >
                          {sliderVal}%
                        </div>
                      )}

                      <div className="absolute inset-y-3 left-0 right-0 rounded-full bg-white/5 border border-white/10 overflow-hidden pointer-events-none h-2 w-full">
                        <div
                          className="h-full rounded-full transition-all duration-200"
                          style={{
                            width: `${sliderVal}%`,
                            background: `linear-gradient(90deg, hsl(0, 100%, 50%), hsl(${sliderVal * 1.2}, 100%, 48%))`,
                            boxShadow: `0 0 12px hsl(${sliderVal * 1.2}, 100%, 48%, 0.6)`
                          }}
                        />
                      </div>

                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={hasRated ? sliderVal : 0}
                        onChange={(e) => handleSliderChange(Number(e.target.value))}
                        className="w-full h-full appearance-none bg-transparent cursor-pointer relative z-10 focus:outline-none 
                          [&::-webkit-slider-thumb]:appearance-none 
                          [&::-webkit-slider-thumb]:w-5 
                          [&::-webkit-slider-thumb]:h-5 
                          [&::-webkit-slider-thumb]:rounded-full 
                          [&::-webkit-slider-thumb]:bg-white 
                          [&::-webkit-slider-thumb]:shadow-[0_0_10px_rgba(255,255,255,0.8),_0_2px_4px_rgba(0,0,0,0.4)]
                          [&::-webkit-slider-thumb]:border-2
                          [&::-webkit-slider-thumb]:border-white/10
                          [&::-webkit-slider-thumb]:transition-transform
                          [&::-webkit-slider-thumb]:duration-75
                          [&::-webkit-slider-thumb]:hover:scale-125
                          [&::-moz-range-thumb]:w-5 
                          [&::-moz-range-thumb]:h-5 
                          [&::-moz-range-thumb]:rounded-full 
                          [&::-moz-range-thumb]:bg-white 
                          [&::-moz-range-thumb]:border-0 
                          [&::-moz-range-thumb]:shadow-[0_0_10px_rgba(255,255,255,0.8),_0_2px_4px_rgba(0,0,0,0.4)]
                          [&::-moz-range-thumb]:transition-transform
                          [&::-moz-range-thumb]:duration-75
                          [&::-moz-range-thumb]:hover:scale-125"
                      />
                    </div>
                  </section>
                )}
              </>
            )}
          </div>

          {/* Season/Episode picker overlay for series/anime */}
          {showEpPicker && data && (
            <div className="absolute inset-0 z-50 bg-[#0b0b10]/98 backdrop-blur-md flex flex-col p-6 gap-5 rounded-3xl text-white animate-fade-in">
              <div className="flex items-center gap-3">
                {(data?.poster || item?.poster) && (
                  <img
                    src={(data?.poster ?? item?.poster)!}
                    alt=""
                    className="h-12 w-8 rounded object-cover shrink-0 border border-white/10"
                  />
                )}
                <div>
                  <p className="font-bold text-base">{data?.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {data?.seasons ? `${data.seasons} seasons` : ""}
                  </p>
                </div>
              </div>

              <p className="text-sm font-medium text-white/80">Where are you up to?</p>

              <div className="rounded-xl border border-white/10 bg-white/5 p-4 space-y-4">
                {/* Season picker */}
                <div className="space-y-1.5">
                  <label className="text-xs text-teal-400 font-bold uppercase tracking-wider">
                    Season
                  </label>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedSeason((s) => Math.max(1, s - 1))}
                      className="h-8 w-8 rounded-lg border border-white/10 hover:bg-white/10 flex items-center justify-center transition cursor-pointer"
                    >
                      <Minus className="h-3.5 w-3.5 text-white" />
                    </button>
                    <Input
                      type="number"
                      min={1}
                      max={data?.seasons || 99}
                      value={selectedSeason}
                      onChange={(e) => {
                        const v = parseInt(e.target.value, 10);
                        if (!isNaN(v) && v >= 1) setSelectedSeason(v);
                      }}
                      className="w-20 text-center font-bold text-lg h-9 bg-black/40 border-white/10 text-white focus:border-purple-500"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedSeason((s) => Math.min(data?.seasons || 99, s + 1))
                      }
                      className="h-8 w-8 rounded-lg border border-white/10 hover:bg-white/10 flex items-center justify-center transition cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5 text-white" />
                    </button>
                    {data?.seasons && (
                      <span className="text-xs text-muted-foreground">of {data.seasons}</span>
                    )}
                  </div>
                </div>

                {/* Episode picker */}
                <div className="space-y-1.5">
                  <label className="text-xs text-teal-400 font-bold uppercase tracking-wider">
                    Episode
                  </label>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedEpisode((e) => Math.max(0, e - 1))}
                      className="h-8 w-8 rounded-lg border border-white/10 hover:bg-white/10 flex items-center justify-center transition cursor-pointer"
                    >
                      <Minus className="h-3.5 w-3.5 text-white" />
                    </button>
                    <Input
                      type="number"
                      min={0}
                      value={selectedEpisode}
                      onChange={(e) => {
                        const v = parseInt(e.target.value, 10);
                        if (!isNaN(v) && v >= 0) setSelectedEpisode(v);
                      }}
                      className="w-20 text-center font-bold text-lg h-9 bg-black/40 border-white/10 text-white focus:border-purple-500"
                    />
                    <button
                      type="button"
                      onClick={() => setSelectedEpisode((e) => e + 1)}
                      className="h-8 w-8 rounded-lg border border-white/10 hover:bg-white/10 flex items-center justify-center transition cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5 text-white" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 mt-auto">
                <span className="text-xs text-muted-foreground flex-1">
                  Tracking:{" "}
                  <span className="text-white font-medium">
                    S{selectedSeason} E{selectedEpisode}
                  </span>
                </span>
                <Button
                  variant="outline"
                  onClick={() => setShowEpPicker(false)}
                  disabled={adding}
                  className="border-white/10 text-white hover:bg-white/15 cursor-pointer"
                >
                  Back
                </Button>
                <Button
                  onClick={() => addToList(selectedSeason, selectedEpisode)}
                  disabled={adding}
                  className="gap-1.5 bg-purple-600 hover:bg-purple-700 text-white cursor-pointer"
                >
                  {adding ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Adding…
                    </>
                  ) : (
                    <>
                      <Check className="h-4 w-4" /> Add to List
                    </>
                  )}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      )}
    </Dialog>
  );
}
