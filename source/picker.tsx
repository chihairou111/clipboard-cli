import {Box, useInput, Text} from 'ink';
import React, {useState} from 'react';

const pages = ['Clipboard', 'Share File', 'Pair'] as const;

type Page = (typeof pages)[number];

type PickerProps = {
	onPageChange: (page: Page) => void;
};

export type {Page};

export default function Picker({onPageChange}: PickerProps) {
	const [index, setIndex] = useState(0);

	useInput((_, key) => {
		if (key.leftArrow) {
			setIndex(prev => Math.max(prev - 1, 0));
		}
		if (key.rightArrow) {
			setIndex(prev => Math.min(prev + 1, pages.length - 1));
		}
		if (key.return) {
			const page = pages[index];
			if (page) {
				onPageChange(page);
			}
		}
	});

	return (
		<Box flexDirection="column" gap={1} justifyContent="center" alignItems='center'>
			<Box>
				{index === 0 && (
					<Text dimColor>View clipboards shared from your other devices.</Text>
				)}
				{index === 1 && (
					<Text dimColor>Send files quickly to your other devices.</Text>
				)}
				{index === 2 && <Text dimColor>Pair your new devices.</Text>}
			</Box>
			<Box flexDirection="row" gap={5}>
				{pages.map((page, idx) => (
					<Text key={page} inverse={idx === index}>
						{page}
					</Text>
				))}
			</Box>
		</Box>
	);
}
