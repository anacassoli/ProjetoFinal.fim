import 'react-native-url-polyfill/auto';

import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://qcjyfokfsnfaueehyouk.supabase.co';

const SUPABASE_KEY = 'sb_publishable_UZLQeUeZSoXfM3Xsj6ijCw_cFx0ChkE';

export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);
