import { html } from '../../node_modules/lit-html/lit-html.js';
import { getById, update } from '../api/data.js';
import { createSubmitHandler, showError } from '../util.js';

const editTemplate = (car, onSubmit) => html`
    <section id="edit">
        <div class="form form-auto">
            <h2>Edit Your Car</h2>
            <form class="edit-form" @submit=${onSubmit}>
                <input type="text" name="model" id="model" placeholder="Model" .value=${car.model} />
                <input
                    type="text"
                    name="imageUrl"
                    id="car-image"
                    placeholder="Your Car Image URL"
                    .value=${car.imageUrl}
                />
                <input
                    type="text"
                    name="price"
                    id="price"
                    placeholder="Price in Euro"
                    .value=${car.price}
                />
                <input
                    type="number"
                    name="weight"
                    id="weight"
                    placeholder="Weight in Kg"
                    .value=${car.weight}
                />
                <input
                    type="text"
                    name="speed"
                    id="speed"
                    placeholder="Top Speed in Kmh"
                    .value=${car.speed}
                />
                <textarea
                    id="about"
                    name="about"
                    placeholder="More About The Car"
                    rows="10"
                    cols="50"
                    .value=${car.about}
                ></textarea>
                <button type="submit">Edit</button>
            </form>
        </div>
    </section>
`;

export async function editView(ctx) {
    const id = ctx.params.id;
    const car = await getById(id);

    ctx.render(editTemplate(car, createSubmitHandler(onEdit)));

    async function onEdit({ model, imageUrl, price, weight, speed, about }) {
        if (!model || !imageUrl || !price || !weight || !speed || !about) {
            return showError('All fields are required!');
        }

        try {
            await update(id, { model, imageUrl, price, weight, speed, about });
            ctx.page.redirect(`/details/${id}`);
        } catch (err) {
            showError(err.message);
        }
    }
}
