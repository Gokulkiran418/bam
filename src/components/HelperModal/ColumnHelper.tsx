'use client';
import { useState } from 'react';
import { 
    IconButton, 
    Tooltip,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Box,
    Typography,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    Paper,
    Divider,
    Chip
} from '@mui/material';
import { 
    HelpOutline, 
    Close, 
    TextFields,
    Label,
    Category,
    DataObject,
    CheckBox,
    Phone,
    List as ListIcon,
    CalendarToday,
    ToggleOn
} from '@mui/icons-material';

interface FieldCreationHelperProps {
    position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
    inline?: boolean;
    text?: string;
}

const FieldCreationHelper = ({ position = 'top-right', inline = false, text }: FieldCreationHelperProps) => {
    const [open, setOpen] = useState(false);

    const handleOpen = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    const getInstructions = () => {
        return {
            title: 'Cómo Crear un Nuevo Campo',
            sections: [
                {
                    icon: <Label />,
                    title: 'Nombre del Campo',
                    description: 'Nombre interno usado para almacenar datos en la base de datos.',
                    details: ['Debe ser único.']
                },
                {
                    icon: <TextFields />,
                    title: 'Nombre a Mostrar',
                    description: 'El título de la columna que verán los usuarios en la interfaz.'
                },
                {
                    icon: <Category />,
                    title: 'Categoría',
                    description: 'Elige una categoría para mantener la campos organizada:',
                    details: [
                        'Detalles del Caso',
                        'Información Personal',
                        'Otros'
                    ]
                },
                {
                    icon: <DataObject />,
                    title: 'Tipo de Dato',
                    description: 'Selecciona el formato del campo:',
                    details: [
                        'Texto → Define la longitud mínima y máxima Texto.',
                        'Número → Acepta solo valores numéricos.',
                        'Fecha → Campo para configurar la fecha',
                        'Sí/No → Es un campo con dos opciones fijas: Sí o No.',
                        'Teléfono → Campo para configurar el número de teléfono',
                        'Lista de Opciones → Un menú donde el usuario solo puede elegir una opción de las que tú definas (ejemplo: "Rojo", "Azul", "Verde"). Debes escribir cada opción y añadirla.',
                        
                    ],
                    subDetails: [
                        'Escribe un nombre de opción, luego pulsa Enter o haz clic en Agregar.',
                        'Repite para añadir más opciones.',
                        'Cada opción debe tener un nombre único.'
                    ]
                },
                {
                    icon: <ToggleOn />,
                    title: 'Campo Obligatorio',
                    description: 'Si activas esta opción, el campo no puede quedar vacío. Siempre se debe llenar al crear un nuevo registro, sin importar el tipo de campo o categoría.',
                    details: ['Se puede aplicar a cualquier campo, sin importar la categoría o el tipo de dato.']
                }
            ]
        };
    };

    const instructions = getInstructions();

    if (inline && text) {
        return (
            <>
                <Tooltip title="Click for help" arrow>
                    <IconButton 
                        size="small" 
                        color="info" 
                        onClick={handleOpen}
                        sx={{ ml: 1 }}
                    >
                        <HelpOutline fontSize="small" />
                    </IconButton>
                </Tooltip>

                <Dialog
                    open={open}
                    onClose={handleClose}
                    maxWidth="md"
                    fullWidth
                    PaperProps={{
                        sx: {
                            borderRadius: 2,
                            boxShadow: '0 8px 32px rgba(0,0,0,0.12)'
                        }
                    }}
                >
                    <DialogTitle sx={{ 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        alignItems: 'center',
                        pb: 1
                    }}>
                        <Typography variant="h5" component="div" fontWeight="bold">
                            {instructions.title}
                        </Typography>
                        <IconButton onClick={handleClose} size="small">
                            <Close />
                        </IconButton>
                    </DialogTitle>
                    
                    <DialogContent sx={{ pt: 0 }}>
                        <List sx={{ py: 0 }}>
                            {instructions.sections.map((section, index) => (
                                <Box key={index}>
                                    <ListItem sx={{ px: 0, py: 1.5 }}>
                                        <ListItemIcon sx={{ color: 'primary.main', minWidth: 40 }}>
                                            {section.icon}
                                        </ListItemIcon>
                                        <ListItemText
                                            primary={
                                                <Typography variant="subtitle1" component="div" fontWeight="bold" color="text.primary">
                                                    {section.title}
                                                </Typography>
                                            }
                                            secondary={
                                                <Box component="span">
                                                    <Typography variant="body2" component="span" color="text.secondary" sx={{ mb: 1, display: 'block' }}>
                                                        {section.description}
                                                    </Typography>
                                                    {section.details && (
                                                        <Box component="span" sx={{ mb: 1, display: 'block' }}>
                                                            {section.details.map((detail, detailIndex) => (
                                                                <Typography 
                                                                    key={detailIndex} 
                                                                    variant="body2" 
                                                                    component="span"
                                                                    color="text.secondary"
                                                                    sx={{ ml: 2, mb: 0.5, display: 'block' }}
                                                                >
                                                                    • {detail}
                                                                </Typography>
                                                            ))}
                                                        </Box>
                                                    )}
                                                    {section.subDetails && (
                                                        <Paper 
                                                            elevation={0} 
                                                            component="span"
                                                            sx={{ 
                                                                p: 1.5, 
                                                                mt: 1, 
                                                                bgcolor: 'info.50', 
                                                                border: '1px solid',
                                                                borderColor: 'info.200',
                                                                borderRadius: 1,
                                                                display: 'block'
                                                            }}
                                                        >
                                                            {section.subDetails.map((subDetail, subIndex) => (
                                                                <Typography 
                                                                    key={subIndex} 
                                                                    variant="body2" 
                                                                    component="span"
                                                                    color="info.main"
                                                                    sx={{ mb: 0.5, display: 'block' }}
                                                                >
                                                                    • {subDetail}
                                                                </Typography>
                                                            ))}
                                                        </Paper>
                                                    )}
                                                </Box>
                                            }
                                        />
                                    </ListItem>
                                    {index < instructions.sections.length - 1 && (
                                        <Divider variant="fullWidth" sx={{ mx: 2 }} />
                                    )}
                                </Box>
                            ))}
                        </List>
                    </DialogContent>
                    
                    <DialogActions sx={{ px: 3, pb: 3, pt: 1 }}>
                        <IconButton onClick={handleClose} color="primary">
                            ¡Entendido!
                        </IconButton>
                    </DialogActions>
                </Dialog>
            </>
        );
    }

    return (
        <>
            <Tooltip title="Cómo crear un nuevo campo" arrow>
                <IconButton 
                    size="small" 
                    color="info" 
                    onClick={handleOpen}
                    sx={{ 
                        position: 'absolute',
                        ...(position === 'top-right' && { top: 16, right: 16 }),
                        ...(position === 'top-left' && { top: 16, left: 16 }),
                        ...(position === 'bottom-right' && { bottom: 16, right: 16 }),
                        ...(position === 'bottom-left' && { bottom: 16, left: 16 })
                    }}
                >
                    <HelpOutline />
                </IconButton>
            </Tooltip>

            <Dialog
                open={open}
                onClose={handleClose}
                maxWidth="md"
                fullWidth
                PaperProps={{
                    sx: {
                        borderRadius: 2,
                        boxShadow: '0 8px 32px rgba(0,0,0,0.12)'
                    }
                }}
            >
                <DialogTitle sx={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    pb: 1
                }}>
                    <Typography variant="h5" component="div" fontWeight="bold">
                        {instructions.title}
                    </Typography>
                    <IconButton onClick={handleClose} size="small">
                        <Close />
                    </IconButton>
                </DialogTitle>
                
                <DialogContent sx={{ pt: 0 }}>
                    <List sx={{ py: 0 }}>
                        {instructions.sections.map((section, index) => (
                            <Box key={index}>
                                <ListItem sx={{ px: 0, py: 1.5 }}>
                                    <ListItemIcon sx={{ color: 'primary.main', minWidth: 40 }}>
                                        {section.icon}
                                    </ListItemIcon>
                                    <ListItemText
                                        primary={
                                            <Typography variant="subtitle1" component="div" fontWeight="bold" color="text.primary">
                                                {section.title}
                                            </Typography>
                                        }
                                        secondary={
                                            <Box component="span">
                                                <Typography variant="body2" component="span" color="text.secondary" sx={{ mb: 1, display: 'block' }}>
                                                    {section.description}
                                                </Typography>
                                                {section.details && (
                                                    <Box component="span" sx={{ mb: 1, display: 'block' }}>
                                                        {section.details.map((detail, detailIndex) => (
                                                            <Typography 
                                                                key={detailIndex} 
                                                                variant="body2" 
                                                                component="span"
                                                                color="text.secondary"
                                                                sx={{ ml: 2, mb: 0.5, display: 'block' }}
                                                            >
                                                                • {detail}
                                                            </Typography>
                                                        ))}
                                                    </Box>
                                                )}
                                                {section.subDetails && (
                                                    <Paper 
                                                        elevation={0} 
                                                        component="span"
                                                        sx={{ 
                                                            p: 1.5, 
                                                            mt: 1, 
                                                            bgcolor: 'info.50', 
                                                            border: '1px solid',
                                                            borderColor: 'info.200',
                                                            borderRadius: 1,
                                                            display: 'block'
                                                        }}
                                                    >
                                                        {section.subDetails.map((subDetail, subIndex) => (
                                                            <Typography 
                                                                key={subIndex} 
                                                                variant="body2" 
                                                                component="span"
                                                                color="info.main"
                                                                sx={{ mb: 0.5, display: 'block' }}
                                                            >
                                                                • {subDetail}
                                                            </Typography>
                                                        ))}
                                                    </Paper>
                                                )}
                                            </Box>
                                        }
                                    />
                                </ListItem>
                                {index < instructions.sections.length - 1 && (
                                    <Divider variant="fullWidth" sx={{ mx: 2 }} />
                                )}
                            </Box>
                        ))}
                    </List>
                </DialogContent>
                
                <DialogActions sx={{ px: 3, pb: 3, pt: 1 }}>
                    
                    <IconButton onClick={handleClose} color="primary">
                        ¡Entendido!
                    </IconButton>
                </DialogActions>
            </Dialog>
        </>
    );
};

export default FieldCreationHelper;