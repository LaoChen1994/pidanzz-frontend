interface LiteVideoFacadeProps {
  src: string;
  poster: string;
  title: string;
  badge: string;
  eagerPoster?: boolean;
  badgeI18nKey?: string;
  titleI18nKey?: string;
}

export function LiteVideoFacade({
  src,
  poster,
  title,
  badge,
  eagerPoster = false,
  badgeI18nKey,
  titleI18nKey,
}: LiteVideoFacadeProps) {
  return (
    <button
      type="button"
      className="lite-video-facade"
      aria-label={`播放视频：${title}`}
      data-video-src={src}
      data-video-poster={poster}
      data-video-title={title}
      data-i18n-aria-prefix="videoAriaPrefix"
      data-i18n-video-title={titleI18nKey}
    >
      <img
        src={poster}
        alt={title}
        width={960}
        height={600}
        loading={eagerPoster ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={eagerPoster ? 'high' : 'low'}
      />
      <span className="lite-video-scrim" aria-hidden="true" />
      <span className="lite-video-play" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <path d="M8 5.5v13l11-6.5z" />
        </svg>
      </span>
      <span className="lite-video-label" data-i18n={badgeI18nKey}>
        {badge}
      </span>
    </button>
  );
}
