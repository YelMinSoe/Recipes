import { ProfileRepos } from "../repos/profile";
import { UserRepo } from "../repos/user";
import { errorResponse } from "../utils/errorResponse";

export const ProfileServices = {
  build: async (userId: string, displayName: string, gender: string) => {
    const user = await UserRepo.findUserById(userId);
    const profile = await ProfileRepos.getByUser(userId);
    if (!user) {
      throw errorResponse(404, "User not found");
    }
    if (user.id !== userId) {
      throw errorResponse(
        403,
        "You are not authorized to perform this action.",
      );
    }
    if (profile) {
      throw errorResponse(
        400,
        "You have already create profile. Please update it.",
      );
    }
    return await ProfileRepos.build(userId, displayName, gender);
  },
};
