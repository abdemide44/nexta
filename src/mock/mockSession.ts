import { mockUser } from "./mockDriveData";

export const mockSession = {
  user: mockUser,
};

export const useMockSession = () => ({
  data: mockSession,
  status: "authenticated" as const,
});

