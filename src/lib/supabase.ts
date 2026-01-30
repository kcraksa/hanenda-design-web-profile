import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Database = {
    public: {
        Tables: {
            projects: {
                Row: {
                    id: string
                    title: string
                    description: string
                    category: string
                    client: string
                    year: number
                    cover_image: string
                    images: string[]
                    is_featured: boolean
                    created_at: string
                }
                Insert: Omit<Database['public']['Tables']['projects']['Row'], 'id' | 'created_at'>
                Update: Partial<Database['public']['Tables']['projects']['Insert']>
            }
            clients: {
                Row: {
                    id: string
                    name: string
                    logo_url: string
                    testimonial: string
                    created_at: string
                }
                Insert: Omit<Database['public']['Tables']['clients']['Row'], 'id' | 'created_at'>
                Update: Partial<Database['public']['Tables']['clients']['Insert']>
            }
        }
    }
}
