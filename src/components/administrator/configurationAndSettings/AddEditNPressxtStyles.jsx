import { Box } from '@mui/material';
import { Info } from 'lucide-react';
import { useState } from 'react';
import { useParams } from 'react-router-dom';

import { PATHS } from '../../../routes/routePaths';
import Header from '../../common/Header';
import ReusableModal from '../../common/ReusableModal';
import ConfirmationModal from '../../popups/Common/ConfirmationModal';
import { CustomButton, CustomTextarea } from '../../ui';


const breadCrumbs = [
  { label: 'Settings', to: PATHS.ADMIN_PAGE },
  { label: 'Npressxt Styles', to: PATHS.NPRESSXT_STYLES },
];

const AddEditNPressxtStyles = () => {
  const { id } = useParams();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);


  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setDeleteItem(null);
  };

  const handleConfirmDelete = async () => {
    if (!deleteItem) return;

    // const payload = {
    //   ns_id: deleteItem.ns_id,
    // };

    try {
      // const response = await deleteApiCall(
      //   endPoints.admin.deleteNewsBasket,
      //   payload
      // );

      // if (response?.success) {
      setIsDeleteModalOpen(false);
      setDeleteItem(null);
      // await refetchData();
      // } else {
      //   console.error('Error in response:', response.message);
      // }
    } catch (error) {
      console.error('Error deleting data:', error);
    } finally {
      setIsDeleteModalOpen(false);
      setDeleteItem(null);
    }
  };

  return (
    <>
      <Header title={id ? "Edit NPressXT Styles" : "Add NPressXT Styles"} breadcrumbs={breadCrumbs} isBackButton={false} />
      <form>
        <Box sx={{ display: "flex", justifyContent: "flex-end", marginBottom: "16px" }}>
          <CustomButton
            color="primary"
            sx={{ marginTop: '27px', marginLeft: '8px' }}
            type="submit"
          >
            Save Preset
          </CustomButton>
          <CustomButton
            color="primary"
            sx={{ marginTop: '27px', marginLeft: '8px' }}
            type="submit"
          >
            Save To Preset
          </CustomButton>
        </Box>
        <Box sx={{ background: '#fff', padding: "16px", marginBottom: "16px" }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <p>Heading</p>
            <CustomButton
              color="secondary"
              variant="text"
              sx={{ marginTop: '27px' }}
            >
              Reset
            </CustomButton>
          </Box>

          <CustomTextarea
            name="heading"

          />
        </Box>
        <Box sx={{ background: '#fff', padding: "16px", marginBottom: "16px" }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <p>SubTitle</p>
            <CustomButton
              color="secondary"
              variant="text"
              sx={{ marginTop: '27px' }}
            >
              Reset
            </CustomButton>
          </Box>

          <CustomTextarea
            name="heading"

          />
        </Box>
        <Box sx={{ background: '#fff', padding: "16px", marginBottom: "16px" }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <p>Byline</p>
            <CustomButton
              color="secondary"
              variant="text"
              sx={{ marginTop: '27px' }}
            >
              Reset
            </CustomButton>
          </Box>

          <CustomTextarea
            name="heading"

          />
        </Box>
        <Box sx={{ position: 'relative', background: '#fff', padding: '16px', marginBottom: '16px' }}>
          <Box sx={{ position: 'absolute', top: '16px', right: '16px' }}>
            <Info
              color="#838799"
              onClick={() => setIsModalOpen(true)}
              size={18}
            />
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <p>Body</p>
            <CustomButton color="secondary" variant="text" sx={{ marginTop: '27px' }}>
              Reset
            </CustomButton>
          </Box>

          {/* Text area */}
          <CustomTextarea name="heading" />
        </Box>

        <Box sx={{ background: '#fff', padding: "16px", marginBottom: "16px" }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <p>Image Caption</p>
            <CustomButton
              color="secondary"
              variant="text"
              sx={{ marginTop: '27px' }}
            >
              Reset
            </CustomButton>
          </Box>
          <CustomTextarea
            name="heading"
          />
        </Box>
        <Box sx={{ background: '#fff', padding: "16px", marginBottom: "16px" }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <p>Article Category</p>
            <CustomButton
              color="secondary"
              variant="text"
              sx={{ marginTop: '27px' }}
            >
              Reset
            </CustomButton>
          </Box>
          <CustomTextarea
            name="heading"
          />
        </Box>
        <ReusableModal
          open={isModalOpen}
          handleClose={() => {
            setIsModalOpen(false);
          }}
          title='Body'

        >

          <p>
            Set custom styles for all story fields. %byline%, %subtitle%, %title% will be replaced by the corresponding article text.
            <br />
            Example of usage:
            <br />
            &lt;UNICODE-WIN&gt;
            &lt;Version:8&gt;
            &lt;style_of_byline&gt;%byline%
            &lt;style_of_subtitle&gt;%subtitle%
            &lt;style_of_title&gt;%title%
            &lt;ParaStyle:__INHERIT__&gt;
            <br />
            Ability to have different styles for body introduction and the rest of the body. %first_line_content% will be replaced by the first paragraph.
            %after_first_line_content% will be replaced by the rest of the body text. Note that it is not mandatory.
            <br />
            Example of usage:
            <br />
            &lt;UNICODE-WIN&gt;
            &lt;Version:8&gt;
          </p>

        </ReusableModal>
        <ConfirmationModal
          open={isDeleteModalOpen}
          handleClose={handleCloseDeleteModal}
          title="Confirm Deletion"
          message={`Are you sure you want to delete Npressxt Styles with ID: ${deleteItem}?`}
          confirmFunc={handleConfirmDelete}
          confirmText="Delete"
          isDeleteModal={true}
        />
      </form>

    </>
  );
};

export default AddEditNPressxtStyles;
