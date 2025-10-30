// Redux state types

export interface Prize {
  id: number;
  name: string;
  total_quantity: number;
  notes: string;
}

export interface Winner {
  id: number;
  prize_id: number;
  employee_info: string; // Format: "員工編號/員工姓名"
  registered_at: string; // ISO datetime string
}

export interface PrizeWithWinnerCount extends Prize {
  registered_count: number;
  remaining: number;
}

export interface WinnerWithPrize extends Winner {
  prize_name: string;
}

export interface PrizesState {
  prizes: Prize[];
  loading: boolean;
  error: string | null;
}

export interface WinnersState {
  winners: Winner[];
  loading: boolean;
  error: string | null;
}
