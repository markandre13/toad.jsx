/*
 *  The TOAD JavaScript/TypeScript GUI Library
 *  Copyright (C) 2018-2026 Mark-André Hopf <mhopf@mark13.org>
 *
 *  This program is free software: you can redistribute it and/or modify
 *  it under the terms of the GNU Affero General Public License as published by
 *  the Free Software Foundation, either version 3 of the License, or
 *  (at your option) any later version.
 *
 *  This program is distributed in the hope that it will be useful,
 *  but WITHOUT ANY WARRANTY; without even the implied warranty of
 *  MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 *  GNU Affero General Public License for more details.
 *
 *  You should have received a copy of the GNU Affero General Public License
 *  along with this program.  If not, see <https://www.gnu.org/licenses/>.
 */

import type * as Types from "./jsx-types.js"
import type * as HTML from "./jsx-html.js"
import type * as SVG from "./jsx-svg.js"

// TODO:
// all the reactivity stuff is in toad.js. but to implement this file it is needed.
// the proper fix would be to either move toad.js' signals into a separate package,
// e.g. toad.signal or move toad.jsx into toad.js.
// for now i let toad.js set a callback function in toad.jsx
let effectHandler: ((fn: (prev?: any) => any, init?: any) => void) | undefined
export function setEffectHandler<T>(fn: (fn: (prev?: T) => T, init?: T) => void) {
    effectHandler = fn
}

export function effect<T>(fn: (prev?: T) => T, init?: T): void {
    if (effectHandler) {
        effectHandler(fn, init)
    } else {
        fn(init)
    }
}

let scopeHandler: (<T>(fn: () => T) => [T, () => void]) | undefined
export function setScopeHandler(fn: <T>(fn: () => T) => [T, () => void]) {
    scopeHandler = fn
}

/**
 * run fn and return its result together with a function which disposes the
 * effects created while fn was running.
 */
export function scope<T>(fn: () => T): [T, () => void] {
    if (scopeHandler) {
        return scopeHandler(fn)
    }
    return [fn(), () => {}]
}

export namespace JSX {
    export type ArrayElement = Types.ArrayElement
    export type Element = Types.Element
    export type Ref<T = HTMLElement | SVGElement> = Types.Ref<T>
    export type SVGProps = SVG.SVGProps
    export type Reactive<T> = Types.Reactive<T>
    export type ToadProps = Types.ToadProps
    export type CSSProperties = Types.CSSProperties
    export type HTMLElementProps = HTML.HTMLElementProps
    export type HTMLLabelElementProps = HTML.HTMLLabelElementProps
    export interface IntrinsicElements extends HTML.HTMLIntrinsicElements, SVG.SVGIntrinsicElements {}
}

/**
 * return an object to write a reference to
 *
  * @example
 * ```typescript
 * let div = makeRef()
 * let dom = <div ref={div} />
 * assert(dom === div.current)
 * ```
 */
export function makeRef<T = HTMLElement | SVGElement>(): JSX.Ref<T> {
    return { current: null as any }
}

export class Fragment extends Array<Element | Text> {
    constructor(props: any) {
        super(...props?.children)
        for (let i = 0; i < this.length; ++i) {
            const e = this[i]
            if (typeof e === "string") {
                this[i] = document.createTextNode(e)
            }
        }
    }
}

export interface ParamBase extends Record<string, any> { children?: JSX.Reactive<JSX.Element> | JSX.Reactive<JSX.Element>[] }
export type ClassComponent<P extends ParamBase> = { new(props: P): HTMLElement | SVGSVGElement }
export type FunctionComponent<P extends ParamBase> = { (props: P): HTMLElement | SVGSVGElement }
export type MountableElement = Element | Document | ShadowRoot | DocumentFragment | Node

// https://reactjs.org/blog/2020/09/22/introducing-the-new-jsx-transform.html
export function jsx<P extends ParamBase>(nameOrConstructor: string | ClassComponent<P> | FunctionComponent<P>, props: P, _key?: string) {
    if (props !== undefined && props.children !== undefined) {
        props.children = [props.children as any]
    }
    return jsxs(nameOrConstructor, props)
}

export const jsxDEV = jsx

export function jsxs<P extends ParamBase>(
    nameOrConstructor: string | ClassComponent<P> | FunctionComponent<P>,
    props: P,
    _key?: string
) {
    if (typeof nameOrConstructor !== "string") {
        if (nameOrConstructor.prototype !== undefined) {
            return new (nameOrConstructor as ClassComponent<P>)(props)
        } else {
            return (nameOrConstructor as FunctionComponent<P>)(props)
        }
    }

    const name = nameOrConstructor as string

    let namespaceName
    switch (name) {
        case "svg":
        case "line":
        case "rect":
        case "circle":
        case "path":
        case "text":
        case "use":
        case "g":
        case "foreignObject":
        case "defs":
        case "mask":
            namespaceName = "http://www.w3.org/2000/svg"
            break
        default:
            namespaceName = "http://www.w3.org/1999/xhtml"
    }
    const tag = document.createElementNS(namespaceName, name) as HTMLElement | SVGSVGElement
    setInitialProperties(tag, props, namespaceName)
    return tag
}

const unitlessStyleProperties = new Set([
    "animation-iteration-count", "aspect-ratio", "border-image-outset", "border-image-slice", "border-image-width",
    "box-flex", "box-flex-group", "box-ordinal-group", "column-count", "columns", "flex", "flex-grow",
    "flex-positive", "flex-shrink", "flex-negative", "flex-order", "font-weight", "grid-area", "grid-column",
    "grid-column-end", "grid-column-span", "grid-column-start", "grid-row", "grid-row-end", "grid-row-span",
    "grid-row-start", "fill-opacity", "flood-opacity", "line-clamp", "line-height", "opacity", "order",
    "orphans", "scale", "stop-opacity", "stroke-dasharray", "stroke-dashoffset", "stroke-miterlimit",
    "stroke-opacity", "stroke-width", "tab-size", "widows", "z-index", "zoom"
])

function styleValue(name: string, value: unknown): string {
    if (typeof value === "number" && !unitlessStyleProperties.has(name) && !name.startsWith("--")) {
        return `${value}px`
    }
    return `${value}`
}

export function setInitialProperties<P extends ParamBase>(element: HTMLElement | SVGElement, props?: P, namespaceName?: string) {
    if (props === null || props === undefined) return
    if (props.children !== undefined && !Array.isArray(props.children)) {
        props.children = [props.children] as P["children"]
    }
    for (let [key, value] of Object.entries(props)) {
        switch (key.toLowerCase()) {
            case "children":
                break
            case "class":
                if (typeof value === "string") {
                    element.classList.add(value as string) // FIXME: value is whitespace separated list
                } else {
                    console.log(`class = ${value} of type ${valueToTypename(value)} not implemented`)
                }
                break
            case "classlist": {
                for (let [name, flag] of Object.entries(value as string)) {
                    switch (typeof flag) {
                        case "boolean":
                            if (flag) {
                                element.classList.add(name)
                            } else {
                                element.classList.remove(name)
                            }
                            break
                        case "function":
                            effect(() => {
                                if ((flag as Function)()) {
                                    element.classList.add(name)
                                } else {
                                    element.classList.remove(name)
                                }
                            })
                            break
                        case "undefined":
                            element.classList.remove(name)
                            break
                        default:
                            console.log(`classList.${name} = ${flag} of type ${valueToTypename(flag)} not implemented`)
                    }
                }
            } break
            case "style":
                if (typeof value === "string") {
                    element.style = value
                } else {
                    for (let [skey, svalue] of Object.entries(value)) {
                        const regex = /[A-Z]/g
                        const name = skey.replace(regex, (upperCase) => "-" + upperCase.toLowerCase())
                        if (typeof svalue === "function") {
                            effect(() => {
                                element.style.setProperty(name, styleValue(name, (svalue as Function)()))
                            })
                            continue
                        }
                        element.style.setProperty(name, styleValue(name, svalue))
                    }
                }
                break
            case "ref":
                if (value !== undefined && "current" in value) {
                    value.current = element
                }
                break
            case "htmlfor":
                element.setAttribute("for", `${value}`)
                break
            default:
                if (key.substring(0, 2) === "on") {
                    element.addEventListener(key.substring(2), value as () => void)
                } else {
                    switch (typeof value) {
                        case "function": {
                            let memo: any
                            effect(() => {
                                const v = value()
                                if (v !== memo) {
                                    memo = v
                                    if (namespaceName === "http://www.w3.org/2000/svg") {
                                        key = key.replace(/[A-Z]/g, (upperCase) => "-" + upperCase.toLowerCase())
                                    }
                                    element.setAttributeNS(null, key, `${v}`)
                                }
                            })
                        } break
                        case "string":
                        case "number":
                        case "boolean":
                            if (namespaceName === "http://www.w3.org/2000/svg") {
                                key = key.replace(/[A-Z]/g, (upperCase) => "-" + upperCase.toLowerCase())
                            }
                            element.setAttributeNS(null, key, `${value}`)
                            break
                        case "object":
                            if (value === null) {
                                element.removeAttributeNS(null, key)
                            }
                            break
                        case "undefined":
                            element.removeAttributeNS(null, key)
                            break
                        default:
                            console.log(`${valueToTypename(element)}.${key} = ${value} of type ${valueToTypename(value)} not implemented`)
                    }
                }
        }
    }
    if (props.children !== undefined) {
        const children = props.children as Array<any>
        if (children.length === 1 && typeof children[0] === "function") {
            const fn = children[0] as () => any
            let memo: any
            let disposeContent: (() => void) | undefined
            effect(() => {
                const [result, disposeResult] = scope(fn)
                let value = result
                if (value !== memo) {
                    disposeContent?.()
                    disposeContent = disposeResult
                    memo = value
                    if (typeof value === "number" || typeof value === "bigint" || typeof value === "boolean") {
                        value = value.toString()
                    }
                    if (typeof value === "string") {
                        value = document.createTextNode(value)
                    }
                    replaceChildren(element, value)
                } else {
                    disposeResult()
                }
            })
        } else {
            appendChildren(element, children)
        }
    }
}

function appendChildren(element: HTMLElement | SVGElement, children: Array<any>) {
    for (const child of children) {
        if (child instanceof Array) {
            appendChildren(element, child)
            continue
        }
        if (typeof child === "string") {
            element.appendChild(document.createTextNode(child))
            continue
        }
        element.appendChild(child)
    }
}

// the FunctionConstructor is a hack for <></>
// actually it would be nice if we could support value objects too, eg. <TableView> instead of <toad-table>
// export function createElement(name: string, props: JSX.HTMLElementProps, ...children: any): Element
// export function createElement(name: FunctionConstructor, props: JSX.HTMLElementProps, ...children: any): Fragment
// export function createElement(name: string | FunctionConstructor, props: JSX.HTMLElementProps, ...children: any): Element | Fragment {
// }
// backward compability
export function createElement<P extends ParamBase>(nameOrConstructor: string | ClassComponent<P>, props: P, ...children: any) {
    // console.log(`createElement(${nameOrConstructor}, ${JSON.stringify(props)}, ${children}`)

    // props: remove 'key', add 'children'
    let key
    if (props !== null) {
        if ("key" in props) {
            key = props.key
            delete props.key
        }
        if (children !== undefined) {
            props.children = children
        }
    } else {
        if (children !== undefined) {
            props = { children } as P
        }
    }
    return jsxs(nameOrConstructor, props, key)
}

export type HTMLElementProps = JSX.HTMLElementProps

/**
 * Replace all children of parent with element.
 *
 * Throws a "HierarchyRequestError" DOMException if the constraints of the node tree are violated.
 * 
 * @param parent 
 * @param element 
 */
export function replaceChildren(parent: Element | ShadowRoot | JSX.Ref<Element>, element: JSX.Element) {
    const target: Element | ShadowRoot = parent instanceof Element || parent instanceof ShadowRoot ? parent : parent.current
    if (element === undefined) {
        target.replaceChildren()
    } else if (Array.isArray(element)) {
        if (element.length === 1 && Array.isArray(element[0])) {
            target.replaceChildren(...element[0] as any[])
        } else {
            target.replaceChildren(...element as any[])
        }
    } else {
        target.replaceChildren(element as any)
    }
}

function valueToTypename(value: any): string {
    if (value === undefined) {
        return "undefined"
    }
    if (value === null) {
        return "null"
    }
    if (typeof value === "object") {
        return `class ${value.constructor.name}`
    } else {
        return typeof value
    }
}