import { Box } from "@mui/material";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { addArticleType, updateArticleType,  } from "../../../../api/admin";
import ReusableModal from "../../../common/ReusableModal";
import { CustomButton, CustomInput } from "../../../ui";

const initialFormData = {
  name: '',
};
const AddEditModal = ({ isModalOpen, setIsModalOpen, isEdit, editData, fetchData }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState(initialFormData);

  useEffect(() => {
    if (isEdit && editData) {
      setFormData(editData);
    } else {
      setFormData(initialFormData);
    }
  }, [isEdit, editData]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      let response;
      if (isEdit) {
        response = await updateArticleType(formData);
      } else {
        response = await addArticleType(formData);
      }
      if (response?.success) {
        toast.success(
          isEdit ? 'Manage Story Type updated successfully!'
          : 'New Manage Story Type added successfully!'
        );
        setIsModalOpen(false);
        setFormData(initialFormData);
        fetchData();
      } else {
        console.error(
          isEdit ? 'Failed to update Manage Story Type:'
          : 'Failed to add new Manage Story Type:',
          response.message
        );
        toast.error(response.message || 'Operation failed');
      }
    } catch (error) {
      console.error(
        isEdit ? 'Error updating Manage Story Type:'
        : 'Error adding new Manage Story Type:',
        error
      );
      toast.error(isEdit ? 'Failed to update Manage Story Type'
        : 'Failed to add new Manage Story Type');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ReusableModal
      open={isModalOpen}
      title={isEdit ? 'Edit Manage Story Type' : 'Add New Manage Story Type'}
      handleClose={setIsModalOpen}
    >
      <Box
        sx={{
          display: 'flex',
          marginTop: '0 -6px 0 ',
          width: '100%',
          flexWrap: 'wrap',
        }}
      >
        <Box sx={{ width: '100%', padding: '0 6px 32px' }}>
          <CustomInput
            id="name"
            label='Story Type'
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            variant="outlined"
          />
        </Box>

      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2 }}>
        <CustomButton
          variant="contained"
          color="primary"
          size="medium"
          disabled={loading}
          onClick={handleSave}
        >
          Save
        </CustomButton>
      </Box>
    </ReusableModal>
  )
}

AddEditModal.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
  isEdit: PropTypes.bool.isRequired,
  editData: PropTypes.object.isRequired,
  fetchData: PropTypes.func.isRequired,
};

export default AddEditModal