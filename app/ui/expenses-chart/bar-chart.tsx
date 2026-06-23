"use client";

import { SpendingData } from "@/app/lib/definitions";
import styles from "@/app/ui/expenses-chart/bar-chart.module.css";
import { useState } from "react";

function Bar({
	day,
	currentAmount,
	maxAmount,
}: {
	day: string;
	currentAmount: number;
	maxAmount: number;
}) {
	const height = (currentAmount / maxAmount) * 150;
	const today = new Date()
		.toLocaleDateString("en-US", { weekday: "short" })
		.toLowerCase();
	const [isHovered, setIsHovered] = useState(false);

	return (
		<div className={`${styles["bar"]}`}>
			<div
				className={`${styles["bar-fill"]}`}
				onMouseEnter={() => setIsHovered(true)}
				onMouseLeave={() => setIsHovered(false)}
				style={{
					height: `${height}px`,
					backgroundColor: isHovered
						? day === today
							? "var(--blue-200)"
							: "var(--red-300)"
						: day === today
							? "var(--blue-300)"
							: "var(--red-500)",
				}}
			>
				{isHovered && (
					<div className={`${styles["bar-tooltip"]}`}>
						<span className={`${styles["bar-tooltip-text"]}`}>
							{"$" + currentAmount.toFixed(2)}
						</span>
					</div>
				)}
			</div>
			<p className={`${styles["bar-label"]}`}>{day}</p>
		</div>
	);
}

export function BarChart({ data }: { data: SpendingData[] }) {
	const maxAmount = Math.max(...data.map((d) => d.amount));

	return (
		<div className={`${styles["bar-chart"]}`}>
			{data.map((item) => (
				<Bar
					key={item.day}
					day={item.day}
					currentAmount={item.amount}
					maxAmount={maxAmount}
				/>
			))}
		</div>
	);
}
