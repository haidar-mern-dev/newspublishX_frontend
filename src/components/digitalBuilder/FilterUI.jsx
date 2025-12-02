import { Add } from '@mui/icons-material';
import { Box, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import { useDispatch } from 'react-redux';
import { setMultipleComponentsVisibility } from '../../store/actions/digitalBuilderActions';
import palette from '../../theme/palette';
import {
  CustomSelect,
  CustomInput,
  CustomButton,
  CustomRadio,
  CustomIconButton,
  CustomTextarea,
  ListWithCheckbox,
  CustomHtmlEditor
} from '../ui';


const FilterUI = ({
  fieldVisibility,
  handleAuthorSelection,
  handleAccessControlSection,
  handleSectionSelection,
  handleSubsectionSelection,
  subsectionOptions,
  styles,
  childSubsectionOptions,
  multiSelectSbusectionOptions,
  dropdownData,
  sortByOPtions,
  searchInOPtions,
  titleRadioOptions,
  values,
  onFilterChange,
}) => {
  const dispatch = useDispatch();

  const handleAddmenu = (type) => {
    const updatedComponents = {
      editWidget: { isVisible: false },
      addMenu: {
        isVisible: true,
        data: {
          showCreateMenu: true,
          clickedSection: type,
        },
      },
    };
    dispatch(setMultipleComponentsVisibility(updatedComponents));
  };

  const handleEditmenu = () => {
    const updatedComponents = {
      editWidget: { isVisible: false },
      addMenu: { isVisible: true, data: { selectedMenuId: values.menu } },
    };
    dispatch(setMultipleComponentsVisibility(updatedComponents));
  };
  const handleEditSecondarymenu = () => {
    const updatedComponents = {
      leftBar: { isVisible: false },
      editWidget: { isVisible: false },
      addMenu: { isVisible: true },
    };
    dispatch(setMultipleComponentsVisibility(updatedComponents));
  };
  return (
    <Box className={styles.editWidgetCardBody}>
      <Box className={styles.editWidgetCardBodyHeader}>
        <Typography variant="h6" fontWeight={600}>
          Filter Elements
        </Typography>
      </Box>
      <Box className={styles.editWidgetCardBodyContent}>
        {fieldVisibility.section && (
          <CustomSelect
            size="large"
            options={dropdownData.section}
            id="moreInSection"
            label="More In Section"
            value={values.moreSection}
            onChange={(e) => onFilterChange('moreSection', e.target.value)}
          />
        )}
        {values.moreSection && fieldVisibility.cms_section_subsection && (
          <CustomSelect
            size="large"
            options={subsectionOptions}
            id="moreInSubsection"
            label="More In Subsection"
            value={values.moreSubsection}
            onChange={(e) => onFilterChange('moreSubsection', e.target.value)}
          />
        )}
        {values.moreSubsection &&
          fieldVisibility.cms_section_subsection_child && (
            <CustomSelect
              size="large"
              options={childSubsectionOptions}
              id="moreInSubsectionChild"
              label="More In Subsection Child"
              value={values.moreChildSubsection}
              onChange={(e) =>
                onFilterChange('moreChildSubsection', e.target.value)
              }
            />
          )}
        {fieldVisibility.titleRadio && (
          <Box sx={{ gridColumn: 'span 2' }}>
            <CustomRadio
              options={titleRadioOptions}
              label="Show"
              id="show"
              defaultValue={values.titleRadio}
              onChange={(e) => onFilterChange('titleRadio', e.target.value)}
              groupStyles={{
                flexDirection: 'row',
                // justifyContent: 'space-between',
                width: '100%',
              }}
              itemsSpacing="32px"
            />
          </Box>
        )}
        <Box className={styles.editWidgetCardBodyContent}>
          {fieldVisibility.start && (
            <CustomInput
              size="large"
              label="Start"
              id="start"
              value={values.start}
              onChange={(e) => onFilterChange('start', e.target.value)}
            />
          )}
          {fieldVisibility.number_of_articles && (
            <CustomInput
              size="large"
              label="Limit"
              type="number"
              id="limit"
              value={values.limit}
              onChange={(e) => onFilterChange('limit', e.target.value)}
            />
          )}
          {fieldVisibility.date_limit && (
            <CustomInput
              size="large"
              label="Days"
              type="dats"
              id="dats"
            />
          )}
        </Box>
        {fieldVisibility.selected_wysiwyg_text_area && (
          <Box sx={{ gridColumn: 'span 2' }}>
            <CustomTextarea
              size="large"
              minRows={4}
              label="Dynamic HTML"
              id="dynamicHTMl"
              value={values.freeDynamicHTML}
              onChange={(e) =>
                onFilterChange('freeDynamicHTML', e.target.value)
              }
            />
          </Box>
        )}
      </Box>
      {fieldVisibility.article_author && (
        <Box>
          <Typography
            variant="body1"
            fontWeight={700}
            sx={{ color: palette.variables.greyishBlue }}
            mb={3}
          >
            Article Author
          </Typography>
          <ListWithCheckbox
            size="large"
            options={dropdownData.article_author}
            selectedItems={values.articleAuthor}
            onSelectionChange={handleAuthorSelection}
          />
        </Box>
      )}
      <Box className={styles.editWidgetCardBodyContent}>
        {fieldVisibility.sort_by && (
          <CustomSelect
            size="large"
            options={sortByOPtions}
            id="sortBy"
            label="Sort By"
            value={values.sortBy}
            onChange={(e) => onFilterChange('sortBy', e.target.value)}
          />
        )}
        {fieldVisibility.article_field_type_search && (
          <CustomSelect
            size="large"
            options={searchInOPtions}
            id="searchIn"
            label="Search In"
            value={values.searchIn}
            onChange={(e) => onFilterChange('searchIn', e.target.value)}
          />
        )}
        {fieldVisibility.access_control_section && (
          <Box>
            <Typography
              variant="body1"
              fontWeight={700}
              sx={{ color: palette.variables.greyishBlue }}
              mb={3}
            >
              Access Control Section
            </Typography>
            <ListWithCheckbox
              size="large"
              options={dropdownData.section}
              selectedItems={values.accessControlSection}
              onSelectionChange={handleAccessControlSection}
            />
          </Box>
        )}
        {fieldVisibility.selected_wysiwyg_text && (
          <Box sx={{ gridColumn: 'span 2' }}>
            <Typography
              variant="body1"
              fontWeight={700}
              sx={{ color: palette.variables.greyishBlue }}
              mb={3}
            >
              *dynamic_html*
            </Typography>
            <CustomHtmlEditor
              value={''}
              setValue={(value) => {
                console.log(value);
              }}
              height="300px"
            />
          </Box>
        )}
        {fieldVisibility.art_body && (
          <CustomInput
            size="large"
            label="Include"
            id="include"
            value={values.include}
            onChange={(e) => onFilterChange('include', e.target.value)}
          />
        )}
        {fieldVisibility.text_content_exclude && (
          <CustomInput
            size="large"
            label="Exclude"
            id="exclude"
            value={values.exclude}
            onChange={(e) => onFilterChange('exclude', e.target.value)}
          />
        )}
        {fieldVisibility.art_body_search && (
          <CustomRadio
            options={[
              { label: 'Exact', value: 'exact' },
              { label: 'Or', value: 'or' },
              { label: 'And', value: 'and' },
            ]}
            id="includeOptions"
            groupStyles={{
              flexDirection: 'row',
              // justifyContent: 'space-between',
              // width: '100%',
            }}
            defaultValue={values.includeEOA}
            onChange={(e) => onFilterChange('includeEOA', e.target.value)}
            itemsSpacing="32px"
          />
        )}
        {fieldVisibility.text_content_exclude_search && (
          <CustomRadio
            options={[
              { label: 'Exact', value: 'exact' },
              { label: 'And', value: 'and' },
            ]}
            id="excludeOptions"
            defaultValue={values.excludeEA}
            onChange={(e) => onFilterChange('excludeEA', e.target.value)}
            groupStyles={{
              flexDirection: 'row',
              // justifyContent: 'space-between',
              // width: '100%',
            }}
            itemsSpacing="32px"
          />
        )}
        {fieldVisibility.art_sec && (
          <Box>
            <Typography
              variant="body1"
              fontWeight={700}
              sx={{ color: palette.variables.greyishBlue }}
              mb={3}
            >
              Section
            </Typography>
            <ListWithCheckbox
              size="large"
              options={dropdownData.section}
              selectedItems={values.section}
              onSelectionChange={handleSectionSelection}
            />
          </Box>
        )}
        {fieldVisibility.art_sub_sec && (
          <Box>
            <Typography
              variant="body1"
              fontWeight={700}
              sx={{ color: palette.variables.greyishBlue }}
              mb={3}
            >
              Sub Sections
            </Typography>
            <ListWithCheckbox
              size="large"
              options={multiSelectSbusectionOptions}
              selectedItems={values.subSection}
              onSelectionChange={handleSubsectionSelection}
            />
          </Box>
        )}
        {fieldVisibility.X_auto_complete && <Box>Tags Section</Box>}
        {fieldVisibility.cloned_page && (
          <CustomSelect
            size="large"
            options={[]}
            id="cloned_page"
            label="Cloned Page"
          />
        )}
        {fieldVisibility.cloned_widget && (
          <CustomSelect
            size="large"
            options={[]}
            id="cloned_widget"
            label="Cloned Widget"
          />
        )}
        {fieldVisibility.menu_id && (
          <Box
            sx={{
              display: 'flex',
              alignItems: 'flex-end',
              gap: 2,
              position: 'relative',
            }}
          >
            <Box sx={{ width: '100%' }}>
              <CustomSelect
                size="large"
                id="menu"
                label="Menu"
                options={dropdownData.menu}
                value={values.menu}
                onChange={(e) => onFilterChange('menu', e.target.value)}
              />

              <CustomIconButton
                color="secondary"
                sx={{ position: 'absolute', right: 0, top: 0 }}
                onClick={() => handleAddmenu('Menu')}
              >
                <Add sx={{fontSize: '16px !important'}} />
              </CustomIconButton>
            </Box>
            <CustomButton size="large" onClick={handleEditmenu}>
              Edit
            </CustomButton>
          </Box>
        )}
        {fieldVisibility.secondary_menu_id && (
          <Box
            sx={{
              display: 'flex',
              alignItems: 'flex-end',
              gap: 2,
              position: 'relative',
            }}
          >
            <Box sx={{ width: '100%' }}>
              <CustomSelect
                size="large"
                id="secondaryMenu"
                label="Secondary Menu"
                options={dropdownData.menu}
                value={values.secondaryMenu}
                onChange={(e) =>
                  onFilterChange('secondaryMenu', e.target.value)
                }
              />

              <CustomIconButton
                color="secondary"
                sx={{ position: 'absolute', right: 0, top: 0 }}
                onClick={() => handleAddmenu('Secondary Menu')}
              >
                <Add sx={{fontSize: '16px !important'}} />
              </CustomIconButton>
            </Box>
            <CustomButton
              size="large"
              onClick={handleEditSecondarymenu}
            >
              Edit
            </CustomButton>
          </Box>
        )}
        {fieldVisibility.latest_news_section_ && (
          <Box
            sx={{
              gridColumn: 'span 2',
              padding: 3,
              borderRadius: 1,
              gap: 8,
              display: 'flex',
              flexDirection: 'column',
              border: `1px solid ${palette.neutral[200]}`,
            }}
          >
            {Array.from({ length: 3 }).map((_, index) => (
              <CustomInput
                key={index}
                type="number"
                label={`Latest News ${index + 1}`}
              />
            ))}
          </Box>
        )}
      </Box>
    </Box>
  );
};

FilterUI.propTypes = {
  fieldVisibility: PropTypes.object.isRequired,
  handleAuthorSelection: PropTypes.func.isRequired,
  handleAccessControlSection: PropTypes.func.isRequired,
  handleSectionSelection: PropTypes.func.isRequired,
  handleSubsectionSelection: PropTypes.func.isRequired,
  subsectionOptions: PropTypes.array.isRequired,
  styles: PropTypes.object.isRequired,
  childSubsectionOptions: PropTypes.array.isRequired,
  multiSelectSbusectionOptions: PropTypes.array.isRequired,
  dropdownData: PropTypes.object.isRequired,
  sortByOPtions: PropTypes.array.isRequired,
  searchInOPtions: PropTypes.array.isRequired,
  titleRadioOptions: PropTypes.array.isRequired,
  values: PropTypes.object.isRequired,
  onFilterChange: PropTypes.func.isRequired,
};

export default FilterUI;
