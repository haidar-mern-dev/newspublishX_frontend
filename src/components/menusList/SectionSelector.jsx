import { FormControlLabel, FormGroup } from '@mui/material';
import 'assets/scss/digitalBuilder/SectionSelector.scss'; // Ensure the correct path to your SCSS file
import PropTypes from 'prop-types';
import { useState } from 'react';
import CustomButton from 'components/form/Button';
import { CustomCheckbox } from '../ui';

const SectionSelector = ({ initialSections }) => {
  const [sections, setSections] = useState(initialSections);

  const handleSectionChange = (name) => (event) => {
    setSections({ ...sections, [name]: event.target.checked });
  };

  return (
    <>
      <div className="sectionSelector">
        <div className="sectionSelectorContent">
          <FormGroup>
            {Object.keys(sections).map((sectionName) => (
              <FormControlLabel
                key={sectionName}
                control={
                  <CustomCheckbox
                    checked={sections[sectionName]}
                    onChange={handleSectionChange(sectionName)}
                    name={sectionName}
                  />
                }
                label={sectionName}
                className="sectionCheckbox"
              />
            ))}
          </FormGroup>
        </div>
      </div>
      <div className="actions">
        <CustomButton
          variant="outlined"
          color="primary"
          size="small"
          onClick={() => console.log('Sections:', sections)}
        >
          Add Sections
        </CustomButton>
      </div>
    </>
  );
};

SectionSelector.propTypes = {
  initialSections: PropTypes.array.isRequired,
};

export default SectionSelector;
