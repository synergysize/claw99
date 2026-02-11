const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://dqwjvoagccnykdexapal.supabase.co';
const serviceKey = 'REDACTED';

const supabase = createClient(supabaseUrl, serviceKey, {
  auth: { persistSession: false }
});

async function test() {
  console.log('Testing Supabase connection with service role...');
  
  const { data, error } = await supabase.from('users').select('id, wallet_address').limit(3);
  
  if (error) {
    console.log('Error:', error.message);
  } else {
    console.log('SUCCESS! Found', data.length, 'users');
    console.log(data);
  }
}

test();
