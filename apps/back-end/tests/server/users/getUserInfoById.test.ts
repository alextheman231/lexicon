import { pickProperties } from "@alextheman/utility";
import { parseUserInfo } from "@lexicon/models";
import { describe, expect, test } from "vitest";

import { randomUUID } from "node:crypto";

import TestFixtures from "tests/fixtures";
import testClient from "tests/fixtures/testClient";

import DataError from "src/utility/errors/DataError";

describe("GET /api/v1/users/<userId>/info", () => {
  test("Should get the user with the given ID", async () => {
    const fixtures = new TestFixtures();

    const factory = await fixtures.factory;

    const user = await factory.users.insert();

    const { body } = await testClient.get(`/api/v1/users/${user.id}/info`).expect(200);
    const userInfo = parseUserInfo(body.user);

    expect(userInfo).toMatchObject(
      pickProperties(user, ["createdAt", "email", "id", "state", "updatedAt"]),
    );
  });
  test("Should fail with 404 if the ID is not found", async () => {
    const missingId = randomUUID();

    const { body } = await testClient.get(`/api/v1/users/${missingId}/info`).expect(404);

    const error = DataError.expectError(() => {
      throw body.error;
    });

    expect(error.code).toBe("RESOURCE_NOT_FOUND");
    expect(error.data.resourceType).toBe("user");
    expect(error.data.resourceId).toBe(missingId);
  });
  test("Should fail with 404 if not a valid UUID", async () => {
    const { body } = await testClient.get(`/api/v1/users/hello/info`).expect(404);
    const error = DataError.expectError(() => {
      throw body.error;
    });
    expect(error.code).toBe("ENDPOINT_NOT_FOUND");
    expect(error.data.endpoint).toBe("/api/v1/users/hello/info");
  });
});
