import moment from "moment";
import { ProfileRepos } from "../repos/profile";
import { UserRepo } from "../repos/user";
import { ProfileDataTypes } from "../types";
import { errorResponse } from "../utils/errorResponse";

export const ProfileServices = {
  build: async (userId: string, displayName: string, gender: string) => {
    const user = await UserRepo.findUserById(userId);
    const profile = await ProfileRepos.getByUserId(userId);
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
    return await ProfileRepos.build(user.id, displayName, gender);
  },
  modify: async (profileData: ProfileDataTypes) => {
    const user = await UserRepo.findUserById(profileData.userId);
    const profile = await ProfileRepos.getByProfileId(profileData.profileId);
    if (!user) {
      throw errorResponse(404, "User not found");
    }
    if (!profile) {
      throw errorResponse(400, "Profile not found.");
    }
    if (user.id !== profile?.userId) {
      throw errorResponse(
        403,
        "You are not authorized to perform this action.",
      );
    }
    const PurifiedProfileData = {
      userId: user.id,
      profileId: profile.id,
      displayName: profileData.displayName,
      gender: profileData.gender,
    };
    return await ProfileRepos.modify(PurifiedProfileData);
  },
  getByUserId: async (userId: string, profileId: string) => {
    const user = await UserRepo.findUserById(userId);
    const profile = await ProfileRepos.getByProfileId(profileId);
    if (!user) {
      throw errorResponse(404, "User not found");
    }
    if (!profile) {
      throw errorResponse(400, "Profile not found.");
    }
    if (user.id !== profile.userId) {
      throw errorResponse(
        403,
        "You are not authorized to perform this action.",
      );
    }
    const userProfile = await ProfileRepos.getByUserId(user.id);
    if (!userProfile) {
      throw errorResponse(400, "Profile not found.");
    }
    const { updatedAt, ...profileData } = userProfile;
    const updatedAtFromNow = moment(userProfile.updatedAt).fromNow();
    return { profileData, updatedAtFromNow };
  },
  drop: async (userId: string, profileId: string) => {
    const user = await UserRepo.findUserById(userId);
    const profile = await ProfileRepos.getByProfileId(profileId);
    if (!user) {
      throw errorResponse(404, "User not found");
    }
    if (!profile) {
      throw errorResponse(400, "Profile not found.");
    }
    if (user.id !== profile.userId) {
      throw errorResponse(
        403,
        "You are not authorized to perform this action.",
      );
    }
    return await ProfileRepos.drop(user.id, profile.id);
  },
};
