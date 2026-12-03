# Eric Browning’s website

## Local preview

Install the Ruby version in `.ruby-version`, then run the commands below.

```sh
bundle install
bundle exec jekyll serve
```

Open [the local homepage](http://127.0.0.1:4000/).

## Portfolio landing pages

1. Create `for/example/index.md` and paste the front matter below. Change `example`
   to the employer slug and edit the title, headline, and intro. The intro supports
   basic Markdown. Leave the rest of the file empty.

   ```yaml
   ---
   layout: portfolio
   title: Selected Work | Eric Browning
   headline: "👋 Example team!"
   intro: >
     I'm Eric Browning, a product leader with a background in **UX and research**.
     Here are two examples of my work.
   resume_url: /assets/resumes/example.pdf
   case_studies:
     - tanium-patch-deploy
     - bloomfilter
   published: false
   ---
   ```

2. Save the employer's customized resume PDF at `assets/resumes/example.pdf`
   (create the folder as needed), or another path of your choice. Set `resume_url`
   to that file's site path, starting with `/`. Each page selects its own PDF.
   Omit `resume_url` to hide the resume button.
3. Use IDs from [`_data/case_studies.yml`](_data/case_studies.yml). Add, remove,
   or reorder IDs to control the cards. Unknown IDs are skipped, so check your
   preview. When a new study is ready, add its label, title, and existing page
   URL to the catalog. Reuse a `style` value for an existing card background,
   or omit it for a plain card.
4. Run `bundle exec jekyll serve --unpublished` and open
   [the example](http://127.0.0.1:4000/for/example/). Remove `published: false`
   when the page is ready for the normal site build.

Portfolio pages under `for/` appear only where explicitly linked. They get
`noindex` and opt out of the Jekyll sitemap if one is generated. Anyone with
the URL can still open a published page. For a general portfolio, use the same
layout in `work/index.md`; the `for/` defaults do not apply there.

Contact links, the background introduction, and About Me use shared defaults in
[`_data/portfolio.yml`](_data/portfolio.yml). Edit that file to update the shared
content for all new portfolio pages. The original `/blast-off` page has its own copy.

To customize these sections for one employer, add any of the following fields
to that page's front matter. Copy the complete section object or list you want
to change from the defaults file. `bring.text` and `about`
support Markdown.

```yaml
contact_links:
  - label: eric.browning@gmail.com
    url: mailto:eric.browning@gmail.com
bring:
  title: Your heading
  text: Your introduction to what you bring.
about: A little about you outside work.
```

The desktop section navigation links to Selected Work and About Me. Mobile keeps
one centered Selected Work button in the same position below the hero. The résumé
download sits at the top right on all screen sizes. The layout reuses the
Apollo palette without company artwork, then presents the background introduction,
Selected Work heading and cards, and About Me. Skills lists remain on legacy portfolio pages only.

The cards link to existing case studies with a `portfolio` query parameter that
identifies the landing page. A shared script makes the case study's Back/Home
button return to that page, including after a reload or opening a card in a new
tab. This requires JavaScript. Direct visits without the parameter use the
case study's original back link.

The Shift5 Edge Data case study is at `case-studies/shift5-edge-data.html`, with its
content in `_includes/shift5-edge-data-content.html`. Its catalog ID is
`shift5-edge-data`. Both this study and the Headway landing page are enabled for
normal site builds; the example landing page remains an unpublished draft.

## Hosting

GitHub Pages serves the site at [fiveoclockfriday.com](https://fiveoclockfriday.com).
The custom domain is set in `CNAME`. Check the repository’s Pages settings for
the publishing source.

Missing pages use `404.html` to redirect visitors to the homepage. Portfolio case
study Back links return to the originating landing page's `#work` section.
