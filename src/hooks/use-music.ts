import useSWR from 'swr';
import { fetchFromAPIWithMeta, FetchResult } from '@/utils/api';
import { KoitoData } from '@/types';

export interface PlayableMedia {
    isPlaying: boolean;
    id?: number;
    name?: string;
    artists?: string;
    album?: string;
    albumImageUrl?: string;
    url?: string;
    platform?: string;
    duration?: number;
    startedAt?: number;
    serverTime?: number;
    fetchedAt?: number;
}

interface MusicFetchResult extends FetchResult<KoitoData> {
    fetchedAt: number;
}

interface MusicState {
    music: PlayableMedia | null;
    isLoading: boolean;
    isError: Error | undefined;
}

const fetcher = async (url: string): Promise<MusicFetchResult> => {
    const result = await fetchFromAPIWithMeta<KoitoData>(url);
    return {
        ...result,
        fetchedAt: Date.now(),
    };
};

export function useMusic(): MusicState {
    const { data, error, isLoading } = useSWR('koito', fetcher, {
        refreshInterval: 15000,
        dedupingInterval: 5000,
        fallbackData: undefined,
        shouldRetryOnError: true,
        errorRetryCount: 3,
        errorRetryInterval: 5000,
        revalidateOnFocus: false,
    });

    const raw = data?.data;
    const musicData: PlayableMedia | null = raw && raw.isPlaying && raw.name ? {
        id: raw.id,
        name: raw.name,
        artists: raw.artist,
        albumImageUrl: raw.albumImageUrl || undefined,
        url: raw.url,
        isPlaying: true,
        platform: 'Koito',
        duration: raw.duration,
        startedAt: raw.startedAt,
        serverTime: raw.serverTime,
        fetchedAt: data.fetchedAt,
    } : null;

    return {
        music: musicData,
        isLoading,
        isError: error || (data?.error ? new Error(data.error) : undefined)
    };
}
