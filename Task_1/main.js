
    let f1 = document.forms.f1;
    let input = document.getElementById('i1');
    let list = document.getElementsByClassName("list")[0];

    function renderList() {
        let pairList = JSON.parse(localStorage.getItem('list')) || [];
        list.innerHTML = '';
        pairList.forEach(pair => {
            let listEntry = document.createElement("li");
            listEntry.innerText = `${pair.name}=${pair.value}`;
            list.appendChild(listEntry);
        });
    }
    renderList();


    // -----------------Validation when entering <name>=<value> pair-------------------
    input.addEventListener('input', () => {
        if (!(input.value.match(/^([a-zA-Z][a-zA-Z0-9]+)\s*=\s*([a-zA-Z0-9]+)$/))) {
             input.style.outlineColor = "red";
         } else {
            input.style.outlineColor = "green";
        }
    })

    // -------------------Adding <name>=<value> pairs into the list---------------------
    f1.onsubmit = function(ev) {
        ev.preventDefault();

        if (!(input.value.match(/^([a-zA-Z][a-zA-Z0-9]+)\s*=\s*([a-zA-Z0-9]+)$/))) {
            input.classList.add('not-validated');
            throw new Error("wrong entry format");
        } else {
            let newValue = input.value.replace(/\s+/g, '')
            input.classList.remove('not-valid');
            f1.reset();

            let split = newValue.split('=');
            let pair = {name: split[0], value: split[1]};
            console.log(pair);

            let pairList = JSON.parse(localStorage.getItem('list')) || [];
            let existingItem = pairList.find(item => item.name === pair.name);

            if (existingItem) {
                existingItem.value = pair.value;
            } else {
                pairList.push(pair);
            }

            localStorage.setItem('list', JSON.stringify(pairList));
            console.log(pairList);

            renderList();
        }
    }

    // -------------------------Sorting by Name------------------------------------------
    let b1 = document.getElementById('b1');
    b1.addEventListener('click', function(ev) {
        ev.preventDefault();

        let pairList = JSON.parse(localStorage.getItem('list')) || [];
            pairList.sort((a, b) => {
                if (a.name > b.name) {
                    return 1;
                }
                if (a.name < b.name) {
                    return -1;
                }
                if (a.name === b.name) {
                    return 0;
                }
            })
            console.log(pairList);
            localStorage.setItem('list', JSON.stringify(pairList));

            renderList();
    })

    // ------------------------Sorting by Value------------------------------------------
    let b2 = document.getElementById('b2');

    b2.addEventListener('click', function(ev) {
        ev.preventDefault();
        let pairList = JSON.parse(localStorage.getItem('list')) || [];
        pairList.sort((a, b) => {
            if (a.value > b.value) {
                return 1;
            }
            if (a.value < b.value) {
                return -1;
            }
            if (a.value === b.value) {
                return 0;
            }
        })
        console.log(pairList);
        localStorage.setItem('list', JSON.stringify(pairList));

        renderList();
    })

    // -------------------------Select items from the list-------------------------------
    list.addEventListener('click', (e) => {
        if (e.target.tagName === 'LI') {
            e.target.classList.toggle('selected');
        }
    });

    // -------------------------Delete selected item---------------------------------------
    let b3 = document.getElementById('b3');
    b3.addEventListener('click', function(ev) {
        ev.preventDefault();
        let pairList = JSON.parse(localStorage.getItem('list')) || []
        let selectedElements = Array.from(document.querySelectorAll('li.selected')).map(li => li.innerText);
        console.log(selectedElements);

        let updatedList = pairList.filter(pair => {
            let pairString = `${pair.name}=${pair.value}`;
            return !selectedElements.includes(pairString);
        });

        if (updatedList.length === 0) {
            localStorage.removeItem('list');
        } else {
            localStorage.setItem('list', JSON.stringify(updatedList));
        }

        renderList();
    });



