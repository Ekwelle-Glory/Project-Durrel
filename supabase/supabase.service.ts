import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import sharp from 'sharp';

@Injectable()
export class SupabaseService implements OnModuleInit {
    private client!: SupabaseClient;
    private adminClient!: SupabaseClient;

    constructor(private readonly configService: ConfigService) { }

    onModuleInit() {
        const url = this.configService.get<string>('SUPABASE_URL');
        const anonKey = this.configService.get<string>('SUPABASE_ANON_KEY');
        const serviceRoleKey = this.configService.get<string>('SUPABASE_SERVICE_ROLE_KEY');

        if (!url || !anonKey || !serviceRoleKey) {
            throw new Error('Variables Supabase manquantes.');
        }

        this.client = createClient(url, anonKey);
        this.adminClient = createClient(url, serviceRoleKey);
    }

    get publicClient() {
        return this.client;
    }

    get storageAdmin() {
        return this.adminClient;
    }

    async optimizeImage(buffer: Buffer, maxWidth = 1600, quality = 82): Promise<Buffer> {
        return sharp(buffer)
            .resize(maxWidth, null, {
                fit: 'inside',
                withoutEnlargement: true,
            })
            .webp({ quality, effort: 4 })
            .toBuffer();
    }

    async uploadImage(
        fileBuffer: Buffer,
        originalName: string,
        folder: string,
    ): Promise<{ path: string; publicUrl: string }> {
        const bucket = this.configService.get<string>('SUPABASE_BUCKET') || 'media';

        const safeName = originalName
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/[^a-zA-Z0-9.\-_]/g, '_');

        const nameWithoutExt = safeName.replace(/\.[^.]+$/, '');
        const optimizedBuffer = await this.optimizeImage(fileBuffer);

        const path = `${folder}/${Date.now()}-${nameWithoutExt}.webp`;

        const { error } = await this.storageAdmin.storage
            .from(bucket)
            .upload(path, optimizedBuffer, {
                cacheControl: '31536000',
                upsert: false,
                contentType: 'image/webp',
            });

        if (error) {
            throw error;
        }

        const {
            data: { publicUrl },
        } = this.publicClient.storage.from(bucket).getPublicUrl(path);

        return { path, publicUrl };
    }
}