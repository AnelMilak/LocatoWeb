import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://khjtzyweooutxkgfhrwc.supabase.co';
const supabaseAnonKey = 'sb_publishable_Q6HE9w9QtmZ9C3aE1-eIdQ_tOKQ8flS';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function test() {
    const { data, error } = await supabase.from('restaurants').select('*').limit(1);
    if (error) {
        console.error('Error fetching restaurants:', error.message);
    } else {
        console.log('Success! Found restaurants:', data.length);
    }
}
test();
