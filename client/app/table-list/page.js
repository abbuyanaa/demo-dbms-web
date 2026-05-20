import React, { useRef } from 'react';
import Box, { Item as BoxItem } from 'devextreme-react/box';
import DataGrid, { Column } from 'devextreme-react/data-grid';

const tableListPage = () => {
  const gridTabelRef = useRef();
  return (
    <div>
      <Box direction='row'>
        <BoxItem ratio={1}>
          <DataGrid
            ref={gridTabelRef}
            dataSource={[]}
            keyExpr={['']}
          >
            <Column
              dataField=''
              caption=''
            />
          </DataGrid>
        </BoxItem>
        <BoxItem ratio={1}></BoxItem>
      </Box>
    </div>
  );
};

export default tableListPage;
