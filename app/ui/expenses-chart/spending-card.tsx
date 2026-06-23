import { SpendingData } from "@/app/lib/definitions";
import { BarChart } from "@/app/ui/expenses-chart/bar-chart";
import styles from "@/app/ui/expenses-chart/spending-card.module.css";
import fs from "fs/promises";

export default async function SpendingCard() {
	const file = await fs.readFile(
		process.cwd() + "/app/lib/data.json",
		"utf-8",
	);
	const data: SpendingData[] = JSON.parse(file);

	return (
		<div className={`${styles["spending-card"]}`}>
			<h2 className={`${styles["spending-title"]}`}>
				{"Spending - Last 7 days"}
			</h2>
			<div>
				<BarChart data={data} />
				<hr className={`${styles["spending-hr"]}`} />
				<div className={`${styles["spending-summary"]}`}>
					<div className={`${styles["spending-summary-left"]}`}>
						<p
							className={`${styles["spending-summary-this-month"]}`}
						>
							{"Total this month"}
						</p>
						<p className={`${styles["spending-summary-amount"]}`}>
							{"$478.33"}
						</p>
					</div>
					<div className={`${styles["spending-summary-right"]}`}>
						<p className={`${styles["spending-summary-change"]}`}>
							{"+2.4%"}
						</p>
						<p
							className={`${styles["spending-summary-last-month"]}`}
						>
							{"from last month"}
						</p>
					</div>
				</div>
			</div>
		</div>
	);
}
