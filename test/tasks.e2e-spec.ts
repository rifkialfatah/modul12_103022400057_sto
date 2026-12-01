import { Test } from "@nestjs/testing";
import { INestApplication, ValidationPipe } from "@nestjs/common";
import request from "supertest";
import { randomUUID } from "crypto";
import { AppModule } from "../src/app.module";
import { jest, describe, it, beforeAll, afterAll,expect } from "@jest/globals";

describe("Tasks (e2e)", () => {
  let app: INestApplication;
  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = moduleRef.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        transform: true,
      }),
    );
    await app.init();
  });
  afterAll(async () => {
    await app.close();
  });
  it("GET /tasks tanpa token menghasilkan 401", async () => {
    await request(app.getHttpServer()).get("/tasks").expect(401);
  });
  it("register lalu GET /task mengen=mbalikan array", async () => {
    const res = await request(app.getHttpServer())
      .get('/tasks')
      .set('Authorization', `Bearer $ {accessToken}`)
      .expect(200);

    expect(Array.isArray(res.body)).toBe(true);
    //expect(res.body.some((t: { id: string }) => t.id === createdTaskId)).toBe(
    //  true,
    //);
  });
});
