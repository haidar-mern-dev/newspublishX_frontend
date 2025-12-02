import { Box, CircularProgress, Typography, Card, CardContent, CardActionArea, Stack, Divider } from "@mui/material";
import { ArrowRight, Target } from "lucide-react";
import PropTypes from "prop-types";
import { useState } from "react";

import { toast } from "sonner";
import { endPoints } from "../../../../api/endpoints";
import { postApiCallSafe } from "../../../../api/methods";
import ReusableModal from "../../../common/ReusableModal";
import { CustomButton, CustomNotice, CustomBadge } from "../../../ui";

const MergeSectionModal = ({ isModalOpen, setIsModalOpen, data = [], fetchData }) => {
  const [selectedSectionId, setSelectedSectionId] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSectionSelect = (sectionId) => {
    setSelectedSectionId(sectionId);
  };

  const handleMerge = async () => {
    setLoading(true);
    // handle merge logic here
    const response = await postApiCallSafe(
      endPoints.admin.mergeSections,
      {
        main_sec_id: selectedSectionId,
        section_ids: data.filter((item) => item?.SEC_ID !== selectedSectionId).map((item) => item?.SEC_ID),
      }
    )
    if (response.success) {
      toast.success('Sections merged successfully');
      fetchData();
      setIsModalOpen(false);
    } else {
      toast.error('Failed to merge sections');
    }
    setLoading(false);
  };

  return (
    <ReusableModal
      open={isModalOpen}
      handleClose={() => setIsModalOpen(false)}
      title="Choose the section you want to merge to"
    >
      <Box className="formPad noPad">
        {loading ? (
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            height="400px"
          >
            <CircularProgress />
          </Box>
        ) : (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
            {/* Elegant Notice */}
            <CustomNotice
              severity="info"
              variant="outlined"
              text="Select the target section that will receive all content from the other sections. All other sections will be merged into the selected section."
              sx={{
                borderRadius: 2,
                border: '1px solid',
                borderColor: 'primary.light',
                backgroundColor: 'primary.50',
                '& .MuiAlert-message': {
                  fontSize: '14px',
                  lineHeight: '20px'
                }
              }}
            />
            
            {/* Section Selection */}
            <Box sx={{ mt: 2 }}>
             
              
              <Stack spacing={2}>
                {data.map((section) => (
                  <Card
                    key={section?.SEC_ID}
                    sx={{
                      border: selectedSectionId === section?.SEC_ID ? 2 : 1,
                      borderColor: selectedSectionId === section?.SEC_ID 
                        ? "primary.main" 
                        : "grey.300",
                      borderRadius: 2,
                      cursor: "pointer",
                      transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                      position: "relative",
                      overflow: "hidden",
                 
                      "&::before": selectedSectionId === section?.SEC_ID ? {
                        content: '""',
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        height: "4px",
                        background: "linear-gradient(90deg, #1976d2, #42a5f5)",
                      } : {},
                    }}
                    onClick={() => handleSectionSelect(section?.SEC_ID)}
                  >
                    <CardActionArea sx={{ p: 0 }}>
                      <CardContent sx={{ p: 3 }}>
                        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                            <Box
                              sx={{
                                width: 20,
                                height: 20,
                                borderRadius: "50%",
                                border: selectedSectionId === section?.SEC_ID ? 2 : 1,
                                borderColor: selectedSectionId === section?.SEC_ID ? "primary.main" : "grey.400",
                                backgroundColor: selectedSectionId === section?.SEC_ID ? "primary.main" : "transparent",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                position: "relative",
                                transition: "all 0.2s ease-in-out",
                              }}
                            >
                              {selectedSectionId === section?.SEC_ID && (
                                <Box
                                  sx={{
                                    width: 8,
                                    height: 8,
                                    borderRadius: "50%",
                                    backgroundColor: "white",
                                  }}
                                />
                              )}
                            </Box>
                            
                            <Box>
                              <Typography variant="h6" fontWeight="600" color="text.primary">
                                {section?.SEC_NAME || "N/A"}
                              </Typography>
                              <Box sx={{ display: "flex", alignItems: "center", gap: 1, mt: 0.5 }}>
                                <CustomBadge
                                  label={`ID: ${section?.SEC_ID || "N/A"}`}
                                  variant="outlined"
                                  color="primary"
                                  size="small"
                                />
                              </Box>
                            </Box>
                          </Box>
                    
                        </Box>
                      </CardContent>
                    </CardActionArea>
                  </Card>
                ))}
              </Stack>
            </Box>
            
            {/* Merge Preview */}
            {selectedSectionId && (
              <Box sx={{ mt: 2 }}>
                <Divider sx={{ mb: 2 }} />
                <Box
                  sx={{
                    p: 2,
                    backgroundColor: "success.50",
                    border: "1px solid",
                    borderColor: "success.200",
                    borderRadius: 2,
                  }}
                >
                  <Typography variant="body2" color="success.dark" sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <ArrowRight size={16} />
                    <strong>
                      {data.find(s => s?.SEC_ID === selectedSectionId)?.SEC_NAME || "Selected Section"}
                    </strong>
                    {" "}will receive content from{" "}
                    <strong>
                      {data.filter(s => s?.SEC_ID !== selectedSectionId).length} other section(s)
                    </strong>
                  </Typography>
                </Box>
              </Box>
            )}
            
            {/* Action Button */}
            <Box className="formActions" sx={{ marginTop: 3, gap: "10px" }}>
              <CustomButton
                variant="contained"
                color="primary"
                size="large"
                type="submit"
                disabled={loading || selectedSectionId == null}
                onClick={handleMerge}
                sx={{
                  minWidth: "160px",
                  height: "48px",
                  borderRadius: 2,
                  fontWeight: "600",
                  textTransform: "none",
                  fontSize: "16px",
                }}
              >
                {loading ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  "Merge Sections"
                )}
              </CustomButton>
            </Box>
          </Box>
        )}
      </Box>
    </ReusableModal>
  );
};

MergeSectionModal.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
  data: PropTypes.array.isRequired,
  fetchData: PropTypes.func.isRequired,
};

export default MergeSectionModal;
