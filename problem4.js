/** Problem 04 - (Delete / Store) */
var fileName = "pdfData.jpg";
//write your code here
if (fileName.endsWith('.pdf') || fileName.endsWith('.docx') || fileName[0] === '#') {
    console.log('Store');
}
else {
    console.log('Delete');
}