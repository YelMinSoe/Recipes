import { UserRepos } from "../../repos/admin/users";

export const UserServices = {
  getAllUser: async () => {
    return await UserRepos.getAllUser();
  },
};
