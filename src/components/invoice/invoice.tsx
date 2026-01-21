import {
  Page,
  Text,
  View,
  Document,
  PDFViewer,
  pdf,
} from "@react-pdf/renderer";
import { styles } from "./style";
import { TD, TR } from "@ag-media/react-pdf-table";
import { tableData } from "./data";
import CustomTable from "./Table";
import { tableStyles } from "./tableStyles";

export default function Invoice2() {
  const InvoicePDF = () => (
    <Document>
      <Page size="A4" orientation="landscape" style={styles.page}>
        <View style={styles.header}>
          <View>
            <Text style={[styles.title, styles.textBold]}>INVOICE</Text>
            <Text>Invoice #INV-2024-001</Text>
          </View>
          <View style={styles.spaceY}>
            <Text style={styles.textBold}>Company Name</Text>
            <Text>123 Business Street</Text>
            <Text>City, State 12345</Text>
          </View>
        </View>

        <View style={styles.spaceY}>
          <Text style={[styles.billTo, styles.textBold]}>Bill To:</Text>
          <Text>Client Name</Text>
          <Text>Client Address</Text>
          <Text>City, State ZIP</Text>
        </View>

        {/* Render the table */}
        <CustomTable
          headers={[
            "Thumbnail",
            "Product Name",
            "Variation",
            "Quantity",
            "Price",
            "Total",
            "Shelf Life",
            "CBM",
            "Weight",
            "Note",
          ]}
          weightings={[1, 3, 1, 1, 0.8, 1, 1, 0.5, 1.2, 1]}
        >
          {tableData.map((item, index) => (
            <TR key={index} wrap={false}>
              <TD style={tableStyles.td}>
                <View style={styles.thumbnail}>
                  {/* Placeholder for thumbnail - you can add Image component here */}
                </View>
              </TD>
              <TD style={tableStyles.td}>
                <Text>{item.productName}</Text>
              </TD>
              <TD style={tableStyles.td}>{item.variation}</TD>
              <TD style={tableStyles.td}>{item.quantity}</TD>
              <TD style={tableStyles.td}>{item.price}</TD>
              <TD style={tableStyles.td}>{item.total}</TD>
              <TD style={tableStyles.td}>{item.shelfLife}</TD>
              <TD style={tableStyles.td}>{item.cbm}</TD>
              <TD style={tableStyles.td}>{item.weight}</TD>
              <TD style={tableStyles.td}>{item.note}</TD>
            </TR>
          ))}
          {/* Total Row - Static */}
          <TR wrap={false}>
            <TD style={[tableStyles.td, tableStyles.totalRow]}>
              <Text></Text>
            </TD>
            <TD style={[tableStyles.td, tableStyles.totalRow]}>
              <Text></Text>
            </TD>
            <TD style={[tableStyles.td, tableStyles.totalRow]}>
              <Text style={styles.textBold}>Total</Text>
            </TD>
            <TD style={[tableStyles.td, tableStyles.totalRow]}>
              <View style={{ flexDirection: "row", justifyContent: "flex-end" }}>
                <Text style={styles.textBold}>426</Text>
              </View>
            </TD>
            <TD style={[tableStyles.td, tableStyles.totalRow]}>
              <Text>-</Text>
            </TD>
            <TD style={[tableStyles.td, tableStyles.totalRow]}>
              <View style={{ flexDirection: "row", justifyContent: "flex-end" }}>
                <Text style={styles.textBold}>$12,892.200</Text>
              </View>
            </TD>
            <TD style={[tableStyles.td, tableStyles.totalRow]}>
              <Text>-</Text>
            </TD>
            <TD style={[tableStyles.td, tableStyles.totalRow]}>
              <View style={{ flexDirection: "row", justifyContent: "flex-end" }}>
                <Text style={styles.textBold}>5.89</Text>
              </View>
            </TD>
            <TD style={[tableStyles.td, tableStyles.totalRow]}>
              <View style={{ flexDirection: "row", justifyContent: "flex-end" }}>
                <Text style={styles.textBold}>3,009.790 KG</Text>
              </View>
            </TD>
            <TD style={[tableStyles.td, tableStyles.totalRow]}>
              <Text>-</Text>
            </TD>
          </TR>
        </CustomTable>



      </Page>
    </Document>
  );
  const handleOpenPDF = async () => {
    const blob = await pdf(<InvoicePDF />).toBlob();
    const url = URL.createObjectURL(blob);
    window.open(url, "_blank");
  };

  return (
    <div className="max-w-2xl mx-auto my-10">
      <div className="w-full h-[500px]">
        <PDFViewer width="100%" height="100%">
          <InvoicePDF />
        </PDFViewer>
      </div>
      <div className="mt-6 flex justify-center">
        <button
          onClick={handleOpenPDF}
          className="flex items-center bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition duration-300"
        >
          Open PDF in New Tab
        </button>
      </div>
    </div>
  );
}
