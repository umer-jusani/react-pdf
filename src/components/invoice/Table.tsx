import { ReactNode } from "react";
import { Table as PDFTable, TD, TH } from "@ag-media/react-pdf-table";
import { tableStyles } from "./tableStyles";

interface CustomTableProps {
    headers: string[];
    weightings: number[];
    children: ReactNode;
}

export default function CustomTable({
    headers,
    weightings,
    children,
}: CustomTableProps) {
    return (
        <PDFTable style={tableStyles.table} weightings={weightings}>
            <TH style={[tableStyles.tableHeader, tableStyles.textBold]} fixed>
                {headers.map((header, index) => (
                    <TD key={index} style={tableStyles.td}>
                        {header}
                    </TD>
                ))}
            </TH>
            {children}
        </PDFTable>
    );
}
