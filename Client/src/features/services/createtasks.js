import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseQuery = fetchBaseQuery({
  baseUrl: "http://localhost:5000/task",
  credentials: "include",
});

export const taskApi = createApi({
  reducerPath: "taskApi",
  baseQuery,
  endpoints: (builder) => ({
    createTask: builder.mutation({
      query: ({ projectId, ...body }) => ({
        url: `/create/${projectId}`,
        method: "POST",
        body,
      }),
    }),
  }),
});

export const { useCreateTaskMutation } = taskApi;
