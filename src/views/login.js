// ======================================================================
//  login.js – the logic is the same in every project.
//  CHANGE PER PROJECT: paste the form HTML and set the redirect.
// ======================================================================

import { html } from '../../node_modules/lit-html/lit-html.js';
import { login } from '../api/users.js';
import { createSubmitHandler, showError } from '../util.js';
import { updateNav } from './nav.js';

const loginTemplate = (onSubmit) => html`
    <section id="login">
        <div class="form">
            <h2>Login</h2>
            <form class="login-form" @submit=${onSubmit}>
                <input type="text" name="email" id="email" placeholder="email" />
                <input
                    type="password"
                    name="password"
                    id="password"
                    placeholder="password"
                />
                <label style="display: flex; align-items: center; justify-content: center; gap: 8px; margin: 0 0 15px; font-size: 16px; cursor: pointer;">
                    <input type="checkbox" name="remember" checked style="width: auto; height: auto; margin: 0; padding: 0;" />
                    Остани логнат
                </label>
                <button type="submit">login</button>
                <p class="message">
                    Not registered? <a href="/register">Create an account</a>
                </p>
            </form>
        </div>
    </section>
`;

export function loginView(ctx) {
    ctx.render(loginTemplate(createSubmitHandler(onLogin)));

    async function onLogin({ email, password, remember }) {
        if (!email || !password) {
            return showError('All fields are required!');
        }

        const nav = document.querySelector('nav');
        nav.style.display = 'none';

        try {
            await login(email, password, Boolean(remember));
            updateNav();
            nav.style.display = '';
            ctx.page.redirect('/');
        } catch (err) {
            nav.style.display = '';
            showError(err.message);
        }
    }
}