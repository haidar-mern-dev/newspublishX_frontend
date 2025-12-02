import { Grid } from 'lucide-react';
import { Fragment, useState } from 'react';
import AllPagesModal from '../popups/PaperlessManagement/AllPagesModal';
import { CustomIconButton } from '../ui';

const ViewAllPagesModal = () => {
  const [allPagesModalOpen, setAllPagesModalOpen] = useState(false);
  return (
    <Fragment>
      <CustomIconButton
        size="large"
        color={allPagesModalOpen ? 'primary' : 'secondary'}
        onClick={() => setAllPagesModalOpen(!allPagesModalOpen)}
      >
        <Grid />
      </CustomIconButton>
      <AllPagesModal
        open={allPagesModalOpen}
        handleClose={() => setAllPagesModalOpen(false)}
      />
    </Fragment>
  );
};

export default ViewAllPagesModal;
