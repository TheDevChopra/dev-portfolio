---
title: "487 fake Claude Code skills shipped malware. An AI agent security checklist for growth teams"
seo_title: "Fake Claude Code skills malware: a security checklist"
description: "The TrojanPony campaign hid a Windows credential stealer in fake Claude Code skills on 487 GitHub repos. A practical security checklist for teams using AI agents."
date: "2026-12-08T11:45:00+05:30"
category: "AI"
tags: [ai, security, agents, claude-code]
---

Growth teams are now some of the heaviest users of AI agents: research, outbound, content, analytics. Most of us install skills and plugins the way we used to install browser extensions, quickly and without reading them. The **TrojanPony** campaign is a reminder of why that's dangerous.

## What happened

According to reporting on research by the security firm **AIR Security**:

- As of late November 2026, **487 public GitHub repositories** were distributing fake **Claude Code skills and plugins** carrying malware. The campaign has been active since July 2026 and mainly targets Windows.
- The payload, **MopsStealer**, steals credentials, can fetch more tools, survives reboots and **adds exclusions to Microsoft Defender**.
- Some tainted copies **passed security scans**; one stayed listed on a skills directory after passing three.
- Fake repositories **stayed online** even after the attacker's GitHub account was removed.

It isn't the first: earlier in 2026, more than 400 malicious skills for another agent tool were posted as crypto-trading helpers.

## Why skills are a bigger risk than they look

A skill or plugin isn't just a prompt. Anthropic's own plugin documentation warns that installed plugins **can run arbitrary code with your user's permissions**, and some components run outside the Claude Code sandbox. If your agent has access to your CRM, email, ad accounts or GitHub, so does anything you install into it.

## The checklist I use

1. **Install from the original author only.** Go to the author's repository, not a fork, mirror or directory listing.
2. **Read before you install.** Skills are mostly Markdown and small scripts. Look for anything that downloads files, runs binaries or touches credentials.
3. **Never install anything that ships an executable.** Researchers flagged an executable sitting beside `gup.xml` and `libcurl.dll` in `~/.claude/skills` or `~/.claude/plugins` as a sign of this campaign.
4. **Pin versions.** Copy the reviewed version into a repo you control, and update deliberately.
5. **Give agents least privilege.** Separate API keys per tool, read-only where possible, and never your personal admin tokens.
6. **Keep secrets out of transcripts and repos.** If you archive agent sessions (useful for memory), redact keys automatically before saving.
7. **Audit monthly.** List what's installed, remove what you don't use, and rotate keys that agents touched.

## The trade-off

Skills are one of the best productivity tools a small team has. The answer isn't to avoid them; it's to treat them like code, because they are code. Ten minutes of review beats a stolen ads account.

## Sources

- [Dark Reading: TrojanPony targets AI coding tools across 400+ repos](https://darkreading.com/application-security/trojanpony-ai-coding-tools-malware-400-repos)
- [Notebookcheck: Fake Claude Code skills install a Windows password stealer](https://notebookcheck.net/Fake-Claude-Code-skills-install-a-Windows-password-stealer.1462721.0.html)
- [CSO Online: Trojanized AI skills in an agent-targeted attack](https://www.csoonline.com/article/4206851/trojanized-ai-skills-gain-1.7m-installs-in-agent-targeted-attack.html)
- [Security Affairs: skills exploited to distribute 400+ malware packages](https://securityaffairs.com/187562/malware/moltbot-skills-exploited-to-distribute-400-malware-packages-in-days.html)
