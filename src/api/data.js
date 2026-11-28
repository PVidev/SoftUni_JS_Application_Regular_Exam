// ======================================================================
//  data.js – the CRUD requests for THIS project's collection.
//  CHANGE PER PROJECT: the collection name in the endpoints.
//  The pattern below is the same every time.
// ======================================================================

import { get, post, put, del } from './request.js';

const endpoints = {
    all: '/data/cars?sortBy=_createdOn%20desc',                    // TODO: e.g. '/data/catalog'
    byId: (id) => `/data/cars/${id}`,     // TODO
    create: '/data/cars',                      // TODO
    search: (query) => `/data/cars?where=model%20LIKE%20%22${encodeURIComponent(query)}%22`,
    byOwner: (userId) => `/data/items?where=${encodeURIComponent(`_ownerId="${userId}"`)}`,
};

export function getAll() {
    return get(endpoints.all);
}

export function getById(id) {
    return get(endpoints.byId(id));
}

export function getByOwner(userId) {
    return get(endpoints.byOwner(userId));
}

export function create(data) {
    return post(endpoints.create, data);
}

export function update(id, data) {
    return put(endpoints.byId(id), data);
}

export function remove(id) {
    return del(endpoints.byId(id));
}

export function searchCars(query) {
    return get(endpoints.search(query));
}