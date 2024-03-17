import React, { useCallback, useState } from 'react';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import { useDropzone } from 'react-dropzone'

function UploadPage() {

    const [files, setFiles] = useState([]);
    const onDrop = useCallback((acceptedFiles) => {
        if (acceptedFiles?.length) {
            setFiles(prevFiles => [
                ...prevFiles,
                ...acceptedFiles?.map(file =>
                    Object.assign(file, { preview: URL.createObjectURL(file) })
                )
            ])
        }
    }, []);

    const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
        accept: {
            'application/pdf': [] //accept only PDF
        },
        noClick: true,
        onDrop,
        maxSize: 1024 * 5000 //max size 5 mb
    });

    return (
        <React.Fragment>
            <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100%' }} >
                <Typography sx={{ fontSize: '35px', fontWeight: 700 }}> Upload your resume </Typography>
                <Typography sx={{ fontSize: '16px', marginBottom: '20px', width: '700px', textAlign: 'center', }}> We currently only support resumes in PDF format 😄. Also ensure the file size is less than 5MB </Typography>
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
                                    Choose File
                                </Button>
                            </>
                    }

                </Box>
                <Typography sx={{ fontSize: '16px', marginTop: '20px', maxWidth: '600px', textAlign: 'center' }}> Pro Tip 💡: Resumes with detailed work experience and education help us to provide better search results </Typography>
            </Box>
            <ul>
                {files?.map(file => (
                    <li key={file.name}>
                        {file?.name}
                    </li>
                ))}
            </ul>
        </React.Fragment >
    )
}

export default UploadPage