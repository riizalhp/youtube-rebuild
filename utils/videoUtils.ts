// Helper function to create a YouTube embed URL from various YouTube link formats
export const getYouTubeEmbedUrl = (url: string): string | null => {
    let videoId: string | null = null;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);

    if (match && match[2].length === 11) {
        videoId = match[2];
    }

    if (videoId) {
        // Add autoplay, mute, and playsinline for a seamless experience. The playlist param is a trick to make loop work.
        return `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&playsinline=1&loop=1&playlist=${videoId}`;
    }
    return null;
};

// Helper function to create a Doodstream embed URL
export const getDoodstreamEmbedUrl = (url: string): string | null => {
    // Check for various doodstream domain patterns
    if (url.includes('dood-hd.com/') || url.includes('doodstream.com/')) {
        // Replace known path segments (/d/, /play/, /s/) with the embed path segment /e/
        const embedUrl = url.replace('/d/', '/e/').replace('/play/', '/e/').replace('/s/', '/e/');
        if (embedUrl.includes('/e/')) {
            return embedUrl;
        }
    }
    return null;
};
