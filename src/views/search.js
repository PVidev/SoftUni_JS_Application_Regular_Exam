import { html } from '../../node_modules/lit-html/lit-html.js';
import { searchCars } from '../api/data.js';
import { createSubmitHandler, showError } from '../util.js';

const searchTemplate = (cars, onSubmit) => html`
    <section id="search">
        <div class="form">
            <h4>Search</h4>
            <form class="search-form" @submit=${onSubmit}>
                <input type="text" name="search" id="search-input" />
                <button class="button-list">Search</button>
            </form>
        </div>
        <div class="search-result">
            ${cars.length === 0
                ? html`<h2 class="no-avaliable">No result.</h2>`
                : cars.map(carCard)}
        </div>
    </section>
`;

const carCard = (car) => html`
    <div class="car">
        <img src=${car.imageUrl} alt=${car.model} />
        <h3 class="model">${car.model}</h3>
        <a class="details-btn" href="/details/${car._id}">More Info</a>
    </div>
`;

export function searchView(ctx) {
    const submitHandler = createSubmitHandler(onSearch);
    ctx.render(searchTemplate([], submitHandler));

    async function onSearch({ search }) {
        if (!search) {
            return showError('Please enter a search query!');
        }

        try {
            const cars = await searchCars(search);
            ctx.render(searchTemplate(cars, submitHandler));
        } catch (err) {
            showError(err.message);
        }
    }
}
