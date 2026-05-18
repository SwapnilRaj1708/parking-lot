import { twMerge } from "tailwind-merge";

enum GridType {
	PARKING_SLOT = "parking-slot",
	DRIVING_PATH = "driving-path",
	ENTRY_GRID = "entry-grid",
	EXIT_GRID = "exit-grid",
}

interface GridCommon {
	id: number;
}

interface ParkingSlot extends GridCommon {
	type: GridType.PARKING_SLOT;
	isOccupied: boolean;
}

enum DrivingDirection {
	UP = "up",
	DOWN = "down",
	LEFT = "left",
	RIGHT = "right",
}

interface DrivingPath extends GridCommon {
	type: GridType.DRIVING_PATH;
	entryDirection: DrivingDirection;
	exitDirection: DrivingDirection;
}

interface EntryGrid extends Omit<DrivingPath, "type"> {
	type: GridType.ENTRY_GRID;
}

interface ExitGrid extends Omit<DrivingPath, "type"> {
	type: GridType.EXIT_GRID;
}

type Grid = ParkingSlot | DrivingPath | EntryGrid | ExitGrid;

const GRID: Grid[] = [
	// Grid 1-8: Parking slots
	...Array.from(
		{ length: 8 },
		(_, i) =>
			({
				id: i + 1,
				type: GridType.PARKING_SLOT,
				isOccupied: false,
			}) as ParkingSlot,
	),
	// Grid 9: Entry grid
	{
		id: 9,
		type: GridType.ENTRY_GRID,
		entryDirection: DrivingDirection.RIGHT,
		exitDirection: DrivingDirection.DOWN,
	} as EntryGrid,
	// Grid 10-15: Driving Paths
	...Array.from({ length: 6 }, (_, i) => {
		const id = i + 10;
		const entryDirection = DrivingDirection.RIGHT;
		const exitDirection = DrivingDirection.DOWN;
		return {
			id,
			type: GridType.DRIVING_PATH,
			entryDirection,
			exitDirection,
		} as DrivingPath;
	}),
	// Grid 16: Driving Path
	{
		id: 16,
		type: GridType.DRIVING_PATH,
		entryDirection: DrivingDirection.DOWN,
		exitDirection: DrivingDirection.DOWN,
	} as DrivingPath,
	// Grid 17: Exit grid
	{
		id: 17,
		type: GridType.EXIT_GRID,
		entryDirection: DrivingDirection.UP,
		exitDirection: DrivingDirection.LEFT,
	} as ExitGrid,
	// Grid 18-24: Driving Paths
	...Array.from({ length: 7 }, (_, i) => {
		const id = i + 18;
		const entryDirection = DrivingDirection.LEFT;
		const exitDirection = DrivingDirection.LEFT;
		return {
			id,
			type: GridType.DRIVING_PATH,
			entryDirection,
			exitDirection,
		} as DrivingPath;
	}),
	...Array.from(
		{ length: 8 },
		(_, i) =>
			({
				id: i + 25,
				type: GridType.PARKING_SLOT,
				isOccupied: false,
			}) as ParkingSlot,
	),
];

export const ParkingLot = () => {
	return (
		<div className="flex h-screen w-screen items-center justify-center">
			<section className="rounded-md">
				<div className="grid grid-cols-8 grid-rows-4 border-2 border-black">
					{GRID.map((grid) => (
						<div
							key={grid.id}
							className={twMerge(
								"text relative flex h-16 w-16 items-center justify-center border-2 border-black",
								grid.type === GridType.PARKING_SLOT ? "bg-yellow-100" : "",
								grid.type === GridType.ENTRY_GRID ? "bg-orange-100" : "",
								grid.type === GridType.EXIT_GRID ? "bg-black/15" : "",
							)}
						>
							<span className="absolute inset-0.5 text-gray-400 text-xs">
								{grid.id}
							</span>
							<span className="flex flex-col items-center justify-center gap-2.5">
								{(grid.type === GridType.DRIVING_PATH ||
									grid.type === GridType.ENTRY_GRID ||
									grid.type === GridType.EXIT_GRID) && (
									<>
										<span className="text-green-400 text-sm leading-0.5">
											{grid.entryDirection === DrivingDirection.UP
												? "↑"
												: grid.entryDirection === DrivingDirection.DOWN
													? "↓"
													: grid.entryDirection === DrivingDirection.LEFT
														? "←"
														: "→"}
										</span>
										<span className="text-red-400 text-sm leading-0.5">
											{grid.exitDirection === DrivingDirection.UP
												? "↑"
												: grid.exitDirection === DrivingDirection.DOWN
													? "↓"
													: grid.exitDirection === DrivingDirection.LEFT
														? "←"
														: "→"}
										</span>
									</>
								)}
							</span>
						</div>
					))}
				</div>
			</section>
		</div>
	);
};
