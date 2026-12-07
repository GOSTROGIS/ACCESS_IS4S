"""Publish the same project workspace used by the folder intranet.

The editors themselves are published from the STORYTOLD_ORIGINALS repository
(its processing-tools folder, served at APPS_BASE). Both sites are on
gostrogis.github.io, so the editor frames stay same-origin with this tab."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LOCAL = ROOT / 'source/storytold/runtime/local-intranet'
SITE = ROOT / 'processing-tools'
APPS_BASE = 'https://gostrogis.github.io/STORYTOLD_ORIGINALS/'


def copy(source, destination, replacements=()):
    text = source.read_text(encoding='utf-8')
    for old, new in replacements:
        if old not in text:
            raise ValueError(f'{source.name}: expected {old!r}')
        text = text.replace(old, new)
    destination.parent.mkdir(parents=True, exist_ok=True)
    destination.write_bytes(text.replace('\r\n', '\n').encode('utf-8'))


def build():
    workspace = LOCAL / 'access-workspace'
    copy(workspace / 'index.html', SITE / 'index.html', (
        ('<html lang="en">', f'<html lang="en" data-distribution="pages" data-apps-base="{APPS_BASE}">'),
        ('href="/ACCESS_IS4S/', 'href="../'), ('src="/ACCESS_IS4S/', 'src="../'),
        ('href="/workspace/"', 'href="./"'),
    ))
    for name in ('workspace.mjs', 'workspace.css', 'model.mjs', 'store.mjs'):
        copy(workspace / name, SITE / name)


if __name__ == '__main__':
    build()
