import type { ChangePasswordData } from "@lexicon/models";

import { describe, expect, test } from "vitest";

import { randomBytes } from "node:crypto";

import TestFixtures from "tests/fixtures";

import updateUser from "src/models/users/updateUser";
import hashPassword from "src/services/auth/hashPassword";
import verifyPassword from "src/services/auth/verifyPassword";
import CodeError from "src/utility/errors/CodeError";
import { LexiconErrorCode } from "src/utility/errors/LexiconErrorCode";

describe("PUT /api/v1/auth/change-password", () => {
  test("Allows the user to change their password", async () => {
    const fixtures = new TestFixtures();

    const { connection } = fixtures;
    const user = await fixtures.authenticatedUser;
    const testClient = await fixtures.authenticatedClient;

    const currentPassword = randomBytes(6).toString("hex");

    await updateUser(connection, user.id, { passwordHash: await hashPassword(currentPassword) });

    const newPassword = randomBytes(6).toString("hex");

    expect(await verifyPassword(connection, user.id, currentPassword)).toBe(true);
    expect(await verifyPassword(connection, user.id, newPassword)).toBe(false);

    const data: ChangePasswordData = {
      currentPassword,
      newPassword,
      newPasswordAgain: newPassword,
    };

    await testClient.put("/api/v1/auth/change-password").send(data).expect(200);

    expect(await verifyPassword(connection, user.id, currentPassword)).toBe(false);
    expect(await verifyPassword(connection, user.id, newPassword)).toBe(true);
  });
  test("Does not change the password if the user got the current password incorrect", async () => {
    const fixtures = new TestFixtures();

    const { connection } = fixtures;
    const user = await fixtures.authenticatedUser;
    const testClient = await fixtures.authenticatedClient;

    const currentPassword = randomBytes(6).toString("hex");

    await updateUser(connection, user.id, { passwordHash: await hashPassword(currentPassword) });

    const newPassword = randomBytes(6).toString("hex");

    const data: ChangePasswordData = {
      currentPassword: "Incorrect",
      newPassword,
      newPasswordAgain: newPassword,
    };

    expect(await verifyPassword(connection, user.id, newPassword)).toBe(false);
    expect(await verifyPassword(connection, user.id, currentPassword)).toBe(true);

    const { body } = await testClient.put("/api/v1/auth/change-password").send(data).expect(400);

    const error = CodeError.expectError(() => {
      throw body.error;
    });

    expect(error.code).toBe(LexiconErrorCode.INVALID_CREDENTIALS);

    expect(await verifyPassword(connection, user.id, newPassword)).toBe(false);
    expect(await verifyPassword(connection, user.id, currentPassword)).toBe(true);
  });
  test("Does not change the password if the user got the new password again incorrect", async () => {
    const fixtures = new TestFixtures();

    const { connection } = fixtures;
    const user = await fixtures.authenticatedUser;
    const testClient = await fixtures.authenticatedClient;

    const currentPassword = randomBytes(6).toString("hex");

    await updateUser(connection, user.id, { passwordHash: await hashPassword(currentPassword) });

    const newPassword = randomBytes(6).toString("hex");

    const data: ChangePasswordData = {
      currentPassword,
      newPassword,
      newPasswordAgain: "incorrect",
    };

    expect(await verifyPassword(connection, user.id, newPassword)).toBe(false);
    expect(await verifyPassword(connection, user.id, currentPassword)).toBe(true);

    const { body } = await testClient.put("/api/v1/auth/change-password").send(data).expect(400);

    const error = CodeError.expectError(() => {
      throw body.error;
    });

    expect(error.code).toBe(LexiconErrorCode.PASSWORDS_DO_NOT_MATCH);

    expect(await verifyPassword(connection, user.id, newPassword)).toBe(false);
    expect(await verifyPassword(connection, user.id, currentPassword)).toBe(true);
  });
});
