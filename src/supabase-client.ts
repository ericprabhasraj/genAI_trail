import { createClient } from '@supabase/supabase-js'

/**
 * Represents the anonymous key used to authenticate requests to the Supabase API.
 * This key is typically obtained from the environment variable `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
 * It is essential for establishing a secure connection to the Supabase backend
 * and accessing application-specific data or services.
 *
 * Note: Ensure that this key is securely managed and not exposed in the client-side code.
 */
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
/**
 * Represents the base URL of the Supabase backend.
 * This value is typically stored as an environment variable (`NEXT_PUBLIC_SUPABASE_URL`)
 * and is necessary for establishing a connection to the Supabase API.
 *
 * It is expected to be a string value and must be set to ensure proper functionality
 * of the application utilizing Supabase services.
 *
 * Note: Ensure that the `NEXT_PUBLIC_SUPABASE_URL` environment variable is defined and
 * correctly configured in your deployment environment.
 */
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!

/**
 * An instance of the Supabase client, created using the provided Supabase URL and API key.
 * This client is used to interact with the Supabase backend, allowing various operations
 * such as querying the database, authentication, storage management, and more.
 *
 * The `createClient` method initializes the connection to the Supabase backend services
 * and generates the required client instance for further interaction.
 *
 * @type {Object}
 */
export const supabase = createClient(supabaseUrl, supabaseKey)