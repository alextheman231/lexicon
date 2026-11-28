import type { CreateUserData as CreateUserDataModel, User, UserState } from "@lexicon/models";

import type { Connection } from "src/database/connection";

import { az } from "@alextheman/utility";
import z from "zod";

import insertUser from "src/models/users/insertUser";
import insertUserStateHistory from "src/models/users/insertUserStateHistory";

export type CreateUserData = Omit<CreateUserDataModel, "dateOfBirth" | "persistDateOfBirth"> & {
  dateOfBirth?: Date;
  state: UserState;
};

async function createUser(connection: Connection, data: CreateUserData): Promise<User> {
  const user = await insertUser(connection, {
    ...data,
    dateOfBirth: data.dateOfBirth?.toISOString(),
  });

  await insertUserStateHistory(connection, {
    userId: user.id,
    state: user.state,
    updatedById: null,
  });

  return { ...user, dateOfBirth: az.with(z.coerce.date().nullable()).parse(user.dateOfBirth) };
}

export default createUser;
