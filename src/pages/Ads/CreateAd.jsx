import {
  Box,
  Container,
  Grid,
  MenuItem,
  MenuList,
  Typography,
} from '@mui/material';
import 'assets/scss/Form.scss';
import { useEffect, useState, useRef } from 'react';
import Header from 'components/common/Header';
import AgencyBlock from '../../components/adsList/NewAds/AgencyBlock';
import CompanyBlock from '../../components/adsList/NewAds/CompanyBlock';
import MainBlock from '../../components/adsList/NewAds/MainBlock';
import OtherInfo from '../../components/adsList/NewAds/OtherInfo';
import * as UiComponents from '../../components/ui';
import { PATHS } from '../../routes/routePaths';

const CreateAd = () => {
  const [breadcrumbs, setBreadcrumps] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0); // Track active menu item

  useEffect(() => {
    setBreadcrumps([
      { label: 'Print', to: PATHS.ADS_LIST },
      { label: 'Ads', to: PATHS.ADS_LIST },
      { label: 'Add new', to: PATHS.CREATE_AD },
    ]);
  }, []); // Depend only on fetchData and editableFilters


  const mainRef = useRef(null);
  const companyRef = useRef(null);
  const agencyRef = useRef(null);
  const otherRef = useRef(null);

  // Menu items with refs
  const menuItems = [
    { name: 'Main Block', ref: mainRef },
    { name: 'Company Block', ref: companyRef },
    { name: 'Agency Block', ref: agencyRef },
    { name: 'Other Info', ref: otherRef },
  ];

  // const handleScroll = (index, ref) => {
  //   if (ref.current) {
  //     const topOffset = ref.current.offsetTop - 100; // 100px gap
  //     window.scrollTo({ top: topOffset, behavior: 'smooth' });
  //     setActiveIndex(index); // Update active menu item
  //   }
  // };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 300; // Offset to account for header

      let newIndex = -1;
      menuItems.forEach((item, index) => {
        const ref = item.ref;
        if (ref?.current) {
          const sectionTop = ref.current.offsetTop;
          const sectionBottom = sectionTop + ref.current.offsetHeight;

          if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
            newIndex = index;
          }
        }
      });

      if (newIndex !== -1 && newIndex !== activeIndex) {
        setActiveIndex(newIndex);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [menuItems, activeIndex]);

  const handleMenuClick = (index, ref) => {
    if (ref.current) {
      const topOffset = ref.current.offsetTop - 100;
      window.scrollTo({
        top: topOffset,
        behavior: 'smooth',
      });
      setActiveIndex(index);
    }
  };

  return (
    <>
      <Header title="Add New" breadcrumbs={breadcrumbs}>
        <UiComponents.CustomButton
          variant="contained"
          color="primary"
          size="large"
        >
          Save
        </UiComponents.CustomButton>
      </Header>

      <Container sx={{ padding: '0 !important' }} maxWidth="100%">
        <>
          <Grid container columnSpacing={5} className="ads-list-row">
            <Grid item className="ads-list-left">
              <Box className="leftAnchorParent">
                <Box className="leftAnchorLinks">
                  <Box className="section-menu-dropdown">
                    <Typography variant="h6" mb={5}>
                      Sections
                    </Typography>

                    <MenuList>
                      {menuItems.map((item, index) => (
                        <MenuItem
                          key={index}
                          onClick={() => handleMenuClick(index, item.ref)}
                          className={activeIndex === index ? 'active' : ''}
                        >
                          {item.name}
                        </MenuItem>
                      ))}
                    </MenuList>
                  </Box>
                </Box>
              </Box>
            </Grid>
            <Grid item className="ads-list-right">
              <Box className="formPad noPad noBg separatedSections">
                <Grid className="topLevelSection" ref={mainRef}>
                  <Box className="initialSection mainSection">
                    <MainBlock />
                  </Box>
                </Grid>

                <Grid className="topLevelSection" ref={companyRef}>
                  <Box className="initialSection mainSection">
                    <CompanyBlock />
                  </Box>
                </Grid>

                <Grid className="topLevelSection" ref={agencyRef}>
                  <Box className="initialSection mainSection">
                    <AgencyBlock />
                  </Box>
                </Grid>

                <Grid className="topLevelSection" ref={otherRef}>
                  <Box className="initialSection mainSection">
                    <OtherInfo />
                  </Box>
                </Grid>
              </Box>
            </Grid>
          </Grid>
        </>
      </Container>
    </>
  );
};

export default CreateAd;
