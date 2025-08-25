export type SessionStatus = "scheduled" | "completed" | "cancelled";

export type Session = {
  id: string;
  title: string;
  summary: string;
  description: string;
  date: string;
  image: string;
  duration: number;
};

export type NewSession = Omit<Session, "id" | "status"> & {
  status?: SessionStatus;
};
export type SessionFilter = "all" | SessionStatus;
