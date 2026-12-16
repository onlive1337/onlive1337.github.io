import useSWR from 'swr';
import { fetchFromAPIWithMeta, FetchResult } from '@/utils/api';
import { KoitoData } from '@/types';

interface PlayableMedia {
    isPlaying: boolean;
    name?: string;
    artists?: string;
    album?: string;
    albumImageUrl?: string;
    url?: string;
    platform?: string;
}

interface MusicState {
    music: PlayableMedia | null;
    isLoading: boolean;
    isError: Error | undefined;
}

const fetcher = async (url: string): Promise<FetchResult<KoitoData>> => {
    return fetchFromAPIWithMeta<KoitoData>(url);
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
        name: raw.name,
        artists: raw.artist,
        albumImageUrl: raw.albumImageUrl || undefined,
        url: raw.url,
        isPlaying: true,
        platform: 'Koito',
    } : null;

    return {
        music: musicData,
        isLoading,
        isError: error || (data?.error ? new Error(data.error) : undefined)
    };
}
