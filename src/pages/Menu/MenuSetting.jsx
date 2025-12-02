import { Box } from '@mui/material';
import { useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';

import Header from 'components/common/Header';
import { getMenuSettings, updateMenuSetting } from '../../api/admin';

import TableComponent from '../../components/common/TableComponent';
import * as UiComponents from '../../components/ui';
import { PATHS } from '../../routes/routePaths';

const allowDenyBasicStyle = {
  borderRadius: '4px',
  padding: '7px 12px',
  fontSize: '14px',
  lineHeight: '20px',
  fontWeight: '600',
  backgroundColor: '#fff',
};

const breadcrumbs = [
  { label: 'Admin', to: PATHS.ADMIN_PAGE },
  { label: 'Menu Setting', to: PATHS.MENU_SETTING },
];

const MenuSetting = () => {
  const [loading, setLoading] = useState(false);
  const [rawData, setRawData] = useState([]);
  const [filters, setFilters] = useState({
    type: '',
    category: '',
    search: '',
  });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const handleResetFilters = () => {
    setFilters({
      type: '',
      category: '',
      search: '',
    });
    setCurrentPage(1);
  };

  const handleAction = async (item) => {
    setLoading(true);
    try {
      const payload = {
        settings: [
          {
            id: item.id,
            type: item.type,
            status: item.status ? 0 : 1,
          },
        ],
      };

      const response = await updateMenuSetting(payload);

      if (response.success) {
        const updatedData = rawData.map((data) =>
          data.id === item.id
            ? { ...data, status: item.status === 1 ? 0 : 1 }
            : data
        );
        setRawData(updatedData);
        toast.success('Menu setting updated successfully!');
      } else {
        toast.error(response.message || 'Failed to update menu setting.');
      }
    } catch {
      toast.error('An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    {
      label: '#',
      key: 'id',
      type: 'text',
      render: (value) => value?.id || 'N/A',
    },
    {
      label: 'Name',
      key: 'role',
      type: 'text',
      render: (value) => value?.title || 'N/A',
    },
    {
      label: 'Type',
      key: 'type',
      type: 'text',
      render: (value) => value?.type || 'N/A',
    },
    {
      label: 'Category',
      key: 'category',
      type: 'text',
      render: (value) => value?.category || 'N/A',
    },
    {
      label: 'Action Status',
      key: 'status',
      type: 'customHtml',
      render: (value) => (
        <UiComponents.CustomButton
          variant="outlined"
          sx={allowDenyBasicStyle}
          size="small"
          color={value?.status === 1 ? 'primary' : 'error'}
          onClick={() => handleAction(value)}
        >
          {value.status ? 'Allow' : 'Deny'}
        </UiComponents.CustomButton>
      ),
    },
  ];

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await getMenuSettings();
      if (res.success) {
        setRawData(res.data);
      } else {
        toast.error(res.message || 'Failed to fetch menu settings.');
        setRawData([]); // Clear data on error
      }
    } catch {
      toast.error('An unexpected error occurred while fetching data.');
      setRawData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const filteredData = useMemo(() => {
    return rawData.filter((item) => {
      const matchesType = filters.type ? item.type === filters.type : true;
      const matchesCategory = filters.category
        ? item.category === filters.category
        : true;
      const matchesSearch = filters.search
        ? item.title?.toLowerCase().includes(filters.search.toLowerCase())
        : true;
      return matchesType && matchesCategory && matchesSearch;
    });
  }, [rawData, filters]);

  const uniqueCategories = useMemo(() => {
    const categories = rawData.map((item) => item.category).filter(Boolean);
    return Array.from(new Set(categories));
  }, [rawData]);

  const uniqueTypes = useMemo(() => {
    const types = rawData.map((item) => item.type).filter(Boolean);
    return Array.from(new Set(types));
  }, [rawData]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredData.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredData, currentPage, itemsPerPage]);

  const handleFilterChange = (field, value) => {
    if (field === 'category' || field === 'type') {
      setFilters((prev) => ({ ...prev, [field]: value.target.value.value }));
    } else {
      setFilters((prev) => ({ ...prev, [field]: value }));
    }

    setCurrentPage(1);
  };

  return (
    <>
      <Header title="Menu Setting" breadcrumbs={breadcrumbs} />
      <section className="privileges-box">
        <Box className="privileges-wrap">
          <UiComponents.CustomSelect
            isMultiple={false}
            label="Type"
            onChange={(value) => handleFilterChange('type', value)}
            loading={loading}
            options={uniqueTypes.map((type) => ({
              label: type,
              value: type,
            }))}
            minWidth={200}
            value={{ label: filters?.type, value: filters?.type }}
          />
        
          <UiComponents.CustomSelect
            isMultiple={false}
            name="category"
            label="Category"
            onChange={(value) => handleFilterChange('category', value)}
            loading={loading}
            options={uniqueCategories.map((category) => ({
              label: category,
              value: category,
            }))}
            minWidth={200}
            value={{ label: filters?.category, value: filters?.category }}
          />

          <Box sx={{ display: 'flex', gap: '5px', alignItems: 'end' }}>
            <UiComponents.CustomInput
              label="Search"
              placeholder="Search name"
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
              size="medium"
            />
            {filters.type ||
              (filters.category && (
                <Box className="">
                  <UiComponents.CustomButton
                    variant="outlined"
                    onClick={handleResetFilters}
                    size="medium"
                  >
                    Reset
                  </UiComponents.CustomButton>
                </Box>
              ))}
          </Box>
        </Box>

        {loading ? (
          <>Loading</>
        ) : (
          <TableComponent
            id="menuSetting"
            columns={columns}
            data={paginatedData}
            hasAction={false}
            hasCheckbox={false}
            hasPagination={true}
            currentPage={currentPage}
            totalPages={totalPages}
            onDelete={() => {}}
            onEdit={() => {}}
            onPageChange={(event, page) => {
              event.preventDefault();
              setCurrentPage(page);
            }}
            itemsPerPage={itemsPerPage}
            totalItems={filteredData.length}
          />
        )}
      </section>
    </>
  );
};

export default MenuSetting;
