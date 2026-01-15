import { v } from "convex/values";
import { mutation } from "./_generated/server";

export const updateUser = mutation({
  args: {
    name: v.string(),
    email: v.string(),
    userId: v.string(),
  },
  handler: async (ctx, args) => {
    const user = await ctx.db
      .query("users")
      .withIndex("by_user_id", (q) => q.eq("userId", args.userId))
      .first();

    if (!user) {
      await ctx.db.insert("users", {
        name: args.name,
        email: args.email,
        userId: args.userId,
      });
    }
  },
});
