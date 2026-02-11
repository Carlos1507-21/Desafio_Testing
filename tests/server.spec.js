const request = require("supertest");
const server = require("../index");

describe("Operaciones CRUD de cafes", () => {

  it("GET /cafes debe devolver 200 y un arreglo con al menos 1 café", async () => {
    const response = await request(server).get("/cafes");

    expect(response.statusCode).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeGreaterThan(0);
  });

  it("DELETE /cafes/:id inexistente devuelve 404", async () => {
    const response = await request(server)
      .delete("/cafes/9999")
      .set("Authorization", "tokenfalso");

    expect(response.statusCode).toBe(404);
  });

  it("POST /cafes agrega un café y devuelve 201", async () => {
    const nuevoCafe = {
      id: 100,
      nombre: "Americano"
    };

    const response = await request(server)
      .post("/cafes")
      .send(nuevoCafe);

    expect(response.statusCode).toBe(201);
    expect(response.body).toContainEqual(nuevoCafe);
  });

  // 4️⃣ PUT ids distintos
  it("PUT /cafes devuelve 400 si los ids no coinciden", async () => {
    const cafeActualizado = {
      id: 5,
      nombre: "Latte"
    };

    const response = await request(server)
      .put("/cafes/8")
      .send(cafeActualizado);

    expect(response.statusCode).toBe(400);
  });

});
