import { Container, Box, Grid, CircularProgress } from '@mui/material';
import { useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';
import Header from 'components/common/Header';
import { endPoints } from '../../api/endpoints';
import { getApiCall } from '../../api/methods';
import ReportsItem from "../../components/reports/ReportsItem"
import * as UiComponents from '../../components/ui';


const Reports = () => {
  const [breadcrumbs, setBreadcrumps] = useState([]);
  const [searchValue, setSearchValue] = useState('');
  const [filteredReportSectionsRows, setFilteredReportSectionsRows] = useState([]);
  const [originalReportSectionsRows, setOriginalReportSectionsRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const searchBarRef = useRef(null);


  const fetchReports = async () => {
    try {
      setLoading(true);
      const response = await getApiCall(endPoints.reports.reports);
      setOriginalReportSectionsRows(response?.data);
      setFilteredReportSectionsRows(response?.data);
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message);
    }
    finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (searchBarRef.current) {
      searchBarRef.current.focus();
    }
    setBreadcrumps([{ label: 'Reports', to: '' }]);
    fetchReports();
  }, []);

  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();
    setSearchValue(value);

    if (value === '') {
      setFilteredReportSectionsRows(originalReportSectionsRows);
      return;
    }

    const filteredSections = originalReportSectionsRows?.map(section => {
      const filteredItems = section?.items?.filter(item =>
        item?.title?.toLowerCase()?.includes(value)
      );

      return filteredItems?.length > 0 ? { ...section, items: filteredItems } : null;
    }).filter(Boolean);

    setFilteredReportSectionsRows(filteredSections);
  };



  return (
    <>
      <Header title="Reports" breadcrumbs={breadcrumbs}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <UiComponents.CustomSearchBar
            value={searchValue}
            onChange={handleSearch}
            ref={searchBarRef}
            autoFocus={true}
          />
        </Box>
      </Header>

      <Container sx={{ padding: '0 !important' }} maxWidth="100%">
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'flex-end',
            marginBottom: '8px',
          }}
        >
          <Box sx={{ display: 'flex' }}>
            <Box
              sx={{
                bgcolor: `green`,
                width: 10,
                height: 10,
                margin: '15px 10px',
                borderRadius: '50%',
              }}
            />
            <Box sx={{ marginTop: '10px' }}>UI and API integrated</Box>
          </Box>
          <Box sx={{ display: 'flex' }}>
            <Box
              sx={{
                bgcolor: `blue`,
                width: 10,
                height: 10,
                margin: '15px 10px',
                borderRadius: '50%',
              }}
            />
            <Box sx={{ marginTop: '10px' }}>UI complete/in-progress</Box>
          </Box>
          <Box sx={{ display: 'flex' }}>
            <Box
              sx={{
                bgcolor: `orange`,
                width: 10,
                height: 10,
                margin: '15px 10px',
                borderRadius: '50%',
              }}
            />
            <Box sx={{ marginTop: '10px' }}>Phase II</Box>
          </Box>
          <Box sx={{ display: 'flex' }}>
            <Box
              sx={{
                bgcolor: 'black',
                width: 10,
                height: 10,
                margin: '15px 10px',
                borderRadius: '50%',
              }}
            />
            <Box sx={{ marginTop: '10px' }}>Empty pages</Box>
          </Box>
        </Box>
        {
          loading ? (
            <Box
              sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: 'rgba(255, 255, 255, 0.7)',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                zIndex: 10,
              }}
            >
              <CircularProgress />
            </Box>
          ) :
            filteredReportSectionsRows?.map((section) => (
              section?.items?.length > 0 && (
                <Box key={section.id}>
                  <h2>{section.title}</h2>
                  <Grid container className="" gap={4}>
                    {section?.items?.map((item) => (
                      <ReportsItem key={item.id} report={item} />
                    ))}
                  </Grid>
                </Box>
              )
            ))
        }
      </Container>
    </>
  );
};

export default Reports;
