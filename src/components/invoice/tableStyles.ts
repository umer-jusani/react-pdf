import { StyleSheet } from "@react-pdf/renderer";

export const tableStyles = StyleSheet.create({
  table: {
    width: "100%",
    margin: "20px 0",
    border: "none",
  },
  tableHeader: {
    backgroundColor: "#f3f4f6",
    borderBottomWidth: 1,
    borderBottomColor: "#d1d5db",
  },
  textBold: {
    fontFamily: "Helvetica-Bold",
  },
  td: {
    paddingVertical: 6,
    paddingHorizontal: 5,
    fontSize: 10,
    borderBottomWidth: 0.7,
    borderBottomColor: "#d1d5db",
  },
  tableRow: {
    minHeight: 50,
  },
  totalRow: {
    backgroundColor: "#f9fafb",
    borderTopWidth: 1,
    borderTopColor: "#d1d5db",
    borderBottomWidth: 1,
    borderBottomColor: "#d1d5db",
  },
  rightAlign: {
    textAlign: "right",
  },
});
