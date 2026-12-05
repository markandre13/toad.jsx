import { describe, expect, it } from "vitest"
import { replaceChildren } from "../jsx-runtime"

describe("HTML", () => {
    it("div", () => {
        const dom0 = document.createElement("div")
        replaceChildren(dom0, <div title="Hi">Hello</div>)
        const dom1 = document.createElement("div")
        dom1.innerHTML = `<div title="Hi">Hello</div>`
        expect(dom0.innerHTML).toBe(dom1.innerHTML)
    })

    it("h4", () => {
        const dom0 = document.createElement("div")
        replaceChildren(dom0, <h4>Hello</h4>)
        const dom1 = document.createElement("div")
        dom1.innerHTML = `<h4>Hello</h4>`
        expect(dom0.innerHTML).toBe(dom1.innerHTML)
    })
})
