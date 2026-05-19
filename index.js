import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://elerugzbnrjrxzjrowkw.supabase.co'

const supabaseKey = 'sb_publishable_Ua67BCLdwCBbbkmcz9WHAA_P0PkAJ36'

const supabase = createClient(supabaseUrl, supabaseKey)

async function obtenerEstudiantes() {

    const { data, error } = await supabase
        .from('estudiantes')
        .select('*')

    if (error) {
        console.log('Error:', error)
    } else {
        console.log('Datos:', data)
    }
}

obtenerEstudiantes()