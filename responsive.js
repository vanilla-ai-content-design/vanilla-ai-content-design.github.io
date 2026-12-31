/* V38: keep regular data tables readable on mobile while preserving their DOM,
 * headers, form controls and desktop tabular layout. Dynamic labs are included. */
(() => {
  'use strict';
  const tableSelector = 'main table';
  const viewport = window.matchMedia('(max-width: 640px)');
  const isPortuguese = () => document.documentElement.lang.toLowerCase().startsWith('pt');

  function enhance(table) {
    if (!(table instanceof HTMLTableElement) || !table.matches(tableSelector)) return;
    let wrap = table.parentElement;
    if (!wrap.matches('.artifact-wrap,.responsive-table-wrap')) {
      const container = document.createElement('div');
      container.className = 'responsive-table-wrap';
      wrap.insertBefore(container, table);
      container.appendChild(table);
      wrap = container;
    }
    const headers = table.tHead?.rows;
    const bodyRows = Array.from(table.tBodies).flatMap(group => Array.from(group.rows));
    const cells = headers?.length === 1 ? Array.from(headers[0].cells) : [];
    const validSpan = cell => cell.colSpan === 1 && cell.rowSpan === 1;
    const regular = cells.length > 1 && cells.every(c => c.tagName === 'TH' && validSpan(c) && c.textContent.trim()) &&
      !table.tFoot && !table.querySelector('colgroup, table') && bodyRows.length > 0 &&
      bodyRows.every(row => row.cells.length === cells.length && Array.from(row.cells).every(validSpan));

    if (regular) {
      table.classList.add('mobile-stack');
      table.setAttribute('role', 'table');
      table.tHead.setAttribute('role','rowgroup');
      headers[0].setAttribute('role','row');
      cells.forEach(cell => {cell.setAttribute('scope','col');cell.setAttribute('role','columnheader')});
      Array.from(table.tBodies).forEach(group => group.setAttribute('role','rowgroup'));
      bodyRows.forEach(row => {
        row.setAttribute('role','row');
        Array.from(row.cells).forEach((cell,i) => {
          const isHeader = cell.tagName === 'TH';
          if (isHeader) cell.setAttribute('scope','row');
          cell.setAttribute('role',isHeader ? 'rowheader' : 'cell');
          let label = cell.querySelector(':scope > .mobile-cell-label');
          if (!label) {
            label = document.createElement('span');
            label.className = 'mobile-cell-label';
            label.setAttribute('aria-hidden','true');
            cell.prepend(label);
          }
          const wording = cells[i].textContent.trim();
          if (label.textContent !== wording) label.textContent = wording;
        });
      });
    } else {
      table.classList.remove('mobile-stack');
      table.querySelectorAll('.mobile-cell-label').forEach(label=>label.remove());
    }
    wrap.setAttribute('role','region');
    const stacked = regular && viewport.matches;
    wrap.classList.toggle('mobile-table-scroll',!regular);
    wrap.dataset.mobileScrollHint = isPortuguese() ? 'Deslize para ver todas as colunas →' : 'Swipe to check all columns →';
    const caption = table.caption?.textContent.trim();
    wrap.setAttribute('aria-label',caption || (stacked ? (isPortuguese()?'Tabela de dados':'Data table') : (isPortuguese()?'Tabela de dados com rolagem':'Scrollable data table')));
    if (stacked) wrap.removeAttribute('tabindex');
    else wrap.setAttribute('tabindex','0');
  }

  const scan = () => document.querySelectorAll(tableSelector).forEach(enhance);
  scan();
  const root = document.querySelector('main');
  if (root) {
    // Observe only layout-relevant insertions, not our decorative cell-label spans.
    const observer = new MutationObserver(records => {
      const work = new Set();
      for (const record of records) {
        if ([...record.removedNodes].some(node=>node.nodeType===Node.ELEMENT_NODE && node.matches('thead,tbody,tr,th,td'))) {
          const table = record.target.closest?.('table');
          if (table) work.add(table);
        }
        for (const node of record.addedNodes) {
          if (node.nodeType !== Node.ELEMENT_NODE || node.classList.contains('mobile-cell-label')) continue;
          if (node.matches('table,thead,tbody,tr,th,td')) {
            const table = node.closest('table');
            if (table) work.add(table);
          }
          node.querySelectorAll('table').forEach(table=>work.add(table));
        }
      }
      work.forEach(enhance);
    });
    observer.observe(root,{childList:true,subtree:true});
  }
  if (viewport.addEventListener) viewport.addEventListener('change',scan);
  else viewport.addListener(scan);
})();
