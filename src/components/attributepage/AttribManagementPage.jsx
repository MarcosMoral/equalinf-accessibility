// src/components/attributepage/AttribManagementPage.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AttributeService from '../service/AttributeService';
import PossibleValueService from '../service/PossibleValueService';

//Imports for the search bar
import { styled, alpha } from '@mui/material/styles';
import InputBase from '@mui/material/InputBase';
import SearchIcon from '@mui/icons-material/Search';

//Imports for the table
import { Box, Button, Typography, Paper } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { esES } from '@mui/x-data-grid/locales';
import Grid from '@mui/material/Grid2';
import Tooltip, { tooltipClasses } from '@mui/material/Tooltip';

//Imports for the icons
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteForeverOutlinedIcon from '@mui/icons-material/DeleteForeverOutlined';
import IconButton from '@mui/material/IconButton';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';

// Styled components for the search bar
const Search = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.black, 0.10),
  '&:hover': {
    backgroundColor: alpha(theme.palette.common.black, 0.20),
  },
  marginRight: theme.spacing(2),
  marginLeft: 0,
  width: '100%',
  [theme.breakpoints.up('sm')]: {
    width: '100%',
  },
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: '100%',
  position: 'absolute',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: 'inherit',
  '& .MuiInputBase-input': {
    padding: theme.spacing(1, 1, 1, 0),
    // vertical padding + font size from searchIcon
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create('width'),
    width: '100%',
    [theme.breakpoints.up('md')]: {
      width: '100%',
    },
  },
}));
// End of styled components for the search bar

function AttribManagementPage() {
  const [attribute, setAttribute] = useState([]); // Lista completa de atributos
  const [filteredAttributes, setFilteredAttributes] = useState([]);  // Lista auxiliar filtrada
  const [name, setName] = useState('')  // Valor del input de búsqueda
  const navigate = useNavigate();

  const [dbstate, setDbstate] = useState(''); // Estado de la base de datos

  // Función para normalizar cadenas (eliminar acentos, convertir a minúsculas, etc.)
  const normalizeString = (str) => {
    return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  };

  const handleInputChange = async (e) => {
    const name = e.target.value;
    setName(name)

    if (name) {
      const normalizedName = normalizeString(name);
      const filtered = attribute.filter((attributeObj) =>
        normalizeString(attributeObj.serializedInfo).includes(normalizedName)
      );

      setFilteredAttributes(filtered);
    } else {
      setFilteredAttributes(attribute);
    }

  };

  const fetchAttributes = async () => {
    try {
      setDbstate(localStorage.getItem('state'));
      const token = localStorage.getItem('token');
      const databaseName = localStorage.getItem('databaseName');
      const response = await AttributeService.getAllAttributes(databaseName, token);
      let responseUsed = null;

      const attributesWithSerializedInfo = response.attributeList ? await Promise.all(response.attributeList.map(async (attribute) => {

        try {
          responseUsed = await AttributeService.getAttributeUsageStatus(databaseName, attribute.id, token);
        } catch (error) {
          console.error('Error fetching Attribute Usage Status:', error);
        }

        let serializedInfo = '';
        serializedInfo += attribute.coding || '';
        serializedInfo += attribute.description || '';
        serializedInfo += attribute.position || '';
        return {
          ...attribute,
          serializedInfo,
          possibleValues: [],
          usedInDocs: responseUsed.usedInDocs,
          usedInEvidence: responseUsed.usedInEvidence,
          usedInIndicatorGroups: responseUsed.usedInIndicatorGroups
        };
      })) : [];

      try {
        const responseV = await PossibleValueService.getAllPossibleValues(databaseName, token);
        const possibleValues = responseV.possibleValueList;

        if (possibleValues) {
          possibleValues.forEach((possibleValue) => {
            const attribute = attributesWithSerializedInfo.find(attr => attr.id === possibleValue.attribute.id);
            if (attribute) {
              attribute.possibleValues.push(possibleValue);
              attribute.serializedInfo += possibleValue.value || '';
            }
          });
        }
      } catch (error) {
        console.error('Error fetching possible values:', error);
      }

      const resolvedAttributes = await Promise.all(attributesWithSerializedInfo);
      setAttribute(resolvedAttributes);
      setFilteredAttributes(resolvedAttributes);

    } catch (error) {
      console.error('Error fetching attributes:', error);
    }
  };


  useEffect(() => {
    fetchAttributes();
  }, []);

  const deleteAttribute = async (attributeId) => {
    try {
      const confirmDelete = window.confirm('¿Seguro que quieres borrar el atributo?');
      const token = localStorage.getItem('token');
      const databaseName = localStorage.getItem('databaseName');

      if (confirmDelete) {
        const attributeToDelete = attribute.find(attr => attr.id === attributeId);
        if (!attributeToDelete) {
          console.error('Atributo no encontrado');
          return;
        }

        await AttributeService.deleteAttribute(databaseName, attributeId, token);

        const updatedAttributes = attribute.filter(attr => attr.id !== attributeId);

        const updatedAttributesPosition = updatedAttributes.map(attr => {
          if (attr.position > attributeToDelete.position) {
            return { ...attr, position: attr.position - 1 };
          }
          return attr;
        });

        await AttributeService.updateAll(databaseName, updatedAttributesPosition, token);

        setAttribute(updatedAttributesPosition);
        setFilteredAttributes(updatedAttributesPosition);
      }
    } catch (error) {
      console.error('Error deleting attribute:', error);
    }
  };

  const navigateUpdate = (attributeId) => {
    navigate(`/update-attrib/${attributeId}`)
  };

  const navigateAddAttribute = () => {
    navigate("/addAttrib")
  };

  const columns = [
    { field: 'position', headerName: 'Posición', flex: 1, minWidth: 130 },
    { field: 'coding', headerName: 'Codificación', flex: 1, minWidth: 160 },
    { field: 'description', headerName: 'Descripción', flex: 1, minWidth: 160 },
    { field: 'possibleValues', headerName: 'Valores Posibles', flex: 1, minWidth: 200 },
    {
      field: 'usedInDocs',
      headerName: (
        <div style={{ whiteSpace: 'pre-line' }}>
          Usado en{'\n'}Documentos
        </div>
      ),
      flex: 1,
      minWidth: 150
    },
    {
      field: 'usedInEvidence',
      headerName: (
        <div style={{ whiteSpace: 'pre-line' }}>
          Usado en{'\n'}Evidencias
        </div>
      ),
      flex: 1,
      minWidth: 150
    },
    {
      field: 'usedInIndicatorGroups',
      headerName: (
        <div style={{ whiteSpace: 'pre-line' }}>
          Usado en{'\n'}Grupos de Indicadores
        </div>
      ),
      flex: 1,
      minWidth: 150
    },
    ...(dbstate === 'Abierto' || dbstate === 'En curso'
      ? [{
        field: 'actions',
        headerName: 'Acciones',
        flex: 1, minWidth: 100,
        sortable: false,
        renderCell: (params) => {
          const isDisabled =
            params.row.usedInDocs === 'si' ||
            params.row.usedInEvidence === 'si' ||
            params.row.usedInIndicatorGroups === 'si';
          return (
            <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, lineHeight: 0, verticalAlign: 'middle' }}>
              <Tooltip
                title={params.row.coding === 'YY-ZZ' ? "El atributo YY-ZZ no es modificable" : (dbstate === 'En curso') ? "Añadir nuevos valores" : "Editar"}
                arrow
                slotProps={{
                  popper: {
                    modifiers: [
                      {
                        name: 'offset',
                        options: {
                          offset: [0, 6],
                        },
                      },
                    ],
                  },
                }}
              >
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    verticalAlign: 'middle',
                    lineHeight: 0,
                  }}
                >
                  <IconButton
                    onClick={() => navigateUpdate(params.row.id)}
                    style={{ backgroundColor: params.row.coding === 'YY-ZZ' ? '#d3d3d3' : '#1976d2', color: params.row.coding === 'YY-ZZ' ? '#595959' : 'white', borderRadius: '50%' }}
                    disabled={params.row.coding === 'YY-ZZ'}
                  >
                    {(dbstate === 'En curso') ? <AddCircleOutlineIcon /> : <EditOutlinedIcon />}
                  </IconButton>
                </span>
              </Tooltip>

              <Tooltip
                title={(dbstate === 'En curso') ? "No se pueden eliminar atributos con el SAIC en curso" : isDisabled ? "El atributo está en uso" : "Borrar"}
                arrow
                slotProps={{
                  popper: {
                    modifiers: [
                      {
                        name: 'offset',
                        options: {
                          offset: [0, 6],
                        },
                      },
                    ],
                  },
                }}
              >
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    verticalAlign: 'middle',
                    lineHeight: 0,
                  }}
                >
                  <IconButton
                    onClick={() => deleteAttribute(params.row.id)}
                    style={{ backgroundColor: isDisabled || (dbstate === 'En curso') ? '#d3d3d3' : '#d32f2f', color: isDisabled || (dbstate === 'En curso') ? '#595959' : 'white', borderRadius: '50%' }}
                    disabled={isDisabled || (dbstate === 'En curso')}
                  >
                    <DeleteForeverOutlinedIcon />
                  </IconButton>
                </span>
              </Tooltip>
            </Box>
          );
        }
      }]
      : []),
  ];

  const rows = filteredAttributes.map((attribute) => {

    return {
      id: attribute.id,
      coding: attribute.coding,
      description: attribute.description,
      position: attribute.position,
      possibleValues: attribute.possibleValues.length > 0
        ? attribute.possibleValues.map((possibleValue) => possibleValue.value).join('; ')
        : '-',
      usedInDocs: attribute.usedInDocs ? 'si' : 'no',
      usedInEvidence: attribute.usedInEvidence ? 'si' : 'no',
      usedInIndicatorGroups: attribute.usedInIndicatorGroups ? 'si' : 'no'
    };
  });


  const paginationModel = { page: 0, pageSize: 25 };


  return (
    <Grid container spacing={2} size={12}>
      <Grid size={80}>
        <Box display="flex" justifyContent="center">
          <Typography variant="h4" gutterBottom>Gestión de Atributos del SAIC {localStorage.getItem('databaseName').match(/(\d{4}_\d{4})$/)[0] || ''}</Typography>
        </Box>
      </Grid>

      <Grid size={80}>
        <Search>
          <SearchIconWrapper>
            <SearchIcon />
          </SearchIconWrapper>
          <StyledInputBase
            placeholder="Buscar atributo"
            inputProps={{ 'aria-label': 'buscar' }}
            value={name}
            onChange={handleInputChange}
            fullWidth
          />
        </Search>
      </Grid>

      {Array.isArray(filteredAttributes) && filteredAttributes.length > 0 ? (
        <Paper sx={{ width: '100%' }}>
          <DataGrid
            localeText={esES.components.MuiDataGrid.defaultProps.localeText}
            rows={rows}
            columns={columns}
            initialState={{ pagination: { paginationModel } }}
            pageSizeOptions={[25, 50, 100]}
          />
        </Paper>
      ) : (
        <Typography variant="body1" gutterBottom>
          Atributos no encontrados
        </Typography>
      )}

      {dbstate === 'Abierto' ? (<Grid size={80}>
        <Button
          variant="contained"
          onClick={navigateAddAttribute}
          fullWidth
        >
          <Typography variant="button">Añadir Atributo</Typography>
        </Button>
      </Grid>
      ) : null}
    </Grid>
  );
}
export default AttribManagementPage;