const express = require('express');
const cors = require('cors');
const fs = require('fs');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req,res)=>{
    res.send('School ERP Backend Running');
});

// Result Search
app.get('/result/:roll', (req,res)=>{
    const students = JSON.parse(
        fs.readFileSync('students.json')
    );

    const student = students.find(
        s => s.roll === req.params.roll
    );

    if(student){
        res.json(student);
    }else{
        res.status(404).json({
            message:'Student not found'
        });
    }
});

// Fee Status
app.get('/fee/:roll', (req,res)=>{
    const fees = JSON.parse(
        fs.readFileSync('fees.json')
    );

    const fee = fees.find(
        f => f.roll === req.params.roll
    );

    if(fee){
        res.json(fee);
    }else{
        res.status(404).json({
            message:'Fee record not found'
        });
    }
});

// Admission Save

app.post('/admission', (req,res)=>{

    const admissions = JSON.parse(
        fs.readFileSync('admissions.json')
    );

    admissions.push(req.body);

    fs.writeFileSync(
        'admissions.json',
        JSON.stringify(admissions,null,2)
    );

    res.json({
        message:'Admission Saved Successfully'
    });

});

// Save Notice

 app.post('/notice',(req,res)=>{

    const notices=
    JSON.parse(
    fs.readFileSync('notices.json')
    );

    notices.push(req.body);

    fs.writeFileSync(
    'notices.json',
    JSON.stringify(notices,null,2)
    );

    res.json({
    message:'Notice Saved Successfully'
    });

});
// Get Notices

 app.get('/notices',(req,res)=>{

    const notices =
    JSON.parse(
    fs.readFileSync('notices.json')
    );

    res.json(notices);

});

 app.listen(3000, ()=>{
    console.log('Server Running On Port 3000');
});
