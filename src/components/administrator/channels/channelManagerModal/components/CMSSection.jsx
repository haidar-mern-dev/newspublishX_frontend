import { Grid, Box } from '@mui/material';
import PropTypes from 'prop-types';
import { CustomInput, CustomSelect, CustomFileUpload, CustomCheckbox } from '../../../../ui';
import AvatarInput from "../../../users/authorsModal/AvatarInput";
import FormSection from './FormSection';

const CMSSection = ({
  formik,
  // imageFiles,
  // imageFilesWater,
  channels,
  onFileChange,
  // onWatermarkChange,
  preview,
  setPreview,
  waterMarkPreview,
  setWaterMarkPreview,
}) => {

  // console.log('preview', preview);
  
  return (
    <>
      <FormSection id="CMS" title="CMS">
        <Grid item xs={6}>
          <CustomInput
            label="Website Url"
            id="website_url"
            name="website_url"
            type={'url'}
            value={formik.values.website_url}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.website_url && Boolean(formik.errors.website_url)}
            helperText={formik.touched.website_url && formik.errors.website_url}
          />
        </Grid>
        <Grid item xs={6}>
          <CustomSelect
            label="Section Language"
            name="section_language"
            value={'primary'}
            onChange={formik.handleChange}
            placeholder='Select one'
            options={[
              { value: 'primary', label: 'Primary' },
              { value: 'secondary', label: 'Secondary' },
            ]}
            error={formik.touched.section_language && formik.errors.section_language}
          />
        </Grid>
        {/* <Grid item xs={6}>
          <CustomFileUpload
            label="Select an image"
            subLabel="or drag and drop it here"
            setFiles={onFileChange}
            files={imageFiles}
            id="upload_media"
          />
          {imageFiles?.name && (
            <Box>
              <span>Image selected: {imageFiles?.name}</span>
            </Box>
          )}
          {console.log('imageFiles', imageFiles.length, imageFiles)}
        </Grid> */}
        <Grid item xs={6}>
          <Box
            sx={{
              width: '100%',
              padding: '0 6px 20px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            {!preview ? (
              <Box>
                <CustomFileUpload
                  label="Select an image to upload"
                  subLabel="or drag and drop it here"
                  setFiles={(file) => onFileChange(file, setPreview, 'image')}
                  // files={[]}
                  id="upload_media"
                />
              </Box>
            ) : (
              <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                <AvatarInput src={preview} />
                <CustomFileUpload
                  setFiles={(file) => onFileChange(file, setPreview, 'image')}
                  // files={[]}
                  onlyIcon={true}
                  id="upload_media_v2"
                />
              </Box>
            )}
          </Box>
        </Grid>
        {/* <Grid item xs={6}>
          <CustomFileUpload
            label="Select Watermark image"
            subLabel="or drag and drop it here"
            setFiles={onWatermarkChange}
            files={imageFilesWater}
            id="upload_media_water"
            isMultiple={false}
          />
          {imageFilesWater && imageFilesWater.length > 0 && (
            <Box>
              <span>Image selected: {imageFilesWater[0].name}</span>
            </Box>
          )}
        </Grid> */}
        <Grid item xs={6}>
          <Box
            sx={{
              width: '100%',
              padding: '0 6px 20px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            {!waterMarkPreview ? (
              <Box>
                <CustomFileUpload
                  label="Select Watermark image"
                  subLabel="or drag and drop it here"
                  setFiles={(file) => onFileChange(file, setWaterMarkPreview, 'watermark')}
                  // files={[]}
                  id="upload_media_water"
                />
                {/* <CustomFileUpload
            label="Select Watermark image"
            subLabel="or drag and drop it here"
            setFiles={onWatermarkChange}
            files={imageFilesWater}
            isMultiple={false}
          /> */}
              </Box>
            ) : (
              <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                <AvatarInput src={waterMarkPreview} />
                <CustomFileUpload
                  setFiles={(file) => onFileChange(file, setWaterMarkPreview, 'watermark')}
                  // files={imageFilesWater}
                  id="upload_media_water_V2"
                  onlyIcon={true}
                />
              </Box>
            )}
          </Box>
        </Grid>
        <Grid item xs={6}>
          <CustomInput
            label="Website Preview Url"
            id="website_preview_url"
            name="website_preview_url"
            type={'url'}
            value={formik.values.website_preview_url}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.website_preview_url && Boolean(formik.errors.website_preview_url)}
            helperText={formik.touched.website_preview_url && formik.errors.website_preview_url}
          />
        </Grid>
        <Grid item xs={6}>
          <CustomSelect
            label="Writing Direction"
            name="dir"
            isMultiple={false}
            value={formik.values.dir}
            onChange={formik.handleChange}
            options={[
              { value: "ltr", label: 'LTR' },
              { value: "rtl", label: 'RTL' }
            ]}
            error={formik.touched.dir && formik.errors.dir}
          />
        </Grid>
        <Grid item xs={6}>
          <CustomInput
            label="Menu Link"
            id="menu_link"
            name="menu_link"
            type={'url'}
            value={formik.values.menu_link}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.menu_link && Boolean(formik.errors.menu_link)}
            helperText={formik.touched.menu_link && formik.errors.menu_link}
          />
        </Grid>
        <Grid item xs={6}>
          <CustomInput
            label="Image Crop Sizes"
            id="image_crop_sizes"
            name="image_crop_sizes"
            placeholder="e.g. 15x15,30x30,50x50"
            value={formik.values.image_crop_sizes}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.image_crop_sizes && Boolean(formik.errors.image_crop_sizes)}
            helperText={formik.touched.image_crop_sizes && formik.errors.image_crop_sizes}
          />
        </Grid>
        <Grid item xs={6}>
          <CustomInput
            label="Initials"
            id="pubInitials"
            name="initials"
            value={formik.values.initials}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.initials && Boolean(formik.errors.initials)}
            helperText={formik.touched.initials && formik.errors.initials}
            inputProps={{ maxLength: 10 }}
          />
        </Grid>
        <Grid item xs={6}>
          <CustomInput
            label="Columns Per Page"
            id="columns_per_page"
            name="columns_per_page"
            type='number'
            value={formik.values.columns_per_page}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.columns_per_page && Boolean(formik.errors.columns_per_page)}
            helperText={formik.touched.columns_per_page && formik.errors.columns_per_page}
            inputProps={{ min: 0 }}
          />
        </Grid>
        <Grid item xs={6}>
          <CustomSelect
            label="Related Channels"
            name="related_channels_ids"
            isMultiple={true}
            value={formik.values.related_channels_ids}
            onChange={formik.handleChange}
            options={channels?.map((channel) => ({ value: channel.PUB_ID, label: channel.PUB_NAME }))}
            error={formik.touched.related_channels_ids && formik.errors.related_channels_ids}
          />
        </Grid>
        <Grid item xs={12}>
          <CustomCheckbox
            label="Have Intermediate Page"
            name="intermediate_page"
            onChange={formik.handleChange}
            checked={formik.values.intermediate_page}
          />
          <CustomCheckbox
            label="Component Editor"
            name="component_editor"
            onChange={formik.handleChange}
            checked={formik.values.component_editor}
          />
          <CustomCheckbox
            label="Vod Support"
            name="vod_support"
            checked={formik.values.vod_support}
            onChange={formik.handleChange}
          />
          <CustomCheckbox
            label="Update Story Issue Date"
            name="update_article_issue_date"
            checked={formik.values.update_article_issue_date}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid item xs={12}>
          <CustomCheckbox
            label="Image Cms Data"
            name="image_cms_data"
            checked={formik.values.image_cms_data}
            onChange={formik.handleChange}
          />
          <CustomCheckbox
            label="Image Alt Data"
            name="image_alt_data"
            checked={formik.values.image_alt_data}
            onChange={formik.handleChange}
          />
          <CustomCheckbox
            label="Hide Reserved Images Default Value"
            name="hide_reserved_images_default_value"
            checked={formik.values.hide_reserved_images_default_value}
            onChange={formik.handleChange}
          />
        </Grid>
      </FormSection>
    </>
  );
};

CMSSection.propTypes = {
  formik: PropTypes.object.isRequired,
  // imageFiles: PropTypes.any,
  // imageFilesWater: PropTypes.any,
  channels: PropTypes.array.isRequired,
  onFileChange: PropTypes.func.isRequired,
  // onWatermarkChange: PropTypes.func.isRequired,
  preview: PropTypes.string,
  setPreview: PropTypes.func.isRequired,
  waterMarkPreview: PropTypes.string,
  setWaterMarkPreview: PropTypes.func.isRequired,
};

export default CMSSection; 