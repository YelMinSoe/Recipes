import { AdminUserRepos } from "../../repos/admin/users";
import { UserRepo } from "../../repos/user";
import { UserStatusTypes } from "../../types";
import { errorResponse } from "../../utils/errorResponse";

export const AdminUserServices = {
  getUserList: async (
    limit: number,
    lastCursor: string,
    searchQuery: string,
    userId: string,
  ) => {
    const user = await UserRepo.findUserById(userId);
    if (!user || user.role !== "ADMIN") {
      throw errorResponse(403, "User not found or something went wrong.");
    }

    const users = await AdminUserRepos.getUserList(
      limit,
      lastCursor,
      searchQuery,
    );
    const hasNextPage = users.length > limit;
    if (hasNextPage) users.pop();

    const newCursor = users.length > 0 ? users[users.length - 1].id : null;

    return { users, hasNextPage, newCursor };
  },
  modifyUserByAdmin: async (userId: string, status: UserStatusTypes) => {
    const user = await UserRepo.findUserById(userId);
    if (!user) {
      throw errorResponse(404, "User not found.");
    }
    if (user.role === "ADMIN") {
      throw errorResponse(400, "You cannot modify by yourself");
    }
    if (user.userStatus === status) {
      throw errorResponse(400, `User is already ${user.userStatus}.`);
    }
    return await AdminUserRepos.modifyUserByAdmin(userId, status);
  },
};
