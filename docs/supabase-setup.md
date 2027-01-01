# Connecting the enquiry form to Supabase

Until this is done the form does not pretend to work: it says the enquiry was
not stored and offers the phone number.

## 1. Create the project

1. supabase.com, new project. Pick the region closest to India (Mumbai or Singapore).
2. Wait for the database to finish provisioning.
3. Project Settings > API. Copy:
   - Project URL, e.g. `https://abcdefgh.supabase.co`
   - `anon` public key (a long JWT). **Never** copy the `service_role` key into the site.

## 2. Run the schema

1. SQL Editor > New query.
2. Paste the whole of `supabase/schema.sql` and run it.

That creates:

- `public.leads` with the columns: `id`, `full_name`, `phone`, `email`,
  `interest_type`, `preferred_location`, `budget`, `message`, `property_id`,
  `property_title`, `wants_site_visit`, `lead_source`, `lead_status`,
  `follow_up_notes`, `created_at`.
- a trigger that rejects a repeat of the same phone and interest within ten
  minutes, rejects links in the name or message, and caps one number at five
  enquiries an hour.
- `public.admins`, an allow-list of staff accounts.
- Row Level Security: `anon` may only INSERT. Reading and updating needs a
  signed-in user who is in `public.admins`. There is no delete policy.

## 3. Create your admin user

1. Authentication > Users > Add user. Email and password, confirm the email if asked.
2. Copy the new user's UUID.
3. SQL Editor:

```sql
insert into public.admins (user_id) values ('paste-the-uuid-here');
```

Without this row the dashboard signs in and shows zero leads. That is the
policy working, not a bug.

## 4. Point the site at the project

```bash
cp .env.example .env
```

```bash
VITE_SUPABASE_URL=https://abcdefgh.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOi...
```

Then `npm run build`. The values are read at build time, so rebuild after any
change. On Netlify or Vercel, set the same two variables in the project's
environment settings.

## 5. Test an enquiry

1. `npm run build && npm run preview`
2. Open the site, wait for the popup, submit with a real number.
3. The thank-you state should appear only after the insert succeeded.
4. Supabase > Table Editor > leads: the row should be there with `lead_status = new`.
5. Submit the same number again straight away: you should see "we already have
   this one", and there should still be one row.

## 6. Check the security yourself

These two checks are the important ones, and both need the live project:

- **Anonymous read must fail.** In a browser console on the site:

  ```js
  const url = 'https://YOUR-PROJECT.supabase.co/rest/v1/leads?select=*'
  await fetch(url, { headers: { apikey: 'YOUR_ANON_KEY', Authorization: 'Bearer YOUR_ANON_KEY' } })
  ```

  Expected: an empty array `[]` (RLS filters every row), never lead data.

- **Signed-in non-admin must also fail.** Create a second user, do not add them
  to `admins`, sign in on `/admin`: the list should be empty.

## 7. The dashboard

`/admin` is not linked in the navigation. It has a sign-in form, a list of
leads newest first, filters by locality and interest, a status dropdown
(new, contacted, visit_scheduled, negotiating, closed_won, closed_lost) and a
follow-up note field that saves when you leave it.

It uses the same anon key as the public site; the difference is the signed-in
user's JWT, which is what the RLS policy checks. No service-role key exists in
the frontend at all.

## What still needs a live project before it can be called verified

- a real insert landing in the table
- the duplicate trigger firing on a second identical submission
- the anonymous read returning nothing
- the admin dashboard listing rows
- status and note updates saving

Everything else (validation, the duplicate guard in the browser, the loading,
error and thank-you states, the RLS policy text) is in the repository and was
exercised locally.
