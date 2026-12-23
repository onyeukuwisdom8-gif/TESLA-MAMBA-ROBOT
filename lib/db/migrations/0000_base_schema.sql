-- TESLA MAMBA ROBOT base schema (39 tables) generated from lib/db/src/schema/index.ts
-- Idempotent: safe to re-run on a fresh Neon database via scripts/setup-db.mjs
BEGIN;

CREATE TABLE IF NOT EXISTS "account_verification_requests" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"status" text DEFAULT 'pending',
	"notes" text,
	"metadata" jsonb
);

CREATE TABLE IF NOT EXISTS "accounting_events" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"operation_id" text,
	"event_type" text NOT NULL,
	"amount" numeric(24, 8) NOT NULL,
	"direction" text NOT NULL,
	"currency" text DEFAULT 'USD' NOT NULL,
	"balance_after" numeric(24, 8) NOT NULL,
	"available_after" numeric(24, 8) NOT NULL,
	"source" text DEFAULT 'system' NOT NULL,
	"idempotency_key" text NOT NULL,
	"metadata" jsonb
);

CREATE TABLE IF NOT EXISTS "activity_logs" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"actor_id" text,
	"action" text,
	"target_user_id" text,
	"details" jsonb
);

CREATE TABLE IF NOT EXISTS "admin_notifications" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"title" text,
	"message" text,
	"read" boolean DEFAULT false,
	"metadata" jsonb
);

CREATE TABLE IF NOT EXISTS "admin_settings" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"key" text,
	"value" text,
	"metadata" jsonb
);

CREATE TABLE IF NOT EXISTS "balance_adjustments" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"admin_id" text,
	"amount" numeric(24, 8),
	"reason" text,
	"direction" text,
	"balance_after" numeric(24, 8)
);

CREATE TABLE IF NOT EXISTS "client_withdrawal_codes" (
	"user_id" text PRIMARY KEY NOT NULL,
	"cot_code" text,
	"imf_code" text,
	"tax_code" text,
	"apt_code" text,
	"nrt_code" text,
	"pin_code" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE IF NOT EXISTS "crypto_balances" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"symbol" text,
	"balance" numeric(32, 12) DEFAULT '0'
);

CREATE TABLE IF NOT EXISTS "crypto_wallets" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"coin" text,
	"network" text,
	"address" text,
	"label" text,
	"status" text DEFAULT 'approved'
);

CREATE TABLE IF NOT EXISTS "deposit_accounts" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"bank_name" text,
	"account_name" text,
	"account_number" text,
	"routing_number" text,
	"swift_code" text,
	"country" text,
	"currency" text,
	"status" text DEFAULT 'approved',
	"metadata" jsonb
);

CREATE TABLE IF NOT EXISTS "deposit_requests" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"amount" numeric(24, 8),
	"method" text,
	"status" text DEFAULT 'pending',
	"reference" text,
	"admin_notes" text,
	"processed_by" text,
	"processed_at" timestamp with time zone,
	"metadata" jsonb,
	"is_mamba" boolean DEFAULT false NOT NULL
);

CREATE TABLE IF NOT EXISTS "mamba_admin_audit" (
	"id" text PRIMARY KEY NOT NULL,
	"admin_id" text NOT NULL,
	"admin_email" text,
	"target_user_id" text,
	"action" text NOT NULL,
	"reason" text NOT NULL,
	"details" jsonb,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE IF NOT EXISTS "mamba_annual_requests" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"package_id" text NOT NULL,
	"package_name" text NOT NULL,
	"status" text DEFAULT 'pending' NOT NULL,
	"requested_at" timestamp with time zone DEFAULT now() NOT NULL,
	"reviewed_at" timestamp with time zone,
	"reviewed_by" text,
	"review_note" text,
	"activated_subscription_id" text,
	"approved_price_usd" numeric(24, 8),
	"metadata" jsonb
);

CREATE TABLE IF NOT EXISTS "mamba_audit_logs" (
	"id" text PRIMARY KEY NOT NULL,
	"admin_id" text NOT NULL,
	"admin_email" text,
	"action" text NOT NULL,
	"target_user_id" text,
	"target_id" text,
	"target_type" text,
	"reason" text,
	"details" jsonb,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE IF NOT EXISTS "mamba_config" (
	"id" text PRIMARY KEY NOT NULL,
	"key" text NOT NULL,
	"value" jsonb,
	"updated_by" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE IF NOT EXISTS "mamba_daily_allowances" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"subscription_id" text NOT NULL,
	"allowance_date" text NOT NULL,
	"trades_limit" integer NOT NULL,
	"trades_used" integer DEFAULT 0 NOT NULL,
	"reset_at" timestamp with time zone NOT NULL,
	"metadata" jsonb
);

CREATE TABLE IF NOT EXISTS "mamba_packages" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"slug" text NOT NULL,
	"description" text,
	"price_usd" numeric(24, 2) NOT NULL,
	"duration_days" integer DEFAULT 30 NOT NULL,
	"trades_per_day" integer NOT NULL,
	"max_daily_volume_usd" numeric(24, 2) NOT NULL,
	"asset_categories" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"strategy_access_level" text DEFAULT 'starter' NOT NULL,
	"risk_features" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"trade_history_days" integer DEFAULT 30 NOT NULL,
	"priority_execution" text DEFAULT 'standard' NOT NULL,
	"features" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"is_archived" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE IF NOT EXISTS "mamba_robot_settings" (
	"id" text PRIMARY KEY NOT NULL,
	"subscriptions_enabled" boolean DEFAULT true NOT NULL,
	"execution_enabled" boolean DEFAULT false NOT NULL,
	"globally_paused" boolean DEFAULT false NOT NULL,
	"execution_provider_name" text DEFAULT 'none' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE IF NOT EXISTS "mamba_subscription_transactions" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"subscription_id" text,
	"wallet_transaction_id" text,
	"type" text NOT NULL,
	"amount" numeric(24, 2) NOT NULL,
	"currency" text DEFAULT 'USD' NOT NULL,
	"status" text DEFAULT 'completed' NOT NULL,
	"idempotency_key" text NOT NULL,
	"metadata" jsonb
);

CREATE TABLE IF NOT EXISTS "mamba_subscriptions" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"package_id" text NOT NULL,
	"package_name" text NOT NULL,
	"status" text DEFAULT 'active' NOT NULL,
	"price_paid_usd" numeric(24, 2) NOT NULL,
	"currency" text DEFAULT 'USD' NOT NULL,
	"is_annual" boolean DEFAULT false NOT NULL,
	"annual_request_id" text,
	"trades_per_day" integer NOT NULL,
	"max_daily_volume_usd" numeric(24, 2) NOT NULL,
	"activated_at" timestamp with time zone NOT NULL,
	"expires_at" timestamp with time zone NOT NULL,
	"suspended_at" timestamp with time zone,
	"cancelled_at" timestamp with time zone,
	"suspended_reason" text,
	"paused_by_admin" boolean DEFAULT false NOT NULL,
	"term" text DEFAULT 'MONTHLY' NOT NULL,
	"charged_amount" numeric(24, 8) DEFAULT '0' NOT NULL,
	"runs_active" boolean DEFAULT false NOT NULL,
	"flow_direction" text,
	"runs_activated_at" timestamp with time zone,
	"runs_activated_by" text,
	"metadata" jsonb
);

CREATE TABLE IF NOT EXISTS "mamba_trade_records" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"subscription_id" text NOT NULL,
	"provider_trade_id" text NOT NULL,
	"asset_symbol" text NOT NULL,
	"asset_name" text NOT NULL,
	"asset_category" text NOT NULL,
	"direction" text NOT NULL,
	"trade_date" date NOT NULL,
	"seq" integer NOT NULL,
	"opened_at" timestamp with time zone DEFAULT now() NOT NULL,
	"closes_at" timestamp with time zone NOT NULL,
	"closed_at" timestamp with time zone,
	"duration_seconds" integer DEFAULT 86400 NOT NULL,
	"status" text DEFAULT 'EXECUTING' NOT NULL,
	"stake_amount" numeric(24, 8) NOT NULL,
	"score_at_open" numeric(6, 2),
	"score_label_at_open" text,
	"target_price" numeric(24, 8),
	"target_set_at" timestamp with time zone,
	"target_set_by" text,
	"target_reason" text,
	"opening_price" numeric(24, 8) NOT NULL,
	"closing_price" numeric(24, 8),
	"result_amount" numeric(24, 8),
	"fees" numeric(24, 8) DEFAULT '0' NOT NULL,
	"price_source" text DEFAULT 'platform-market-stream' NOT NULL,
	"price_unavailable" boolean DEFAULT false NOT NULL,
	"metadata" jsonb
);

CREATE TABLE IF NOT EXISTS "mamba_trades" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"reference" text NOT NULL,
	"subscription_id" text,
	"symbol" text NOT NULL,
	"direction" text NOT NULL,
	"duration_minutes" integer NOT NULL,
	"status" text DEFAULT 'pending' NOT NULL,
	"execution_status" text DEFAULT 'awaiting_live_execution_configuration' NOT NULL,
	"requested_price" numeric(24, 8),
	"opening_price" numeric(24, 8),
	"closing_price" numeric(24, 8),
	"result" text,
	"pnl" numeric(24, 8),
	"fee" numeric(24, 8) DEFAULT '0',
	"provider_ref" text,
	"error_message" text,
	"placed_at" timestamp with time zone DEFAULT now() NOT NULL,
	"executed_at" timestamp with time zone,
	"completed_at" timestamp with time zone,
	"metadata" jsonb
);

CREATE TABLE IF NOT EXISTS "market_instruments" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"symbol" text,
	"name" text,
	"category" text,
	"base_price" numeric(24, 8),
	"pip_size" numeric(24, 12),
	"volatility" numeric(24, 8),
	"admin_price" numeric(24, 8),
	"price_override_active" boolean DEFAULT false,
	"sort_order" integer DEFAULT 0,
	"is_visible" boolean DEFAULT true,
	"active" boolean DEFAULT true,
	"metadata" jsonb
);

CREATE TABLE IF NOT EXISTS "messages" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"subject" text,
	"message" text,
	"body" text,
	"sender" text,
	"sender_id" text,
	"from_admin" boolean DEFAULT false,
	"user_read" boolean DEFAULT false,
	"admin_read" boolean DEFAULT false,
	"metadata" jsonb
);

CREATE TABLE IF NOT EXISTS "notifications" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"title" text,
	"message" text,
	"read" boolean DEFAULT false NOT NULL,
	"type" text,
	"metadata" jsonb
);

CREATE TABLE IF NOT EXISTS "orders" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"symbol" text,
	"side" text,
	"type" text,
	"quantity" numeric(24, 8),
	"price" numeric(24, 8),
	"order_price" numeric(24, 8),
	"status" text DEFAULT 'pending',
	"metadata" jsonb
);

CREATE TABLE IF NOT EXISTS "platform_settings" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"key" text,
	"value" text,
	"metadata" jsonb
);

CREATE TABLE IF NOT EXISTS "portfolio_holdings" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"symbol" text,
	"quantity" numeric(24, 8),
	"average_price" numeric(24, 8),
	"current_price" numeric(24, 8),
	"metadata" jsonb
);

CREATE TABLE IF NOT EXISTS "portfolios" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"cash_balance" numeric(24, 8) DEFAULT '0',
	"starting_balance" numeric(24, 8) DEFAULT '0',
	"trading_balance" numeric(24, 8) DEFAULT '0',
	"total_balance" numeric(24, 8) DEFAULT '0',
	"available_balance" numeric(24, 8) DEFAULT '0',
	"account_number" text,
	"currency" text DEFAULT 'USD',
	"pending_balance" numeric(24, 8) DEFAULT '0',
	"total_deposits" numeric(24, 8) DEFAULT '0',
	"total_withdrawals" numeric(24, 8) DEFAULT '0',
	"total_profit" numeric(24, 8) DEFAULT '0',
	"mamba_balance" numeric(24, 8) DEFAULT '0',
	"admin_total_balance_override" numeric(24, 8),
	"admin_cash_balance" numeric(24, 8),
	"admin_starting_balance" numeric(24, 8),
	"admin_trading_balance" numeric(24, 8),
	"admin_equity_override" numeric(24, 8),
	"admin_pnl_override" numeric(24, 8),
	"admin_portfolio_value_override" numeric(24, 8),
	"admin_override_active" boolean DEFAULT false NOT NULL
);

CREATE TABLE IF NOT EXISTS "positions" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"symbol" text,
	"side" text,
	"size" numeric(24, 8),
	"entry_price" numeric(24, 8),
	"exit_price" numeric(24, 8),
	"stop_loss" numeric(24, 8),
	"take_profit" numeric(24, 8),
	"pnl" numeric(24, 8),
	"status" text DEFAULT 'open',
	"closed_at" timestamp with time zone,
	"metadata" jsonb,
	"leverage" numeric(12, 4),
	"order_price" numeric(24, 8),
	"current_price" numeric(24, 8)
);

CREATE TABLE IF NOT EXISTS "price_alerts" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"symbol" text,
	"target_price" numeric(24, 8),
	"condition" text,
	"triggered" boolean DEFAULT false,
	"active" boolean DEFAULT true
);

CREATE TABLE IF NOT EXISTS "profiles" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"first_name" text,
	"last_name" text,
	"username" text,
	"phone" text,
	"country" text,
	"email" text,
	"role" text DEFAULT 'USER',
	"status" text DEFAULT 'ACTIVE',
	"is_admin" boolean DEFAULT false NOT NULL,
	"referral_code" text,
	"account_locked" boolean DEFAULT false,
	"account_lock_message" text,
	"withdrawal_locked" boolean DEFAULT false,
	"withdrawal_lock_message" text
);

CREATE TABLE IF NOT EXISTS "simulated_operations" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"created_by" text,
	"kind" text NOT NULL,
	"status" text DEFAULT 'pending' NOT NULL,
	"currency" text DEFAULT 'USD' NOT NULL,
	"allocation" numeric(24, 8) DEFAULT '0' NOT NULL,
	"expected_return" numeric(24, 8) DEFAULT '0' NOT NULL,
	"actual_return" numeric(24, 8),
	"description" text,
	"simulated" boolean DEFAULT true NOT NULL,
	"starts_at" timestamp with time zone,
	"settles_at" timestamp with time zone,
	"activated_at" timestamp with time zone,
	"completed_at" timestamp with time zone,
	"settled_at" timestamp with time zone,
	"cancelled_at" timestamp with time zone,
	"settlement_key" text,
	"metadata" jsonb
);

CREATE TABLE IF NOT EXISTS "support_messages" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"subject" text,
	"message" text,
	"status" text DEFAULT 'open',
	"metadata" jsonb
);

CREATE TABLE IF NOT EXISTS "user_documents" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"name" text,
	"type" text,
	"url" text,
	"status" text DEFAULT 'pending',
	"metadata" jsonb
);

CREATE TABLE IF NOT EXISTS "wallet_transactions" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"cash_balance" numeric(24, 8) DEFAULT '0',
	"starting_balance" numeric(24, 8) DEFAULT '0',
	"trading_balance" numeric(24, 8) DEFAULT '0',
	"total_balance" numeric(24, 8) DEFAULT '0',
	"available_balance" numeric(24, 8) DEFAULT '0',
	"amount" numeric(24, 8),
	"type" text,
	"description" text,
	"status" text,
	"reference" text,
	"metadata" jsonb
);

CREATE TABLE IF NOT EXISTS "wallets" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"cash_balance" numeric(24, 8) DEFAULT '0',
	"starting_balance" numeric(24, 8) DEFAULT '0',
	"trading_balance" numeric(24, 8) DEFAULT '0',
	"total_balance" numeric(24, 8) DEFAULT '0',
	"available_balance" numeric(24, 8) DEFAULT '0',
	"address" text,
	"currency" text DEFAULT 'USD',
	"mamba_balance" numeric(24, 8) DEFAULT '0'
);

CREATE TABLE IF NOT EXISTS "watchlist_items" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"symbol" text,
	"metadata" jsonb
);

CREATE TABLE IF NOT EXISTS "withdrawal_requests" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"amount" numeric(24, 8),
	"method" text,
	"status" text DEFAULT 'pending',
	"reference" text,
	"admin_notes" text,
	"processed_by" text,
	"processed_at" timestamp with time zone,
	"metadata" jsonb
);

CREATE UNIQUE INDEX IF NOT EXISTS "accounting_events_idempotency_key_unique" ON "accounting_events" USING btree ("idempotency_key");
CREATE INDEX IF NOT EXISTS "mamba_admin_audit_target_idx" ON "mamba_admin_audit" USING btree ("target_user_id");
CREATE INDEX IF NOT EXISTS "mamba_admin_audit_action_idx" ON "mamba_admin_audit" USING btree ("action");
CREATE UNIQUE INDEX IF NOT EXISTS "mamba_config_key_unique" ON "mamba_config" USING btree ("key");
CREATE UNIQUE INDEX IF NOT EXISTS "mamba_daily_allowances_user_date_unique" ON "mamba_daily_allowances" USING btree ("user_id","allowance_date");
CREATE UNIQUE INDEX IF NOT EXISTS "mamba_packages_slug_unique" ON "mamba_packages" USING btree ("slug");
CREATE UNIQUE INDEX IF NOT EXISTS "mamba_packages_name_unique" ON "mamba_packages" USING btree ("name");
CREATE UNIQUE INDEX IF NOT EXISTS "mamba_subscription_transactions_idempotency_unique" ON "mamba_subscription_transactions" USING btree ("idempotency_key");
CREATE UNIQUE INDEX IF NOT EXISTS "mamba_subscriptions_user_active_unique" ON "mamba_subscriptions" USING btree ("user_id") WHERE status = 'active';
CREATE INDEX IF NOT EXISTS "mamba_subscriptions_user_idx" ON "mamba_subscriptions" USING btree ("user_id");
CREATE INDEX IF NOT EXISTS "mamba_subscriptions_status_idx" ON "mamba_subscriptions" USING btree ("status");
CREATE INDEX IF NOT EXISTS "mamba_subscriptions_expires_idx" ON "mamba_subscriptions" USING btree ("expires_at");
CREATE UNIQUE INDEX IF NOT EXISTS "mamba_trade_records_provider_trade_id_unique" ON "mamba_trade_records" USING btree ("provider_trade_id");
CREATE UNIQUE INDEX IF NOT EXISTS "mamba_trade_records_day_seq_unique" ON "mamba_trade_records" USING btree ("subscription_id","trade_date","seq");
CREATE INDEX IF NOT EXISTS "mamba_trade_records_user_idx" ON "mamba_trade_records" USING btree ("user_id");
CREATE INDEX IF NOT EXISTS "mamba_trade_records_status_idx" ON "mamba_trade_records" USING btree ("status");
CREATE INDEX IF NOT EXISTS "mamba_trade_records_subscription_idx" ON "mamba_trade_records" USING btree ("subscription_id");
CREATE UNIQUE INDEX IF NOT EXISTS "mamba_trades_reference_unique" ON "mamba_trades" USING btree ("reference");
CREATE UNIQUE INDEX IF NOT EXISTS "portfolios_user_id_unique" ON "portfolios" USING btree ("user_id");
CREATE UNIQUE INDEX IF NOT EXISTS "simulated_operations_settlement_key_unique" ON "simulated_operations" USING btree ("settlement_key");

COMMIT;
