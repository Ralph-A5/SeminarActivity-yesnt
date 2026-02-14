(function () {
    'use strict';

    const STORAGE_KEY = 'guestbook_entries';

    const StorageService = {
        getEntries() {
            const raw = localStorage.getItem(STORAGE_KEY);
            return raw ? JSON.parse(raw) : [];
        },
        addEntry(entry) {
            const entries = this.getEntries();
            entries.push(entry);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
        },
        clear() {
            localStorage.removeItem(STORAGE_KEY);
        }
    };

    const ValidationService = {
        isValid(entry) {
            return entry && entry.name && entry.learn && entry.name.trim() !== '' && entry.learn.trim() !== '';
        }
    };

    const RenderService = {
        escapeHtml(str) {
            const s = String(str);
            return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
        },
        renderEntry(entry, container) {
            const li = document.createElement('li');
            li.className = 'guest-entry';

            const info = document.createElement('div');
            info.className = 'guest-info';

            const strong = document.createElement('strong');
            strong.textContent = entry.name;

            const span = document.createElement('span');
            span.textContent = `Learned: ${entry.learn}`;

            info.appendChild(strong);
            info.appendChild(span);
            li.appendChild(info);
            container.appendChild(li);
        },
        clearList(container) {
            while (container.firstChild) container.removeChild(container.firstChild);
        }
    };

    const AppController = {
        init() {
            this.nameInput = document.getElementById('nameInput');
            this.learnInput = document.getElementById('learnInput');
            this.submitBtn = document.getElementById('submitBtn');
            this.list = document.getElementById('guest-list');

            this.loadEntries();
            this.bindEvents();
        },
        loadEntries() {
            const entries = StorageService.getEntries();
            entries.forEach(e => RenderService.renderEntry(e, this.list));
        },
        bindEvents() {
            this.submitBtn.addEventListener('click', () => this.handleAdd());
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' && (document.activeElement === this.nameInput || document.activeElement === this.learnInput)) {
                    e.preventDefault();
                    this.handleAdd();
                }
            });
        },
        handleAdd() {
            const entry = { name: this.nameInput.value.trim(), learn: this.learnInput.value.trim() };

            if (!ValidationService.isValid(entry)) {
                alert('Please fill in both fields!');
                return;
            }

            RenderService.renderEntry(entry, this.list);
            StorageService.addEntry(entry);
            this.nameInput.value = '';
            this.learnInput.value = '';
            this.nameInput.focus();
        }
    };

    document.addEventListener('DOMContentLoaded', function () {
        AppController.init();
    });

})();
