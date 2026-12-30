import { layout, button, card, masthead, toolbar, icon, navigation, search } from "@bobinarium/ui"
import { works } from "./fixtures.ts"
import { msg } from "@lingui/core/macro"
import { translatorFor } from "./translator.ts"
import { library, activeLocale, Msg } from "./model.ts"
import { display, filters, sort } from "./panels.ts"
import { clear, count, select } from "./selection.ts"

export const Library = library((h, m) => {
  const locale = activeLocale(m)
  const i18n = translatorFor(locale)
  const results = select(works, m.query, m.paused ? clear : m.filters, m.sort, locale)
  const total = results.length
  const hidden =
    !m.paused &&
    count(m.filters) > 0 &&
    m.query.trim() !== "" &&
    select(works, m.query, clear, m.sort, locale).length > results.length
  const prefs = m.displayDraft ?? m.preferences
  return h.main
    .class(layout.library)
    .attr("data-size", String(prefs.size))
    .attr("data-density", String(prefs.density))
    .children(
      masthead(
        h,
        i18n._(msg`My library`),
        i18n._({
          ...msg`{total, plural, =0 {# works} one {# work} other {# works}}`,
          values: { total },
        }),
        display(h, m),
      ),
      h.div.class(layout.container).children(
        search(h, {
          value: m.query,
          placeholder: i18n._(msg`Title, year, person…`),
          clear: i18n._(msg`Clear search`),
          scan: i18n._(msg`Scan a barcode`),
          change: (query) => Msg.Search({ query }),
        }),
        toolbar(
          h,
          { grid: i18n._(msg`Grid`), list: i18n._(msg`List`), book: i18n._(msg`Album`) },
          filters(h, m),
          sort(h, m),
        ),
        hidden || m.paused
          ? h.div
              .class(layout.notice)
              .children(
                hidden ? i18n._(msg`Some results are hidden by filters.`) : "",
                button(
                  h,
                  m.paused ? i18n._(msg`Resume filters`) : i18n._(msg`Pause filters`),
                  Msg.Pause(),
                ),
              )
          : undefined,
        results.length
          ? h.section
              .class("shelves", layout.shelves)
              .attr("aria-label", i18n._(msg`My library`))
              .children(
                ...results.map((work) => {
                  const copy = work.copies[0]
                  return card(h, {
                    title: work.title,
                    year: work.year,
                    poster: work.poster,
                    wrap: work.wrap ?? false,
                    provenance: work.stamped ? i18n._(msg`FM`) : undefined,
                    format: copy?.fmt ?? "",
                    box: copy?.box ? i18n._(msg`Box set`) : undefined,
                    missing: i18n._(msg`No image`),
                  })
                }),
              )
          : h.section
              .class(layout.noResults)
              .children(
                icon(h, "empty"),
                h.h2(i18n._(msg`No results`)),
                h.p(i18n._(msg`Try a different combination of filters.`)),
                m.query
                  ? button(h, i18n._(msg`Clear search`), Msg.Search({ query: "" }), { tone: "ink" })
                  : undefined,
                count(m.filters) ? button(h, i18n._(msg`Reset filters`), Msg.Reset()) : undefined,
              ),
      ),
      navigation(
        h,
        {
          nav: i18n._(msg`Main navigation`),
          collection: i18n._(msg`Library`),
          explore: i18n._(msg`Explore`),
          add: i18n._(msg`Add`),
          close: i18n._(msg`Close`),
          methods: [
            i18n._(msg`Barcode`),
            i18n._(msg`Cover`),
            i18n._(msg`Catalogue`),
            i18n._(msg`Manual entry`),
          ],
          preview: i18n._(
            msg`Preview of ways to add items. Adding to your collection will be available soon.`,
          ),
        },
        { open: m.adding, show: Msg.OpenAdd(), dismiss: Msg.Dismiss() },
      ),
    )
})
