import focusInSelect from './focusInSelect';

const DateBoxIcon = () => (
  <i className="dx-icon-event" />
);

// DateBox
export const defaultDateBoxProps = {
  openOnFieldClick: true,
  displayFormat: 'yyyy-MM-dd',
  dateSerializationFormat: 'yyyy-MM-dd',
  pickerType: 'calendar',
  type: 'date',
  acceptCustomValue: false,
  // labelMode: 'hidden',
  stylingMode: 'underlined',
  dropDownButtonComponent: DateBoxIcon,
};

// DateBoxMonth
export const defaultDateBoxMonthProps = {
  openOnFieldClick: true,
  displayFormat: 'yyyy-MM-dd',
  pickerType: 'calendar',
  type: 'date',
  acceptCustomValue: false,
  // labelMode: 'hidden',
  stylingMode: 'underlined',
  displayFormat: 'yyyy-MM',
  dateSerializationFormat: 'yyyy-MM',
  calendarOptions: {
    zoomLevel: 'year',
    maxZoomLevel: 'year',
  },
};

// SelectBox
export const defaultSelectBoxProps = {
  showClearButton: true,
  searchEnabled: true,
  searchExpr: 'name',
  displayExpr: 'name',
  valueExpr: 'value',
  // labelMode: 'hidden',
  stylingMode: 'underlined',
};

// Lookup
export const defaultLookupProps = {
  searchEnabled: true,
  searchExpr: null,
  searchMode: "contains",
  // searchPlaceholder: "Search",
  searchStartEvent: "input change keyup",
  searchTimeout: 500,
  focusStateEnabled: true, // 포커스 이동 허용
  deferRendering: false, // 내부 렌더링 지연 방지
  placeholder: null,
};

// NumberBox
export const defaultNumberBoxProps = {
  format: ',##0.####',
  // labelMode: 'hidden',
  stylingMode: 'underlined',
  onFocusIn: focusInSelect,
};

export const getDefaultAmtFormProps = (user) => {
  const isMasked = user?.grade === 'GRD001'; // 예: 마스킹 대상 등급
  // 암호 모드 (TextBox)
  return {
    editorType: 'dxNumberBox',
    editorOptions: {
      mode: (isMasked) && 'password',
      format: (isMasked) ? '*' : '#,##0.##',
    },
  };

}
export const getDefaultNATAmtFormProps = (
  user,
  currencyCd = 'KRW',
  systemCode
) => {
  const isMasked = user?.grade === 'GRD001';

  // 기존 하드코딩 유지 (fallback용)
  const currencyPrecisionMap = {
    KRW: 0,
    JPY: 0,
    USD: 2,
    EUR: 2,
    CNY: 2,
  };

  // systemCode 우선
  let precision;

  if (systemCode?.length) {
    const found = systemCode.find((v) => v.code === currencyCd);
    if (found) {
      precision = Number(found.code_value1 ?? 0);
    }
  }

  // fallback 순서
  if (precision === undefined) {
    precision = currencyPrecisionMap[currencyCd] ?? 2;
  }

  if (isMasked) {
    return {
      editorType: 'dxTextBox',
      editorOptions: {
        readOnly: true,
        value: '***',
      },
    };
  }

  return {
    editorType: 'dxNumberBox',
    editorOptions: {
      format: {
        type: 'currency',
        currency: currencyCd,
        precision,
      },
      min: 0,
    },
  };
};

export const getDefaultAmtGridProps = (user) => {
  const isMasked = user?.grade === 'GRD001'; // 예: 마스킹 대상 등급
  return ({
    dataType: 'number',
    format: (isMasked) ? '*' : '#,##0.##',
    valueFormat: (isMasked) ? '*' : '#,##0.##',
  })
}

export const getDefaultNATAmtGridProps = (user,
  currencyCd = 'KRW',
  systemCode
) => {
  const isMasked = user?.grade === 'GRD001';

  // 하드코딩 유지 (fallback용)
  const currencyPrecisionMap = {
    KRW: 0,
    JPY: 0,
    USD: 2,
    EUR: 2,
    CNY: 2,
  };

  // systemCode 우선
  let precision;

  if (systemCode?.length) {
    const found = systemCode.find((v) => v.code === currencyCd);
    if (found) {
      precision = Number(found.code_value1 ?? 0);
    }
  }

  // fallback 순서
  if (precision === undefined) {
    precision = currencyPrecisionMap[currencyCd] ?? 2;
  }

  if (isMasked) {
    return {
      dataType: 'number',
      alignment: 'right',
      customizeText: () => '***',
    };
  }

  return {
    dataType: 'number',
    alignment: 'right',
    format: {
      type: 'currency',
      currency: currencyCd,
      precision,
    },
    valueFormat: {
      type: 'currency',
      currency: currencyCd,
      precision,
    },
  };
};

// MultiTagBox
export const defaultMultiTagBoxProps = {
  showSelectionControls: true,
  showMultiTagOnly: false,
  multiline: false,
  maxDisplayedTags: 2,
  showClearButton: true,
  searchEnabled: true,
  searchExpr: 'name',
  displayExpr: 'name',
  valueExpr: 'value',
  selectAllMode: 'allPages',
  // labelMode: 'hidden',
  stylingMode: 'underlined',
};
