import { KeyboardArrowDown, KeyboardArrowUp } from '@mui/icons-material';
import {
  Box,
  Collapse,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import 'assets/scss/InformationTable.scss';
import React, { useState } from 'react';
import { CustomIconButton } from '../ui';

const InformationTable = ({ sections }) => {
  const [openSections, setOpenSections] = useState(
    sections.reduce((acc, section, index) => ({ ...acc, [index]: true }), {})
  );

  const handleToggle = (index) => {
    setOpenSections({ ...openSections, [index]: !openSections[index] });
  };

  return (
    <TableContainer component={Paper} className="informationTable">
      {sections.map((section, index) => (
        <React.Fragment key={index}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell sx={{ display: 'flex' }}>
                  <Typography variant="h6" sx={{ flexGrow: 1 }}>
                    {section.title}
                  </Typography>
                  <CustomIconButton
                    aria-label="expand row"
                    size="small"
                    onClick={() => handleToggle(index)}
                  >
                    {openSections[index] ? (
                      <KeyboardArrowUp sx={{fontSize: '16px !important'}} />
                    ) : (
                      <KeyboardArrowDown sx={{fontSize: '16px !important'}} />
                    )}
                  </CustomIconButton>
                </TableCell>
              </TableRow>
            </TableHead>
            <Collapse in={openSections[index]} timeout="auto" unmountOnExit>
              <Box margin={1}>
                <Table size="small" aria-label={section.title}>
                  <TableBody>
                    {section.data.map((item, idx) => (
                      <TableRow key={idx}>
                        <TableCell component="th" scope="row">
                          {item.label}
                        </TableCell>
                        <TableCell>{item.value}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Box>
            </Collapse>
          </Table>
        </React.Fragment>
      ))}
    </TableContainer>
  );
};

export default InformationTable;
