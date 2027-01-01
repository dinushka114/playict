/* Quiz questions.
   The FIRST option is always the correct one; the page shuffles them.
   Text that needs translating is written as { en, si }. */
window.TOPICS = {
    num: { en: 'Number systems', si: 'සංඛ්‍යා පද්ධති' },
    logic: { en: 'Logic gates and Boolean algebra', si: 'තාර්කික ද්වාර සහ බූලියානු වීජ ගණිතය' },
    os: { en: 'Operating systems', si: 'මෙහෙයුම් පද්ධති' },
    sheet: { en: 'Spreadsheets', si: 'පැතුරුම්පත්' },
    db: { en: 'Databases and SQL', si: 'දත්ත සමුදා සහ SQL' },
    prog: { en: 'Programming', si: 'ක්‍රමලේඛනය' },
    net: { en: 'Networking', si: 'පරිගණක ජාල' },
    web: { en: 'Web technologies', si: 'වෙබ් තාක්ෂණය' },
    sad: { en: 'System analysis and design', si: 'පද්ධති විශ්ලේෂණය සහ නිර්මාණය' }
};

window.QUIZ = {
    ol: [
        {
            t: 'num',
            q: { en: 'What is the binary number 10110 in decimal?', si: '10110 ද්විමය සංඛ්‍යාව දශමයෙන් කීයද?' },
            o: ['22', '20', '26', '44'],
            w: { en: '16 + 4 + 2 = 22. Add the place values where the bit is 1.', si: '16 + 4 + 2 = 22. බිටුව 1 වන ස්ථානවල අගයන් එකතු කරන්න.' }
        },
        {
            t: 'num',
            q: { en: 'What is the binary number 11111010 in hexadecimal?', si: '11111010 ද්විමය සංඛ්‍යාව ෂඩ්දශමයෙන් කුමක්ද?' },
            o: ['FA', 'AF', 'EA', 'FB'],
            w: { en: 'Split it into fours: 1111 is F and 1010 is A.', si: 'බිටු හතර බැගින් වෙන් කරන්න: 1111 = F, 1010 = A.' }
        },
        {
            t: 'logic',
            q: { en: 'Which gate gives 1 only when both inputs are 0?', si: 'ආදාන දෙකම 0 වන විට පමණක් 1 ලබා දෙන ද්වාරය කුමක්ද?' },
            o: ['NOR', 'NAND', 'OR', 'AND'],
            w: { en: 'NOR is the opposite of OR, so any 1 at the input makes the output 0.', si: 'NOR යනු OR හි ප්‍රතිවිරුද්ධයයි. එබැවින් ආදානයක් 1 වුවහොත් ප්‍රතිදානය 0 වේ.' }
        },
        {
            t: 'os',
            q: { en: 'Which of these is a job of the operating system?', si: 'මේවායින් මෙහෙයුම් පද්ධතියේ කාර්යයක් වන්නේ කුමක්ද?' },
            o: [
                { en: 'Managing memory', si: 'මතකය කළමනාකරණය' },
                { en: 'Making presentation slides', si: 'සමර්පණ කදා සෑදීම' },
                { en: 'Editing photos', si: 'ඡායාරූප සංස්කරණය' },
                { en: 'Calculating exam averages', si: 'විභාග සාමාන්‍ය ගණනය කිරීම' }
            ],
            w: { en: 'The operating system manages memory, processes, files and devices. The others are done by application software.', si: 'මෙහෙයුම් පද්ධතිය මතකය, ක්‍රියායන, ගොනු සහ උපාංග කළමනාකරණය කරයි. අනෙක් ඒවා යෙදුම් මෘදුකාංගවල කාර්යයන් වේ.' }
        },
        {
            t: 'sheet',
            q: { en: 'A1 is 5, A2 is 10 and A3 is 15. What does this formula show?', si: 'A1 = 5, A2 = 10, A3 = 15 වේ. මෙම සූත්‍රයේ ප්‍රතිඵලය කුමක්ද?' },
            c: '=AVERAGE(A1:A3)*2',
            o: ['20', '10', '30', '60'],
            w: { en: 'The average is 30 ÷ 3 = 10, then 10 × 2 = 20.', si: 'සාමාන්‍යය 30 ÷ 3 = 10. ඉන්පසු 10 × 2 = 20.' }
        },
        {
            t: 'db',
            q: { en: 'Which field is the best primary key for a table of students in a school?', si: 'පාසලක සිසුන්ගේ වගුවකට වඩාත් සුදුසු ප්‍රාථමික යතුර කුමක්ද?' },
            o: [
                { en: 'Admission number', si: 'ඇතුළත් වීමේ අංකය' },
                { en: 'Name', si: 'නම' },
                { en: 'Date of birth', si: 'උපන් දිනය' },
                { en: 'Class', si: 'පන්තිය' }
            ],
            w: { en: 'A primary key must be unique. Two students can share a name, birthday or class.', si: 'ප්‍රාථමික යතුර අනන්‍ය විය යුතුය. සිසුන් දෙදෙනෙකුට එකම නම, උපන් දිනය හෝ පන්තිය තිබිය හැක.' }
        },
        {
            t: 'prog',
            q: { en: 'Which flowchart symbol shows a decision?', si: 'ගැලීම් සටහනක තීරණයක් දක්වන සංකේතය කුමක්ද?' },
            o: [
                { en: 'Diamond', si: 'රොම්බසය' },
                { en: 'Rectangle', si: 'සෘජුකෝණාස්‍රය' },
                { en: 'Parallelogram', si: 'සමාන්තරාස්‍රය' },
                { en: 'Oval', si: 'ඕවලය' }
            ],
            w: { en: 'A diamond holds a yes/no question. A rectangle is a process and a parallelogram is input or output.', si: 'රොම්බසය ඔව්/නැත ප්‍රශ්නයක් දක්වයි. සෘජුකෝණාස්‍රය සැකසීමකි, සමාන්තරාස්‍රය ආදාන හෝ ප්‍රතිදානයකි.' }
        },
        {
            t: 'prog',
            q: { en: 'What does this Python program print?', si: 'මෙම Python ක්‍රමලේඛයේ ප්‍රතිදානය කුමක්ද?' },
            c: 'total = 0\nfor i in range(1, 5):\n    total = total + i\nprint(total)',
            o: ['10', '15', '5', '4'],
            w: { en: 'range(1, 5) stops before 5, so it adds 1 + 2 + 3 + 4 = 10.', si: 'range(1, 5) අංක 5ට පෙර නවතී. එබැවින් 1 + 2 + 3 + 4 = 10.' }
        },
        {
            t: 'net',
            q: { en: 'Which device joins different networks and forwards packets using IP addresses?', si: 'විවිධ ජාල සම්බන්ධ කර IP ලිපින මගින් පැකට් යොමු කරන උපාංගය කුමක්ද?' },
            o: [
                { en: 'Router', si: 'මාර්ගකාරකය (Router)' },
                { en: 'Hub', si: 'නාභිය (Hub)' },
                { en: 'Repeater', si: 'පුනර්කාරකය (Repeater)' },
                { en: 'Modem', si: 'මොඩමය (Modem)' }
            ],
            w: { en: 'A router reads the destination IP address and picks the path to the next network.', si: 'මාර්ගකාරකය ගමනාන්ත IP ලිපිනය කියවා ඊළඟ ජාලයට මාර්ගය තෝරයි.' }
        },
        {
            t: 'web',
            q: { en: 'Which HTML tag makes a clickable link?', si: 'ක්ලික් කළ හැකි සබැඳියක් සාදන HTML උසුලනය කුමක්ද?' },
            o: ['<a>', '<link>', '<href>', '<url>'],
            w: { en: 'You write <a href="...">. href is an attribute, and <link> is for things like stylesheets.', si: '<a href="..."> ලෙස ලියයි. href යනු උපලක්ෂණයකි. <link> භාවිත වන්නේ මෝස්තර පත්‍ර වැනි දේටය.' }
        }
    ],
    al: [
        {
            t: 'num',
            q: { en: "What is −5 in 8-bit two's complement?", si: "−5 හි බිටු 8 දෙකේ අනුපූරක (two's complement) නිරූපණය කුමක්ද?" },
            o: ['11111011', '11111010', '10000101', '00000101'],
            w: { en: '5 is 00000101. Flip the bits to get 11111010, then add 1.', si: '5 = 00000101. බිටු මාරු කළ විට 11111010, ඉන්පසු 1ක් එකතු කරන්න.' }
        },
        {
            t: 'logic',
            q: { en: "Simplify A + A'B.", si: "A + A'B සුළු කරන්න." },
            o: ['A + B', 'AB', 'A', 'B'],
            w: { en: "A + A'B = (A + A')(A + B) = A + B.", si: "A + A'B = (A + A')(A + B) = A + B." }
        },
        {
            t: 'logic',
            q: { en: 'In a 3-variable K-map, a group of 4 cells gives a term with how many variables?', si: 'විචල්‍ය 3ක කානෝ සිතියමක කොටු 4ක කාණ්ඩයකින් ලැබෙන පදයේ විචල්‍ය කීයක් තිබේද?' },
            o: ['1', '2', '3', '0'],
            w: { en: 'A group of 4 (2²) removes 2 variables, which leaves 3 − 2 = 1.', si: 'කොටු 4ක (2²) කාණ්ඩයක් විචල්‍ය 2ක් ඉවත් කරයි. ඉතිරිය 3 − 2 = 1.' }
        },
        {
            t: 'os',
            q: { en: 'A system has 16-bit logical addresses and 4 KB pages. How many pages can a process have?', si: 'පද්ධතියක තාර්කික ලිපින බිටු 16ක් වන අතර පිටුවක් 4 KB වේ. ක්‍රියායනයකට තිබිය හැකි උපරිම පිටු ගණන කීයද?' },
            o: ['16', '4', '12', '64'],
            w: { en: '4 KB is 2¹², so the offset takes 12 bits. The other 4 bits number the pages: 2⁴ = 16.', si: '4 KB = 2¹² බැවින් අනුලම්බයට (offset) බිටු 12ක් යයි. ඉතිරි බිටු 4න් පිටු 2⁴ = 16ක් දැක්විය හැක.' }
        },
        {
            t: 'db',
            q: { en: 'A table is in 2NF. What must you remove to bring it to 3NF?', si: 'වගුවක් 2NF හි පවතී. එය 3NF කිරීමට ඉවත් කළ යුත්තේ කුමක්ද?' },
            o: [
                { en: 'Transitive dependencies', si: 'සංක්‍රාන්ති පරායත්තතා (transitive)' },
                { en: 'Partial dependencies', si: 'අර්ධ පරායත්තතා (partial)' },
                { en: 'Repeating groups', si: 'පුනරාවර්තන කාණ්ඩ (repeating groups)' },
                { en: 'Foreign keys', si: 'ආගන්තුක යතුරු (foreign keys)' }
            ],
            w: { en: 'Repeating groups go at 1NF, partial dependencies at 2NF and transitive dependencies at 3NF.', si: '1NF හිදී පුනරාවර්තන කාණ්ඩ ද, 2NF හිදී අර්ධ පරායත්තතා ද, 3NF හිදී සංක්‍රාන්ති පරායත්තතා ද ඉවත් කරයි.' }
        },
        {
            t: 'db',
            q: { en: 'Which keyword fills the gap?', si: 'හිස්තැනට සුදුසු පදය කුමක්ද?' },
            c: 'SELECT dept, COUNT(*)\nFROM staff\nGROUP BY dept\n_____ COUNT(*) > 5;',
            o: ['HAVING', 'WHERE', 'ORDER BY', 'DISTINCT'],
            w: { en: 'HAVING filters groups after GROUP BY. WHERE filters single rows before grouping.', si: 'HAVING මගින් GROUP BY පසු කාණ්ඩ පෙරයි. WHERE මගින් කාණ්ඩ කිරීමට පෙර පේළි පෙරයි.' }
        },
        {
            t: 'prog',
            q: { en: 'What does this Python code print?', si: 'මෙම Python කේතයේ ප්‍රතිදානය කුමක්ද?' },
            c: 'x = [3, 6, 9, 12]\nprint(x[1:3])',
            o: ['[6, 9]', '[3, 6]', '[6, 9, 12]', '[3, 6, 9]'],
            w: { en: 'Indexes start at 0 and the slice stops before index 3, so you get items 1 and 2.', si: 'දර්ශක 0න් ආරම්භ වන අතර දර්ශකය 3ට පෙර නවතී. එබැවින් දර්ශක 1 සහ 2 හි අගයන් ලැබේ.' }
        },
        {
            t: 'net',
            q: { en: 'How many usable host addresses are in a /26 subnet?', si: '/26 උපජාලයක සත්කාරක (host) සඳහා භාවිත කළ හැකි ලිපින කීයද?' },
            o: ['62', '64', '30', '126'],
            w: { en: '32 − 26 = 6 host bits. 2⁶ − 2 = 62, leaving out the network and broadcast addresses.', si: '32 − 26 = සත්කාරක බිටු 6. ජාල ලිපිනය සහ විකාශන ලිපිනය හැර 2⁶ − 2 = 62.' }
        },
        {
            t: 'net',
            q: { en: 'Which OSI layer chooses the route for a packet?', si: 'පැකට්ටුවක මාර්ගය තෝරන OSI ස්ථරය කුමක්ද?' },
            o: [
                { en: 'Network', si: 'ජාල ස්ථරය (Network)' },
                { en: 'Data link', si: 'දත්ත සබැඳි ස්ථරය (Data link)' },
                { en: 'Transport', si: 'ප්‍රවාහන ස්ථරය (Transport)' },
                { en: 'Session', si: 'සැසි ස්ථරය (Session)' }
            ],
            w: { en: 'Routing and IP addressing belong to layer 3, the network layer.', si: 'මාර්ගගත කිරීම සහ IP ලිපින අයත් වන්නේ 3 වන ස්ථරය වන ජාල ස්ථරයටය.' }
        },
        {
            t: 'sad',
            q: { en: 'Which data flow is NOT allowed in a data flow diagram?', si: 'දත්ත ගැලීම් සටහනක (DFD) අවසර නැති දත්ත ගැලීම කුමක්ද?' },
            o: [
                { en: 'Data store to data store', si: 'දත්ත ගබඩාවකින් දත්ත ගබඩාවකට' },
                { en: 'External entity to process', si: 'බාහිර භූතාර්ථයකින් ක්‍රියාවලියකට' },
                { en: 'Process to data store', si: 'ක්‍රියාවලියකින් දත්ත ගබඩාවකට' },
                { en: 'Process to process', si: 'ක්‍රියාවලියකින් ක්‍රියාවලියකට' }
            ],
            w: { en: 'Data cannot move by itself. A process must sit at one end of every data flow.', si: 'දත්තවලට තනිවම ගමන් කළ නොහැක. සෑම දත්ත ගැලීමකම එක් කෙළවරක ක්‍රියාවලියක් තිබිය යුතුය.' }
        }
    ]
};
