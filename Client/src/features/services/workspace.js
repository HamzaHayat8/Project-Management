import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseQuery = fetchBaseQuery({
  baseUrl: "http://localhost:5000/workspace",
  credentials: "include",
});

export const workspaceApi = createApi({
  reducerPath: "workspaceApi",
  baseQuery,
  tagTypes: ["Workspace"],
  endpoints: (builder) => ({
    createWorkspace: builder.mutation({
      query: (formData) => ({
        url: "/create",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["Workspace"],
    }),

    getworkSpace: builder.query({
      query: () => "/getWork",
      providesTags: ["Workspace"],
    }),
  }),
});

export const {
  useCreateWorkspaceMutation,
  useGetworkSpaceQuery,
} = workspaceApi;
