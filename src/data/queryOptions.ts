import { UseQueryOptions } from "@tanstack/react-query";

export const queryOptions: UseQueryOptions = {
  queryKey: ["X"],
  queryFn: async () => {
    console.log("FETCH DATA");
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return "DATA";
  },
};
