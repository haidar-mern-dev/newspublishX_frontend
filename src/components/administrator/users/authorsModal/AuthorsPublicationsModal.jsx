import { Box, CircularProgress } from "@mui/material";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from 'sonner';

import { endPoints } from "../../../../api/endpoints";
import { getApiCall, postApiCall } from "../../../../api/methods";
import { setDropdownChannelsList } from "../../../../store/actions/dropdownActions";
import ReusableModal from "../../../common/ReusableModal";
import { CustomButton, CustomSelect } from "../../../ui";

const AuthorsPublicationsModal = ({ isModalOpen, setIsModalOpen, forRemove, ids }) => {
  const dispatch = useDispatch();
  const { channels } = useSelector((state) => state.dropdown.dropdownData);
  const [loading, setLoading] = useState(false);
  const [selectedChannels, setSelectedChannels] = useState([]);

  const handleInputChange = (selectedOptions) => {
    setSelectedChannels(selectedOptions.target.value);
  };

  const fetchChannels = async () => {
    try {
      const res = await getApiCall(endPoints.storiesPrepare.publications);
      dispatch(setDropdownChannelsList(res.data))
    } catch (error) {
      console.log('something went wrong', error);
    }
  }

  const authorPublication = async () => {
    try {
      setLoading(true);
      const channel_id = selectedChannels.map((item) => item.value);
      if (!forRemove) {
        await postApiCall(endPoints.admin.addAuthorToPublication, { channel_ids: channel_id, author_ids: ids });
        toast.success("Author added to publication successfully");
      } else {
        await postApiCall(endPoints.admin.removeAuthorFromPublication, { channel_ids: channel_id, author_ids: ids });
        toast.success("Author removed from publication successfully");
      }
      setSelectedChannels([]);
      setIsModalOpen(false);
    } catch (error) {
      console.log('something went wrong', error);
      toast.error(error?.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (channels?.length === 0) {
      fetchChannels()
    }
  }, []);


  return (
    <ReusableModal
      open={isModalOpen}
      handleClose={() => {
        setSelectedChannels([]);
        setIsModalOpen(false);
      }}
      title={`${forRemove ? 'Remove' : 'Add'} Authors To Publications`}
    >
      <Box className="formPad noPad">
        {loading ? (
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
            <Box sx={{ width: '100%', padding: '0 6px 32px' }}>
              <CustomSelect
                isMultiple={true}
                required={true}
                name="Channel"
                label="Channel"
                value={selectedChannels}
                placeholder="Select Role"
                onChange={handleInputChange}
                options={channels?.map((channel) => ({ value: channel.PUB_ID, label: channel.PUB_NAME }))}
              />
            </Box>
            <Box className="formActions" sx={{ marginTop: 2, gap: '10px' }}>
              <CustomButton
                variant="contained"
                color="primary"
                size="medium"
                type="submit"
                onClick={authorPublication}
                disabled={loading || selectedChannels.length === 0}
              >
                {loading ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  forRemove ? 'Remove' : 'Add'
                )}
              </CustomButton>
            </Box>
          </Box>
        )}
      </Box>
    </ReusableModal>
  )
}

AuthorsPublicationsModal.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
  forRemove: PropTypes.bool.isRequired,
  ids: PropTypes.array.isRequired,
};

export default AuthorsPublicationsModal