import { Box } from '@mui/material';
import { Copy, PenLine, Star, Trash2 } from 'lucide-react';
import { useState } from 'react';

import Header from 'components/common/Header';

import TableComponent from '../../components/common/TableComponent';
import * as UiComponents from '../../components/ui';
import { PATHS } from '../../routes/routePaths';

const ManageMaquettes = () => {
  const breadcrumbs = [
    { label: 'Admin', to: PATHS.ADMIN_PAGE },
    { label: 'Predefined Pages', to: PATHS.MANAGE_MAQUETTES },
  ];

  const [publication, setPublication] = useState([]);
  const options = [
    { value: 'LayoutInternational1', label: 'Layout International 1' },
    { value: 'LayoutInternational2', label: 'Layout International 2' },
    { value: 'LayoutInternational3', label: 'Layout International 3' },
  ];

  const allowDenyBasicStyle = {
    borderRadius: '4px',
    padding: '7px 12px',
    fontSize: '14px',
    lineHeight: '20px',
    fontWeight: '600',
    backgroundColor: '#fff',
  };

  const columnsArticle = [
    {
      label: 'Maquette Name',
      key: 'maquette_name',
      type: 'text',
    },
    {
      label: 'Channel',
      key: 'channel',
      type: 'text',
    },
    {
      label: 'Is Default',
      key: 'is_default',
      type: 'text',
    },
    {
      label: 'Action',
      key: 'action',
      type: 'customHtml',
      render: (value) => (
        <>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <UiComponents.CustomIconButton
              color="secondary"
              component="p"
              variant="text"
            >
              <UiComponents.CustomTooltip title="Edit">
                <PenLine size={14} />
              </UiComponents.CustomTooltip>
            </UiComponents.CustomIconButton>

            <UiComponents.CustomIconButton
              component="p"
              variant="text"
              color="error"
            >
              <UiComponents.CustomTooltip title="Delete">
                <Trash2 size={14} color="red" />
              </UiComponents.CustomTooltip>
            </UiComponents.CustomIconButton>
            <UiComponents.CustomIconButton
              color="secondary"
              component="p"
              variant="text"
            >
              <UiComponents.CustomTooltip title="Dulicate">
                <Copy size={14} />
              </UiComponents.CustomTooltip>
            </UiComponents.CustomIconButton>
            <UiComponents.CustomIconButton
              color="secondary"
              component="p"
              variant="text"
            >
              <UiComponents.CustomTooltip title="Default">
                <Star size={14} />
              </UiComponents.CustomTooltip>
            </UiComponents.CustomIconButton>
          </Box>
        </>
      ),
    },
  ];

  const tableDataInitialArticle = [
    {
      id: 1,
      maquette_name: 'Administration',
      channel: 'For Page Making',
      is_default: 'check_in_page',
      action: 'Actions',
    },
    {
      id: 1,
      maquette_name: 'Administration',
      channel: 'For Page Making',
      is_default: 'check_in_page',
      action: 'Actions',
    },
    {
      id: 3,
      maquette_name: 'Administration',
      channel: 'For Page Making',
      is_default: 'check_in_page',
      action: 'Actions',
    },
  ];

  const [tableDataArticle, setTableDataArticle] = useState(
    tableDataInitialArticle
  );

  // const [selectedItems, setSelectedItems] = useState([]);

  return (
    <>
      <Header title="Manage Maquettes" breadcrumbs={breadcrumbs} />
      <section className="privileges-box">
        <Box className="privileges-wrap">
          <Box className="privileges-col">
            <UiComponents.CustomSelect
              label="Channel"
              value={publication}
              onChange={(event) => setPublication(event.target.value)}
              options={options}
              fullWidth
            />
          </Box>
        </Box>

        <div className="">
          <TableComponent
            columns={columnsArticle}
            data={tableDataArticle}
            hasAction={false}
            hasCheckbox={false}
            hasPagination={true}
          />
        </div>
      </section>
    </>
  );
};

export default ManageMaquettes;
