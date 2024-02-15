import * as React from 'react'
import {
	Box,
	Grid,
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow,
	Paper
} from '@mui/material'
import { Cards } from './Cards'

function createData(name, phone, email, status, added) {
	return { name, phone, email, status, added }
}

const rows = [
	createData('Manish Batchu', 123456789, 'manish@pisog.com', 'Added', 'Jan 1st 2024'),
	createData('Manish Batchu', 123456789, 'manish@pisog.com', 'Added', 'Jan 1st 2024'),
	createData('Manish Batchu', 123456789, 'manish@pisog.com', 'Added', 'Jan 1st 2024'),
	createData('Manish Batchu', 123456789, 'manish@pisog.com', 'Added', 'Jan 1st 2024'),
	createData('Manish Batchu', 123456789, 'manish@pisog.com', 'Added', 'Jan 1st 2024'),
	createData('Manish Batchu', 123456789, 'manish@pisog.com', 'Added', 'Jan 1st 2024'),
	createData('Manish Batchu', 123456789, 'manish@pisog.com', 'Added', 'Jan 1st 2024')
]

const cardData = [
	{
		heading: 'Total Resumes',
		value: '1560',
		// component: <Box sx={{ mt: "10px" }}>This week : 11%</Box>,
		info: 'Averge daily Upload 113'
	},
	{
		heading: 'Uploads',
		value: '846',
		// component: <Box>gg</Box>,
		info: 'Averge daily Upload 34'
	},
	{
		heading: 'Uploads',
		value: '560',
		// component: <Box>gg</Box>,
		info: 'Averge daily Upload 56'
	},
	{
		heading: 'Shortlisted',
		value: '68%',
		// component: <Box>gg</Box>,
		info: 'Averge daily Upload 12%'
	}
]

export default function CandidatesTable() {
	return (
		<Box
			sx={{
				height: 400,
				width: '100%'

				// padding: "20px",
			}}>
			<Grid container sx={{ background: '#E5E4E2' }}>
				{cardData.map((item) => (
					<Grid item xs={3} sx={{ padding: '15px' }}>
						<Cards
							heading={item.heading}
							value={item.value}
							component={item.component}
							info={item.info}
						/>
					</Grid>
				))}
			</Grid>

			<Box>
				<TableContainer component={Paper} sx={{ mt: '50px' }}>
					<Table sx={{ minWidth: 650 }} aria-label="simple table">
						<TableHead>
							<TableRow>
								<TableCell>File Name</TableCell>
								<TableCell align="right">Phone</TableCell>
								<TableCell align="right">Email</TableCell>
								<TableCell align="right">Status</TableCell>
								<TableCell align="right">Added</TableCell>
							</TableRow>
						</TableHead>
						<TableBody>
							{rows.map((row) => (
								<TableRow key={row.name} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
									<TableCell component="th" scope="row">
										{row.name}
									</TableCell>
									<TableCell align="right">{row.phone}</TableCell>
									<TableCell align="right">{row.email}</TableCell>
									<TableCell align="right">{row.status}</TableCell>
									<TableCell align="right">{row.added}</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</TableContainer>
			</Box>
		</Box>
	)
}
