/* ============================================================
   YOUR DETAILS: edit this file, save, and refresh the page.
   Anything left as '' stays hidden on the site.
   ============================================================ */
window.PLAYICT = {
    showSinhala: false,  // change to true to bring back the Sinhala version and its button

    whatsapp: '94763538804',        // digits only, starting with 94, e.g. '947XXXXXXXX'
    phoneDisplay: '076 353 8804',    // how the number should look, e.g. '07X XXX XXXX'
    email: 'dinuxlabs@gmail.com',
    town: 'Matale',

    tutor: {
        name: 'Dinushka Piyumal',
        qualification: 'BSc in IT, specialising in Software Engineering',
        photo: 'tutor.webp'  // put the picture in this folder, e.g. 'tutor.jpg'
    },

    maxStudents: '10',   // largest batch size

    fees: {              // per month, e.g. 'Rs. 2,500'
        ol: 'Rs. 1,500',
        al: 'Rs. 2,300'
    },

    batches: [
        { level: 'ol', en: 'O/L Grade 10', si: 'O/L 10 ශ්‍රේණිය' },
        { level: 'ol', en: 'O/L Grade 11', si: 'O/L 11 ශ්‍රේණිය' },
        { level: 'al', en: 'A/L 2027 Revision', si: 'A/L 2027 පුනරීක්ෂණ' },
        { level: 'al', en: 'A/L 2028 Theory', si: 'A/L 2028 න්‍යාය' },
        { level: 'al', en: 'A/L 2029 New Batch', si: 'A/L 2029 නව කණ්ඩායම' }
    ],

    timetableConfirmed: true,  // false shows a note saying the times are examples
    // day: 0 = Monday ... 6 = Sunday.
    // Optional: add  place: 'zoom'  or  place: 'both'  (class or Zoom) to show where it runs
    timetable: [
        { day: 1, level: 'ol', en: 'O/L Grade 10', si: 'O/L 10 ශ්‍රේණිය', time: '6:00 – 8:00 PM', place: 'both' },
        { day: 2, level: 'al', en: 'A/L', si: 'A/L', time: '6:00 – 8:00 PM', place: 'both' },
        { day: 3, level: 'ol', en: 'O/L Grade 11', si: 'O/L 11 ශ්‍රේණිය', time: '6:00 – 8:00 PM', place: 'both' },
        { day: 4, level: 'al', en: 'A/L', si: 'A/L', time: '6:00 – 8:00 PM', place: 'both' }
    ]
};
