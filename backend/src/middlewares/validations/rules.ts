import { body, param, query } from "express-validator";
import { escape } from "node:querystring";

export const createRecipe = [
  body("title", "Invalid title")
    .trim()
    .notEmpty()
    .withMessage("Title is required")
    .isString()
    .withMessage("Title can not be numbers")
    .isLength({ max: 200 })
    .withMessage("Title must be less than 200 characters"),
  body("content", "Invalid content")
    .trim()
    .notEmpty()
    .withMessage("Content is required")
    .isString()
    .withMessage("Content can not be numbers")
    .isLength({ max: 10000 })
    .withMessage("Content is too long"),
  body("ingredients", "Invalid ingredients")
    .notEmpty()
    .withMessage("Ingredients are required")
    .toArray()
    .isArray({ min: 1, max: 50 })
    .withMessage("Ingredients must have 1 to 50 items"),

  body("ingredients.*")
    .isString()
    .withMessage("Each ingredient cannot be numbers")
    .trim()
    .notEmpty()
    .withMessage("Ingredient cannot be empty")
    .isLength({ max: 100 })
    .withMessage("Each ingredient must be at most 100 characters"),
  body("status", "Invalid status")
    .trim()
    .isIn(["PENDING", "PUBLISH", "DRAFT"])
    .withMessage("It can accept only PENDING or PUBLISH or DRAFT. ")
    .optional(),
  body("categoryId")
    .trim()
    .notEmpty()
    .withMessage("Category ID is required!")
    .isUUID()
    .escape(),
];
export const updateRecipe = [
  body("postId")
    .trim()
    .notEmpty()
    .withMessage("Post id is required")
    .isUUID()
    .withMessage("Invalid ID"),
  body("title", "Invalid title")
    .trim()
    .notEmpty()
    .withMessage("Title is required")
    .isString()
    .withMessage("Title can not be numbers")
    .isLength({ max: 200 })
    .withMessage("Title must be less than 200 characters"),
  body("content", "Invalid content")
    .trim()
    .notEmpty()
    .withMessage("Content is required")
    .isString()
    .withMessage("Content can not be numbers")
    .isLength({ max: 10000 })
    .withMessage("Content is too long"),
  body("ingredients", "Invalid ingredients")
    .notEmpty()
    .withMessage("Ingredients are required")
    .toArray()
    .isArray({ min: 1, max: 50 })
    .withMessage("Ingredients must have 1 to 50 items"),

  body("ingredients.*")
    .isString()
    .withMessage("Each ingredient cannot be numbers")
    .trim()
    .notEmpty()
    .withMessage("Ingredient cannot be empty")
    .isLength({ max: 100 })
    .withMessage("Each ingredient must be at most 100 characters"),
  body("status", "Invalid status")
    .trim()
    .isIn(["PENDING", "PUBLISH", "DRAFT"])
    .withMessage("It can accept only PENDING or PUBLISH or DRAFT. ")
    .optional(),
];

export const idValidator = [param("id").isUUID().withMessage("Invalid ID")];
export const idValidatorOnBody = [
  body("postId")
    .trim()
    .notEmpty()
    .withMessage("Post id is required")
    .isUUID()
    .withMessage("Invalid id"),
];

export const recipeListValidator = [
  query("cursor").optional().isUUID().withMessage("Invalid cursor"),
  query("limit")
    .optional()
    .isInt({ min: 5, max: 20 })
    .withMessage("Invalid limit"),
  query("searchQuery", "Invalid search query").optional().trim().escape(),
];

// Post on save
export const postOnSaveValidator = [
  body("postId")
    .trim()
    .notEmpty()
    .withMessage("Post id is required")
    .isUUID()
    .withMessage("Invalid id"),
];

// Admin
export const modifyUserValidator = [
  body("userId", "Inavalid user id.")
    .trim()
    .notEmpty()
    .withMessage("User id is required.")
    .escape(),
  body("status")
    .trim()
    .notEmpty()
    .withMessage("Status is required.")
    .isIn(["BANNED", "ACTIVE"])
    .withMessage("It can accept only BANNED or ACTIVE."),
];
export const getUserListValidator = [
  query("cursor", "Invalid cursor").optional(),
  query("limit").optional().isInt({ gt: 9 }).withMessage("Invalid limit"),
  query("searchQuery", "Invalid search query").optional().trim().escape(),
];
export const getPostListValidator = [
  query("cursor", "Invalid cursor").optional(),
  query("limit")
    .optional()
    .isInt({ min: 10, max: 20 })
    .withMessage("Invalid limit"),
  query("searchQuery", "Invalid search query").optional().trim().escape(),
];
export const builProfileValidator = [
  body("displayName", "Invalid display name.")
    .trim()
    .notEmpty()
    .withMessage("Display name is required!")
    .isLength({ min: 1, max: 50 })
    .withMessage("Display name must be between 1 and 50 characters."),
  body("gender", "Invalid gender.")
    .trim()
    .notEmpty()
    .withMessage("Gender is required!")
    .isIn(["Male", "Female", "Other"])
    .withMessage("Invalid gender."),
];

export const modifyProfile = [
  body("profileId", "Invalid profile id")
    .trim()
    .notEmpty()
    .withMessage("Profile id is required.")
    .isUUID()
    .escape(),
  body("displayName", "Invalid display name.")
    .trim()
    .notEmpty()
    .withMessage("Display name is required!")
    .isLength({ min: 1, max: 50 })
    .withMessage("Display name must be between 1 and 50 characters."),
  body("gender", "Invalid gender.")
    .trim()
    .notEmpty()
    .withMessage("Gender is required!")
    .isIn(["Male", "Female", "Other"])
    .withMessage("Invalid gender."),
];
export const getByUserId = [
  body("profileId", "Invalid profile id")
    .trim()
    .notEmpty()
    .withMessage("Profile id is required.")
    .isUUID()
    .escape(),
];
export const drop = [
  body("profileId", "Invalid profile id")
    .trim()
    .notEmpty()
    .withMessage("Profile id is required.")
    .isUUID()
    .escape(),
];

export const like = [
  body("postId")
    .trim()
    .notEmpty()
    .withMessage("Post id is required")
    .isUUID()
    .withMessage("Invalid id"),
];
export const unlike = [
  body("postId")
    .trim()
    .notEmpty()
    .withMessage("Post id is required")
    .isUUID()
    .withMessage("Invalid id"),
];

export const modifyStatus = [
  body("postId", "Inavalid post id.")
    .trim()
    .notEmpty()
    .withMessage("Post id is required.")
    .escape(),
  body("status")
    .trim()
    .notEmpty()
    .withMessage("Status is required.")
    .isIn(["BANNED", "PUBLISH"])
    .withMessage("It can accept only BANNED or PUBLISH."),
];

export const CategoryRules = {
  build: [
    body("name", "Invalid name.")
      .isString()
      .withMessage("Name must be characters.")
      .trim()
      .notEmpty()
      .withMessage("Name is required!")
      .isLength({ min: 3, max: 20 })
      .withMessage("Name is too long."),
  ],
  edit: [
    body("categoryId", "Invalid id")
      .trim()
      .isUUID()
      .notEmpty()
      .withMessage("Category ID is required!")
      .escape(),
  ],
  modify: [
    body("categoryId")
      .trim()
      .notEmpty()
      .withMessage("Category ID is required!")
      .isUUID()
      .escape(),
    body("name", "Invalid name.")
      .isString()
      .withMessage("Name must be characters.")
      .trim()
      .notEmpty()
      .withMessage("Name is required!")
      .isLength({ min: 3, max: 20 })
      .withMessage("Name is too long."),
  ],
  drop: [
    body("categoryId")
      .trim()
      .notEmpty()
      .withMessage("Category ID is required!")
      .isUUID()
      .withMessage("Invalid id")
      .escape(),
  ],
};
