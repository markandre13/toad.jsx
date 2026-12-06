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

import type { Reactive, CSSProperties, ElementProps, GlobalEventHandlerProps } from "./jsx-types.js"
import type { HTMLElementProps } from "./jsx-html.js"

export type SVGPreserveAspectRatioAlign =
    | "none"
    | "xMinYMin"
    | "xMidYMin"
    | "xMaxYMin"
    | "xMinYMid"
    | "xMidYMid"
    | "xMaxYMid"
    | "xMinYMax"
    | "xMidYMax"
    | "xMaxYMax"
export type SVGPreserveAspectRatioMeetOrSlice = " meet" | " slice" | ""
export type SVGPreserveAspectRatio = `${SVGPreserveAspectRatioAlign}${SVGPreserveAspectRatioMeetOrSlice}`
export interface SVGProps extends HTMLElementProps {
    style?: string | CSSProperties
    viewBox?: Reactive<string>
    width?: Reactive<string | number>
    height?: Reactive<string | number>
    preserveAspectRatio?: Reactive<SVGPreserveAspectRatio>
    transform?: Reactive<string>
}
export interface SVGElementProps extends ElementProps, GlobalEventHandlerProps {
    style?: string | CSSProperties
    tabIndex?: Reactive<number>
    cursor?: Reactive<string>
}

export interface SVGGraphicsElementProps extends SVGElementProps {
    transform?: Reactive<string>
    mask?: Reactive<string>
    // fill properties
    fill?: Reactive<string>
    fillOpacity?: Reactive<string | number>
    fillRule?: Reactive<"nonzero" | "evenodd">
    // stroke properties
    stroke?: Reactive<string | number>
    strokeOpacity?: Reactive<string | number>
    strokeWidth?: Reactive<string | number> // length percentage
    strokeLinecap?: Reactive<"butt" | "round" | "square">
    strokeLinejoin?: Reactive<"miter" | "miter-clip" | "round" | "bevel" | "arcs">
    strokeMiterlimit?: Reactive<string | number>
    strokeDasharray?: Reactive<string>
    strokeDashoffset?: Reactive<string> // length percentage
}

export interface SVGGeometryElementProps extends SVGGraphicsElementProps {
    pathLength?: Reactive<string | number>
}

export interface SVGLineElementProps extends SVGGeometryElementProps {
    x1: Reactive<string | number>
    y1: Reactive<string | number>
    x2: Reactive<string | number>
    y2: Reactive<string | number>
}

export interface SVGRectElementProps extends SVGGeometryElementProps {
    x: Reactive<string | number>
    y: Reactive<string | number>
    width: Reactive<string | number>
    height: Reactive<string | number>
    rx?: Reactive<string | number>
    ry?: Reactive<string | number>
}

export interface SVGCircleElementProps extends SVGGeometryElementProps {
    cx: Reactive<string | number>
    cy: Reactive<string | number>
    r: Reactive<string | number>
}

export interface SVGPathElementProps extends SVGGeometryElementProps {
    d: Reactive<string>
}

export interface SVGTextContentElementProps extends SVGGraphicsElementProps {
}

export interface SVGTextPositioningElementProps extends SVGTextContentElementProps {
    x: Reactive<string | number>
    y: Reactive<string | number>
}

export interface SVGTextElementProps extends SVGTextPositioningElementProps {
}

export interface SVGUseElementProps extends SVGGraphicsElementProps {
    href?: Reactive<string>
    x?: Reactive<string | number>
    y?: Reactive<string | number>
    width?: Reactive<string | number>
    height?: Reactive<string | number>
}

export interface SVGGElementProps extends SVGGraphicsElementProps {
}

export interface SVGForeignObjectElementProps extends SVGGraphicsElementProps {
    x: Reactive<string | number>
    y: Reactive<string | number>
    width: Reactive<string | number>
    height: Reactive<string | number>
    pointerEvents?: Reactive<string>
    display?: Reactive<string>
}

export interface SVGDefsElementProps extends SVGGraphicsElementProps {
}

export interface SVGMaskElementProps extends SVGElementProps {
    maskUnits?: Reactive<"userSpaceOnUse" | "objectBoundingBox">
    x?: Reactive<string | number>
    y?: Reactive<string | number>
    width?: Reactive<string | number>
    height?: Reactive<string | number>
}
export interface SVGIntrinsicElements {
    // SVG

    /**
     *
     * @see {@link }
     */
    svg: SVGProps

    /**
     *
     * @see {@link }
     */
    line: SVGLineElementProps

    /**
     *
     * @see {@link }
     */
    rect: SVGRectElementProps

    /**
     *
     * @see {@link }
     */
    circle: SVGCircleElementProps

    /**
     *
     * @see {@link }
     */
    text: SVGTextElementProps

    /**
     *
     * @see {@link }
     */
    path: SVGPathElementProps

    use: SVGUseElementProps

    g: SVGGElementProps

    foreignObject: SVGForeignObjectElementProps

    defs: SVGDefsElementProps

    mask: SVGMaskElementProps
}
