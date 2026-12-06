import { describe, expect, it } from "vitest"
import { replaceChildren, setEffectHandler, type JSX } from "toad.jsx/jsx-runtime"

let again: () => void

function effectHandler(fn: (prev?: any) => any, init?: any) {
    again = () => fn(init)
    again()
}
setEffectHandler(effectHandler)

describe("HTML", () => {
    it("div", () => {
        expect(render(
            <div title="Hi">Hello</div>
        ).innerHTML).toBe(render(
            `<div title="Hi">Hello</div>`
        ).innerHTML)
    })

    it("h4", () => {
        expect(render(
            <h4 title="Hi">Hello</h4>
        ).innerHTML).toBe(render(
            `<h4 title="Hi">Hello</h4>`
        ).innerHTML)
    })
    it("property = undefined", () => {
        expect(render(
            <div title={undefined} />
        ).innerHTML).toBe(render(
            `<div/>`
        ).innerHTML)
    })
    it("property = null", () => {
        expect(render(
            <div title={null as any} />
        ).innerHTML).toBe(render(
            `<div/>`
        ).innerHTML)
    })
})

describe("reactivity", () => {
    it("title", () => {
        let value = "Hi"
        const dom0 = render(
            <div title={() => value} />
        )

        expect(dom0.innerHTML).toBe(render(
            `<div title="${value}" />`
        ).innerHTML)

        value = "Yoo"
        again()

        expect(dom0.innerHTML).toBe(render(
            `<div title="${value}" />`
        ).innerHTML)
    })

    it("classList", () => {
        let active = true
        const dom0 = render(
            <div classList={{ active: () => active, static: true, hidden: false }} />
        )

        expect(dom0.innerHTML).toBe(render(
            `<div class="active static" />`
        ).innerHTML)

        active = false
        again()

        expect(dom0.innerHTML).toBe(render(
            `<div class="static" />`
        ).innerHTML)
    })

    it("child text", () => {
        let value = "Hi"
        const dom0 = render(
            <div>{() => value}</div>
        )

        expect(dom0.innerHTML).toBe(render(
            `<div>Hi</div>`
        ).innerHTML)

        value = "Yoo"
        again()

        expect(dom0.innerHTML).toBe(render(
            `<div>Yoo</div>`
        ).innerHTML)
    })

    it("child element", () => {
        let bold = true
        const dom0 = render(
            <div>{() => bold ? <b>Hi</b> : <i>Hi</i>}</div>
        )

        expect(dom0.innerHTML).toBe(render(
            `<div><b>Hi</b></div>`
        ).innerHTML)

        bold = false
        again()

        expect(dom0.innerHTML).toBe(render(
            `<div><i>Hi</i></div>`
        ).innerHTML)
    })

    it("style", () => {
        let color = "red"
        const dom0 = render(
            <div style={{ color: () => color, fontSize: 12, opacity: 0.5 }} />
        )

        expect(dom0.innerHTML).toBe(render(
            `<div style="color: red; font-size: 12px; opacity: 0.5;" />`
        ).innerHTML)

        color = "blue"
        again()

        expect(dom0.innerHTML).toBe(render(
            `<div style="color: blue; font-size: 12px; opacity: 0.5;" />`
        ).innerHTML)
    })
})

function render(jsx: JSX.Element) {
    const dom = document.createElement("div")
    if (typeof jsx === "string") {
        dom.innerHTML = jsx
    } else {
        replaceChildren(dom, jsx)
    }
    return dom
}
