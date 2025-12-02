import { Box } from '@mui/material';
import { Edit, Plus, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'sonner';

import { 
  getLanguageManagement, 
  deleteLanguageManagement,
  syncLanguageManagement
} from '../../../api/admin';
import { useError } from '../../../contexts/ErrorContext';
import { useTranslation } from '../../../hooks/useTranslation';
import { PATHS } from '../../../routes/routePaths';
import { addAvailableLanguages } from '../../../store/actions/languageActions';
import Header from '../../common/Header';
import TableComponent from '../../common/TableComponent';
import { CustomButton } from '../../ui';
import LanguageManagementModal from './LanguageManagementModal';

const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Language Management', to: PATHS.LANG_GENERATION },
];

const LanguageManagement = () => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const [openModal, setOpenModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [languages, setLanguages] = useState([]);
  const [editingLanguage, setEditingLanguage] = useState(null);
  const activeLanguage = useSelector(state => state.language?.currentLanguage) || 'en';
  const {handleApiError} = useError();
  const [pagination, setPagination] = useState({
    total: 0,
    per_page: 10,
    current_page: 1,
    total_pages: 1,
  });

  // Fetch languages from API
  const fetchLanguages = async () => {
    try {
      setIsLoading(true);
      const response = await getLanguageManagement({
        page: pagination?.current_page,
        per_page: pagination?.per_page,
      });
      if (response.success && response?.data) {
        setLanguages(response?.data);
        dispatch(addAvailableLanguages(response.data));
        setPagination(response?.pagination);
      }
    } catch (error) {
      console.error('Error fetching languages:', error);
      toast.error('Failed to fetch languages');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchLanguages();
  }, [pagination?.current_page]);

  const handleActivateLanguage = async (language) => {
    try {
      setIsLoading(true);
      const cachedData = localStorage.getItem(`translations_${language?.lm_main_type?.toLowerCase()}`);
      await syncLanguageManagement(
        { id: language?.lm_id },
        handleApiError
      );
      let translations;
      let shouldFetch = true;
      
      if (cachedData) {
        try {
          const { data, timestamp } = JSON.parse(cachedData);
          const oneMonthInMs = 30 * 24 * 60 * 60 * 1000; // 30 days in milliseconds
          const isExpired = Date.now() - timestamp > oneMonthInMs;
          
          if (!isExpired && data) {
            translations = data;
            shouldFetch = false;
          }
        } catch (error) {
          console.error('Error parsing cached translations:', error);
        }
      }
      
      if (shouldFetch) {
        const response = await fetch(language.lm_file_url);
        if (!response.ok) {
          throw new Error(`Failed to fetch language file: ${response.status}`);
        }
        translations = await response.json();
        
        // Store translations with timestamp in localStorage
        localStorage.setItem(
          `translations_${language?.lm_main_type?.toLowerCase()}`,
          JSON.stringify({
            data: translations,
            timestamp: Date.now()
          })
        );
      }

      // Dispatch to Redux
      dispatch({
      type: 'SET_MANAGEMENT_LANGUAGE',
        payload: {
          currentLanguage: language?.lm_main_type?.toLowerCase(),
          translations: translations,
          direction: language?.lm_dir
        }
      });

      toast.success(`${language.lm_lang_name} activated successfully`);
    } catch (error) {
      console.error('Error activating language:', error);
      toast.error('Failed to activate language');
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenModal = (language = null) => {
    setEditingLanguage(language);
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setEditingLanguage(null);
  };

  const handleModalSuccess = () => {
    fetchLanguages();
  };

  const handleDelete = async (languageId) => {
    if (window.confirm('Are you sure you want to delete this language?')) {
      try {
        const response = await deleteLanguageManagement({ lm_id: languageId });
        if (response.success) {
          toast.success('Language deleted successfully');
          fetchLanguages();
        } else {
          toast.error(response.message || 'Failed to delete language');
        }
      } catch (error) {
        console.error('Error deleting language:', error);
        toast.error('An error occurred while deleting the language');
      }
    }
  };



  const columns = [
    {
      label: 'ID',
      key: 'lm_id',
      render: (value) => value?.lm_id || 'N/A',
    },
    {
      label: 'Language',
      key: 'lm_lang_name',
      render: (value) => value?.lm_lang_name || 'N/A',
    },
    {
      label: 'Initials',
      key: 'lm_main_type',
      render: (value) => value?.lm_main_type || 'N/A',
    },
    {
      label: 'Direction',
      key: 'lm_dir',
      render: (value) => value?.lm_dir || 'N/A',
    },
    {
      label: 'Alignment',
      key: 'lm_align',
      render: (value) => value?.lm_align || 'N/A',
    },
    {
      label: 'Status',
      key: 'status',
      render: (value) => {
        const isActive = activeLanguage === value?.lm_main_type?.toLowerCase();
        return isActive ? 'Active' : 'Not Active';
      },
    },
    {
      label: 'Action',
      key: 'action',
      render: (value) => {
        const isActive = activeLanguage === value?.lm_main_type?.toLowerCase();
        return (
          <Box sx={{ display: 'flex', gap: 1 }}>
            <CustomButton
              variant="contained"
              color={isActive ? 'secondary' : 'primary'}
              size="small"
              onClick={() => handleActivateLanguage(value)}
              disabled={isLoading || isActive}
            >
              {isActive ? 'Active' : 'Activate'}
            </CustomButton>
            <CustomButton
              variant="outlined"
              color="primary"
              size="small"
              startIcon={<Edit size={14} />}
              onClick={() => handleOpenModal(value)}
            >
              Edit
            </CustomButton>
            <CustomButton
              variant="outlined"
              color="error"
              size="small"
              startIcon={<Trash2 size={14} />}
              onClick={() => handleDelete(value.lm_id)}
            >
              Delete
            </CustomButton>
          </Box>
        );
      },
    },
  ];

  const handlePageChange = (e, page) => {
    setPagination({ ...pagination, current_page: page });
  };

  return (
    <>
      <Header
        title={t('language_management', 'Language Management')}
        breadcrumbs={breadCrumbs}
        isBackButton={false}
      >
        <CustomButton
          variant="contained"
          color="primary"
          size="large"
          startIcon={<Plus size={16} />}
          onClick={() => handleOpenModal()}
        >
          Add New
        </CustomButton>
      </Header>
      <TableComponent
        id="languageManagement"
        columns={columns}
        data={languages}
        hasAction={false}
        hasPagination={true}
        hasCheckbox={false}
        isLoading={isLoading}
        currentPage={pagination?.current_page}
        totalPages={pagination?.total_pages}
        onPageChange={handlePageChange}
      />
      <LanguageManagementModal
        open={openModal}
        onClose={handleCloseModal}
        editingLanguage={editingLanguage}
        onSuccess={handleModalSuccess}
      />
    </>
  );
};

export default LanguageManagement;
