import {
  Box,
  Pagination,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
} from '@mui/material';
import {
  PenLine,
  Trash2,
  RotateCcw,
  UserPen,
  Info,
  Settings,
  CirclePlus,
  Copy,
  RefreshCw,
  Eye,
  Check,
  Star,
  KeyRound,
  X,
} from 'lucide-react';
import 'assets/scss/common/DrawerBottom.scss';
import PropTypes from 'prop-types';
import { useState, useEffect, useRef } from 'react';
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { useSelector, useDispatch } from 'react-redux';
import { closeInfoModal } from '../../store/actions/listActions';
import { getNewsIdsForUser } from '../../utils/client';
import { CustomCheckbox, CustomIconButton, CustomSelect } from '../ui';

const DRAG_TYPE = 'TABLE_ROW';

// removed item*
const DraggableTableRow = ({
  index,
  moveRow,
  children,
  sx,
  // rowProps = () => ({}),
}) => {
  const ref = useRef(null);

  // useDrop hook to handle drop behavior
  const [, drop] = useDrop({
    accept: DRAG_TYPE,
    hover(dragItem, monitor) {
      if (!ref.current) return;
      const dragIndex = dragItem.index;
      const hoverIndex = index;
      if (dragIndex === hoverIndex) return;
      // const hoverBoundingRect = ref.current.getBoundingRect();
      const hoverBoundingRect = ref.current.getBoundingClientRect();

      const hoverMiddleY =
        (hoverBoundingRect.bottom - hoverBoundingRect.top) / 2;
      const clientOffset = monitor.getClientOffset();
      const hoverClientY = clientOffset.y - hoverBoundingRect.top;
      if (dragIndex < hoverIndex && hoverClientY < hoverMiddleY) return;
      if (dragIndex > hoverIndex && hoverClientY > hoverMiddleY) return;
      moveRow(dragIndex, hoverIndex);
      dragItem.index = hoverIndex;
    },
  });

  const [{ isDragging }, drag] = useDrag({
    type: DRAG_TYPE,
    item: { index },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  drag(drop(ref));

  return (
    <TableRow
      ref={ref}
      sx={{
        ...sx,
        opacity: isDragging ? 0.5 : 1,
        cursor: 'move',
      }}
    >
      {children}
    </TableRow>
  );
};

DraggableTableRow.propTypes = {
  item: PropTypes.object.isRequired,
  index: PropTypes.number.isRequired,
  moveRow: PropTypes.func.isRequired,
  children: PropTypes.node,
  sx: PropTypes.object,
};

const TableComponent = ({
  columns,
  data,
  hasCheckbox,
  hasAction = true,
  hasPagination = true,
  onEdit,
  onDelete,
  currentPage,
  totalPages,
  onPageChange,
  onCheckboxChange,
  maxSelected,
  selectedItems,
  isEdit = true,
  authorIsActive = false,
  authorIsActiveFunction,
  activateTitle = 'Activate',
  groupAdd = false,
  groupAddFunction,
  isDelete = true,
  hostInfo = false,
  hostInfoFunction,
  isSetting = false,
  isSettingFunction,
  isAdd = false,
  isAddFunction,
  checkedIDtype = 'id',
  isAuthor = false,
  activateAuthorFunction,
  isMoveable = false,
  isMaintenance = false,
  isMaintenanceValue,
  isMaintenanceList,
  isMaintenanceFunction,
  isCopy = false,
  isCopyFunction,
  isView = false,
  isViewFunction,
  isUser = false,
  isSectionTable = false,
  isStar = false,
  isStarFunction,
  isKey = false,
  isKeyFunction,
  isPrice = false,
  isRowSelectable = false,
  rowProps = () => ({}),
  onRowsReordered,
  isEnableDisable = false,
  isEnableDisableFunction,
  isHighlightedNews = false,
  actionTooltips = {},
  columnWidths = {},
  enableTextWrap = false,
}) => {
  const currentLanguage = useSelector(
    (state) => state.language.currentLanguage
  );
  const dispatch = useDispatch();
  const authId = localStorage.getItem('userId');
  const newsIds = getNewsIdsForUser(authId) || [];
  // Use local state for rows so they can be re-ordered
  const [rows, setRows] = useState(data);
  const [selectRow, setSelectRow] = useState(null);
  const apiTimeoutRef = useRef(null);
  useEffect(() => {
    setRows(data);
  }, [data]);

  // Function to move a row from dragIndex to hoverIndex
  const moveRow = (dragIndex, hoverIndex) => {

    // const updatedRows = [...rows];
    // const [removed] = updatedRows.splice(dragIndex, 1);
    // updatedRows.splice(hoverIndex, 0, removed);
    // setRows(updatedRows);

    const updatedRows = [...rows];
    const [removed] = updatedRows.splice(dragIndex, 1);
    updatedRows.splice(hoverIndex, 0, removed);
    setRows(updatedRows);

    // Debounce API call
    if (apiTimeoutRef.current) {
      clearTimeout(apiTimeoutRef.current);
    }
    apiTimeoutRef.current = setTimeout(() => {
      if (typeof onRowsReordered === 'function') {
        onRowsReordered(updatedRows);
      }
    }, 700); // 300ms after last move
  };

  const handleRowClick = (item, event) => {
    if (isRowSelectable && hasCheckbox) {
      // Prevent row selection if clicking on action buttons or other interactive elements
      if (
        event.target.closest('button') ||
        event.target.closest('[role="button"]') ||
        event.target.closest('input[type="checkbox"]')
      ) {
        return;
      }
      if (isView) {
        if (selectRow === item?.id) {
          setSelectRow(null);
          dispatch(closeInfoModal());
        } else {
          setSelectRow(item?.id);
          isViewFunction(item);
        }
      } else {
        onCheckboxChange(event, item, maxSelected);
      }
    }
  };

  function subtotal(items) {
    return items.map(({ price }) => price).reduce((sum, i) => sum + i, 0);
  }
  function ccyFormat(num) {
    return `${num.toFixed(2)}`;
  }

  const invoiceTotal = subtotal(rows);

  const totalCols =
    (hasCheckbox ? 1 : 0) + columns.length + (hasAction ? 1 : 0);

  return (
    <DndProvider backend={HTML5Backend}>
      <TableContainer component={Paper} className="styledTable">
        <Table>
          <TableHead>
            <TableRow>
              {hasCheckbox && (
                <TableCell
                  padding="checkbox"
                  sx={{
                    padding: '12px',
                    backgroundColor: '#F0F5F9',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    width: '100%',
                    fontSize: '14px',
                    fontWeight: '700',
                  }}
                  key="checkbox"
                >
                  <CustomCheckbox
                    edge="start"
                    disableRipple
                    sx={{ color: '#2960EC', marginInline: 'auto' }}
                    onChange={(e) =>
                      onCheckboxChange(
                        e,
                        { [checkedIDtype]: 'toggleAll' },
                        maxSelected
                      )
                    }
                    checked={
                      isAuthor
                        ? (() => {
                          const activeRows = rows.filter((item) => item.a_active === true);
                          return activeRows.length > 0 && activeRows.every((item) =>
                            selectedItems.includes(item[checkedIDtype])
                          );
                        })()
                        : rows.length > 0 && rows.every((item) =>
                          selectedItems?.includes(item[checkedIDtype])
                        )
                    }
                  />
                </TableCell>
              )}
              {columns.map((column, index) => (
                <TableCell
                  align={
                    currentLanguage !== 'ar' || column.type === 'customHtml'
                      ? 'left'
                      : 'right'
                  }
                  key={index}
                  sx={{
                    padding: '12px 16px',
                    fontSize: '14px',
                    lineHeight: '20px',
                    fontWeight: '700',
                    backgroundColor: '#F0F5F9',
                    color: '#3E414C',
                    width: columnWidths[column.key] || 'auto',
                    minWidth: columnWidths[column.key] || 'auto',
                  }}
                >
                  {column.label}
                </TableCell>
              ))}
              {hasAction && (
                <TableCell
                  className="ar-align"
                  sx={{
                    padding: '12px 16px',
                    fontSize: '14px',
                    lineHeight: '20px',
                    fontWeight: '700',
                    backgroundColor: '#F0F5F9',
                    color: '#3E414C',
                    // textAlign: 'center'
                  }}
                  width={120}
                >
                  Actions
                </TableCell>
              )}
            </TableRow>
          </TableHead>
          <TableBody>
            {rows?.map((item, index) => {
              const rowContent = (
                <>
                  {hasCheckbox && (
                    <>
                      {isAuthor && !item?.a_active ? (
                        <TableCell
                          padding="checkbox"
                          sx={{ padding: '12px 16px' }}
                        />
                      ) : (
                        <TableCell
                          padding="checkbox"
                          sx={{ padding: '12px 16px' }}
                        >
                          <CustomCheckbox
                            inputProps={{ 'aria-label': `select-row-${index}` }}
                            sx={{ color: '#2960EC', marginInline: 'auto' }}
                            onChange={(e) =>
                              onCheckboxChange(e, item, maxSelected)
                            }
                            checked={selectedItems?.includes(
                              item[checkedIDtype]
                            )}
                          />
                        </TableCell>
                      )}
                    </>
                  )}
                  {columns.map((column, colIndex) => {
                    // pull out the props you were already using
                    const baseProps = {
                      key: colIndex,
                      align:
                        currentLanguage !== 'ar' || column.type === 'customHtml'
                          ? 'left'
                          : 'right',
                      sx: {
                        padding: '12px 16px',
                        whiteSpace: enableTextWrap ? 'normal' : 'nowrap',
                        wordWrap: enableTextWrap ? 'break-word' : 'normal',
                        wordBreak: enableTextWrap ? 'break-word' : 'normal',
                        width: columnWidths[column.key] || 'auto',
                        minWidth: columnWidths[column.key] || 'auto',
                        maxWidth: columnWidths[column.key] || 'none',
                        textDecoration:
                          isRowSelectable &&
                            (selectedItems?.includes(item[checkedIDtype]) ||
                              selectRow === item[checkedIDtype])
                            ? 'underline'
                            : 'none',
                        color:
                          isRowSelectable &&
                            (selectedItems?.includes(item[checkedIDtype]) ||
                              selectRow === item[checkedIDtype])
                            ? 'blue'
                            : newsIds.includes(item.id)
                              ? '#8159DD'
                              : '',
                        '&:hover': {
                          textDecoration: isRowSelectable && 'underline',
                        },
                      },
                    };

                    // NEW: handle nested-type columns
                    if (column.type === 'nested') {
                      const nestedData = item[column.key] ?? {};
                      return (
                        <TableCell {...baseProps} key={colIndex}>
                          <Table size="small">
                            <TableBody>
                              {Object.entries(nestedData).map(
                                ([subKey, subVal]) => (
                                  <TableRow key={subKey}>
                                    <TableCell
                                      sx={{
                                        fontWeight: 'bold',
                                        padding: '4px 8px',
                                        whiteSpace: enableTextWrap ? 'normal' : 'nowrap',
                                        wordWrap: enableTextWrap ? 'break-word' : 'normal',
                                        wordBreak: enableTextWrap ? 'break-word' : 'normal',
                                      }}
                                    >
                                      {subKey}
                                    </TableCell>
                                    <TableCell
                                      sx={{
                                        padding: '4px 8px',
                                        whiteSpace: enableTextWrap ? 'normal' : 'nowrap',
                                        wordWrap: enableTextWrap ? 'break-word' : 'normal',
                                        wordBreak: enableTextWrap ? 'break-word' : 'normal',
                                      }}
                                    >
                                      {subVal}
                                    </TableCell>
                                  </TableRow>
                                )
                              )}
                            </TableBody>
                          </Table>
                        </TableCell>
                      );
                    }

                    // FALLBACK: your original cell render, untouched
                    return (
                      <TableCell {...baseProps} key={colIndex}>
                        {column.render ? column.render(item) : item[column.key]}
                      </TableCell>
                    );
                  })}
                  {hasAction && (
                    <TableCell sx={{ borderBottom: '1px solid #e0e0e0' }}>
                      <Box
                        sx={{ display: 'flex', justifyContent: 'flex-start' }}
                      >
                        {isAuthor && !item?.a_active ? (
                          <Tooltip
                            title={actionTooltips.activate || activateTitle}
                          >
                            <span>
                              <CustomIconButton
                                aria-label="Activate Author"
                                onClick={() => activateAuthorFunction(item)}
                              >
                                <RotateCcw color="#838799" size={18} />
                              </CustomIconButton>
                            </span>
                          </Tooltip>
                        ) : isUser && item?.status == 'Inactive' ? (
                          <Tooltip
                            title={actionTooltips.activate || activateTitle}
                          >
                            <span>
                              <CustomIconButton
                                aria-label="Activate User"
                                onClick={() => activateAuthorFunction(item)}
                              >
                                <Check color="#838799" size={18} />
                              </CustomIconButton>
                            </span>
                          </Tooltip>
                        ) : (
                          <>
                            {isEdit && (
                              <Tooltip title={actionTooltips.edit || 'Edit'}>
                                <span>
                                  <CustomIconButton
                                    aria-label="edit"
                                    onClick={() => onEdit(item)}
                                  >
                                    <PenLine color="#838799" size={18} />
                                  </CustomIconButton>
                                </span>
                              </Tooltip>
                            )}
                            {isView && (
                              <Tooltip title={actionTooltips.view || 'View'}>
                                <span>
                                  <CustomIconButton
                                    aria-label="View"
                                    onClick={() => isViewFunction(item)}
                                  >
                                    <Eye color="#838799" size={18} />
                                  </CustomIconButton>
                                </span>
                              </Tooltip>
                            )}
                            {hostInfo && (
                              <Tooltip title={actionTooltips.info || 'Info'}>
                                <span>
                                  <CustomIconButton
                                    aria-label="hostInfo"
                                    onClick={() => hostInfoFunction(item)}
                                  >
                                    <Info color="#838799" size={18} />
                                  </CustomIconButton>
                                </span>
                              </Tooltip>
                            )}
                            {authorIsActive && !item?.active && (
                              <Tooltip
                                title={actionTooltips.deactivate || 'Deactivate'}
                              >
                                <span>
                                  <CustomIconButton
                                    aria-label="Activate"
                                    onClick={() => authorIsActiveFunction(item)}
                                  >
                                    <RefreshCw color="#838799" size={18} />
                                  </CustomIconButton>
                                </span>
                              </Tooltip>
                            )}
                            {groupAdd && (
                              <Tooltip
                                title={actionTooltips.groupAdd || 'Edit User'}
                              >
                                <span>
                                  <CustomIconButton
                                    aria-label="Edit User"
                                    onClick={() => groupAddFunction(item)}
                                  >
                                    <UserPen color="#838799" size={18} />
                                  </CustomIconButton>
                                </span>
                              </Tooltip>
                            )}
                            {isSetting && (
                              <Tooltip
                                title={actionTooltips.setting || 'Settings'}
                              >
                                <span>
                                  <CustomIconButton
                                    onClick={() => isSettingFunction(item)}
                                  >
                                    <Settings color="#838799" size={18} />
                                  </CustomIconButton>
                                </span>
                              </Tooltip>
                            )}
                            {isEnableDisable && (
                              <Tooltip
                                title={
                                  typeof actionTooltips.enableDisable === 'function'
                                    ? actionTooltips.enableDisable(item)
                                    : actionTooltips.enableDisable ||
                                    (item?.user_is_disable
                                      ? 'Enable'
                                      : item?.pub_is_disabled !== undefined
                                        ? (item?.pub_is_disabled ? 'Disable Channel' : 'Enable Channel')
                                        : 'Disable')
                                }
                              >
                                <span>
                                  <CustomIconButton
                                    onClick={() =>
                                      isEnableDisableFunction(item)
                                    }
                                  >
                                    {item?.user_is_disable ? (
                                      <Check color="#838799" size={18} />
                                    ) : item?.pub_is_disabled !== undefined ? (
                                      item?.pub_is_disabled ? (
                                        <Check color="#838799" size={18} />
                                      ) : (
                                        <X color="red" size={18} />

                                      )
                                    ) : (
                                      <X color="red" size={18} />
                                    )}
                                  </CustomIconButton>
                                </span>
                              </Tooltip>
                            )}
                            {isAdd && (
                              <Tooltip title={actionTooltips.add || 'Add'}>
                                <span>
                                  <CustomIconButton
                                    onClick={() => isAddFunction(item)}
                                  >
                                    <CirclePlus color="#838799" size={18} />
                                  </CustomIconButton>
                                </span>
                              </Tooltip>
                            )}
                            {isCopy && (
                              <Tooltip title={actionTooltips.copy || 'Copy'}>
                                <span>
                                  <CustomIconButton
                                    onClick={() => isCopyFunction(item)}
                                  >
                                    <Copy color="#838799" size={18} />
                                  </CustomIconButton>
                                </span>
                              </Tooltip>
                            )}
                            {isMaintenance && (
                              <Box sx={{ width: '100%', marginTop: '-5px' }}>
                                <CustomSelect
                                  isMultiple={false}
                                  name="isMaintenance"
                                  value={isMaintenanceValue}
                                  onChange={(e) =>
                                    isMaintenanceFunction(e, item)
                                  }
                                  options={isMaintenanceList}
                                />
                              </Box>
                            )}
                            {isStar && (
                              <Tooltip title={actionTooltips.star || 'Star'}>
                                <span>
                                  <CustomIconButton
                                    onClick={() => isStarFunction(item)}
                                  >
                                    <Star
                                      strokeWidth={0}
                                      fill={
                                        item?.isDefault ? 'blue' : '#838799'
                                      }
                                      color="#838799"
                                      size={18}
                                    />
                                  </CustomIconButton>
                                </span>
                              </Tooltip>
                            )}
                            {isKey && (
                              <Tooltip title={actionTooltips.key || 'Key'}>
                                <span>
                                  <CustomIconButton
                                    onClick={() => isKeyFunction(item)}
                                  >
                                    <KeyRound color="#838799" size={18} />
                                  </CustomIconButton>
                                </span>
                              </Tooltip>
                            )}
                            {(typeof isDelete === 'function' ? isDelete(item) : isDelete) && (
                              <Tooltip
                                title={actionTooltips.delete || 'Delete'}
                              >
                                <span>
                                  <CustomIconButton
                                    aria-label="delete"
                                    onClick={() => onDelete(item)}
                                  >
                                    <Trash2 color="#FF4953" size={18} />
                                  </CustomIconButton>
                                </span>
                              </Tooltip>
                            )}
                          </>
                        )}
                      </Box>
                    </TableCell>
                  )}
                </>
              );

              if (isMoveable) {
                return (
                  <DraggableTableRow
                    key={item.id || index}
                    index={index}
                    item={item}
                    moveRow={moveRow}
                    sx={{
                      backgroundColor:
                        item.status === 'deny'
                          ? '#ffecec !important'
                          : item.status === 'allow'
                            ? '#f0f9ff !important'
                            : item.actionStatus === 'Deny'
                              ? '#ffecec !important'
                              : 'inherit',
                      borderLeft:
                        item.status === 'deny'
                          ? '4px solid #ef4444'
                          : item.status === 'allow'
                            ? '4px solid #10b981'
                            : 'none',
                      '&:nth-child(even)': {
                        backgroundColor:
                          item.status === 'deny'
                            ? '#ffecec !important'
                            : item.status === 'allow'
                              ? '#f0f9ff !important'
                              : '#F6F7F9',
                      },
                      ...(isRowSelectable && hasCheckbox
                        ? {
                          cursor: 'pointer',
                          '&:hover': { backgroundColor: '#f0f0f0' },
                        }
                        : {}),
                    }}
                    onClick={(event) => handleRowClick(item, event)}
                  >
                    {rowContent}
                  </DraggableTableRow>
                );
              }

              return (
                <TableRow
                  key={item.id || index}
                  {...(rowProps ? rowProps(item) : {})}
                  sx={{
                    ...(rowProps ? rowProps(item)?.sx : {}),
                    background:
                      item?.isNew && !newsIds?.includes(item.ni_id)
                        ? isHighlightedNews
                          ? '#FFE7C1'
                          : newsIds?.includes(item.ni_id)
                            ? '#EDEEF2'
                            : ''
                        : '',
                    ...(item.status === 'deny' || item.status === Boolean(false)
                      ? { backgroundColor: '#ffcccc  !important' }
                      : item.status === 'allow' || item.status === Boolean(true)
                        ? { backgroundColor: '#a8f1d4 !important' }
                        : item.actionStatus === 'Deny' ||
                          item.actionStatus === Boolean(false)
                          ? { backgroundColor: '#ffecec !important' }
                          : isSectionTable &&
                            selectedItems.includes(item[checkedIDtype])
                            ? { backgroundColor: '#f6f8ff' }
                            : {}),
                    ...(isRowSelectable && hasCheckbox
                      ? {
                        cursor: 'pointer',
                        '&:hover': { backgroundColor: '#F6F7F9 !important' },
                      }
                      : {}),
                    ...(selectRow === item[checkedIDtype]
                      ? { backgroundColor: '#E8EEFF' }
                      : {}),
                  }}
                  onClick={(event) => handleRowClick(item, event)}
                >
                  {rowContent}
                </TableRow>
              );
            })}
            {isPrice && (
              <TableRow>
                <TableCell colSpan={totalCols - 3} />
                <TableCell>Total Price</TableCell>
                <TableCell align="left">
                  {ccyFormat(invoiceTotal)} AED
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
      {hasPagination && (
        <Pagination
          sx={{ mt: 2 }}
          page={currentPage}
          count={totalPages}
          onChange={onPageChange}
        />
      )}
    </DndProvider>
  );
};

TableComponent.propTypes = {
  columns: PropTypes.arrayOf(
    PropTypes.shape({
      key: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      render: PropTypes.func,
    })
  ).isRequired,
  data: PropTypes.arrayOf(PropTypes.object).isRequired,
  hasCheckbox: PropTypes.bool,
  hasAction: PropTypes.bool,
  hasPagination: PropTypes.bool,
  selectedItems: PropTypes.array,
  onEdit: PropTypes.func,
  onDelete: PropTypes.func,
  currentPage: PropTypes.number,
  totalPages: PropTypes.number,
  onPageChange: PropTypes.func,
  itemsPerPage: PropTypes.number,
  totalItems: PropTypes.number,
  onCheckboxChange: PropTypes.func,
  maxSelected: PropTypes.number,
  isEdit: PropTypes.bool,
  isDelete: PropTypes.oneOfType([PropTypes.bool, PropTypes.func]),
  authorIsActive: PropTypes.bool,
  authorIsActiveFunction: PropTypes.func,
  activateTitle: PropTypes.string,
  groupAdd: PropTypes.bool,
  groupAddFunction: PropTypes.func,
  hostInfo: PropTypes.bool,
  hostInfoFunction: PropTypes.func,
  isSetting: PropTypes.bool,
  isSettingFunction: PropTypes.func,
  isAdd: PropTypes.bool,
  isAddFunction: PropTypes.func,
  checkedIDtype: PropTypes.string,
  isAuthor: PropTypes.bool,
  activateAuthorFunction: PropTypes.func,
  isMoveable: PropTypes.bool,
  isMaintenance: PropTypes.bool,
  isMaintenanceValue: PropTypes.object,
  isMaintenanceList: PropTypes.arrayOf(PropTypes.object),
  isMaintenanceFunction: PropTypes.func,
  isCopy: PropTypes.bool,
  isCopyFunction: PropTypes.func,
  isView: PropTypes.bool,
  isViewFunction: PropTypes.func,
  isUser: PropTypes.bool,
  isSectionTable: PropTypes.bool,
  isStar: PropTypes.bool,
  isStarFunction: PropTypes.func,
  isKey: PropTypes.bool,
  isKeyFunction: PropTypes.func,
  isPrice: PropTypes.bool,
  isRowSelectable: PropTypes.bool,
  rowProps: PropTypes.func,
  onRowsReordered: PropTypes.func,
  isEnableDisable: PropTypes.bool,
  isEnableDisableFunction: PropTypes.func,
  isHighlightedNews: PropTypes.bool,
  actionTooltips: PropTypes.object,
  columnWidths: PropTypes.object,
  enableTextWrap: PropTypes.bool,
};

export default TableComponent;
