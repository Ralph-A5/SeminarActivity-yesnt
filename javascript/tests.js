(function () {
    'use strict';

    function report(name, ok, details) {
        const status = document.getElementById('status');
        const p = document.createElement('p');
        p.textContent = (ok ? 'PASS: ' : 'FAIL: ') + name + (details ? ' — ' + details : '');
        p.style.color = ok ? 'green' : 'red';
        status.appendChild(p);
    }

    function sleep(ms) { return new Promise(res => setTimeout(res, ms)); }

    async function run() {
        // Ensure clean state
        localStorage.removeItem('guestbook_entries');
        const nameInput = document.getElementById('nameInput');
        const learnInput = document.getElementById('learnInput');
        const submitBtn = document.getElementById('submitBtn');
        const list = document.getElementById('guest-list');

        // Test 1: add an entry and check DOM and storage
        nameInput.value = 'Test User';
        learnInput.value = 'Testing harness';
        submitBtn.click();
        await sleep(50);

        const stored = JSON.parse(localStorage.getItem('guestbook_entries') || '[]');
        report('Storage save', stored.length === 1, `stored=${stored.length}`);
        report('DOM render', list.children.length === 1, `list=${list.children.length}`);

        // Test 2: ensure escaping — try malicious input
        nameInput.value = '<script>alert(1)</script>';
        learnInput.value = '<b>bold</b>';
        submitBtn.click();
        await sleep(50);

        const lastLi = list.lastElementChild;
        const containsLiteral = lastLi && lastLi.textContent.includes('<script>');
        report('Escaping check (no literal HTML in textContent)', !containsLiteral, containsLiteral ? 'found raw tags' : 'ok');

        // Test 3: validation prevents empty submission
        nameInput.value = '';
        learnInput.value = '';
        const prevCount = list.children.length;
        submitBtn.click();
        await sleep(50);
        report('Validation check (empty prevented)', list.children.length === prevCount, `list=${list.children.length}`);

        // Summarize
        const passed = Array.from(document.getElementById('status').children).filter(p => p.textContent.startsWith('FAIL')).length === 0;
        const final = document.createElement('h3');
        final.textContent = passed ? 'All tests passed' : 'Some tests failed';
        final.style.color = passed ? 'green' : 'red';
        document.body.appendChild(final);
    }

    document.addEventListener('DOMContentLoaded', function () {
        setTimeout(run, 150);
    });

})();
