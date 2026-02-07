/*
  # Fix RLS Policy Security Issues

  1. Security Changes
    - Remove overly permissive "Allow public signup" policy
    - Replace with restrictive policy that requires valid data
    - Keep "Allow public login" policy for SELECT
*/

DROP POLICY IF EXISTS "Allow public signup" ON users;

CREATE POLICY "Allow signup with valid data"
  ON users FOR INSERT
  TO anon
  WITH CHECK (username IS NOT NULL AND password IS NOT NULL);