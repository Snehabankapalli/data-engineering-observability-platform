# Data Engineering Observability Platform

When a report arrives late, I check the job history and warehouse activity together. I built this prototype to put dbt run failures, Snowflake query duration and table freshness in one place.

## Reproduce the checks

In a Python 3.11 virtual environment from the repository root:

~~~sh
cd backend
python -m pip install -r requirements.txt
python -m pytest tests -q
cd ../frontend
npm ci
npm run build
~~~

The [API tests](backend/tests/test_api.py) use synthetic settings and mock database startup and external services. The build compiles the React dashboard. Neither step measures live incident response or validates production credentials.

## Where to look

- [API routes](backend/app/api/routes.py) separate local dashboard queries from calls to cloud services.
- [The browser client](frontend/src/lib/api.js) connects the dashboard to those routes.
- [Snowflake diagnostics](backend/app/services/snowflake_service.py) read account usage. Check ingestion lag before treating a missing query as evidence that a job never ran.

For live integration work, use sandbox accounts and review [the setup guide](docs/SETUP.md) and [configuration template](backend/.env.example). Query analysis can send SQL to an external provider. Use synthetic examples and review every suggestion before applying it.

## Architecture

```
dbt Cloud ─────────────────┐
                           │
Snowflake (queries/costs) ─┼──► FastAPI Backend ──► PostgreSQL
                           │         │
                           │    Claude AI co-pilot
                           │         │
                           └──► React Dashboard ──► Browser
                                     │
                                Slack Alerts + Prometheus
```

[Full architecture diagrams →](.github/ARCHITECTURE.md)

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend API | FastAPI, SQLAlchemy 2.0, PostgreSQL |
| Frontend | React 18, Vite, Tailwind CSS, Recharts |
| AI | Claude API (claude-sonnet-4-6) |
| dbt Integration | dbt Cloud REST API |
| Snowflake | snowflake-connector-python |
| Monitoring | Prometheus metrics, Slack webhooks |
| Infrastructure | Docker Compose, GitHub Actions |

---

## Related Portfolio Systems

- [Real-Time Fintech Data Platform](https://github.com/Snehabankapalli/real-time-fintech-pipeline-kafka-spark-snowflake) — the streaming platform this tool monitors
- [Modern Data Platform Migration](https://github.com/Snehabankapalli/modern-data-platform-migration) — batch platform this tool monitors
- [Healthcare Data Lake](https://github.com/Snehabankapalli/hipaa-data-lake-aws) — regulated healthcare platform this tool monitors
- [GenAI Data Engineering Portfolio](https://github.com/Snehabankapalli/genai-de-portfolio) — AI tooling that extends this observability platform

## Contributing

See [CONTRIBUTING.md](.github/CONTRIBUTING.md) for setup, standards, and workflow.

---

## License

MIT License — see [LICENSE](LICENSE) for details.

---

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=flat&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/sneha2095/)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat&logo=github&logoColor=white)](https://github.com/Snehabankapalli)
