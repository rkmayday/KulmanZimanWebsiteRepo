Older note (Nov 2026): these two .svg logos were the first versions kept for later.

The way it works now (Dec 1, 2026): every waiting client's logo AND frozen site copy are in clients/portfolio-ready/
(built by clients/make-portfolio-clients.py). To list a client once its deal is complete (paid and handed over):

    python3 clients/make-portfolio-clients.py publish <slug>      (hd, made-construction, made-properties, jason-cutaiar, lamenee)
    python3 clients/zs-redesign/make-drafts.py
    python3 build.py --theme mono

Nothing in clients/portfolio-ready/ is part of the website until it is published.
