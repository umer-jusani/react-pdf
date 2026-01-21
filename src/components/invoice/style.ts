import { StyleSheet } from "@react-pdf/renderer";

export const styles = StyleSheet.create({
  page: {
    backgroundColor: "#fff",
    color: "#262626",
    fontFamily: "Helvetica",
    fontSize: "12px",
    padding: "30px 50px",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
  },
  textBold: {
    fontFamily: "Helvetica-Bold",
  },
  spaceY: {
    display: "flex",
    flexDirection: "column",
    gap: "2px",
  },
  billTo: {
    marginBottom: 10,
  },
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
  td: {
    paddingVertical: 6,
    paddingHorizontal: 5,
    fontSize: 10,
    borderBottomWidth: 0.7,
    borderBottomColor: "#d1d5db",
  },
  tableRow: {
    break: false,
    minHeight: 50,
  },
  thumbnail: {
    width: 40,
    height: 40,
    backgroundColor: "#e5e7eb",
    borderRadius: 4,
  },
  productName: {
    fontSize: 9,
    lineHeight: 1.4,
    width: 180,
  },
  totals: {
    display: "flex",
    alignItems: "flex-end",
  },
});
