import React, { useState } from 'react'
import "./style.css";
import profileresponse from "./singleprofile.json";
import Box from '@mui/material/Box';
import Avatar from '@mui/material/Avatar';
import { styled } from '@mui/material/styles';
import Chip from '@mui/material/Chip';
import { Button, IconButton, Input } from '@mui/material';
import TextField from '@mui/material/TextField';
import AddIcon from '@mui/icons-material/Add';
import DoneIcon from '@mui/icons-material/Done';
import CloseIcon from '@mui/icons-material/Close';
import Typography from '@mui/material/Typography';
import { AvatarName } from '../../utils';

const ListItem = styled('li')(({ theme }) => ({
    margin: theme.spacing(0.5),
}));

function ProfileDetails() {
    const [profile, setProfile] = useState(profileresponse)
    const [skills, setSkills] = useState(profile.skills);
    const [otherskills, setotherskills] = useState(profile.OtherSkills);
    const [newskill, setnewskill] = useState();
    const [isaddskills, setisaddskills] = useState(false);
    const [isotherskill, setisotherskill] = useState(false);

    const [roles, setrole] = useState(profile.roles);
    const [otherroles, setotherroles] = useState(profile.OtherRoles);
    const [newrole, setnewrole] = useState();
    const [isaddroles, setisaddroles] = useState(false);
    const [isotherroles, setisotherroles] = useState(false);

    const [isedit, setisedit] = useState(false);

    const handleEditClick = () => {
        setisedit(true);
    }

    const handleSkillDelete = (chipToDelete) => () => {
        setSkills((chips) => chips.filter((chip) => chip.skill_id !== chipToDelete.skill_id));
    };

    const handleOtherSkillDelete = (chipToDelete) => () => {
        setotherskills((chips) => chips.filter((chip) => chip !== chipToDelete));
    };
    const handleAddSkills = () => {
        setisaddskills(true);
    }

    const handleskillChange = (event) => {
        setnewskill(event.target.value);
    };

    const handleskilldone = () => {
        const maxSkillId = skills.reduce((maxId, skill) => Math.max(maxId, skill.skill_id), 0);
        const newSkillId = maxSkillId + 1;
        setSkills(prevSkills => [
            ...prevSkills,
            {
                skill_id: newSkillId,
                name: newskill,
            }
        ]);
        setisaddskills(false);
        setisedit(true);
        setnewskill("");
    }

    const handleskillcancle = () => {
        setisaddskills(false);
    }

    const handleOtherSkillClick = () => {
        if (isotherskill) {
            setisotherskill(false)
        }
        else {
            setisotherskill(true)
        }
    }


    const handleRoleDelete = (chipToDelete) => () => {
        setrole((chips) => chips.filter((chip) => chip !== chipToDelete));
    };

    const handleOtherRoleDelete = (chipToDelete) => () => {
        setotherroles((chips) => chips.filter((chip) => chip !== chipToDelete));
    };

    const handleAddRoles = () => {
        setisaddroles(true);
    }

    const handleroleChange = (event) => {
        setnewrole(event.target.value);
    };

    const handleroledone = () => {
        setrole(prevRole => [
            ...prevRole,
            newrole
        ]);
        setisaddroles(false);
        setisedit(true);
        setnewrole("");
    }

    const handlerolecancle = () => {
        setisaddroles(false);
    }

    const handleOtherRoleClick = () => {
        if (isotherroles) {
            setisotherroles(false)
        }
        else {
            setisotherroles(true)
        }
    }

    const handleProfileChange = (fieldName) => (event) => {
        setProfile({ ...profile, [fieldName]: event.target.value });
    };

    const handleSave = () => {
        //api call to post the latest profile information
        setisedit(false);
    }

    return (
        <>
            <Box>
                <Box sx={{ display: "flex", minHeight: '100px' }}>
                    <Avatar
                        alt={profile.ProfileName}
                        sx={{ width: 65, height: 65, bgcolor: '#8c1cea', color: 'white', marginTop: '15px' }}
                    >
                        <Typography variant='h5'>{AvatarName(profile?.ProfileName)}</Typography>
                    </Avatar>
                    {
                        isedit ? (
                            <Box sx={{ display: 'flex', flexDirection: 'row', gap: '10px', marginLeft: 5, marginTop: '25px' }}>
                                <div>
                                    <b>🙎‍♂️Profile Name :</b>
                                    <Input value={profile.ProfileName} onChange={handleProfileChange('ProfileName')} />
                                </div>
                                <div>
                                    <b>📧Email :</b>
                                    <Input value={profile.Email} onChange={handleProfileChange('Email')} />
                                </div>
                                <div>
                                    <b>🏚️Address :</b>
                                    <Input value={profile.Address} onChange={handleProfileChange('Address')} />
                                </div>
                                <div>
                                    <b>🌃City :</b>
                                    <Input value={profile.City} onChange={handleProfileChange('City')} />
                                </div>
                                <div>
                                    <b>📞Contact :</b>
                                    <Input value={profile.PhoneNumber} onChange={handleProfileChange('PhoneNumber')} />
                                </div>
                                <div>
                                    <b>🧪Experience :</b>
                                    <Input value={profile.Experience} onChange={handleProfileChange('Experience')} />
                                </div>
                                <div>
                                    <Button height='70px'
                                        sx={{
                                            backgroundColor: '#8c1cea',
                                            width: '100px',
                                            border: '1px solid #DDD',
                                            fontSize: '15px',
                                            color: '#FFF',
                                            ":hover": {
                                                backgroundColor: '#8c1cea',
                                            }
                                        }}
                                        onClick={handleSave}
                                    >
                                        Cancel
                                    </Button>
                                </div>
                            </Box>
                        ) : (
                            <Box sx={{ display: "flex" }}>
                                <Box sx={{ marginLeft: 5 }}>
                                    <Typography
                                        sx={{ width: '100%', fontSize: '20px', fontWeight: 700 }}>
                                        {profile.ProfileName}
                                    </Typography>
                                    <Typography
                                        sx={{ width: '100%', fontSize: '15px', fontWeight: 50 }}>
                                        <b>📧Email :</b> {profile.Email}
                                    </Typography>
                                    <Typography
                                        sx={{ width: '100%', fontSize: '15px', fontWeight: 50 }}>
                                        <b>🏚️Address :</b> {profile.Address},{profile.City}
                                    </Typography>
                                    <Typography
                                        sx={{ width: '100%', fontSize: '15px', fontWeight: 50 }}>
                                        <b>📞Contact :</b> {profile.PhoneNumber}
                                    </Typography>
                                </Box>
                                <Box sx={{ marginLeft: '50px' }}>
                                    <Typography
                                        sx={{ width: '100%', fontSize: '25px', fontWeight: 700 }}>
                                        Opinion from HR {profile.HrReject ? '👎' : '👍'}
                                    </Typography>
                                    <Typography
                                        sx={{ width: '100%', fontSize: '40px', fontWeight: 50 }}>
                                        Experience <span style={{ color: "#8c1cea" }}>{profile.Experience}</span> years
                                    </Typography>
                                </Box>
                                <Button
                                    sx={{
                                        backgroundColor: '#EEE',
                                        marginLeft: '400px',
                                        width: '200px',
                                        height: '40px',
                                        border: '1px solid #DDD',
                                        fontSize: '15px',
                                        color: '#000',
                                        ":hover": {
                                            border: '1px solid #EEE',
                                            backgroundColor: '#DDD',
                                        }
                                    }}
                                    onClick={handleEditClick}
                                >
                                    Edit Profile
                                </Button>
                            </Box>
                        )
                    }
                </Box>
                <Box sx={{ display: "flex", minHeight: '100px', marginTop: '15px' }}>
                    <Box sx={{ minWidth: '800px', maxWidth: '800px', marginTop: '10px' }}>
                        <Box sx={{ display: "flex", marginTop: '10px' }}>
                            <Typography variant='h5'>Skills🎯</Typography>
                            <Button sx={{
                                backgroundColor: '#EEE',
                                marginLeft: '15px',
                                width: '100px',
                                height: '30px',
                                border: '1px solid #DDD',
                                fontSize: '15px',
                                color: '#000',
                                ":hover": {
                                    border: '1px solid #EEE',
                                    backgroundColor: '#DDD',
                                }
                            }}
                                onClick={handleOtherSkillClick}
                            >
                                {isotherskill ? 'Skills' : 'Other skills'}
                            </Button>
                            {
                                isedit &&
                                <IconButton
                                    sx={{
                                        marginLeft: '15px'
                                    }}
                                    onClick={handleAddSkills}
                                >
                                    <AddIcon />
                                </IconButton>
                            }
                            {isaddskills &&
                                <Box>
                                    <Input
                                        placeholder='Enter new skill'
                                        value={newskill}
                                        onChange={handleskillChange}
                                    />
                                    <IconButton onClick={handleskilldone} sx={{ color: 'green' }}>
                                        <DoneIcon />
                                    </IconButton >
                                    <IconButton onClick={handleskillcancle} sx={{ color: 'red' }}>
                                        <CloseIcon />
                                    </IconButton>
                                </Box>
                            }
                        </Box>
                        <Box
                            sx={{
                                display: 'flex',
                                justifyContent: 'left',
                                flexWrap: 'wrap',
                                listStyle: 'none',
                                p: 0.5,
                                m: 0
                            }}
                            component="ul"
                        >
                            {skills.map((data) => {
                                return (
                                    <ListItem key={data.skill_id}>
                                        <Chip
                                            label={data.name}
                                            onDelete={isedit ? handleSkillDelete(data) : undefined}
                                        />
                                    </ListItem>
                                );
                            })}
                            {isotherskill && otherskills.map((data, index) => {
                                return (
                                    <ListItem key={index}>
                                        <Chip
                                            label={data}
                                            onDelete={isedit ? handleOtherSkillDelete(data) : undefined}
                                        />
                                    </ListItem>
                                );
                            })}
                        </Box>
                        <Box sx={{ display: "flex", marginTop: '20px' }}>
                            <Typography variant='h5'>Roles🥇</Typography>
                            <Button sx={{
                                backgroundColor: '#EEE',
                                marginLeft: '15px',
                                width: '100px',
                                height: '30px',
                                border: '1px solid #DDD',
                                fontSize: '15px',
                                color: '#000',
                                ":hover": {
                                    border: '1px solid #EEE',
                                    backgroundColor: '#DDD',
                                }
                            }}
                                onClick={handleOtherRoleClick}
                            >
                                {isotherroles ? 'Roles' : 'Other Roles'}
                            </Button>
                            {
                                isedit &&
                                <IconButton
                                    sx={{
                                        marginLeft: '15px'
                                    }}
                                    onClick={handleAddRoles}
                                >
                                    <AddIcon />
                                </IconButton>
                            }
                            {isaddroles &&
                                <Box>
                                    <Input
                                        placeholder='Enter new role'
                                        value={newrole}
                                        onChange={handleroleChange}
                                    />
                                    <IconButton onClick={handleroledone} sx={{ color: 'green' }}>
                                        <DoneIcon />
                                    </IconButton>
                                    <IconButton onClick={handlerolecancle} sx={{ color: 'red' }}>
                                        <CloseIcon />
                                    </IconButton>
                                </Box>
                            }
                        </Box>
                        <Box
                            sx={{
                                display: 'flex',
                                justifyContent: 'left',
                                flexWrap: 'wrap',
                                listStyle: 'none',
                                p: 0.5,
                                m: 0,
                            }}
                            component="ul"
                        >
                            {roles.map((data, index) => {
                                return (
                                    <ListItem key={index}>
                                        <Chip
                                            label={data}
                                            onDelete={isedit ? handleRoleDelete(data) : undefined}
                                        />
                                    </ListItem>
                                );
                            })}
                            {isotherroles && otherroles.map((data, index) => {
                                return (
                                    <ListItem key={index}>
                                        <Chip
                                            label={data}
                                            onDelete={isedit ? handleOtherRoleDelete(data) : undefined}
                                        />
                                    </ListItem>
                                );
                            })}
                        </Box>
                    </Box>
                    <Box sx={{ minWidth: '500px', maxWidth: '500px', marginTop: '10px' }}>
                        <Box>
                            <Typography variant='h5'>Notes📋</Typography>
                            <TextField
                                id="filled-multiline-static"
                                placeholder="Write a note..."
                                multiline
                                rows={14}
                                variant="filled"
                                borderRadius='20px'
                                InputProps={{ disableUnderline: true }}
                                sx={{
                                    marginTop: '10px',
                                    marginleft: '5px',
                                    width: '600px',
                                    fontSize: '15px',
                                    color: 'grey',
                                    border: '1px solid grey',
                                    borderRadius: '20px'
                                }}
                            />
                            <Box sx={{ display: 'flex', marginTop: '10px', float: 'right' }} >
                                <Button height='70px'
                                    sx={{
                                        backgroundColor: '#8c1cea',
                                        width: '200px',
                                        marginRight: '10px',
                                        border: '1px solid #DDD',
                                        fontSize: '15px',
                                        color: '#FFF',
                                        ":hover": {
                                            backgroundColor: '#8c1cea',
                                        }
                                    }}
                                    onClick={handleSave}
                                >
                                    Save and Continue
                                </Button>
                                <Button height='70px' sx={{
                                    backgroundColor: '#EEE',
                                    width: '200px',
                                    border: '1px solid #DDD',
                                    fontSize: '15px',
                                    color: '#000',
                                    ":hover": {
                                        border: '1px solid #EEE',
                                        backgroundColor: '#DDD',
                                    }
                                }}>
                                    Download Resume
                                </Button>
                            </Box>
                        </Box>
                    </Box>
                </Box>
            </Box>
        </>
    )
}

export default ProfileDetails;