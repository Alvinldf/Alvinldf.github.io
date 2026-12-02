"""Synchronize GitHub Profile README (Alvinldf/README.md) from data/profile.json."""
import json
from pathlib import Path

SITE_ROOT = Path(__file__).resolve().parents[1]
PROFILE_JSON = SITE_ROOT / "data" / "profile.json"
GH_PROFILE_README = SITE_ROOT.parent / "Alvinldf" / "README.md"


def generate_github_readme(data: dict) -> str:
    site_utm = f"{data['siteUrl']}/?utm_source=github&utm_medium=profile_readme"
    links_utm = f"{data['siteUrl']}/links/?utm_source=github&utm_medium=profile_readme"
    socials = data["socials"]

    featured = [p for p in data["projects"] if p.get("featuredOnGithub")]
    proj_rows = []
    for p in featured:
        tags = " · ".join(f"`{t}`" for t in p["tags"][:4])
        repo_link = f"[Repository →]({p['repoUrl']})" if p.get("repoUrl") else ""
        extra = f" · [YouTube ↗]({p['externalUrl']})" if p.get("externalUrl") else ""
        proj_rows.append(
            f"| **{p['title']['en']}** | {p['summary']['en']} | {tags} | {repo_link}{extra} |"
        )

    stack_lines = []
    for group in data["techStack"]:
        items = " · ".join(f"`{item}`" for item in group["items"])
        stack_lines.append(f"- **{group['label']['en']}:** {items}")

    exp_blocks = []
    for exp in data["experience"]:
        bullets = "\n".join(f"  - {b}" for b in exp["highlights"]["en"])
        exp_blocks.append(
            f"- **{exp['role']['en']}** @ **{exp['company']}** *({exp['period']['en']})*\n{bullets}"
        )

    edu_lines = [
        f"- **{e['degree']['en']}** — *{e['institution']} ({e['location']['en']})*"
        for e in data["education"]
    ]

    return f"""<div align="center">
  <a href="{site_utm}">
    <img src="./assets/banner.svg" width="100%" alt="{data['name']} — Full-Stack Data Engineer" />
  </a>

  <br />

  <p>
    <a href="{site_utm}"><img src="https://img.shields.io/badge/Portfolio-alvinldf.github.io-22D3EE?style=for-the-badge&labelColor=0F172A" alt="Portfolio" /></a>
    <a href="{links_utm}"><img src="https://img.shields.io/badge/Quick_Links-/links-38BDF8?style=for-the-badge&labelColor=0F172A" alt="Quick Links" /></a>
    <a href="{socials['linkedin']}"><img src="https://img.shields.io/badge/LinkedIn-Alvin_Sulca_Vega-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white&labelColor=0F172A" alt="LinkedIn" /></a>
    <a href="{socials['youtube']}"><img src="https://img.shields.io/badge/YouTube-@alvinldf-FF0000?style=for-the-badge&logo=youtube&logoColor=white&labelColor=0F172A" alt="YouTube" /></a>
    <a href="{socials['email']}"><img src="https://img.shields.io/badge/Email-alvinldf%40gmail.com-10B981?style=for-the-badge&logo=gmail&logoColor=white&labelColor=0F172A" alt="Email" /></a>
  </p>
</div>

---

## About Me

I'm **{data['name']}**, a **Full-Stack Data Engineer** bridging economics, data science, and industrial applications. With **5+ years of experience** building production AI, cloud pipelines, and real-time monitoring systems, I specialize in turning high-frequency raw data into actionable operational decisions.

- **Current Focus:** Real-time industrial telemetry & alerting systems at **Molycop Technologies**, containerized time-series forecasting (`yfinance` → **InfluxDB** → **Grafana** on **AWS App Runner**), and applied **GenAI / RAG** + **MLflow** architectures.
- **Interactive Portfolio & Bilingual (`EN`/`ES`) Case Studies:** [{data['siteUrl'].replace('https://', '')}]({site_utm})

---

## Featured Open-Source & Architecture

| Project | Overview | Core Stack | Links |
| :--- | :--- | :--- | :--- |
{chr(10).join(proj_rows)}

---

## Production Tech Stack

{chr(10).join(stack_lines)}

---

## Professional Experience

{chr(10).join(exp_blocks)}

---

## Education

{chr(10).join(edu_lines)}

---

<div align="center">
  <sub>Explore full interactive case studies, Spanish/English toggle, and quick links at <a href="{site_utm}"><strong>alvinldf.github.io</strong></a></sub>
</div>
"""


def main():
    data = json.loads(PROFILE_JSON.read_text(encoding="utf-8"))
    readme_md = generate_github_readme(data)
    GH_PROFILE_README.write_text(readme_md, encoding="utf-8")
    print(f"Synced {GH_PROFILE_README} from {PROFILE_JSON}")


if __name__ == "__main__":
    main()
