import { formatDate } from "@arkyn/shared";

class FormatDateAdapter {
  static format(date: Date): string {
    return formatDate(date.toISOString().split("T"), "isoDate", "MM-DD-YYYY");
  }
}

export { FormatDateAdapter };
