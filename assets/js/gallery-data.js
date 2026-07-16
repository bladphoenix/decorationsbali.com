const galleryData = [
    // 1. Flower Pool Decoration (Data lama Anda, 21 gambar)
    ...Array.from({length: 21}, (_, i) => ({
        category: 'flower',
        title: 'Flower Pool Decoration',
        img: `assets/img/flower_pool_decorations/bunga-${i+1}.jpg`
    })),

    // 2. Backdrop Decoration (Asumsi awal 4 gambar)
    ...Array.from({length: 13}, (_, i) => ({
        category: 'backdrop',
        title: 'Backdrop Decoration',
        img: `assets/img/backdrop_decoration/backdrop-${i+1}.jpg`
    })),

    // 3. Gender Reveal
    ...Array.from({length: 1}, (_, i) => ({
        category: 'gender',
        title: 'Gender Reveal',
        img: `assets/img/gender_reveral/gender-${i+1}.jpg`
    })),

    // 4. Letter Lights
    ...Array.from({length: 4}, (_, i) => ({
        category: 'letter',
        title: 'Letter Lights',
        img: `assets/img/letter_lights/letter-${i+1}.jpg`
    })),

    // 5. Number Lights
    ...Array.from({length: 13}, (_, i) => ({
        category: 'number',
        title: 'Number Lights',
        img: `assets/img/number_lights/number-${i+1}.jpg`
    })),

    // 6. Pool Decoration
    ...Array.from({length: 12}, (_, i) => ({
        category: 'pool',
        title: 'Pool Decoration',
        img: `assets/img/pool_decoration/pool-${i+1}.jpg`
    })),

    // 7. Proposal Decoration
    ...Array.from({length: 7}, (_, i) => ({
        category: 'proposal',
        title: 'Proposal Decoration',
        img: `assets/img/proposal_decoration/proposal-${i+1}.jpg`
    })),

    // 8. Room Decoration
    ...Array.from({length: 9}, (_, i) => ({
        category: 'room',
        title: 'Room Decoration',
        img: `assets/img/room_decoration/room-${i+1}.jpg`
    })),

    // 9. Standing Number
    ...Array.from({length: 9}, (_, i) => ({
        category: 'standing',
        title: 'Standing Number',
        img: `assets/img/standing_number/standing-${i+1}.jpg`
    })),

    // 10. Table Decoration
    ...Array.from({length: 1}, (_, i) => ({
        category: 'table',
        title: 'Table Decoration',
        img: `assets/img/table_decoration/table-${i+1}.jpg`
    }))
];