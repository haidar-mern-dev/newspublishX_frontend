import { Box, Grid, Typography, Link } from '@mui/material';
import { PenLine, FilePen, ArrowRight } from 'lucide-react';
import 'assets/scss/eventBrief.scss';
import { CustomButton, CustomImage } from '../ui';

const Brief = ({ item, footerButton = false }) => {
  return (
    <Box className={'eventBrief'}>
      <Grid container spacing={6}>
        <Grid item xs={5} className="briefImage">
          <CustomImage
            className="fullWidth"
            src={item.image}
            alt={item.title}
          />
        </Grid>
        <Grid item xs={7} className="briefElements">
          <Grid container spacing={2}>
            {item.title && (
              <Grid item xs={3} className="briefEntry">
                <Box display="flex">
                  <Box>
                    <Typography variant="h4" component={'h4'}>
                      Ad Title
                    </Typography>
                    <Typography variant="body2">{item.title}</Typography>
                  </Box>
                </Box>
              </Grid>
            )}
            {item.id && (
              <Grid item xs={3} className="briefEntry">
                <Box display="flex">
                  <Box>
                    <Typography variant="h4" component={'h4'}>
                      Ad ID
                    </Typography>
                    <Typography variant="body2">{item.id}</Typography>
                  </Box>
                </Box>
              </Grid>
            )}
            {item.number && (
              <Grid item xs={3} className="briefEntry">
                <Box display="flex">
                  <Box>
                    <Typography variant="h4" component={'h4'}>
                      Ad Number
                    </Typography>
                    <Typography variant="body2">{item.number}</Typography>
                  </Box>
                </Box>
              </Grid>
            )}
            {item.company && (
              <Grid item xs={3} className="briefEntry">
                <Box display="flex">
                  <Box>
                    <Typography variant="h4" component={'h4'}>
                      Company
                    </Typography>
                    <Typography variant="body2">{item.company}</Typography>
                  </Box>
                </Box>
              </Grid>
            )}
            {item.agency && (
              <Grid item xs={3} className="briefEntry">
                <Box display="flex">
                  <Box>
                    <Typography variant="h4" component={'h4'}>
                      Ad Agency
                    </Typography>
                    <Typography variant="body2">{item.agency}</Typography>
                  </Box>
                </Box>
              </Grid>
            )}
            {item.category && (
              <Grid item xs={3} className="briefEntry">
                <Box display="flex">
                  <Box>
                    <Typography variant="h4" component={'h4'}>
                      Category
                    </Typography>
                    <Typography variant="body2">{item.category}</Typography>
                  </Box>
                </Box>
              </Grid>
            )}
            {item.company_discount && (
              <Grid item xs={3} className="briefEntry">
                <Box display="flex">
                  <Box>
                    <Typography variant="h4" component={'h4'}>
                      Company Discount
                    </Typography>
                    <Typography variant="body2">
                      {item.company_discount}
                    </Typography>
                  </Box>
                </Box>
              </Grid>
            )}
            {item.agency_discount && (
              <Grid item xs={3} className="briefEntry">
                <Box display="flex">
                  <Box>
                    <Typography variant="h4" component={'h4'}>
                      Agency Discount
                    </Typography>
                    <Typography variant="body2">
                      {item.agency_discount}
                    </Typography>
                  </Box>
                </Box>
              </Grid>
            )}
            {item.language && (
              <Grid item xs={3} className="briefEntry">
                <Box display="flex">
                  <Box>
                    <Typography variant="h4" component={'h4'}>
                      Language
                    </Typography>
                    <Typography variant="body2">{item.language}</Typography>
                  </Box>
                </Box>
              </Grid>
            )}
            {item.product && (
              <Grid item xs={3} className="briefEntry">
                <Box display="flex">
                  <Box>
                    <Typography variant="h4" component={'h4'}>
                      Product
                    </Typography>
                    <Typography variant="body2">{item.product}</Typography>
                  </Box>
                </Box>
              </Grid>
            )}
            {item.reserved_by && (
              <Grid item xs={3} className="briefEntry">
                <Box display="flex">
                  <Box>
                    <Typography variant="h4" component={'h4'}>
                      Reserved By
                    </Typography>
                    <Typography variant="body2">{item.reserved_by}</Typography>
                  </Box>
                </Box>
              </Grid>
            )}
            {item.file_name && (
              <Grid item xs={3} className="briefEntry">
                <Box display="flex">
                  <Box>
                    <Typography variant="h4" component={'h4'}>
                      File Name
                    </Typography>
                    <Typography variant="body2">{item.file_name}</Typography>
                  </Box>
                </Box>
              </Grid>
            )}
            {item.description && (
              <Grid item xs={12} className="briefEntry">
                <Box display="flex">
                  <FilePen />
                  <Box>
                    <Typography variant="h4" component={'h4'}>
                      Description
                    </Typography>
                    <Typography variant="body2">{item.description}</Typography>
                  </Box>
                </Box>
              </Grid>
            )}
          </Grid>
          <Box sx={{ flexGrow: 1 }} className="briefButtons">
            <Typography variant="h4" component={'h4'} className="fullWidth">
              Actions
            </Typography>
            <Box className="leftButtonsGroup" flexGrow={1}>
              <CustomButton
                variant="contained"
                color="primary"
                size="large"
                startIcon={<PenLine />}
              >
                Edit
              </CustomButton>
              <CustomButton variant="outlined" color="primary" size="large">
                File versions
              </CustomButton>
            </Box>
            <Box className="rightButtonsGroup">
              <CustomButton variant="outlined" color="danger" size="large">
                Delete
              </CustomButton>
            </Box>
          </Box>
        </Grid>
      </Grid>
      {footerButton && (
        <Box display="flex" justifyContent="flex-end" sx={{ marginTop: 2 }}>
          <Link
            href={`/event/${item.id}`}
            sx={{
              display: 'flex',
              alignItems: 'center',
              textDecoration: 'none',
            }}
          >
            <Typography variant="body2" sx={{ marginRight: 1 }}>
              View
            </Typography>
            <ArrowRight />
          </Link>
        </Box>
      )}
    </Box>
  );
};

export default Brief;
