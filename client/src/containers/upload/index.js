import React, { useCallback, useEffect, useState } from 'react';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import { useDropzone } from 'react-dropzone'
import { motion, AnimatePresence } from 'framer-motion';
import RemoveCircleOutlineIcon from '@mui/icons-material/RemoveCircleOutline';
import Icon from '../../components/iconButton';
import PDFIcon from '../../assets/icons/pdf.svg';
import { stringReducer, stringReducerEnd } from '../../utils';
import Full from '../../assets/full.gif';
import { uploadSingleFile, uploadBatchFiles } from '../../services/apis';
import CustomSnackbar from '../../components/snackbar';
import OverflowTooltip from '../../components/OverflowTooltop';

function UploadPage() {

    const [files, setFiles] = useState([]);
    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState('');
    const onDrop = useCallback((acceptedFiles) => {
        setFiles(prevFiles => {
            if (prevFiles.length + acceptedFiles.length < 11) {
                return [
                    ...prevFiles,
                    ...acceptedFiles
                ];
            } else {
                return prevFiles; // Return previous files if limit is exceeded
            }
        });
    }, []);

    const snackbarClose = () => {
        setSnackbarOpen(false);
    };

    const handleDelete = (index) => {
        const updatedFiles = [...files];
        updatedFiles?.splice(index, 1);
        setFiles(updatedFiles);
    };

    const handleUpload = () => {
        if (files?.length === 1) {
            var formData = new FormData();
            formData.append('file', files[0]);
            console.log("file: ", files[0])
            uploadSingleFile(formData).then((res) => {
                if (res?.status === 200 && res?.data?.includes('already')) {
                    console.log("res: ", res);
                    setSnackbarOpen(true);
                    setSnackbarMessage(`${stringReducerEnd(files[0]?.name, 15)} already exists`);
                    setFiles([]);
                } else if (res?.status === 200) {
                    console.log("res: ", res);
                }
            });
        } else {
            var formData = new FormData();
            for (var x = 0; x < files.length; x++) {
                formData.append("file", files[x]);
            }
            uploadBatchFiles(formData).then((res) => {
                console.log("res: ", res?.data);
                if (res?.status === 200 && res?.data?.uploadedFiles?.length > 0) {
                    console.log("res: ", res?.data?.alreadyUploadedFiles);
                    setSnackbarOpen(true);
                    setSnackbarMessage(`Files successfully uploaded`);
                } else if (res?.status === 200 && res?.data?.alreadyUploadedFiles.length > 0) {
                    console.log("res: ", res?.data?.alreadyUploadedFiles);
                    setSnackbarOpen(true);
                    setSnackbarMessage(`Files already exist`);
                } else {
                    setSnackbarOpen(true);
                    setSnackbarMessage(`File upload failed (Uploaded files must be either in .pdf or .docx format)`);
                }
                setFiles([]);
            });
        }
    };

    const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
        accept: {
            'application/pdf': [] //accept only PDF
        },
        noClick: true,
        maxFiles: 10,
        disabled: files?.length > 9,
        onDrop,
        maxSize: 1024 * 5000 //max size 5 mb
    });

    return (
        <React.Fragment>
            <CustomSnackbar
                message={snackbarMessage}
                open={snackbarOpen}
                onClose={snackbarClose}
                clickHandler={snackbarClose}
            />
            <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '90%' }} >
                <Typography sx={{ fontSize: '35px', fontWeight: 700 }}> Upload your resume </Typography>
                <Typography sx={{ fontSize: '16px', marginBottom: '20px', width: '700px', textAlign: 'center', }}> We currently only support resumes in PDF format 😄. Also ensure the file size is less than 5MB.  (Max 10 files) </Typography>
                <Box
                    {...getRootProps()}
                    display='flex'
                    justifyContent='center'
                    flexDirection='column'
                    alignItems='center'
                    sx={{
                        height: '200px',
                        width: '500px',
                        border: '1px dashed gray',
                        borderRadius: '15px',
                        padding: '20px',
                        borderSpacing: '26px'
                    }}>
                    <input {...getInputProps()} />
                    {
                        isDragActive ?
                            <Typography sx={{ width: '80%', textAlign: 'center', fontSize: '20px', fontWeight: 700 }}>
                                Drop your files here... </Typography> :
                            <>
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={(files?.length > 0 || files?.length > 9) && files?.length < 10}
                                        initial={{
                                            y: 2,
                                            opacity: 0
                                        }}
                                        animate={{ y: 0, opacity: 1 }}
                                        exit={{ y: -7, opacity: 0 }}
                                        transition={{ duration: 0.25 }}
                                        style={{
                                            display: 'flex',
                                            flexDirection: 'column',
                                            alignItems: 'center'
                                        }}
                                    >
                                        {files?.length < 10 &&
                                            <>
                                                <Typography sx={{ width: '80%', textAlign: 'center', fontSize: '20px', fontWeight: 700 }}>
                                                    Drag and drop your resume here or choose a file from your device </Typography>
                                                <Button height='50px' onClick={open} sx={{
                                                    backgroundColor: '#EEE',
                                                    marginTop: '10px',
                                                    width: '200px',
                                                    border: '1px solid #DDD',
                                                    fontSize: '15px',
                                                    color: '#000',
                                                    ":hover": {
                                                        border: '1px solid #EEE',
                                                        backgroundColor: '#DDD',
                                                    }
                                                }}>
                                                    Choose Files
                                                </Button>
                                            </>
                                        }
                                        {files?.length > 9 &&
                                            <motion.div
                                                initial={{
                                                    y: 2,
                                                    opacity: 0
                                                }}
                                                animate={{ y: 0, opacity: 1 }}
                                                exit={{ y: -7, opacity: 0 }}
                                                transition={{ duration: 0.25 }}
                                                style={{
                                                    display: 'flex',
                                                    flexDirection: 'column',
                                                    alignItems: 'center'
                                                }}
                                            >
                                                <>
                                                    <Icon src={Full} />
                                                    <Typography sx={{ width: '80%', textAlign: 'center', fontSize: '20px', fontWeight: 700 }}>
                                                        I'm already full... please upload </Typography>
                                                </>
                                            </motion.div>
                                        }
                                        {files?.length > 0 &&
                                            <Button height='50px'
                                                onClick={handleUpload}
                                                sx={{
                                                    backgroundColor: '#8c1cea',
                                                    marginTop: '10px',
                                                    width: '200px',
                                                    border: '1px solid #DDD',
                                                    fontSize: '15px',
                                                    color: '#FFF',
                                                    ":hover": {
                                                        backgroundColor: '#8c1cea',
                                                    }
                                                }}>
                                                Upload
                                            </Button>
                                        }
                                    </motion.div>
                                </AnimatePresence>
                            </>
                    }

                </Box>
                <Typography sx={{ fontSize: '16px', marginTop: '20px', maxWidth: '600px', textAlign: 'center' }}> Pro Tip 💡: Resumes with detailed work experience and education help us to provide better search results </Typography>
            </Box>
            <Box sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'center', alignItems: 'center', height: '10%', maxWidth: '100%' }}>
                {files?.map((file, index) => (
                    <Box sx={{ display: 'flex', flexDirection: 'column', width: '100px' }}>
                        <Tooltip title="Delete">
                            <RemoveCircleOutlineIcon onClick={() => handleDelete(index)} sx={{
                                position: 'relative',
                                top: '5px',
                                left: '75px',
                                color: '#fe2318',
                                fontSize: '20px',
                                cursor: 'pointer'
                            }} />
                        </Tooltip>
                        <Icon src={PDFIcon} display='flex' type='static' />
                        <Tooltip title={file?.name}>
                            {/* <OverflowTooltip title={file?.name} length={22} /> */}
                            <Typography fontSize={12} textAlign='center'>
                                {stringReducerEnd(file?.name, 10)}
                            </Typography>
                        </Tooltip>
                    </Box>
                ))}
            </Box>
        </React.Fragment >
    )
}

export default UploadPage