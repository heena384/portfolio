# Resume

`make_resume.py` builds the one-page resume PDF. All the text (summary, skills, experience, projects) is inside the script, so edit it there and rebuild.

There are two versions:

| Version | Command | Phone number | Written to |
| --- | --- | --- | --- |
| Public | `make_resume.py` | No | `../../public/resume.pdf` (portfolio Resume button, GitHub) |
| Private | `make_resume.py --private` | Yes | `Downloads\HeenaKausarSayed_Resume.pdf` (send to recruiters) and a dated copy in `Documents\resume\HeenaKausarSayedResume_<MonthYear>.pdf` |

The phone number is read from `phone.local` in this folder (one line, e.g. `+91 XXXXXXXXXX`). `.gitignore` skips `*.local` files, so it never goes to GitHub. If the file is missing, create it before building the private version.

## Rebuild

One-time setup (from this folder):

```powershell
python -m venv venv
.\venv\Scripts\python -m pip install reportlab
```

Build both versions:

```powershell
.\venv\Scripts\python make_resume.py
.\venv\Scripts\python make_resume.py --private
```

## Notes

- Uses the Windows Calibri font (`C:/Windows/Fonts`), so build it on Windows.
- Keep it to **one page**: after editing, open the PDF and check nothing spilled onto page 2.
- To do: once the portfolio is deployed, add it back as a project and put its live link in the header.
