// Controller tests. Database calls are replaced with fakes, so MongoDB is not needed.
import { test, mock, afterEach } from "node:test";
import assert from "node:assert/strict";
import Tour from "../models/Tour.js";
import { postSignup, postLogin } from "../controllers/auth.js";
import { getTourById, deleteTour, putTours } from "../controllers/tours.js";
import { checkJWT } from "../middlewares/jwt.js";

afterEach(() => mock.restoreAll());

const fakeRes = () => ({
  code: 200,
  status(c) { this.code = c; return this; },
  json(body) { this.body = body; return this; },
});

const me = "507f1f77bcf86cd799439011";
const other = "507f1f77bcf86cd799439012";
const tourId = "507f1f77bcf86cd799439013";

test("signup rejects a short password", async () => {
  const res = fakeRes();
  await postSignup({ body: { name: "A", email: "a@b.com", password: "123" } }, res);
  assert.equal(res.body.success, false);
});

test("login requires an email", async () => {
  const res = fakeRes();
  await postLogin({ body: { password: "secret123" } }, res);
  assert.equal(res.body.message, "Email is required");
});

test("request without a token is rejected", () => {
  const res = fakeRes();
  checkJWT({ headers: {} }, res, () => assert.fail("should not continue"));
  assert.equal(res.code, 401);
});

test("a trip is looked up only for its owner", async () => {
  const find = mock.method(Tour, "findOne", () => ({ populate: async () => null }));
  const res = fakeRes();
  await getTourById({ params: { id: tourId }, user: { id: me } }, res);
  assert.deepEqual(find.mock.calls[0].arguments[0], { _id: tourId, user: me });
  assert.equal(res.body.success, false);
});

test("a user cannot delete another user's trip", async () => {
  mock.method(Tour, "findById", async () => ({ user: other }));
  const res = fakeRes();
  await deleteTour({ params: { id: tourId }, user: { id: me } }, res);
  assert.equal(res.code, 403);
});

test("editing a trip saves its cities", async () => {
  mock.method(Tour, "findById", async () => ({ user: me }));
  const update = mock.method(Tour, "updateOne", async () => ({}));
  await putTours(
    { params: { id: tourId }, user: { id: me }, body: { title: "T", description: "D", cities: ["Pune"] } },
    fakeRes()
  );
  assert.deepEqual(update.mock.calls[0].arguments[1].cities, ["Pune"]);
});
