import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseQuery = fetchBaseQuery({
  baseUrl: "http://localhost:5000/project",
  credentials: "include",
});

export const projectApi = createApi({
  reducerPath: "projectApi",
  baseQuery,
  tagTypes: ["Project"],
  endpoints: (builder) => ({
    // CREATE PROJECT
    createProject: builder.mutation({
      query: ({ workspaceId, data }) => ({
        url: `/create/${workspaceId}`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Project"],
    }),
    // UPDATE PROJECT
    updateProject: builder.mutation({
      query: ({ projectId, data }) => ({
        url: `/update/${projectId}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Project"],
    }),

    getProjectsByWorkspace: builder.query({
      query: (workspaceId) => `/getProjects/${workspaceId}`,
      providesTags: ["Project"],
    }),
  }),
});

export const {
  useCreateProjectMutation,
  useGetProjectsByWorkspaceQuery,
  useUpdateProjectMutation,
} = projectApi;
