export interface Note {
  id: string;
  title: string;
  content: string;
  tag: string;
}

export interface newNoteBody {
  title: string;
  content?: string;
  tag: "Todo" | "Work" | "Personal" | "Meeting" | "Shopping";
}
