import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseQuery = fetchBaseQuery({
  baseUrl: "http://localhost:5000/task",
  credentials: "include",
});
export const taskApi = createApi({
  reducerPath: "taskApi",
  baseQuery,
  tagTypes: ["Tasks"],
  endpoints: (builder) => ({
    getTasks: builder.query({
      query: (projectId) => `/project/${projectId}`,
      providesTags: ["Tasks"],
    }),

    createTask: builder.mutation({
      query: ({ projectId, ...body }) => ({
        url: `/create/${projectId}`,
        method: "POST",
        body,
      }),
      invalidatesTags: ["Tasks"], // 🔥 KEY LINE
    }),
  }),
});

export const { useCreateTaskMutation, useGetTasksQuery } = taskApi;
