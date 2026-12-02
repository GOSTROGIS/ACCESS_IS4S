"""Validate every section archive: python3 source/site/test_downloads.py."""
from contextlib import contextmanager
import html
import json
import os
from html.parser import HTMLParser
import posixpath
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest
from unittest.mock import patch
from urllib.parse import unquote, urlsplit
from zipfile import ZipFile
import build_downloads as build


# The shipped archives, or a test build: IS4S_DOWNLOADS=DIR after
# python3 source/site/build_downloads.py --out DIR
DOWNLOADS = Path(os.environ.get('IS4S_DOWNLOADS') or build.REPO / 'downloads')
RUBRIC_URL = build.SITE + build.RUBRICS


class Downloads(unittest.TestCase):
    def assert_offline_complete(self, archive):
        """Every page in the archive finds its practice engine, its practice banks
        and the rubric pages it links to inside the archive."""
        names = set(archive.namelist())
        order = build.practice_skills()
        for name in sorted(names):
            if not name.endswith('.html'):
                continue
            text = archive.read(name).decode('utf-8')
            gens = sorted({m[2] for m in build.GEN.finditer(text)})
            targets = []
            for match in build.ATTR.finditer(text):
                raw = html.unescape(match[3])
                u = urlsplit(raw)
                if raw.startswith(RUBRIC_URL) and not name.startswith(build.RUBRICS):
                    self.fail(f'{name}: rubric page missing from archive: {raw}')
                if u.scheme or u.netloc or not u.path:
                    continue
                target = posixpath.normpath(posixpath.join(posixpath.dirname(name), unquote(u.path)))
                targets.append((match[1].lower(), target))
                if target.startswith(build.RUBRICS):
                    self.assertIn(target, names, f'{name}: rubric page missing from archive: {match[3]}')
            if not gens:
                continue
            engines = [target for attr, target in targets
                       if attr == 'src' and target.endswith('/practice.js')]
            self.assertTrue(engines, f'{name}: practice blocks but no practice engine script')
            for engine in engines:
                self.assertIn(engine, names, f'{name}: practice engine missing from archive: {engine}')
                for gen in gens:
                    bank = build.bank_for(gen, order)
                    # The engine loads banks from practice/ next to itself.
                    expected = posixpath.join(posixpath.dirname(engine), bank[len('brand/'):])
                    self.assertIn(expected, names,
                                  f'{name}: practice bank missing from archive: {expected} ({gen})')

    def assert_archive_current(self, archive, slug):
        files = build.selected_files(slug)
        included = {p.relative_to(build.REPO).as_posix() for p in files}
        self.assertTrue(included <= set(archive.namelist()),
                        f'{slug}: selected source files are missing from archive')
        for path in files:
            relative = path.relative_to(build.REPO)
            expected = path.read_bytes()
            if path.suffix == '.html':
                expected = build.offline_links(
                    expected.decode('utf-8'), relative, included).encode('utf-8')
            # A short assertion avoids dumping whole chapters or binary assets.
            self.assertTrue(archive.read(relative.as_posix()) == expected,
                            f'Stale archive content: {relative.as_posix()}')

    @contextmanager
    def archive_fixture(self):
        # Never mutate repository sources or shipped ZIPs to test the guard.
        with TemporaryDirectory() as directory, patch.object(build, 'REPO', Path(directory).resolve()):
            root = build.REPO
            (root / 'skills/reading').mkdir(parents=True)
            (root / 'brand').mkdir()
            (root / 'downloads').mkdir()
            (root / 'skills/reading/index.html').write_text(
                '<p>Current lesson</p><a href="../writing/index.html?q=one&amp;b=two#example">Other</a>'
                '<img src="../../brand/badge.bin"><a href="notes.txt">Notes</a>',
                encoding='utf-8')
            (root / 'skills/reading/notes.txt').write_bytes(b'Current notes\r\n')
            (root / 'brand/badge.bin').write_bytes(b'\x00\xffcurrent asset')
            yield root, build.archive('reading', 'Reading')

    def test_fresh_archive_matches_transformed_sources(self):
        with self.archive_fixture() as (root, target), ZipFile(target) as archive:
            source = (root / 'skills/reading/index.html').read_bytes()
            packaged = archive.read('skills/reading/index.html')
            self.assertNotEqual(source, packaged)
            self.assertIn(build.SITE.encode() + b'skills/writing/index.html', packaged)
            self.assertIn(b'../../brand/badge.bin', packaged)
            self.assert_archive_current(archive, 'reading')

    def test_detects_stale_html_content_with_unchanged_links(self):
        with self.archive_fixture() as (root, target), ZipFile(target) as archive:
            path = root / 'skills/reading/index.html'
            path.write_text(path.read_text(encoding='utf-8').replace(
                'Current lesson', 'Updated lesson'), encoding='utf-8')
            with self.assertRaisesRegex(AssertionError,
                                        'Stale archive content: skills/reading/index.html'):
                self.assert_archive_current(archive, 'reading')

    def test_detects_stale_non_html_and_shared_assets(self):
        for name in ('skills/reading/notes.txt', 'brand/badge.bin'):
            with self.subTest(file=name), self.archive_fixture() as (root, target):
                path = root / name
                path.write_bytes(path.read_bytes() + b'\x00updated')
                with ZipFile(target) as archive, self.assertRaisesRegex(
                        AssertionError, f'Stale archive content: {name}'):
                    self.assert_archive_current(archive, 'reading')

    def test_all_archives(self):
        for slug, label in build.SKILLS:
            with self.subTest(skill=slug), ZipFile(DOWNLOADS / f'ACCESS-IS4S-{slug}.zip') as z:
                names = set(z.namelist())
                self.assertIsNone(z.testzip())
                self.assertIn('START-HERE.html', names)
                self.assertIn('brand/instructor-gate.js', names)
                hidden = sorted(n for n in names if any(part.startswith('.') or part == '__pycache__' for part in n.split('/')))
                self.assertEqual(hidden, [], 'tool caches and hidden files must not ship in a download')
                self.assert_archive_current(z, slug)
                self.assert_offline_complete(z)
                for name in names:
                    if not name.endswith('.html'):
                        continue
                    text = z.read(name).decode('utf-8')
                    for match in build.ATTR.finditer(text):
                        u = urlsplit(html.unescape(match[3]))
                        if u.scheme or u.netloc or not u.path:
                            continue
                        target = posixpath.normpath(posixpath.join(posixpath.dirname(name), unquote(u.path)))
                        self.assertTrue(target in names or target.rstrip('/') + '/index.html' in names, f'{name}: {match[3]}')
                self.assertIn('instructor-gate.js', z.read(f'skills/{slug}/teaching.html').decode())

    def test_data_attributes_are_not_rewritten(self):
        text = '<iframe data-src="src-shape" data-href="local-id" src="../other.html"></iframe>'
        result = build.offline_links(text, Path('skills/numeracy/hub/index.html'), set())
        self.assertIn('data-src="src-shape"', result)
        self.assertIn('data-href="local-id"', result)
        self.assertIn('src="' + build.SITE + 'skills/numeracy/other.html"', result)

    def test_packaged_hub_embedded_templates_resolve(self):
        class Templates(HTMLParser):
            def __init__(self):
                super().__init__()
                self.refs, self.scripts, self.current = [], {}, None
            def handle_starttag(self, tag, attrs):
                attrs = dict(attrs)
                if tag == 'iframe' and 'data-src' in attrs:
                    self.refs.append(attrs['data-src'])
                if tag == 'script' and attrs.get('type') == 'application/json':
                    self.current = attrs.get('id')
                    self.scripts[self.current] = ''
            def handle_data(self, data):
                if self.current:
                    self.scripts[self.current] += data
            def handle_endtag(self, tag):
                if tag == 'script':
                    self.current = None
        with ZipFile(DOWNLOADS / 'ACCESS-IS4S-numeracy.zip') as z:
            parser = Templates()
            parser.feed(z.read('skills/numeracy/hub/index.html').decode())
        self.assertGreater(len(parser.refs), 0)
        for ref in parser.refs:
            self.assertTrue(ref in parser.scripts, f'Offline Hub template missing: {ref}')
            self.assertIn('<html', json.loads(parser.scripts[ref]).lower())

    @contextmanager
    def practice_fixture(self):
        """A lesson with a practice block from its own bank and one from another
        skill's bank, linking two rubric pages. One rubric page links a third."""
        with TemporaryDirectory() as directory, patch.object(build, 'REPO', Path(directory).resolve()):
            root = build.REPO
            lesson = root / 'skills/reading/lessons/01-one'
            lesson.mkdir(parents=True)
            (root / 'skills/rubrics').mkdir(parents=True)
            (root / 'brand/practice').mkdir(parents=True)
            (root / 'downloads').mkdir()
            (root / 'skills/reading/index.html').write_text(
                '<a href="lessons/01-one/learner.html">One</a>', encoding='utf-8')
            (lesson / 'learner.html').write_text(
                '<script src="../../../../brand/practice.js" defer></script>'
                '<div class="practice" data-gen="reading-find-it" data-level="1"></div>'
                "<div class='practice' data-gen='problem-solving-pick-one'></div>"
                '<a href="../../../rubrics/short-talk.html#time">Talk</a>'
                '<a href="../../../rubrics/instructor.html">Guide</a>', encoding='utf-8')
            (root / 'brand/practice.js').write_text(
                "var SKILLS = ['problem-solving', 'reading', 'writing'];", encoding='utf-8')
            for skill in ('reading', 'problem-solving', 'writing'):
                (root / f'brand/practice/{skill}.js').write_text(f'// {skill} bank', encoding='utf-8')
            for page in ('short-talk', 'instructor', 'capstone'):
                (root / f'skills/rubrics/{page}.html').write_text(
                    '<link rel="stylesheet" href="rubrics.css"><a href="capstone.html">Capstone</a>'
                    '<a href="../reading/lessons/01-one/learner.html">Lesson</a>', encoding='utf-8')
            (root / 'skills/rubrics/rubrics.css').write_text('table{width:100%}', encoding='utf-8')
            yield root, build.archive('reading', 'Reading')

    def test_archive_carries_practice_banks_and_linked_rubrics(self):
        with self.practice_fixture() as (root, target), ZipFile(target) as archive:
            names = set(archive.namelist())
            for name in ('brand/practice.js', 'brand/practice/reading.js',
                         'brand/practice/problem-solving.js', 'skills/rubrics/short-talk.html',
                         'skills/rubrics/instructor.html', 'skills/rubrics/rubrics.css'):
                self.assertIn(name, names)
            # Only the banks and rubric pages the skill's pages use come in.
            self.assertNotIn('brand/practice/writing.js', names)
            self.assertNotIn('skills/rubrics/capstone.html', names)
            lesson = archive.read('skills/reading/lessons/01-one/learner.html')
            self.assertIn(b'href="../../../rubrics/short-talk.html#time"', lesson)
            rubric = archive.read('skills/rubrics/short-talk.html')
            self.assertIn((RUBRIC_URL + 'capstone.html').encode(), rubric)
            self.assertIn(b'href="../reading/lessons/01-one/learner.html"', rubric)
            self.assert_archive_current(archive, 'reading')
            self.assert_offline_complete(archive)

    def test_offline_check_fails_when_a_page_needs_a_missing_file(self):
        with self.practice_fixture() as (root, target), ZipFile(target) as archive:
            files = {name: archive.read(name) for name in archive.namelist()}
        cases = [('brand/practice/problem-solving.js', None, 'practice bank missing'),
                 ('brand/practice.js', None, 'practice engine missing'),
                 ('skills/rubrics/short-talk.html', None, 'rubric page missing'),
                 # A lesson whose rubric link was sent to the website because the
                 # page was not packed.
                 ('skills/reading/lessons/01-one/learner.html',
                  files['skills/reading/lessons/01-one/learner.html'].replace(
                      b'../../../rubrics/instructor.html', (RUBRIC_URL + 'instructor.html').encode()),
                  'rubric page missing')]
        for name, replacement, message in cases:
            with self.subTest(missing=name), TemporaryDirectory() as directory:
                broken = Path(directory) / 'broken.zip'
                with ZipFile(broken, 'w') as z:
                    for other, data in files.items():
                        if other != name:
                            z.writestr(other, data)
                        elif replacement is not None:
                            z.writestr(other, replacement)
                with ZipFile(broken) as z, self.assertRaisesRegex(AssertionError, message):
                    self.assert_offline_complete(z)

    def test_cross_section_links(self):
        text = '<a href="../writing/index.html?q=one&amp;b=two#example">Other</a>'
        result = build.offline_links(text, Path('skills/reading/index.html'), set())
        self.assertIn(build.SITE + 'skills/writing/index.html?q=one&amp;b=two#example', result)
        local = '<img src="../../brand/is4s-badge.svg">'
        self.assertEqual(local, build.offline_links(local, Path('skills/reading/index.html'), {'brand/is4s-badge.svg'}))


if __name__ == '__main__':
    unittest.main()
