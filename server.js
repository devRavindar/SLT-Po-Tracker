const express = require("express");
const bodyParser = require("body-parser");
const XLSX = require("xlsx");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.post("/savePO", (req, res) => {

    const newData = req.body;
    let workbook;
    let existingData = [];

    try {
        workbook = XLSX.readFile("data.xlsx");
        const sheet = workbook.Sheets["Sheet1"];
        existingData = XLSX.utils.sheet_to_json(sheet);
    } catch {
        workbook = XLSX.utils.book_new();
    }

    existingData.push(newData);

    const newSheet = XLSX.utils.json_to_sheet(existingData);
    workbook.SheetNames = [];
    XLSX.utils.book_append_sheet(workbook, newSheet, "Sheet1");

    XLSX.writeFile(workbook, "data.xlsx");

    res.send("Saved to Excel Successfully");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
