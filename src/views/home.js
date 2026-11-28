// ======================================================================
//  home.js – example of the simplest view.
//  Every view follows the same 2-part pattern:
//    1. a TEMPLATE function  -> returns html`...` (copied from index.html)
//    2. a VIEW function      -> (ctx) => { load data if needed; ctx.render(template) }
// ======================================================================

import { html } from '../../node_modules/lit-html/lit-html.js';

const homeTemplate = () => html`
    <section id="hero">
        <img class="hero-logo" src="./images/car-logo.png" alt="logo">
        <h1>
            Peak performance on four wheels. Your ultimate destination for innovation, power, and an unparalleled driving experience.
        </h1>
    </section>
`;

export function homeView(ctx) {
    ctx.render(homeTemplate());
}