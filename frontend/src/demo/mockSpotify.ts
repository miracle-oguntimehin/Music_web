// Demo mode: answer every api.spotify.com request from the sample catalogue instead of the
// network. Components keep calling axios exactly as they would against the real Web API.
import axios, { AxiosError, AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import { GENRES, sample } from './sampleData';

const LATENCY_MS = 350;

const route = (url: URL): unknown | null => {
  const path = url.pathname.replace(/\/+$/, '');
  const limit = Number(url.searchParams.get('limit')) || undefined;
  let m: RegExpMatchArray | null;

  if (path === '/v1/browse/categories') {
    return { categories: { items: sample.categories() } };
  }
  if ((m = path.match(/^\/v1\/browse\/categories\/([^/]+)\/playlists$/))) {
    const category = sample.category(decodeURIComponent(m[1]));
    if (!category) return null;
    return { message: category.name, playlists: { items: sample.categoryPlaylists(category.id) } };
  }
  if (path === '/v1/browse/new-releases') {
    return { albums: { items: sample.newReleases(limit) } };
  }
  if (path === '/v1/browse/featured-playlists') {
    return { message: 'Featured on Music Web', playlists: { items: sample.featuredPlaylists() } };
  }
  if (path === '/v1/recommendations/available-genre-seeds') {
    return { genres: GENRES };
  }
  if (path === '/v1/recommendations') {
    const genre = (url.searchParams.get('seed_genres') ?? '').split(',')[0];
    return { tracks: sample.recommendations(genre, limit) };
  }
  if (path === '/v1/search') {
    return sample.search(url.searchParams.get('q') ?? '', limit);
  }
  return null;
};

export const installSampleSpotify = () => {
  axios.interceptors.request.use((config: InternalAxiosRequestConfig) => {
    const url = new URL(config.url ?? '', window.location.href);
    if (url.hostname !== 'api.spotify.com') return config;

    config.adapter = (cfg) =>
      new Promise<AxiosResponse>((resolve, reject) => {
        setTimeout(() => {
          const data = route(url);
          const response = { data, status: data ? 200 : 404, statusText: data ? 'OK' : 'Not Found', headers: {}, config: cfg, request: {} };
          if (data) resolve(response);
          else reject(new AxiosError(`No sample data for ${url.pathname}`, AxiosError.ERR_BAD_REQUEST, cfg, null, response));
        }, LATENCY_MS);
      });
    return config;
  });
};
