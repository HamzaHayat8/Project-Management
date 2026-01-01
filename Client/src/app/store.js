import { configureStore } from "@reduxjs/toolkit";
import WorkspaceSlice from "../features/workspaceSlice";
import authSlice from "../features/authSlice";
import { loginApi } from "../features/services/login";
import { workspaceApi } from "../features/services/workspace";
import { projectApi } from "../features/services/createproject";
import { taskApi } from "../features/services/createtasks";

export const store = configureStore({
  reducer: {
    auth: authSlice,
    workspace: WorkspaceSlice,
    [loginApi.reducerPath]: loginApi.reducer,
    [workspaceApi.reducerPath]: workspaceApi.reducer,
    [projectApi.reducerPath]: projectApi.reducer,
    [taskApi.reducerPath]: taskApi.reducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      loginApi.middleware,
      workspaceApi.middleware,
      projectApi.middleware,
      taskApi.middleware
    ),
});
