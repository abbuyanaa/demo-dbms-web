import { Width } from "devextreme-react/cjs/chart";
import { defaultNumberBoxProps } from "./SingleComponentConfig";

// Grouping
export const defaultGroupingProps = {
  allowCollapsing: true,
  autoExpandAll: false,
  expandMode: 'rowClick',
};

// GroupPanel
export const defaultGroupPanelProps = {
  visible: true,
  allowColumnDragging: true,
};

// KeyboardNavigation
export const defaultKeyboardNavigationProps = {
  editOnKeyPress: false,
  enabled: true,
  enterKeyAction: 'startEdit',
  enterKeyDirection: 'none',
};

// Pager
export const defaultPagerProps = {
  allowedPageSizes: [10, 20, 50, 100], 
  displayMode: 'full', // adaptive
  showInfo: true,
  showPageSizeSelector: true,
  showNavigationButtons: true,
  visible: true,
};

// Paging
export const defaultPagingProps = {
  enabled: false,
  defaultPageIndex: 0,
  defaultPageSize: 50,
};

// SearchPanel
export const defaultSearchPanelProps = {
  visible: true,
  highlightSearchText: true,
  highlightCaseSensitive: false,
};

// DateTime
export const defaultColumnDateTimeProps = {
  dataType: 'datetime',
  format: 'yyyy-MM-dd HH:mm:ss',
  alignment: 'center',
};

// Number
export const defaultColumnNumberProps = {
  dataType: 'number',
  format: '#,##0.####',
  alignment: 'right',
};

// Summary TotalItem
export const defaultSummaryTotals = {
  cssClass: 'gridSumTotals',
  summaryType: 'sum',
  displayFormat: '{0}',
  valueFormat: '#,##0.##',
};

// Scrolling
export const defaultScrollingProps = {
  showScrollbar: 'always',
};

// Grid
export const defaultViewGridProps = {
  height: '100%',
  width: '100%',
  allowColumnReordering: true,
  allowColumnResizing: true,
  focusedRowEnabled: true,
  columnResizingMode: 'widget',
  columnAutoWidth: true,
  showBorders: true,
  rowAlternationEnabled: true,
  hoverStateEnabled: true,
  grouping: defaultGroupingProps,
  groupPanel: defaultGroupPanelProps,
  keyboardNavigation: defaultKeyboardNavigationProps,
  pager: defaultPagerProps,
  // paging: defaultPagingProps,
  searchPanel: defaultSearchPanelProps,
  headerFilter: { visible: true },
  filterRow: { visible: true },
  scrolling: defaultScrollingProps,
  showRowLines: true,
  showColumnLines: true,
  allowColumnReordering: true,
  sorting: { mode: 'multiple' },
  onContextMenuPreparing: (e) => {
    if (e.target === 'header' && e.items) {
      e.items = e.items.filter(
        (item) =>
          !item.text?.toLowerCase().includes('move to the left') &&
          !item.text?.toLowerCase().includes('move to the right')
      );
    }
  },
  wordWrapEnabled: false,
};

export const defaultEditGridProps = {
  height: '100%',
  rowAlternationEnabled: true,
  allowColumnReordering: true,
  allowColumnResizing: true,
  focusedRowEnabled: true,
  columnResizingMode: 'widget',
  columnAutoWidth: true,
  showBorders: true,
  hoverStateEnabled: true,
  keyboardNavigation: defaultKeyboardNavigationProps,
  repaintChangesOnly: true,
  scrolling: defaultScrollingProps,
  // pager: defaultPagerProps,
  pager: { visible: false },
  sorting: {
    mode: "none",
  },
  showRowLines: true,
  showColumnLines: true,
  onContextMenuPreparing: (e) => {
    if (e.target === 'header') {
      e.items = [];
      e.cancel = true;  // 메뉴 자체를 전혀 띄우지 않으려면 사용
    }
  },
  wordWrapEnabled: false,
};

export default defaultViewGridProps;
