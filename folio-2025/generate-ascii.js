const figlet = require('figlet');

figlet.text("NIYAZ'S\nPORTFOLIO", {
    font: 'ANSI Shadow',
}, function(err, data) {
    if (err) {
        console.log('Something went wrong...');
        console.dir(err);
        return;
    }
    console.log(data);
});
