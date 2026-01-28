import { supabase } from './supabase';
import { LinkData, DailyClick } from '../types';

export const api = {
    getLinks: async (): Promise<LinkData[]> => {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return [];

        const { data, error } = await supabase
            .from('links')
            .select('*')
            .eq('user_id', user.id)
            .order('created_at', { ascending: false });

        if (error) throw error;

        return (data || []).map(link => ({
            id: link.id,
            longUrl: link.long_url,
            shortUrl: link.short_url,
            slug: link.slug,
            totalClicks: link.total_clicks || 0,
            createdAt: link.created_at,
            lastClickedAt: link.last_clicked_at,
            dailyClicks: Array.isArray(link.daily_clicks) ? link.daily_clicks : []
        }));
    },

    createLink: async (longUrl: string, customSlug?: string): Promise<LinkData> => {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) throw new Error('User not authenticated');

        // Basic validation
        try {
            new URL(longUrl);
        } catch {
            throw new Error('Invalid URL format.');
        }

        const slug = customSlug?.trim() || Math.random().toString(36).substring(2, 8);

        // Check if slug exists (Supabase will handle unique constraint, but we can check here too)
        const { data: existing } = await supabase
            .from('links')
            .select('id')
            .eq('slug', slug)
            .single();

        if (existing) {
            throw new Error('Slug already exists. Please choose another.');
        }

        const newLinkData = {
            user_id: user.id,
            long_url: longUrl,
            short_url: `${window.location.origin}/s/${slug}`,
            slug,
            total_clicks: 0,
            daily_clicks: Array.from({ length: 30 }).map((_, i) => {
                const d = new Date();
                d.setDate(d.getDate() - (29 - i));
                return { date: d.toISOString().split('T')[0], count: 0 };
            }),
        };

        const { data, error } = await supabase
            .from('links')
            .insert([newLinkData])
            .select()
            .single();

        if (error) throw error;

        return {
            id: data.id,
            longUrl: data.long_url,
            shortUrl: data.short_url,
            slug: data.slug,
            totalClicks: data.total_clicks,
            createdAt: data.created_at,
            lastClickedAt: data.last_clicked_at,
            dailyClicks: data.daily_clicks
        };
    },

    deleteLink: async (id: string): Promise<void> => {
        const { error } = await supabase
            .from('links')
            .delete()
            .eq('id', id);

        if (error) throw error;
    },

    getLongUrl: async (slug: string): Promise<string | null> => {
        const { data, error } = await supabase
            .from('links')
            .select('long_url')
            .eq('slug', slug)
            .single();

        if (error || !data) return null;
        return data.long_url;
    },

    recordClick: async (slug: string): Promise<void> => {
        // This is a simplified version. In a real app, you'd have an edge function or a server route.
        const { data: link, error } = await supabase
            .from('links')
            .select('*')
            .eq('slug', slug)
            .single();

        if (error || !link) return;

        const today = new Date().toISOString().split('T')[0];
        const dailyClicks = [...(link.daily_clicks || [])];
        const todayIndex = dailyClicks.findIndex(d => d.date === today);

        if (todayIndex > -1) {
            dailyClicks[todayIndex].count += 1;
        } else {
            dailyClicks.push({ date: today, count: 1 });
            if (dailyClicks.length > 30) dailyClicks.shift();
        }

        await supabase
            .from('links')
            .update({
                total_clicks: (link.total_clicks || 0) + 1,
                last_clicked_at: new Date().toISOString(),
                daily_clicks: dailyClicks
            })
            .eq('id', link.id);
    }
};
