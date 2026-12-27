"""Use synthetic configuration for API unit tests, even on a configured machine."""
import os

os.environ.update(
    DATABASE_URL="postgresql+psycopg2://example:example@localhost/unused",
    DBT_CLOUD_API_TOKEN="test", DBT_CLOUD_ACCOUNT_ID="1",
    ANTHROPIC_API_KEY="test", SECRET_KEY="test",
    SNOWFLAKE_ACCOUNT="test", SNOWFLAKE_USER="test", SNOWFLAKE_PASSWORD="test",
    SNOWFLAKE_DATABASE="test", SNOWFLAKE_WAREHOUSE="test", SNOWFLAKE_ROLE="test",
    SLACK_WEBHOOK_URL="",
)
