import { AdminUserRepos } from "../../repos/admin/users";
import { UserRepo } from "../../repos/user";
import { UserStatusTypes } from "../../types";
import { errorResponse } from "../../utils/errorResponse";

export const AdminUserServices = {
  getAllUser: async () => {
    return await AdminUserRepos.getAllUser();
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
