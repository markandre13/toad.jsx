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

import type * as csstype from "csstype"

// solid/dom-expressions/
export interface ArrayElement extends Array<Element> { }
export type Element = Node | ArrayElement | (string & {}) | number | boolean | null | undefined

export interface Ref<T = HTMLElement | SVGElement> {
    current: T
}
export type Reactive<T> = T | (() => T)

export interface ToadProps {
    ref?: Ref
    children?: Reactive<Element>
    classList?: { [k: string]: Reactive<boolean> | undefined } | undefined
}

// use csstype's nice CSS definitons and comments for VSCode's Intellisense

// the react like variant i used in the past:
// export interface CSSProperties extends csstype.Properties<string | number> { }

// what solid.js uses:
// interface CSSProperties extends csstype.PropertiesHyphen {
//   //Override
//   [key: `-${string}`]: string | number | undefined
// }

// for the time being, we allow both
export type ReactiveProperties<T> = { [K in keyof T]: Reactive<T[K]> }
export type CSSProperties = ReactiveProperties<csstype.Properties<string | number>> | ReactiveProperties<csstype.PropertiesHyphen>
// 4.9 Element
export interface ElementProps extends ToadProps {
    id?: Reactive<string>
    class?: string
    // classList
    slot?: Reactive<string>

    // dataset
}

//
// interface GlobalEventHandlerProps
// this was created by taking TypeScript's interface GlobalEventHandlers from lib.dom.d.ts
// and pipe through sed 's/ | null//;s/:/?:/'
//
// Copyright (c) Microsoft Corporation. All rights reserved.
// Licensed under the Apache License, Version 2.0 (the "License"); you may not use
// this file except in compliance with the License. You may obtain a copy of the
// License at http://www.apache.org/licenses/LICENSE-2.0
//
// THIS CODE IS PROVIDED ON AN *AS IS* BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
// KIND, EITHER EXPRESS OR IMPLIED, INCLUDING WITHOUT LIMITATION ANY IMPLIED
// WARRANTIES OR CONDITIONS OF TITLE, FITNESS FOR A PARTICULAR PURPOSE,
// MERCHANTABLITY OR NON-INFRINGEMENT.
//
// See the Apache Version 2.0 License for specific language governing permissions
// and limitations under the License.
//
export interface GlobalEventHandlerProps {
    /**
     * Fires when the user aborts the download.
     * @param ev The event.
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/HTMLMediaElement/abort_event)
     */
    onabort?: (this: GlobalEventHandlers, ev: UIEvent) => any
    /** [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Element/animationcancel_event) */
    onanimationcancel?: (this: GlobalEventHandlers, ev: AnimationEvent) => any
    /** [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Element/animationend_event) */
    onanimationend?: (this: GlobalEventHandlers, ev: AnimationEvent) => any
    /** [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Element/animationiteration_event) */
    onanimationiteration?: (this: GlobalEventHandlers, ev: AnimationEvent) => any
    /** [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Element/animationstart_event) */
    onanimationstart?: (this: GlobalEventHandlers, ev: AnimationEvent) => any
    /** [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Element/auxclick_event) */
    onauxclick?: (this: GlobalEventHandlers, ev: MouseEvent) => any
    /** [MDN Reference](https?://developer.mozilla.org/docs/Web/API/HTMLElement/beforeinput_event) */
    onbeforeinput?: (this: GlobalEventHandlers, ev: InputEvent) => any
    /**
     * Fires when the object loses the input focus.
     * @param ev The focus event.
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Element/blur_event)
     */
    onblur?: (this: GlobalEventHandlers, ev: FocusEvent) => any
    /** [MDN Reference](https?://developer.mozilla.org/docs/Web/API/HTMLDialogElement/cancel_event) */
    oncancel?: (this: GlobalEventHandlers, ev: Event) => any
    /**
     * Occurs when playback is possible, but would require further buffering.
     * @param ev The event.
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/HTMLMediaElement/canplay_event)
     */
    oncanplay?: (this: GlobalEventHandlers, ev: Event) => any
    /** [MDN Reference](https?://developer.mozilla.org/docs/Web/API/HTMLMediaElement/canplaythrough_event) */
    oncanplaythrough?: (this: GlobalEventHandlers, ev: Event) => any
    /**
     * Fires when the contents of the object or selection have changed.
     * @param ev The event.
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/HTMLElement/change_event)
     */
    onchange?: (this: GlobalEventHandlers, ev: Event) => any
    /**
     * Fires when the user clicks the left mouse button on the object
     * @param ev The mouse event.
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Element/click_event)
     */
    onclick?: (this: GlobalEventHandlers, ev: MouseEvent) => any
    /** [MDN Reference](https?://developer.mozilla.org/docs/Web/API/HTMLDialogElement/close_event) */
    onclose?: (this: GlobalEventHandlers, ev: Event) => any
    /**
     * Fires when the user clicks the right mouse button in the client area, opening the context menu.
     * @param ev The mouse event.
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Element/contextmenu_event)
     */
    oncontextmenu?: (this: GlobalEventHandlers, ev: MouseEvent) => any
    /** [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Element/copy_event) */
    oncopy?: (this: GlobalEventHandlers, ev: ClipboardEvent) => any
    /** [MDN Reference](https?://developer.mozilla.org/docs/Web/API/HTMLTrackElement/cuechange_event) */
    oncuechange?: (this: GlobalEventHandlers, ev: Event) => any
    /** [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Element/cut_event) */
    oncut?: (this: GlobalEventHandlers, ev: ClipboardEvent) => any
    /**
     * Fires when the user double-clicks the object.
     * @param ev The mouse event.
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Element/dblclick_event)
     */
    ondblclick?: (this: GlobalEventHandlers, ev: MouseEvent) => any
    /**
     * Fires on the source object continuously during a drag operation.
     * @param ev The event.
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/HTMLElement/drag_event)
     */
    ondrag?: (this: GlobalEventHandlers, ev: DragEvent) => any
    /**
     * Fires on the source object when the user releases the mouse at the close of a drag operation.
     * @param ev The event.
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/HTMLElement/dragend_event)
     */
    ondragend?: (this: GlobalEventHandlers, ev: DragEvent) => any
    /**
     * Fires on the target element when the user drags the object to a valid drop target.
     * @param ev The drag event.
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/HTMLElement/dragenter_event)
     */
    ondragenter?: (this: GlobalEventHandlers, ev: DragEvent) => any
    /**
     * Fires on the target object when the user moves the mouse out of a valid drop target during a drag operation.
     * @param ev The drag event.
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/HTMLElement/dragleave_event)
     */
    ondragleave?: (this: GlobalEventHandlers, ev: DragEvent) => any
    /**
     * Fires on the target element continuously while the user drags the object over a valid drop target.
     * @param ev The event.
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/HTMLElement/dragover_event)
     */
    ondragover?: (this: GlobalEventHandlers, ev: DragEvent) => any
    /**
     * Fires on the source object when the user starts to drag a text selection or selected object.
     * @param ev The event.
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/HTMLElement/dragstart_event)
     */
    ondragstart?: (this: GlobalEventHandlers, ev: DragEvent) => any
    /** [MDN Reference](https?://developer.mozilla.org/docs/Web/API/HTMLElement/drop_event) */
    ondrop?: (this: GlobalEventHandlers, ev: DragEvent) => any
    /**
     * Occurs when the duration attribute is updated.
     * @param ev The event.
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/HTMLMediaElement/durationchange_event)
     */
    ondurationchange?: (this: GlobalEventHandlers, ev: Event) => any
    /**
     * Occurs when the media element is reset to its initial state.
     * @param ev The event.
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/HTMLMediaElement/emptied_event)
     */
    onemptied?: (this: GlobalEventHandlers, ev: Event) => any
    /**
     * Occurs when the end of playback is reached.
     * @param ev The event
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/HTMLMediaElement/ended_event)
     */
    onended?: (this: GlobalEventHandlers, ev: Event) => any
    /**
     * Fires when an error occurs during object loading.
     * @param ev The event.
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Element/error_event)
     */
    onerror?: OnErrorEventHandler
    /**
     * Fires when the object receives focus.
     * @param ev The event.
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Element/focus_event)
     */
    onfocus?: (this: GlobalEventHandlers, ev: FocusEvent) => any
    /** [MDN Reference](https?://developer.mozilla.org/docs/Web/API/HTMLFormElement/formdata_event) */
    onformdata?: (this: GlobalEventHandlers, ev: FormDataEvent) => any
    /** [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Element/gotpointercapture_event) */
    ongotpointercapture?: (this: GlobalEventHandlers, ev: PointerEvent) => any
    /** [MDN Reference](https?://developer.mozilla.org/docs/Web/API/HTMLElement/input_event) */
    oninput?: (this: GlobalEventHandlers, ev: Event) => any
    /** [MDN Reference](https?://developer.mozilla.org/docs/Web/API/HTMLInputElement/invalid_event) */
    oninvalid?: (this: GlobalEventHandlers, ev: Event) => any
    /**
     * Fires when the user presses a key.
     * @param ev The keyboard event
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Element/keydown_event)
     */
    onkeydown?: (this: GlobalEventHandlers, ev: KeyboardEvent) => any
    /**
     * Fires when the user presses an alphanumeric key.
     * @param ev The event.
     * @deprecated
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Element/keypress_event)
     */
    onkeypress?: (this: GlobalEventHandlers, ev: KeyboardEvent) => any
    /**
     * Fires when the user releases a key.
     * @param ev The keyboard event
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Element/keyup_event)
     */
    onkeyup?: (this: GlobalEventHandlers, ev: KeyboardEvent) => any
    /**
     * Fires immediately after the browser loads the object.
     * @param ev The event.
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/SVGElement/load_event)
     */
    onload?: (this: GlobalEventHandlers, ev: Event) => any
    /**
     * Occurs when media data is loaded at the current playback position.
     * @param ev The event.
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/HTMLMediaElement/loadeddata_event)
     */
    onloadeddata?: (this: GlobalEventHandlers, ev: Event) => any
    /**
     * Occurs when the duration and dimensions of the media have been determined.
     * @param ev The event.
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/HTMLMediaElement/loadedmetadata_event)
     */
    onloadedmetadata?: (this: GlobalEventHandlers, ev: Event) => any
    /**
     * Occurs when Internet Explorer begins looking for media data.
     * @param ev The event.
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/HTMLMediaElement/loadstart_event)
     */
    onloadstart?: (this: GlobalEventHandlers, ev: Event) => any
    /** [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Document/lostpointercapture_event) */
    onlostpointercapture?: (this: GlobalEventHandlers, ev: PointerEvent) => any
    /**
     * Fires when the user clicks the object with either mouse button.
     * @param ev The mouse event.
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Element/mousedown_event)
     */
    onmousedown?: (this: GlobalEventHandlers, ev: MouseEvent) => any
    /** [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Element/mouseenter_event) */
    onmouseenter?: (this: GlobalEventHandlers, ev: MouseEvent) => any
    /** [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Element/mouseleave_event) */
    onmouseleave?: (this: GlobalEventHandlers, ev: MouseEvent) => any
    /**
     * Fires when the user moves the mouse over the object.
     * @param ev The mouse event.
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Element/mousemove_event)
     */
    onmousemove?: (this: GlobalEventHandlers, ev: MouseEvent) => any
    /**
     * Fires when the user moves the mouse pointer outside the boundaries of the object.
     * @param ev The mouse event.
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Element/mouseout_event)
     */
    onmouseout?: (this: GlobalEventHandlers, ev: MouseEvent) => any
    /**
     * Fires when the user moves the mouse pointer into the object.
     * @param ev The mouse event.
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Element/mouseover_event)
     */
    onmouseover?: (this: GlobalEventHandlers, ev: MouseEvent) => any
    /**
     * Fires when the user releases a mouse button while the mouse is over the object.
     * @param ev The mouse event.
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Element/mouseup_event)
     */
    onmouseup?: (this: GlobalEventHandlers, ev: MouseEvent) => any
    /** [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Element/paste_event) */
    onpaste?: (this: GlobalEventHandlers, ev: ClipboardEvent) => any
    /**
     * Occurs when playback is paused.
     * @param ev The event.
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/HTMLMediaElement/pause_event)
     */
    onpause?: (this: GlobalEventHandlers, ev: Event) => any
    /**
     * Occurs when the play method is requested.
     * @param ev The event.
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/HTMLMediaElement/play_event)
     */
    onplay?: (this: GlobalEventHandlers, ev: Event) => any
    /**
     * Occurs when the audio or video has started playing.
     * @param ev The event.
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/HTMLMediaElement/playing_event)
     */
    onplaying?: (this: GlobalEventHandlers, ev: Event) => any
    /** [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Element/pointercancel_event) */
    onpointercancel?: (this: GlobalEventHandlers, ev: PointerEvent) => any
    /** [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Element/pointerdown_event) */
    onpointerdown?: (this: GlobalEventHandlers, ev: PointerEvent) => any
    /** [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Element/pointerenter_event) */
    onpointerenter?: (this: GlobalEventHandlers, ev: PointerEvent) => any
    /** [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Element/pointerleave_event) */
    onpointerleave?: (this: GlobalEventHandlers, ev: PointerEvent) => any
    /** [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Element/pointermove_event) */
    onpointermove?: (this: GlobalEventHandlers, ev: PointerEvent) => any
    /** [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Element/pointerout_event) */
    onpointerout?: (this: GlobalEventHandlers, ev: PointerEvent) => any
    /** [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Element/pointerover_event) */
    onpointerover?: (this: GlobalEventHandlers, ev: PointerEvent) => any
    /** [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Element/pointerup_event) */
    onpointerup?: (this: GlobalEventHandlers, ev: PointerEvent) => any
    /**
     * Occurs to indicate progress while downloading media data.
     * @param ev The event.
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/HTMLMediaElement/progress_event)
     */
    onprogress?: (this: GlobalEventHandlers, ev: ProgressEvent) => any
    /**
     * Occurs when the playback rate is increased or decreased.
     * @param ev The event.
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/HTMLMediaElement/ratechange_event)
     */
    onratechange?: (this: GlobalEventHandlers, ev: Event) => any
    /**
     * Fires when the user resets a form.
     * @param ev The event.
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/HTMLFormElement/reset_event)
     */
    onreset?: (this: GlobalEventHandlers, ev: Event) => any
    /** [MDN Reference](https?://developer.mozilla.org/docs/Web/API/HTMLVideoElement/resize_event) */
    onresize?: (this: GlobalEventHandlers, ev: UIEvent) => any
    /**
     * Fires when the user repositions the scroll box in the scroll bar on the object.
     * @param ev The event.
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Document/scroll_event)
     */
    onscroll?: (this: GlobalEventHandlers, ev: Event) => any
    /** [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Document/securitypolicyviolation_event) */
    onsecuritypolicyviolation?: (this: GlobalEventHandlers, ev: SecurityPolicyViolationEvent) => any
    /**
     * Occurs when the seek operation ends.
     * @param ev The event.
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/HTMLMediaElement/seeked_event)
     */
    onseeked?: (this: GlobalEventHandlers, ev: Event) => any
    /**
     * Occurs when the current playback position is moved.
     * @param ev The event.
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/HTMLMediaElement/seeking_event)
     */
    onseeking?: (this: GlobalEventHandlers, ev: Event) => any
    /**
     * Fires when the current selection changes.
     * @param ev The event.
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/HTMLInputElement/select_event)
     */
    onselect?: (this: GlobalEventHandlers, ev: Event) => any
    /** [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Document/selectionchange_event) */
    onselectionchange?: (this: GlobalEventHandlers, ev: Event) => any
    /** [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Node/selectstart_event) */
    onselectstart?: (this: GlobalEventHandlers, ev: Event) => any
    /** [MDN Reference](https?://developer.mozilla.org/docs/Web/API/HTMLSlotElement/slotchange_event) */
    onslotchange?: (this: GlobalEventHandlers, ev: Event) => any
    /**
     * Occurs when the download has stopped.
     * @param ev The event.
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/HTMLMediaElement/stalled_event)
     */
    onstalled?: (this: GlobalEventHandlers, ev: Event) => any
    /** [MDN Reference](https?://developer.mozilla.org/docs/Web/API/HTMLFormElement/submit_event) */
    onsubmit?: (this: GlobalEventHandlers, ev: SubmitEvent) => any
    /**
     * Occurs if the load operation has been intentionally halted.
     * @param ev The event.
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/HTMLMediaElement/suspend_event)
     */
    onsuspend?: (this: GlobalEventHandlers, ev: Event) => any
    /**
     * Occurs to indicate the current playback position.
     * @param ev The event.
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/HTMLMediaElement/timeupdate_event)
     */
    ontimeupdate?: (this: GlobalEventHandlers, ev: Event) => any
    /** [MDN Reference](https?://developer.mozilla.org/docs/Web/API/HTMLDetailsElement/toggle_event) */
    ontoggle?: (this: GlobalEventHandlers, ev: Event) => any
    /** [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Element/touchcancel_event) */
    ontouchcancel?: ((this: GlobalEventHandlers, ev: TouchEvent) => any) | undefined
    /** [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Element/touchend_event) */
    ontouchend?: ((this: GlobalEventHandlers, ev: TouchEvent) => any) | undefined
    /** [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Element/touchmove_event) */
    ontouchmove?: ((this: GlobalEventHandlers, ev: TouchEvent) => any) | undefined
    /** [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Element/touchstart_event) */
    ontouchstart?: ((this: GlobalEventHandlers, ev: TouchEvent) => any) | undefined
    /** [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Element/transitioncancel_event) */
    ontransitioncancel?: (this: GlobalEventHandlers, ev: TransitionEvent) => any
    /** [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Element/transitionend_event) */
    ontransitionend?: (this: GlobalEventHandlers, ev: TransitionEvent) => any
    /** [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Element/transitionrun_event) */
    ontransitionrun?: (this: GlobalEventHandlers, ev: TransitionEvent) => any
    /** [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Element/transitionstart_event) */
    ontransitionstart?: (this: GlobalEventHandlers, ev: TransitionEvent) => any
    /**
     * Occurs when the volume is changed, or playback is muted or unmuted.
     * @param ev The event.
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/HTMLMediaElement/volumechange_event)
     */
    onvolumechange?: (this: GlobalEventHandlers, ev: Event) => any
    /**
     * Occurs when playback stops because the next frame of a video resource is not available.
     * @param ev The event.
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/HTMLMediaElement/waiting_event)
     */
    onwaiting?: (this: GlobalEventHandlers, ev: Event) => any
    /**
     * @deprecated This is a legacy alias of `onanimationend`.
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Element/animationend_event)
     */
    onwebkitanimationend?: (this: GlobalEventHandlers, ev: Event) => any
    /**
     * @deprecated This is a legacy alias of `onanimationiteration`.
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Element/animationiteration_event)
     */
    onwebkitanimationiteration?: (this: GlobalEventHandlers, ev: Event) => any
    /**
     * @deprecated This is a legacy alias of `onanimationstart`.
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Element/animationstart_event)
     */
    onwebkitanimationstart?: (this: GlobalEventHandlers, ev: Event) => any
    /**
     * @deprecated This is a legacy alias of `ontransitionend`.
     *
     * [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Element/transitionend_event)
     */
    onwebkittransitionend?: (this: GlobalEventHandlers, ev: Event) => any
    /** [MDN Reference](https?://developer.mozilla.org/docs/Web/API/Element/wheel_event) */
    onwheel?: (this: GlobalEventHandlers, ev: WheelEvent) => any
}
