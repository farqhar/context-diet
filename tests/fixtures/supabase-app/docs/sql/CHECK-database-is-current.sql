-- Returns one row per expected table; any missing row means a migration was not run.
select 'venues' as expected, to_regclass('public.venues') is not null as present union all
select 'customers' as expected, to_regclass('public.customers') is not null as present union all
select 'bookings' as expected, to_regclass('public.bookings') is not null as present union all
select 'reminders', to_regclass('public.reminders') is not null;
