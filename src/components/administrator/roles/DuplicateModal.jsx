import PropTypes from 'prop-types';
import { useState } from 'react';
import { duplicateRole } from '../../../api/admin';
import { useError } from '../../../contexts/ErrorContext';
import ReusableModal from '../../common/ReusableModal';
import * as UiComponents from '../../ui';
import style from './style.module.scss';

const DuplicateModal = ({open, handleClose, onSuccess, editData}) => {
  const [newRoleName, setNewRoleName] = useState('');
  const { handleApiError } = useError();

  const handleDuplicate = async () => {
    if (!newRoleName.trim()) return;

    const payload = {
      id: editData.RoleID,
      role_name: newRoleName.trim()
    };

    try {
      const response = await duplicateRole(payload, handleApiError);
      if (response?.success) {
        handleClose();
        onSuccess();
        setNewRoleName('');
      }
    } catch (error) {
      console.error('Error duplicating role:', error);
    }
  };

  return (
    <ReusableModal
      open={open}
      handleClose={handleClose}
      title="Duplicate Role"
      onSuccess={handleDuplicate}
      editData={editData}
    >
      <div className={style.duplicateRoleContent}>
        <div className={style.currentRole}>
          <UiComponents.CustomInput label="Current Role" disabled fullWidth value={editData?.Name} />
        </div>
        <div className={style.currentRole}>
          <UiComponents.CustomInput
            label="New Role"
            value={newRoleName}
            onChange={(e) => setNewRoleName(e.target.value)}
            fullWidth
            required
            placeholder="Enter new role"
          />
        </div>
      </div>
      <div className={style.duplicateRoleButton}>
      <UiComponents.CustomButton
        variant="contained"
        color="primary"
        size="medium"
        onClick={handleDuplicate}
        >
          Duplicate
        </UiComponents.CustomButton>
      </div>
    </ReusableModal>
  );
};

DuplicateModal.propTypes = {
  open: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
  onSuccess: PropTypes.func.isRequired,
  editData: PropTypes.object.isRequired,
};

export default DuplicateModal;