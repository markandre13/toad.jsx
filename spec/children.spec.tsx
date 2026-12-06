import { describe, expect, it } from "vitest"
import { setEffectHandler, setInitialProperties } from "toad.jsx/jsx-runtime"

let again: () => void

function effectHandler(fn: (prev?: any) => any, init?: any) {
    again = () => fn(init)
    again()
}
setEffectHandler(effectHandler)

describe("setInitialProperties children", () => {
    it("accepts a single static child", () => {
        const dom = document.createElement("div")
        setInitialProperties(dom, { children: "Hi" })
        expect(dom.innerHTML).toBe("Hi")
    })

    it("accepts a single element child", () => {
        const dom = document.createElement("div")
        setInitialProperties(dom, { children: document.createElement("b") })
        expect(dom.innerHTML).toBe("<b></b>")
    })

    it("accepts an array of children", () => {
        const dom = document.createElement("div")
        setInitialProperties(dom, { children: ["Hi", document.createElement("b")] })
        expect(dom.innerHTML).toBe("Hi<b></b>")
    })

    it("accepts a single reactive child", () => {
        let value = "Hi"
        const dom = document.createElement("div")
        setInitialProperties(dom, { children: () => value })
        expect(dom.innerHTML).toBe("Hi")

        value = "Yoo"
        again()
        expect(dom.innerHTML).toBe("Yoo")
    })

    it("accepts an array holding a single reactive child", () => {
        let value = "Hi"
        const dom = document.createElement("div")
        setInitialProperties(dom, { children: [() => value] })
        expect(dom.innerHTML).toBe("Hi")

        value = "Yoo"
        again()
        expect(dom.innerHTML).toBe("Yoo")
    })
})
