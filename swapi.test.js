const {test, it, expect, describe} = require('@jest/globals');
const request = require ("supertest");

test("Deve retornar uma pessoas existente",async ()=> {
    const resposta = await request("https://swapi.dev/api/")
    .get('/people/1/');

    //console.log(resposta.statusCode);

    expect(resposta.statusCode).toBe(200);
    expect(resposta.body).toHaveProperty("name","Luke Skywalker");
    expect(resposta.body.height).toBeDefined();
    expect(resposta.body.films).toBeDefined();
    expect(resposta.body.vehicles.length).toBeGreaterThan(0);
});

test("Deve retornar uma nave espacial existente", async ()=> {
    const resposta = await request("https://swapi.dev/api/")
    .get('/starships/3/');

    //console.log(resposta.statusCode);

    expect(resposta.statusCode).toBe(200);
    expect(resposta.body).toHaveProperty("name","Star Destroyer");
    expect(resposta.body).toHaveProperty("model","Imperial I-class Star Destroyer");
    expect(resposta.body.crew).toBeDefined();
    expect(resposta.body.films).toBeDefined();
    expect(resposta.body.films.length).toBeGreaterThan(0);
});

test("Deve retornar um planeta existente", async() => {
    const resposta = await request("https://swapi.dev/api/")
    .get('/planets/4/');

    //console.log(resposta.body);

    expect(resposta.statusCode).toBe(200);
    expect(resposta.body).toHaveProperty("name", "Hoth");
    expect(resposta.body).toHaveProperty("climate", "frozen");
    expect(resposta.body.orbital_period).toBeDefined();
    expect(resposta.body.diameter).toBeDefined();
    expect(resposta.body.films.length).toBeGreaterThan(0);
})

it("Deve retornar mensagem de erro, quando buscar uma pessoa inesistente", async () => {
    const resposta = await request("https://swapi.dev/api/")
    .get('/people/9999/');
    expect(resposta.status).toBe(404);
    console.log(resposta);
    expect(resposta.body).toMatchObject({
        detail:'Not found'
    });
});

it("Deve retornar mensagem de erro, quando buscar uma pessoa inesistente", async () => {
    const resposta = await request("https://swapi.dev/api/")
    .get('/planets/9999/');
    expect(resposta.status).toBe(404);
    console.log(resposta);
    expect(resposta.body).toMatchObject({
        detail:'Not found'
    });
});

it("Deve retornar mensagem de erro, quando buscar uma pessoa inesistente", async () => {
    const resposta = await request("https://swapi.dev/api/")
    .get('/starships/9999/');
    expect(resposta.status).toBe(404);
    console.log(resposta);
    expect(resposta.body).toMatchObject({
        detail:'Not found'
    });
});