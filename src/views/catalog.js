import { html } from '../../node_modules/lit-html/lit-html.js';
import { getAll } from '../api/data.js';

const catalogTemplate = (cars) => html`
    <h3 class="heading">Our Cars</h3>
    <section id="dashboard">
        ${cars.map(carCard)}
    </section>
    ${cars.length === 0 ? html`<h3 class="nothing">Nothing to see yet</h3>` : ''}
`;

const carCard = (car) => html`
    <div class="car">
        <img src=${car.imageUrl} alt=${car.model} />
        <h3 class="model">${car.model}</h3>
        <div class="specs">
            <p class="price">Price: €${car.price}</p>
            <p class="weight">Weight: ${car.weight} kg</p>
            <p class="top-speed">Top Speed: ${car.speed} kph</p>
        </div>
        <a class="details-btn" href="/details/${car._id}">More Info</a>
    </div>
`;

export async function catalogView(ctx) {
    const cars = await getAll(); // сменяме await getAll() с [] за да видим резултата от 0 коли
    ctx.render(catalogTemplate(cars));
}
