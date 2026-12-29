import {createClient} from '@supabase/supabase-js'
type Table<Row,Insert>={Row:Row;Insert:Insert;Update:never;Relationships:[]}
type Schema={public:{Tables:{
 community_posts:Table<{body:string;approved:boolean;created_at:string},{body:string}>
 fraud_reports:Table<{category:string},{category:string}>
};Views:{};Functions:{}}}
let client: ReturnType<typeof createClient<Schema>>
export function database(){
 return client ??= createClient<Schema>(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!)
}
