function petersonMulti() {
    let flag = [false, false];
    let turn = 0;
    let criticalSection = [];

    function process(id, times) {
        let other = 1 - id;
        for (let t = 0; t < times; t++) {
            flag[id] = true;
            turn = other;
            while (flag[other] && turn === other);
            criticalSection.push(`Process ${id} enters CS (iteration ${t + 1})`);
            flag[id] = false;
        }
    }

    let rounds = 5;
    for (let r = 0; r < rounds; r++) {
        process(0, 1);
        process(1, 1);
    }

    console.log("Critical Section Execution Order:");
    console.log(criticalSection.join("\n"));
}

petersonMulti();


function peterson() {
    let flag = [false, false];
    let turn = 0;
    let criticalSection = [];

    function process(id) {
        let other = 1 - id;
        flag[id] = true;
        turn = other;
        while (flag[other] && turn === other);
        criticalSection.push(`Process ${id} in Critical Section`);
        flag[id] = false;
    }

    process(0);
    process(1);

    console.log("Critical Section Execution Order:");
    console.log(criticalSection.join("\n"));
}

peterson();
