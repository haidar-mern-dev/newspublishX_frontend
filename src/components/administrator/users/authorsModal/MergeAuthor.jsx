import { Box, CircularProgress } from "@mui/material";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { toast } from 'sonner';

import { endPoints } from "../../../../api/endpoints";
import { getApiCall, postApiCall } from "../../../../api/methods";
import ReusableModal from "../../../common/ReusableModal";
import { CustomButton, CustomCheckbox, CustomInput, CustomSelect } from "../../../ui";


const MergeAuthorModal = ({ isModalOpen, setIsModalOpen }) => {
  const isSaving = false
  const [isChecked, setIsChecked] = useState(false);
  const [allData, setAllData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    currentAuthorsNames: [],
    mergeAndRenameToAuthor: {},
    userName: "",
    sections: "",
  });
  const fetchAllAuthor = async () => {
    try {
      setLoading(true);
      const res = await getApiCall(endPoints.admin.getAuthorManagement, {
        per_page: 10,
        page: 1
      });
      const allIds = res?.data
        .filter((item) => item.a_active !== false)
      setAllData(allIds);
    } catch (error) {
      console.log('something went wrong', error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchAllAuthor();
  }, []);

  const mergeAuthor = async (payload) => {
    try {
      setLoading(true);
      await postApiCall(endPoints.admin.mergeAuthors, payload);
      toast.success("Author merged successfully");
      setIsModalOpen(false);
    } catch (error) {
      toast.error("Author merged failed");
      console.log('something went wrong', error);
    } finally {
      setLoading(false);
    }
  }

  const handleMerge = () => {

    const payload = {
      authors_to: formData.mergeAndRenameToAuthor?.value,
      authors_from: formData.currentAuthorsNames?.map((data) => data?.value),
      new_author_name: formData.userName,
      // api_id: 
    }
    mergeAuthor(payload)
  };


  
  return (
    <div>
      <ReusableModal
        open={isModalOpen}
        handleClose={() => setIsModalOpen(false)}
        title="Merge Authors"
      >
        <Box className="formPad noPad">
          {isSaving ? (
            <Box
              display="flex"
              justifyContent="center"
              alignItems="center"
              height="300px"
            >
              <CircularProgress />
            </Box>
          ) : (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box
                sx={{
                  display: 'flex',
                  marginTop: '0 -6px 0 ',
                  width: '100%',
                  flexWrap: 'wrap',
                }}
              >

                <Box sx={{ width: '50%', padding: '0 6px' }}>
                  <CustomSelect
                    isMultiple={true}
                    required={true}
                    name="currentAuthorsNames"
                    loading={loading}
                    label="Current Authors Names"
                    value={formData.currentAuthorsNames}
                    // formData.currentAuthorsNames
                    onChange={(value) =>
                      setFormData({ ...formData, currentAuthorsNames: value.target.value })
                    }

                    options={allData?.map((data) => ({ value: data?.a_id, label: data?.name }))}
                  />
                </Box>
                <Box sx={{ width: '50%', padding: '0 6px' }}>
                  <CustomSelect
                    isMultiple={false}
                    required={true}
                    name="mergeAndRenameToAuthor"
                    label="Merge and Rename to Author"
                    value={formData.mergeAndRenameToAuthor}
                    onChange={(value) =>
                      setFormData({ ...formData, mergeAndRenameToAuthor: value.target.value })
                    }
                    options={allData?.map((data) => ({ value: data.a_id, label: data.name }))}
                  />
                </Box>
                <Box sx={{ width: '50%', padding: '0 6px' }}>
                  <CustomInput
                    label="New Author Name"
                    id="userName"
                    name="userName"
                    required={false}
                    value={formData.userName}
                    onChange={(e) =>
                      setFormData({ ...formData, userName: e.target.value })
                    }
                  />
                </Box>
              </Box>
              <Box sx={{ width: '50%', padding: '0 6px 32px', display: "flex" }}>
                <CustomCheckbox
                  label="And sync to : "
                  name="showInAssign"
                  checked={isChecked}
                  onChange={(e) => setIsChecked(e.target.checked)}
                />
                <CustomSelect
                  isMultiple={false}
                  required={true}
                  name="sections"
                  minWidth={200}
                  sx={{ marginTop: '20px', marginLeft: '4px' }}
                  disabled={!isChecked}
                  options={[{ value: 1, label: "No API" }]}
                  value={formData.sections}
                  onChange={(value) =>
                    setFormData({ ...formData, sections: value.target.value })
                  }
                />
              </Box>
              <Box className="formActions" sx={{ marginTop: 2, gap: '10px' }}>
                <CustomButton
                  variant="contained"
                  color="primary"
                  size="medium"
                  type="submit"
                  onClick={handleMerge}
                  disabled={isSaving}
                >
                  {isSaving ? (
                    <CircularProgress size={24} color="inherit" />
                  ) : (
                    'Merge'
                  )}
                </CustomButton>
              </Box>
            </Box>
          )}
        </Box>
      </ReusableModal>
    </div>
  )
}

MergeAuthorModal.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
};

export default MergeAuthorModal