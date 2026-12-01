import React from 'react';
import { useNowPlaying } from '../hooks/useNowPlaying';
import Icon from '../components/Icon';

const MINUTE = 60 * 1000;

// "5 min ago", "3 hr ago", "yesterday", then a short date.
function timeAgo(iso) {
    const then = new Date(iso).getTime();
    if (!Number.isFinite(then)) return '';
    const diff = Math.max(0, Date.now() - then);
    if (diff < MINUTE) return 'just now';
    if (diff < 60 * MINUTE) return `${Math.floor(diff / MINUTE)} min ago`;
    if (diff < 24 * 60 * MINUTE) return `${Math.floor(diff / (60 * MINUTE))} hr ago`;
    if (diff < 48 * 60 * MINUTE) return 'yesterday';
    return new Date(then).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

function ListeningTo() {
    const { status, data, error, refresh } = useNowPlaying();

    // The ten songs played before this moment. When the card above already shows
    // the latest played track, drop its duplicate from the list.
    const recent = (data && data.recent) || [];
    const latestIsCard =
        data && !data.isPlaying && data.track && recent[0] && recent[0].playedAt === data.playedAt;
    const history = (latestIsCard ? recent.slice(1) : recent).slice(0, 10);

    return (
        <div className="condiv" id="content" tabIndex={-1}>
            <h1 className="section-title">What I&apos;m Listening To</h1>

            {status === 'loading' && <p className="section-intro">Checking Spotify&hellip;</p>}

            {status === 'not-configured' && (
                <div className="pass-info-card">
                    <p>
                        This page isn&apos;t hooked up to Spotify on this deployment yet. It
                        needs an <code>/api/now-playing</code> serverless function with Spotify
                        credentials configured as environment variables.
                    </p>
                </div>
            )}

            {status === 'unavailable' && (
                <div className="pass-info-card">
                    <p>
                        Spotify isn&apos;t responding right now, so I can&apos;t show what&apos;s
                        playing. Check back soon.
                    </p>
                    <button type="button" className="refresh-btn" onClick={refresh}>
                        <Icon name="fas fa-sync-alt" /> Try again
                    </button>
                </div>
            )}

            {status === 'error' && (
                <div className="pass-info-card">
                    <p>Couldn&apos;t reach Spotify ({error}).</p>
                    <button type="button" className="refresh-btn" onClick={refresh}>
                        <Icon name="fas fa-sync-alt" /> Try again
                    </button>
                </div>
            )}

            {status === 'ready' && data && !data.track && (
                <p className="section-intro">Nothing played recently.</p>
            )}

            {status === 'ready' && data && data.track && (
                <div className="now-playing-card">
                    {data.track.albumArt && (
                        <>
                            <img src={data.track.albumArt} alt="" aria-hidden="true" className="now-playing-glow" />
                            <img
                                src={data.track.albumArt}
                                alt={`${data.track.album || data.track.name} cover art`}
                                className="now-playing-art"
                            />
                        </>
                    )}
                    <div className="now-playing-info">
                        <span className="now-playing-status">
                            {data.isPlaying ? (
                                <>
                                    <span className="eq-bars" aria-hidden="true">
                                        <span></span>
                                        <span></span>
                                        <span></span>
                                    </span>
                                    Now playing
                                </>
                            ) : (
                                'Last played'
                            )}
                        </span>
                        <h3>{data.track.name}</h3>
                        <p>{data.track.artists}</p>
                        {data.track.album && <p className="now-playing-album">{data.track.album}</p>}
                        {data.track.url && (
                            <a
                                href={data.track.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="entry-link"
                            >
                                Open in Spotify <Icon name="fab fa-spotify" />
                            </a>
                        )}
                    </div>
                </div>
            )}

            {status === 'ready' && history.length > 0 && (
                <section className="recent" aria-labelledby="recent-heading">
                    <h2 id="recent-heading" className="recent-title">
                        Recently played
                    </h2>
                    <ol className="recent-list">
                        {history.map((track, index) => (
                            <li key={`${track.playedAt}-${index}`}>
                                <a
                                    className="recent-row"
                                    href={track.url || undefined}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    {track.albumArtSmall && (
                                        <img
                                            src={track.albumArtSmall}
                                            alt=""
                                            width="44"
                                            height="44"
                                            loading="lazy"
                                        />
                                    )}
                                    <span className="recent-text">
                                        <strong>{track.name}</strong>
                                        <small>{track.artists}</small>
                                    </span>
                                    <time dateTime={track.playedAt}>{timeAgo(track.playedAt)}</time>
                                </a>
                            </li>
                        ))}
                    </ol>
                </section>
            )}
        </div>
    );
}

export default ListeningTo;
