import { layout, button, card, masthead, toolbar, icon, navigation, search } from "@bobinarium/ui"
import { works } from "./fixtures.ts"
import { fr as t } from "./fr.ts"
import { library, Msg } from "./model.ts"
import { display, filters, sort } from "./panels.ts"
import { clear, count, select } from "./selection.ts"

export const Library = library((h, m) => {
  const results = select(works, m.query, m.paused ? clear : m.filters, m.sort)
  const hidden =
    !m.paused &&
    count(m.filters) > 0 &&
    m.query.trim() !== "" &&
    select(works, m.query, clear, m.sort).length > results.length
  const prefs = m.displayDraft ?? m.preferences
  return h.main
    .class(layout.guichet)
    .attr("data-size", String(prefs.size))
    .attr("data-density", String(prefs.density))
    .children(
      masthead(h, t.library, t.works(results.length), display(h, m)),
      h.div.class(layout.container).children(
        search(h, {
          value: m.query,
          placeholder: t.search,
          clear: t.clear,
          scan: t.scan,
          change: (query) => Msg.Search({ query }),
        }),
        toolbar(h, t, filters(h, m), sort(h, m)),
        hidden || m.paused
          ? h.div
              .class(layout.notice)
              .children(
                hidden ? t.hidden : "",
                button(h, m.paused ? t.resume : t.pause, Msg.Pause()),
              )
          : undefined,
        results.length
          ? h.section
              .class("shelves", layout.shelves)
              .attr("aria-label", t.library)
              .children(
                ...results.map((work) => {
                  const copy = work.copies[0]
                  return card(h, {
                    title: work.title,
                    year: work.year,
                    poster: work.poster,
                    wrap: work.wrap ?? false,
                    provenance: work.stamped ? t.stamp : undefined,
                    format: copy?.fmt ?? "",
                    box: copy?.box ? t.boxLabel : undefined,
                    missing: t.missing,
                  })
                }),
              )
          : h.section
              .class(layout.noResults)
              .children(
                icon(h, "empty"),
                h.h2(t.empty),
                h.p(t.tryAgain),
                m.query
                  ? button(h, t.clear, Msg.Search({ query: "" }), { tone: "ink" })
                  : undefined,
                count(m.filters) ? button(h, t.reset, Msg.Reset()) : undefined,
              ),
      ),
      navigation(h, t, { open: m.adding, show: Msg.OpenAdd(), dismiss: Msg.Dismiss() }),
    )
})
