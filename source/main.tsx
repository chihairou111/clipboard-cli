import React, {useState} from 'react';
import {Box, useStdout, Text} from 'ink';
import Gradient from 'ink-gradient';
import BigText from 'ink-big-text';
import Picker, {type Page} from './picker.js';

export default function Main() {
	const {stdout} = useStdout();
	const columns = stdout?.columns ?? 80;
	const rows = stdout?.rows ?? 24;

	const [page, setPage] = useState<Page>('Clipboard');

	return (
		<Box
			flexGrow={1}
			flexShrink={0}
			width={columns}
			height={rows}
			flexDirection="column"
		>
			<Box flexGrow={1} flexDirection="column" gap={2}>
				<Box justifyContent="center" alignItems="center">
					<Gradient colors={['#575757', '#d1d1d1']}>
						<BigText text="clipboard" />
					</Gradient>
				</Box>

				<Box justifyContent="center" alignItems="center">
					<Picker onPageChange={nextPage => setPage(nextPage)} />
				</Box>
			</Box>

			<Box justifyContent="center" alignItems="center" marginTop={1}>
				<Text dimColor>chihairou111 · github.com/chihairou111 {page}</Text>
			</Box>
		</Box>
	);
}
