import { CategoryRepos } from "../../repos/admin/category";
import { UserRepo } from "../../repos/user";
import { errorResponse } from "../../utils/errorResponse";

export const CategoryServices = {
  build: async (userId: string, name: string) => {
    const user = await UserRepo.findUserById(userId);
    if (!user) throw errorResponse(404, "User not found");
    if (user?.role !== "ADMIN") {
      throw errorResponse(403, "This action is not allowed.");
    }
    const formattedName = name.trim().replace(/\s+/g, " "); // eg "ye      min" => "ye min"
    const category = await CategoryRepos.findByName(formattedName);
    if (category) {
      throw errorResponse(400, "Category name have already exist.");
    }

    return await CategoryRepos.build(formattedName);
  },
  edit: async (userId: string, categoryId: string) => {
    const user = await UserRepo.findUserById(userId);
    if (!user) throw errorResponse(404, "User not found");
    if (user?.role !== "ADMIN") {
      throw errorResponse(403, "This action is not allowed.");
    }
    const category = await CategoryRepos.edit(categoryId);
    if (!category) {
      throw errorResponse(404, "Category not found");
    }
    return { category };
  },
  modify: async (userId: string, categoryId: string, name: string) => {
    const user = await UserRepo.findUserById(userId);
    const category = await CategoryRepos.findById(categoryId);
    if (!user) throw errorResponse(404, "User not found");
    if (user?.role !== "ADMIN") {
      throw errorResponse(403, "This action is not allowed.");
    }
    if (!category) throw errorResponse(404, "Category not found");
    return await CategoryRepos.modify(category.id, name);
  },
  drop: async (userId: string, categoryId: string) => {
    const user = await UserRepo.findUserById(userId);
    const category = await CategoryRepos.findById(categoryId);
    if (!user) throw errorResponse(404, "User not found");
    if (user?.role !== "ADMIN") {
      throw errorResponse(403, "This action is not allowed.");
    }
    if (!category) throw errorResponse(404, "Category not found");
    return await CategoryRepos.drop(category.id);
  },
};
