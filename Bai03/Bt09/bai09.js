
const { MongoClient } = require('mongodb');

const url = 'mongodb://127.0.0.1:27017';
const client = new MongoClient(url);

async function main() {
    try {
        await client.connect();

        console.log('KET NOI MONGODB THANH CONG!');
        console.log('Ho ten: Vo Duy Anh');
        console.log('Ma sinh vien: CDCNTT18A04');
        console.log('Lop: CNTT18A');

        const db = client.db('qlsinhvien');
        const collection = db.collection('students_test');

        // Lam sach collection de chay lai bai tap
        await collection.deleteMany({});

        // Them danh sach sinh vien cua bai tap
        const students = [
            { masv: 'CDCNTT18A04', hoten: 'Vo Duy Anh', tuoi: 20, diem: 8.5 },
            { masv: 'SV002', hoten: 'Tran Thi Binh', tuoi: 21, diem: 4.5 },
            { masv: 'SV003', hoten: 'Le Van Cuong', tuoi: 20, diem: 7 },
            { masv: 'SV004', hoten: 'Pham Thi Dung', tuoi: 19, diem: 3.5 },
            { masv: 'SV005', hoten: 'Hoang Van Em', tuoi: 22, diem: 6.5 }
        ];

        const insertResult = await collection.insertMany(students);
        console.log('\nSo sinh vien da them:', insertResult.insertedCount);

        // Xoa sinh vien theo ma sinh vien cua ban
        const deleteOneResult = await collection.deleteOne({
            masv: 'CDCNTT18A04'
        });

        console.log('So sinh vien bi xoa bang deleteOne():',
            deleteOneResult.deletedCount);

        // Xoa cac sinh vien co diem duoi 5
        const deleteManyResult = await collection.deleteMany({
            diem: { $lt: 5 }
        });

        console.log('So sinh vien bi xoa bang deleteMany():',
            deleteManyResult.deletedCount);

        // Hien thi danh sach sinh vien con lai
        const remainingStudents = await collection.find({}).toArray();

        console.log('\nDANH SACH SINH VIEN CON LAI:');
        console.log(remainingStudents);

    } catch (error) {
        console.error('Loi:', error);
    } finally {
        await client.close();
    }
}

main();
