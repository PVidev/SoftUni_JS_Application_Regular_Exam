import { html } from '../../node_modules/lit-html/lit-html.js';
import { getById, remove } from '../api/data.js';
import { isOwner, showError } from '../util.js';

const detailsTemplate = (car, owner, onDelete) => html`
    <section id="details">
        <div id="details-wrapper">
            <img id="details-img" src=${car.imageUrl} alt=${car.model} />
            <p id="details-title">${car.model}</p>
            <div id="info-wrapper">
                <div id="details-description">
                    <p class="price">Price: €${car.price}</p>
                    <p class="weight">Weight: ${car.weight} kg</p>
                    <p class="top-speed">Top Speed: ${car.speed} kph</p>
                    <p id="car-description" style="white-space: pre-wrap; text-align: left;">${car.about}</p>
                </div>
                ${owner ? html`
                    <div id="action-buttons">
                        <a href="/edit/${car._id}" id="edit-btn">Edit</a>
                        <a href="javascript:void(0)" id="delete-btn" @click=${onDelete}>Delete</a>
                    </div>
                ` : ''}
            </div>
        </div>
    </section>
`;

export async function detailsView(ctx) {
    const id = ctx.params.id;
    const car = await getById(id);
    const owner = isOwner(car);

    ctx.render(detailsTemplate(car, owner, onDelete));

    async function onDelete(event) {
        event.preventDefault();
        const confirmed = confirm('Are you sure you want to delete this car?');
        if (!confirmed) {
            return;
        }

        try {
            await remove(id);
            ctx.page.redirect('/catalog');
        } catch (err) {
            showError(err.message);
        }
    }
}
